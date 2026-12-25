/* The hibiscus: the brand picture, drawn live in WebGL.
   flower(canvas, {at:[x,y], size, turn, colors:[eye, main, edge, back], still}) */
window.flower = (cv, o = {}) => {
  const gl = cv.getContext('webgl', { antialias: false, preserveDrawingBuffer: !!o.still });
  if (!gl) return null;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;
uniform vec2 R,at;uniform float T,size,turn;uniform vec3 eye,mainC,edge,back;
const float PI=3.14159265,SEG=PI*.4;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+7.1;a*=.5;}return s;}
// which petal, position across it (0..1), radius
vec3 petal(vec2 p){float r=length(p),a=atan(p.y,p.x)+turn+.32*r+.05*sin(r*9.-T*.35)*r+.09*(noise(p*3.+T*.05)-.5);
  float k=a/SEG,i=floor(k);return vec3(mod(i,5.),k-i,r);}
float rim(vec3 q){float t=q.y;return .93+.13*sin(PI*clamp(t*.86+.1,0.,1.))+.035*sin(t*17.+q.x*2.1+T*.25)+.022*sin(t*41.+q.x*5.);}
float veins(vec3 q){float t=q.y-.42,r=q.z;
  float fan=t/(.22+.78*r)*r;float w=(noise(vec2(t*7.+q.x*13.,r*6.))-.5)*.16;
  float a=abs(sin((fan+w*r)*34.));float b=abs(sin((fan*1.7+w*2.*r+.6*r)*46.));
  return (1.-smoothstep(0.,.32,a))*.75+(1.-smoothstep(0.,.3,b))*.3*smoothstep(.35,.7,r);}
float height(vec2 p){vec3 q=petal(p);float t=q.y,r=q.z;
  float curl=.17*exp(-t*9.)*r+.13*sin(PI*pow(t,.7))*r;
  float ruf=.075*smoothstep(.3,1.,r)*sin(t*15.+q.x*3.+r*5.+T*.22+2.*noise(p*2.5));
  float cr=.05*fbm(vec2(t*15.+q.x*9.,r*3.2))*smoothstep(.08,.5,r);
  return curl+ruf+cr-.012*veins(q);}
void main(){
  vec2 p=(gl_FragCoord.xy-at*R)/(size*min(R.x,R.y*1.25));
  vec3 q=petal(p);float t=q.y,r=q.z,e=.0035;
  float h=height(p);vec2 g=vec2(height(p+vec2(e,0))-h,height(p+vec2(0,e))-h)/e;
  g=clamp(g,-2.2,2.2);
  vec3 n=normalize(vec3(-g*1.05,1.)),L=normalize(vec3(-.55,.62,.62)),H=normalize(L+vec3(0,0,1));
  float d=clamp(dot(n,L),0.,1.),s=pow(clamp(dot(n,H),0.,1.),22.);
  float v=veins(q);
  vec3 c=mix(eye,mainC,smoothstep(.1,.5,r+.1*(fbm(p*5.)-.5)+.09*sin(t*PI)));
  c=mix(c,edge,.62*smoothstep(.5,1.05,r)*(.45+.55*fbm(vec2(t*6.+q.x*4.,r*2.))));
  c=mix(c,eye,v*.34*smoothstep(1.05,.25,r));
  c*=.24+1.05*d;
  c+=edge*s*.17+mainC*.16*pow(1.-n.z,2.);
  float sh=smoothstep(.68,1.,t);c*=1.-.72*sh*sh;               // shadow under the next petal
  c+=edge*.2*exp(-t*70.)*smoothstep(.15,.6,r);                 // lit petal edge
  float m=rim(q)-r,aa=2./(size*min(R.x,R.y*1.25));
  vec3 bg=back*(1.-.35*exp(min(m,0.)*7.));
  c=mix(bg,c,smoothstep(-aa,aa,m));
  // the stamen column with pollen
  vec2 A=vec2(0.),B=vec2(-.16,.17),C=vec2(-.25,.46),lx=A;float best=9.,bu=0.,sb=9.;
  vec2 sp=p-vec2(.04,-.055);
  for(int i=1;i<=14;i++){float u=float(i)/14.;vec2 x=mix(mix(A,B,u),mix(B,C,u),u),ab=x-lx;
    float k=clamp(dot(p-lx,ab)/dot(ab,ab),0.,1.),D=length(p-lx-ab*k);if(D<best){best=D;bu=(float(i)-1.+k)/14.;}
    k=clamp(dot(sp-lx,ab)/dot(ab,ab),0.,1.);sb=min(sb,length(sp-lx-ab*k));lx=x;}
  c*=1.-.55*smoothstep(.09,.0,sb);
  float w=mix(.026,.0085,bu);vec3 col=mix(mainC*1.05,mix(edge,vec3(1.,.86,.72),.6),smoothstep(0.,.9,bu));
  float side=dot(p-mix(mix(A,B,bu),mix(B,C,bu),bu),vec2(-.7,.7))/w;
  c=mix(c,col*(.62+.42*clamp(.5+.5*side,0.,1.)),smoothstep(w+aa,w-aa,best));
  for(int i=0;i<44;i++){float f=float(i),u=.42+.57*fract(f*.618),sg=mod(f,2.)*2.-1.;
    vec2 x0=mix(mix(A,B,u),mix(B,C,u),u),tn=normalize(mix(B-A,C-B,u)),nn=vec2(-tn.y,tn.x);
    vec2 x=x0+nn*sg*(.022+.042*hash(vec2(f,3.)))+tn*(.012+.03*hash(vec2(f,8.)))+.003*sin(T*.7+f);
    float D=length(p-x),ra=.0085+.005*hash(vec2(f,1.));
    vec2 ab=x-x0;float k=clamp(dot(p-x0,ab)/dot(ab,ab),0.,1.);
    c=mix(c,mix(edge,vec3(1.,.84,.7),.5),.9*smoothstep(.0022+aa,.0022-aa*.3,length(p-x0-ab*k)));
    c*=1.-.35*smoothstep(ra*2.,ra*.6,length(p-x-vec2(.008,-.011)));
    vec3 pc=mix(vec3(.93,.5,.05),vec3(1.,.82,.34),clamp(.5+dot(p-x,vec2(-.6,.7))/ra*.6,0.,1.));
    c=mix(c,pc,smoothstep(ra+aa,ra-aa,D));}
  for(int i=0;i<5;i++){float f=float(i);vec2 x=C+vec2(-.004+.013*(f-2.),.028-.004*abs(f-2.));float D=length(p-x);c=mix(c,mainC*1.25+.08,smoothstep(.0085+aa,.0085-aa,D));}
  c=pow(max(c,0.),vec3(.92));
  c+=(hash(gl_FragCoord.xy+fract(T))-.5)*.035;
  gl_FragColor=vec4(c,1.);}`;
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'p'), 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(pr, n), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const draw = (t, q = o) => {
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U('R'), cv.width, cv.height); gl.uniform2f(U('at'), ...(q.at || [.7, .4]));
    gl.uniform1f(U('T'), t); gl.uniform1f(U('size'), q.size || .9); gl.uniform1f(U('turn'), q.turn || 0);
    const c = q.colors || ['#3a0210', '#d3122f', '#ff6a78', '#22040b'];
    ['eye', 'mainC', 'edge', 'back'].forEach((n, i) => gl.uniform3f(U(n), ...rgb(c[i])));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  return { draw };
};
