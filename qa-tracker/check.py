import base64, json, os, re, time, zipfile, zlib
from xml.etree import ElementTree as ET
import uno
from com.sun.star.beans import PropertyValue

def prop(name, value):
    p = PropertyValue()
    p.Name,p.Value = name,value
    return p

local = uno.getComponentContext()
resolver = local.ServiceManager.createInstanceWithContext('com.sun.star.bridge.UnoUrlResolver',local)
for attempt in range(60):
    try:
        ctx=resolver.resolve('uno:socket,host=127.0.0.1,port=2002;urp;StarOffice.ComponentContext')
        break
    except Exception:
        time.sleep(1)
desk=ctx.ServiceManager.createInstanceWithContext('com.sun.star.frame.Desktop',ctx)
source='qa-tracker/input.xlsx'
doc=desk.loadComponentFromURL(uno.systemPathToFileUrl(os.path.abspath(source)),'_blank',0,(prop('Hidden',True),prop('UpdateDocMode',0),prop('MacroExecutionMode',4)))
assert doc
def rng(sheet,addr):
    return doc.Sheets.getByName(sheet).getCellRangeByName(addr)
def jobs(sheet,col,maxrow):
    return {int(row[0]) for row in rng(sheet,f'{col}2:{col}{maxrow}').DataArray if isinstance(row[0],(int,float)) and 81001<=row[0]<=81999}
def recalc():
    doc.calculateAll()
recalc()
expected=set(range(81001,81031)); alljobs=lambda:jobs('All Jobs','B',320)
suppliers=lambda:jobs('Weekly Supplier Update','B',220)
actions=lambda:jobs('Action List','C',120)
closed=lambda:jobs('Closed','B',238)
print('Initial',rng('Dashboard','A5').String,sorted(alljobs()),sorted(suppliers()),sorted(actions()),sorted(closed()),flush=True)
assert alljobs()==expected, 'All Jobs does not show all 30 postings'
assert rng('Dashboard','A5').Value==27, 'dashboard total'
assert rng('Dashboard','C5').Value==38, 'positions total'
assert len(suppliers())==24, 'supplier eligibility'
assert len(actions())==3, 'blocker list'
assert len(closed())==3, 'filled archive'
masterrows=[v for v in rng('All Jobs','A4:J140').DataArray if isinstance(v[1],(int,float))]
assert len(masterrows)==30 and all(isinstance(v[2],str) and v[2].strip() and v[0] for v in masterrows),'master job titles/locations'
suprows=[v for v in rng('Weekly Supplier Update','A3:G140').DataArray if isinstance(v[1],(int,float))]
assert len(suprows)==24 and all(v[0] and v[2] and v[6] for v in suprows),'supplier details'
snap={}
with zipfile.ZipFile(source) as z:
    for i,name in enumerate(doc.Sheets.ElementNames,1):
        sheet=f'xl/worksheets/sheet{i}.xml'
        root=ET.fromstring(z.read(sheet))
        dim=root.find('{*}dimension').get('ref')
        rows=rng(name,dim).DataArray
        data={}
        for c in root.findall('.//{*}c'):
            if c.find('{*}f') is None:continue
            ref=c.get('r');col,line=re.fullmatch(r'([A-Z]+)(\d+)',ref).groups()
            j=0
            for ch in col:j=j*26+ord(ch)-64
            value=rows[int(line)-1][j-1]
            if value not in ('',None):data[ref]=value
        snap[str(i)]=data
baseline=suppliers()
job=81001
withhold=rng('Fenna','E5')
withhold.String='Hide from suppliers';recalc()
assert job in alljobs() and suppliers()==baseline-{job}, 'hidden supplier status'
withhold.String='Filled';recalc()
assert job in actions(), 'filled without date should be flagged'
rng('Fenna','L5').Value=rng('Fenna','K5').Value+1
recalc()
assert job in closed() and job not in actions() and rng('Dashboard','A5').Value==26,'filled archive/dashboard'
withhold.String='Open';rng('Fenna','L5').String=''
rng('Fenna','N5').String='Candidate availability';recalc()
assert job in actions() and job in suppliers() and job not in closed(),'reopening and blocker'
rng('Fenna','B31').Value=81999
rng('Fenna','A31').String='Rotterdam White Collar'
rng('Fenna','D31').String='Test planner'
rng('Fenna','C31').String='Demo Manager'
rng('Fenna','E31').String='Open'
rng('Fenna','G31').Value=2
recalc()
assert 81999 in alljobs() and 81999 in suppliers() and rng('Dashboard','C5').Value==40,'add new job'
rng('Fenna','B31').String='';recalc()
assert 81999 not in alljobs(),'clear job number'
print('PASS: master, dashboard, positions, eligibility, blocker, archive, reopen, add, remove',flush=True)
items=rng('Lists','A2:B15').DataArray
owners=[('Fenna',5),('Milan',4),('Lotte',4)]
for index,(state,group) in enumerate(items):
    owner,row=owners[index%3]
    r=str(row)
    key=int(rng(owner,'B'+r).Value)
    rng(owner,'E'+r).String=state
    recalc()
    assert rng(owner,'R'+r).String==group,(owner,state,'status group')
    assert key in alljobs(),(owner,state,'master')
    assert (key in suppliers())==(state.upper() not in ('HIDE FROM SUPPLIERS','PRE-ID','PRE-ID CLOSED','ONBOARDING')),(owner,state,'supplier eligibility')
for owner,n in owners:
    sheet=doc.Sheets.getByName(owner)
    r=str(n)
    for col in ['A','E','F','G','I','J','K','N','O','Q']:
        assert rng(owner,col+r).Validation.Type.value!='ANY',(owner,col+r,'missing input validation')
    rng(owner,'A'+r).String='Zwolle White Collar'
    rng(owner,'G'+r).Value=4
    rng(owner,'F'+r).String='CVs required'
    rng(owner,'D'+r).String='Test planner '+owner
    rng(owner,'E'+r).String='Open'
    recalc()
    master=rng('All Jobs','A4:J140').DataArray
    key=rng(owner,'B'+r).Value
    assert any(v[0]=='Zwolle White Collar' and v[1]==key and v[2]=='Test planner '+owner and v[4]==owner for v in master),(owner,key,[v for v in master if v[1]==key])
    report=rng('Weekly Supplier Update','A3:G140').DataArray
    assert any(v[0]=='Zwolle White Collar' and v[1]==key and v[4]=='CVs required' and v[5]==4 and v[6]==owner for v in report),(owner,key,[v for v in report if v[1]==key])
print('PASS: all fourteen selectable statuses, all three owners, dropdowns/input rules and edited location, title, supplier note and position count',flush=True)
payload=base64.b64encode(zlib.compress(json.dumps(snap,ensure_ascii=False,separators=(',',':')).encode(),9)).decode()
for i in range(0,len(payload),1200):print('DEMO_CACHE_PART '+payload[i:i+1200],flush=True)
doc.close(True)

