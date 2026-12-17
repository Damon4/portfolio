import{C as D,ai as ot,at as C,ah as L,ax as K,e as N,au as nt,av as at,aA as st,ae as rt,an as it,aZ as ct,aU as lt,aq as Y,aH as Q,aG as ft,as as O,ay as pt,aw as Z,aa as dt,aK as ut,ad as ht,aC as mt,a_ as E,br as wt,c as $,o as vt}from"./three-DA2MYPc3.js";import{R as gt}from"./kit-n5o-OC98.js";import{aA as A,aB as J}from"./index-B4nDat_S.js";const tt=Math.PI*2,F=e=>new Z({color:e}),B=(e,n=.48)=>new pt({color:e,metalness:n,roughness:.36});function m(e,n,a=0,t=0,o=0){return e.add(n),n.position.set(a,t,o),n}function k(e,n,a,t=new st){const o=new dt(t,n,a.length),l=new ut;return a.forEach(([r,i,f,s,u,y,v=0,x=0,p=0],S)=>{l.position.set(r,i,f),l.scale.set(s,u,y),l.rotation.set(v,x,p),l.updateMatrix(),o.setMatrixAt(S,l.matrix)}),m(e,o)}function yt(){const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),a=n.createRadialGradient(64,64,0,64,64,64);return a.addColorStop(0,"#fff"),a.addColorStop(.22,"#ffffff88"),a.addColorStop(.5,"#ffffff2c"),a.addColorStop(1,"#ffffff00"),n.fillStyle=a,n.fillRect(0,0,128,128),new O(e)}function q(e,n,a,t,o,l,r,i,f){const s=m(e,new ht(new mt({map:n,color:a,opacity:t,transparent:!0,blending:Y,depthWrite:!1})),o,l,r);return s.scale.set(i,f,1),s}const X=`
  varying vec3 world;
  void main() {
    world = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
  }
`,Mt=`
  varying vec3 world;
  uniform float time;
  uniform vec3 tint;
  #ifdef ARCHIVE
    uniform sampler2D screen;
    uniform mat4 inverseScreen;
  #endif
  float line(float x, float width) {
    return 1. - smoothstep(0., width + fwidth(x), abs(x));
  }
  void main() {
    vec2 p = world.xz;
    vec3 reflected = reflect(normalize(world - cameraPosition), vec3(0.,1.,0.));
    vec3 color = vec3(.004,.007,.017);
    vec2 grid = abs(fract(p * vec2(.75,.5)) - .5);
    float r = length(p);
    float radial = .3*line(r-3.15,.012) + .11*line(r-3.22,.005) + .2*line(r-5.,.018);
    float gridLight = line(min(grid.x,grid.y),.0015);
    color += tint * ((.064 * gridLight + radial) * exp(-r*.18));
    color += tint * exp(-r*r*.11) * .135;
    float grain = fract(sin(dot(floor(p*190.),vec2(25.33,39.64))) * 38177.821);
    #ifdef ARCHIVE
      vec3 start = (inverseScreen * vec4(world,1.)).xyz;
      vec3 direction = mat3(inverseScreen)*reflected;
      vec2 uv = (start.xy - direction.xy * start.z / min(-.001,direction.z))/vec2(4.45,2.5)+.5;
      uv += vec2(.016,.09)*(grain-.5);
      vec2 border = smoothstep(vec2(0.),vec2(.12),min(uv,1.-uv));
      color += texture2D(screen, uv).rgb * .28 * border.x * border.y;
    #else
      float edge = .5 + .5*cos(atan(p.y,p.x)*24.+time*.6);
      color += tint * line(r-2.68,.16) * edge * .1;
      color += tint * line(r-2.68,.009) * edge * .55;
    #endif
    color *= .82 + .28 * grain;
    color = mix(color, vec3(.002,.003,.01) + tint * .05, smoothstep(7.,32.,r));
    gl_FragColor = vec4(color,1.);
    #include <colorspace_fragment>
  }
`;function xt(e,n,a){const t=new D("#45dafe"),o=yt(),l={value:0},r={value:null},i={value:new ot},f={time:l,tint:{value:t},screen:r,inverseScreen:i},s=m(e,new C);m(s,new L(new K(90,90),new N({uniforms:f,vertexShader:X,fragmentShader:Mt,defines:{ARCHIVE:1}})),0,-.012).rotation.x=-Math.PI/2,m(s,new L(new nt(48,24,16),new N({uniforms:f,side:at,vertexShader:X,fragmentShader:`
      varying vec3 world;
      uniform vec3 tint;
      void main() {
        float h = normalize(world - cameraPosition).y;
        vec3 color = vec3(.002,.003,.01) + tint*(.012*exp(-abs(h)*3.)+.054*exp(-abs(h)*19.));
        gl_FragColor = vec4(color,1.);
        #include <colorspace_fragment>
      }
    `})));const u=[],y=[],v=[],x=17,p=84;for(let c=0;c<p;c++){const h=tt*c/p,g=x+c%3*1.2,G=Math.sin(h),I=Math.cos(h);if(I>.77)continue;u.push([g*G,6,g*I,.27,12,.4,0,h]);const W=2+c*13%8;y.push([(g-.21)*G,W/2,(g-.21)*I,.026,W,.021,0,h]),v.push([(g-.22)*G,W+.16,(g-.22)*I,.095,.056,.05,0,h]),c%3===0&&(u.push([3.6*G,6.1,3.6*I,.21,.26,10,0,h]),y.push([4.9*G,5.91,4.9*I,.036,.035,5,0,h]))}const S=B("#1a2337"),b=F(t);b.transparent=!0,b.opacity=.22;const j=F("#bfdeff");k(s,S,u),k(s,b,y),k(s,j,v);const P=new Float32Array((n.quality+1)*780*3);for(let c=0;c<P.length;c+=3){const h=c*3.1,g=3.55+18*Math.abs(Math.sin(c*541.331));P[c]=Math.cos(h)*g,P[c+1]=Math.sin(c*2.51)*5+5,P[c+2]=Math.sin(h)*g}const _=new rt;_.setAttribute("position",new it(P,3));const U=m(s,new ct(_,new lt({size:.026,transparent:!0,opacity:.7,color:"#c8daff",blending:Y,depthWrite:!1}))),H=q(s,o,t,.38,0,1.35,-6,18,8),w=m(s,new Q("#ecf4ff",1.8),-4,6,2),d=m(s,new Q(t,2.2),1,2,-3),R=m(s,new ft(t,3,8),0,2.4,1.5);function z(c,h,g){t.copy(h),H.material.color.copy(h),d.color.copy(h),R.color.copy(h),b.color.copy(h),w.intensity=1.75+Math.sin(c*.7)*.1,l.value=c,U.rotation.y=c*.012,U.position.y=Math.sin(c*.5)*.12,g&&(r.value=g.material.map,g.updateWorldMatrix(!0,!1),i.value.copy(g.matrixWorld).invert())}return{update:z,map:o}}const T=1.64;function M(e,n,a,t,o,l,r=0,i=0,f=0){return m(e,new L(new gt(a,t,o,2,l),n),r,i,f)}function V(e,n,a,t,o){const l=new Z({map:n,toneMapped:!1});return m(e,new L(new K(a,t),l),0,0,o)}function et(e,n,a=0){const t=document.createElement("canvas");t.width=n,t.height=n*9/16;const o=new O(t);return J(t,e,0,a,()=>{o.needsUpdate=!0}),o.colorSpace=$,o.generateMipmaps=!1,o.minFilter=vt,o}function bt(e,n){const a=document.createElement("canvas");a.width=300,a.height=640;const t=new O(a);if(t.colorSpace=$,A[e].images)return J(a,e,0,3,()=>{t.needsUpdate=!0}),t;const o=a.getContext("2d"),l=[739,681,730,712,506,720][e]??511,r=n.width/1280;o.fillStyle="#080d1a",o.fillRect(0,0,300,640),o.drawImage(n,l*r,92*r,339*r,511*r,0,82,300,456),o.fillStyle="#ffffff",o.font="bold 30px Arial",o.fillText(A[e].name,19,61),o.fillRect(252,41,30,4),o.fillRect(252,51,30,4),o.fillStyle=A[e].color,o.fillRect(0,539,300,4);for(let i=0;i<3;i++)o.fillStyle=i?"#425068":"#f0f6ff",o.fillRect(41+i*81,582,55,8);return t}function St(e,n,a,t){const o=B("#8296a9",.74),l=B("#0a0e17",.28),r=m(e,new C,-.56,.404,.63);r.rotation.y=.29,M(r,o,1.68,.065,1.03,.031),M(r,l,1.48,.014,.52,.006,0,.033,-.146);const i=[];for(let u=0;u<5;u++)for(let y=0;y<15;y++)u===4&&y>=5&&y<10||i.push([(y-7)*.097,.045,u*.1-.35,.085,.014,.086]);i.push([0,.045,.05,.47,.014,.086]),k(r,B("#344465",.21),i),M(r,B("#637e95"),.58,.005,.3,.002,0,.034,.306);const f=m(r,new C,0,.519,-.57);f.rotation.x=-.18,M(f,o,1.67,1.03,.068,.032),M(f,l,1.64,1.01,.028,.014,0,0,.032),V(f,et(n,576,1),1.574,.885,.047);const s=m(e,new C,.842,.969,.826);return s.rotation.set(-.19,-.37,-.12),M(s,o,.554,1.121,.084,.04),M(s,l,.53,1.096,.064,.031,0,0,.021),V(s,bt(n,t),.483,1.036,.054),M(s,l,.147,.036,.014,.006,0,.474,.061),M(s,a,.14,.008,.005,.002,0,-.486,.059),{phone:s,laptop:r}}function Ct(e,n,a){const t=new C;t.userData.action="project:"+e;const o=new D(A[e].color),l=B("#202d4a",.58),r=B("#0e1421"),i=F("#d7f7ff"),f=F(o),s=m(t,new C,0,.206),u=(w,d,R,z)=>{const c=m(s,new L(new wt(w,w,d,64),z),0,R);c.scale.z=.677};u(2.064,.09,-.129,r),u(2.218,.024,-.078,f),u(2.24,.116,-.01,l),u(2.2,.013,.055,f),u(2.216,.09,.096,r),u(1.66,.018,.146,l);const y=[];for(let w=0;w<72;w++){const d=w*tt/72;y.push([2.067*Math.sin(d),.142,1.395*Math.cos(d),.012,.004,w%6?.058:.15,0,d])}k(s,f,y);const v=m(t,new C,0,2.42,-.62);M(v,l,4.71,2.746,.172,.078),M(v,f,4.678,2.706,.098,.048,0,0,.046),M(v,r,4.649,2.675,.115,.053,0,0,.047);const x=[704,1024,1440][n.quality],p=et(e,x),S=V(v,p,4.45,2.503,.108);k(v,i,[[-2.12,1.334,.108,.234,.015,.01],[2.12,1.334,.108,.234,.015,.01],[0,-1.297,.108,.124,.011,.01]]);const b=m(t,new C);let j;for(const[w,d,R]of[[-.54,2.3,1.78],[.8,.9,.63]]){const z=new Z({map:a,color:0,transparent:!0,depthWrite:!1,opacity:.87});m(b,new L(new K(d,R),z),w,.381,.68).rotation.x=-Math.PI/2}const P=q(v,a,o,.45,0,.4,-1.05,9.3,6.55),_=q(s,a,o,.42,0,-.11,1.364,5.1,.56);let U=-1;function H(w,d,R,z){const c=Math.abs(w),h=Math.min(1,c);if(t.visible=c<T,!t.visible)return;const g=5.32*w,G=Math.min(1.42,c*.39)+.029*Math.sin(d*1.55+e);t.position.set(g,G,-5.35*w*w),t.rotation.y=-.546*Math.tanh(w*2.1),t.scale.setScalar(1-E.smoothstep(c,1,T)),v.rotation.y=-.089+Math.sin(d*.39)*.037,v.rotation.x=-.024+Math.sin(d*.55)*.012,v.position.y=2.42+Math.sin(d*1.17+.24)*.043,S.material.color.setScalar(1-h*.86),b.visible=c<.93,b.visible&&(j??=St(b,e,f,p.image),b.scale.setScalar(1-E.smoothstep(c,.57,.93)),j.phone.position.y=1.005+Math.sin(d*1.93)*.047,j.phone.rotation.y=-.37+Math.sin(d*.83)*.115,j.laptop.rotation.y=.29+Math.cos(d*.56)*.043),P.material.opacity=(R?.72:.49)-h*.32,_.material.opacity=R?.67:.42,z&&A[e].demo&&!A[e].images&&Math.abs(d-U)>1/(n.quality?23:12)&&(J(p.image,e,d,0),p.needsUpdate=!0,U=d)}return{root:t,update:H,main:S}}function zt(e){const n=new C,a=xt(n,e),t=new Map,o=A.map(i=>new D(i.color)),l=new D;let r=0;return{root:n,update(i){const f=E.clamp(i.project,0,A.length-1),s=Math.round(f),u=i.focus==="case"||i.focus==="preview";r=E.damp(r,u?1:0,9,i.dt);const v=Math.floor(f)+E.smoothstep(f%1,.115,.885),x=E.lerp(v,s,r);for(let p=0;p<A.length;p++){if(!t.has(p)&&Math.abs(p-x)<T){const S=Ct(p,e,a.map);n.add(S.root),t.set(p,S)}t.get(p)?.update(p-x,i.time,i.hover==="project:"+p,p===s)}l.lerpColors(o[Math.floor(x)],o[Math.ceil(x)],x%1),a.update(i.time,l,t.get(s)?.main)}}}export{zt as createArchive,J as drawProject};
