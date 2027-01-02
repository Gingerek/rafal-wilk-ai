export async function mount(canvas,groups){
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,preserveDrawingBuffer:true})
 if(!gl)throw Error('WebGL 2')
 const program=gl.createProgram()
 function shader(type,src){
 let s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(s)
 if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
 gl.attachShader(program,s)}
 shader(gl.VERTEX_SHADER,`
 in vec3 position;in vec4 uv;in float side;
 out vec4 tex;out float blend;out vec3 p;
 uniform vec2 rot;
 void main(){
 p=vec3(dot(position.xz,rot),position.y,dot(position.xz,vec2(-rot.y,rot.x)));
 gl_Position=vec4(p.x/200.,p.y/225.,-p.z/350.,1.);
 tex=uv;blend=side;}`)
 shader(gl.FRAGMENT_SHADER,`
 in vec4 tex;in float blend;in vec3 p;
 out vec4 frag;uniform vec4 muscles;uniform vec3 extra;uniform sampler2D rear;uniform sampler2D front;uniform vec2 rot;
 void main(){
 vec3 n=normalize(cross(dFdx(p),dFdy(p)));
 vec3 a=texture(rear,tex.xy).rgb,b=texture(front,tex.zw).rgb;
 float k=smoothstep(-.32,.32,blend);
 vec3 c=mix(b,a,k);
 
 vec2 xy=vec2(abs(tex.x*400.-212.),tex.y*450.);
 float arm=smoothstep(86.,110.,xy.x);
 float enabled=mix(muscles.x,mix(muscles.y,muscles.z,k),arm);
 float orange=smoothstep(.04,.20,c.r-c.b);
 c=mix(c,vec3(dot(c,vec3(.31,.55,.14)))*vec3(.93,.97,1.),orange*(1.-enabled));
 vec2 chest=(xy-vec2(48.,240.))/vec2(46.,40.);
 vec2 shoulder=(xy-vec2(118.,216.))/vec2(30.,32.);
 vec2 absPos=(xy-vec2(13.,343.))/vec2(29.,56.);
 vec2 lower=(xy-vec2(20.,351.))/vec2(22.,59.);
 float glow=muscles.w*(1.-k)*exp(-dot(chest,chest))+extra.x*exp(-dot(shoulder,shoulder))+extra.y*(1.-k)*exp(-dot(absPos,absPos))+extra.z*k*exp(-dot(lower,lower));
 c=mix(c,vec3(1.,.51,.10)+.28*c,min(1.,glow));
 float turn=abs(rot.y);
 float seam=1.-smoothstep(.0,.48,abs(blend));
 c=mix(c,c*vec3(.69,.72,.76),seam*turn);
 c*=1.+turn*(.20*n.y+.09*n.x-.12);
 c+=vec3(.28,.33,.41)*pow(1.-abs(n.z),3.)*turn;
 frag=vec4(c,1.);}`)
 gl.linkProgram(program);gl.useProgram(program)
 const vertices=[],indices=[]
 function sample(rows,y){
 let j=1;while(j<rows.length-1&&rows[j][0]<y)j++
 let a=rows[j-1],b=rows[j],c=rows[j-2]||a,d=rows[j+1]||b,h=b[0]-a[0],t=Math.min(1,Math.max(0,(y-a[0])/h))
 return a.map((v,i)=>v+(b[i]-v)*t*t*(3-2*t)+h*t*(1-t)*((1-t)*(b[i]-c[i])/(b[0]-c[0])-t*(d[i]-v)/(d[0]-a[0])))
 }
 const torso=[[17,.5,1,-9,5,1],[19,12,16,-9,7,13],[25,25,32,-9,14,28],[38,37,44,-9,27,42],[56,43,51,-8,49,47],[77,42,52,-7,68,45],[93,38,49,-6,86,42],[112,36,46,-7,111,39],[126,35,39,-1,128,37],[139,36,38,6,142,40],[148,51,43,9,153,53],[166,85,54,10,174,86],[179,102,65,8,186,106],[202,111,78,4,207,114],[235,109,91,0,243,111],[271,104,93,0,282,110],[299,97,88,1,312,110],[320,89,82,1,335,100],[350,75,77,0,361,87],[378,75,78,0,395,91],[402,74,79,1,421,87],[427,83,84,1,465,99],[450,89,88,2,500,108]]
 const arm=[[176,91,2,4,0,185,104,4],[182,98,21,23,1,188,109,22],[198,108,30,37,1,201,118,29],[218,112,35,44,2,224,124,37],[239,115,33,43,2,246,126,37],[256,118,28,40,2,263,129,33],[275,122,31,42,4,282,135,37],[296,129,32,41,5,305,141,39],[320,135,26,34,6,334,147,35],[338,143,23,30,7,354,154,34],[356,148,26,33,2,372,161,29],[380,150,30,36,-6,398,168,28],[401,154,27,33,-16,425,173,32],[432,158,22,28,-27,463,188,20],[450,161,19,24,-34,500,195,16]]
 const bell=x=>Math.exp(-x*x)
 function loft(rows,sign,ear=false){
 const base=vertices.length/8,N=112,start=rows[0][0],end=rows.at(-1)[0]
 for(let y=start;y<=end;y++){
 let [,cx,w,depth,z0,fy,fx,fw]=sample(rows,y)
 if(!sign){[,w,depth,z0,fy,fw]=sample(rows,y);cx=fx=0}
 for(let i=0;i<=N;i++){
 let t=i*Math.PI*2/N,s=Math.sin(t),c=Math.cos(t),x=sign*cx+w*s,z=z0+depth*c,u=Math.abs(x)
 if(!sign){
 if(c>0)z+=c*(14*bell((u-55)/38)*bell((y-251)/65)-6*bell(u/6)*bell((y-260)/120)+7*bell((u-24)/18)*bell((y-180)/41))
 else z+=c*(9*bell(u/7)*bell((y-94)/9)+5*bell(u/5)*bell((y-84)/15)+8*bell(u/24)*bell((y-116)/10)+11*bell(u/28)*bell((y-125)/9)+4*bell(u/16)*bell((y-106)/5)-5*bell((u-17)/10)*bell((y-75)/6)+13*bell((u-47)/38)*bell((y-245)/36)+4*bell((u-22)/17)*bell((y-348)/60)*Math.cos((y-343)*.135))
 }
 vertices.push(x,225-y,z,(212+sign*cx+s*Math.max(.1,w-3))/400,Math.min(448,y+0.5)/450,(250+sign*fx+s*Math.max(.1,fw-3))/500,Math.min(fy+1,499)/500,c)
 if(i<N&&y<end){let a=base+(y-start)*(N+1)+i,b=a+N+1;indices.push(a,b,a+1,b,b+1,a+1)}
 }}}
 loft(torso,0)
 for(let s of [-1,1]){loft(arm,s);loft([[76,44,1,1,-5,69,49,1],[81,44,5,7,-5,74,49,5],[96,43,4,9,-4,88,48,5],[108,39,1,1,-5,100,44,1]],s,true)}
 function buffer(type,data){gl.bindBuffer(type,gl.createBuffer());gl.bufferData(type,data,gl.STATIC_DRAW)}
 buffer(gl.ARRAY_BUFFER,new Float32Array(vertices));buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(indices))
 for(let [name,n,o] of [['position',3,0],['uv',4,12],['side',1,28]]){let a=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,n,gl.FLOAT,false,32,o)}
 for(let [j,name,src] of [[0,'rear','./forma-back-v1.webp'],[1,'front','./forma-front-v1.webp']]){
 let img=new Image();img.src=src;await img.decode();gl.activeTexture(gl.TEXTURE0+j);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.generateMipmap(gl.TEXTURE_2D);gl.uniform1i(gl.getUniformLocation(program,name),j)}

 const has=re=>Number(groups.some(g=>re.test(g)))
 const back=has(/najszerszy|czworoboczny/),biceps=has(/biceps/),pec=has(/klatka/)
 gl.uniform4f(gl.getUniformLocation(program,'muscles'),back,biceps,has(/triceps/)||biceps,pec)
 gl.uniform3f(gl.getUniformLocation(program,'extra'),has(/barki/),has(/brzuch/),has(/prostowniki/))
 gl.enable(gl.DEPTH_TEST)
 let angle=0,drag=null,frame=0
 function draw(a){angle=a;gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(gl.getUniformLocation(program,'rot'),Math.cos(a),Math.sin(a));gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_INT,0)}
 draw(!back&&(pec||biceps||has(/brzuch/))?Math.PI:0)
 canvas.onpointerdown=e=>{cancelAnimationFrame(frame);canvas.setPointerCapture(e.pointerId);drag=[e.clientX,angle]}
 canvas.onpointermove=e=>{if(drag)draw(drag[1]+(e.clientX-drag[0])*5/canvas.clientWidth)}
 canvas.onlostpointercapture=()=>drag=null
 return a=>{cancelAnimationFrame(frame);let t=performance.now(),from=angle,d=Math.atan2(Math.sin(a-from),Math.cos(a-from));function step(now){let f=Math.min(1,(now-t)/420);draw(from+d*f*f*(3-2*f));if(f<1)frame=requestAnimationFrame(step)}frame=requestAnimationFrame(step)}
}
