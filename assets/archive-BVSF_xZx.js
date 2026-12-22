import{C as _,ai as at,at as R,ah as k,ax as K,e as N,au as nt,av as rt,aA as st,ae as it,an as ct,aZ as lt,aU as ft,aq as Y,aH as Q,aG as pt,as as O,ay as dt,aw as Z,aa as ht,aK as ut,ad as mt,aC as vt,a_ as E,br as wt,c as $,o as gt}from"./three-DA2MYPc3.js";import{R as yt}from"./kit-n5o-OC98.js";import{aD as A,f as Mt,aE as xt,aF as bt,aG as J}from"./index-CjyduFFV.js";const tt=Math.PI*2,H=e=>new Z({color:e}),G=(e,a=.48)=>new dt({color:e,metalness:a,roughness:.36});function m(e,a,n=0,t=0,o=0){return e.add(a),a.position.set(n,t,o),a}function D(e,a,n,t=new st){const o=new ht(t,a,n.length),c=new ut;return n.forEach(([i,r,f,s,u,p,g=0,v=0,M=0],I)=>{c.position.set(i,r,f),c.scale.set(s,u,p),c.rotation.set(g,v,M),c.updateMatrix(),o.setMatrixAt(I,c.matrix)}),m(e,o)}function St(){const e=document.createElement("canvas");e.width=e.height=128;const a=e.getContext("2d"),n=a.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"#fff"),n.addColorStop(.22,"#ffffff88"),n.addColorStop(.5,"#ffffff2c"),n.addColorStop(1,"#ffffff00"),a.fillStyle=n,a.fillRect(0,0,128,128),new O(e)}function q(e,a,n,t,o,c,i,r,f){const s=m(e,new mt(new vt({map:a,color:n,opacity:t,transparent:!0,blending:Y,depthWrite:!1})),o,c,i);return s.scale.set(r,f,1),s}const X=`
  varying vec3 world;
  void main() {
    world = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
  }
`,Ct=`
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
`;function Rt(e,a,n){const t=new _("#45dafe"),o=St(),c={value:0},i={value:null},r={value:new at},f={time:c,tint:{value:t},screen:i,inverseScreen:r},s=m(e,new R);m(s,new k(new K(90,90),new N({uniforms:f,vertexShader:X,fragmentShader:Ct,defines:{ARCHIVE:1}})),0,-.012).rotation.x=-Math.PI/2,m(s,new k(new nt(48,24,16),new N({uniforms:f,side:rt,vertexShader:X,fragmentShader:`
      varying vec3 world;
      uniform vec3 tint;
      void main() {
        float h = normalize(world - cameraPosition).y;
        vec3 color = vec3(.002,.003,.01) + tint*(.012*exp(-abs(h)*3.)+.054*exp(-abs(h)*19.));
        gl_FragColor = vec4(color,1.);
        #include <colorspace_fragment>
      }
    `})));const u=[],p=[],g=[],v=17,M=84;for(let l=0;l<M;l++){const h=tt*l/M,y=v+l%3*1.2,x=Math.sin(h),C=Math.cos(h);if(C>.77)continue;u.push([y*x,6,y*C,.27,12,.4,0,h]);const L=2+l*13%8;p.push([(y-.21)*x,L/2,(y-.21)*C,.026,L,.021,0,h]),g.push([(y-.22)*x,L+.16,(y-.22)*C,.095,.056,.05,0,h]),l%3===0&&(u.push([3.6*x,6.1,3.6*C,.21,.26,10,0,h]),p.push([4.9*x,5.91,4.9*C,.036,.035,5,0,h]))}const I=G("#1a2337"),S=H(t);S.transparent=!0,S.opacity=.22;const j=H("#bfdeff");D(s,I,u),D(s,S,p),D(s,j,g);const P=new Float32Array((a.quality+1)*780*3);for(let l=0;l<P.length;l+=3){const h=l*3.1,y=3.55+18*Math.abs(Math.sin(l*541.331));P[l]=Math.cos(h)*y,P[l+1]=Math.sin(l*2.51)*5+5,P[l+2]=Math.sin(h)*y}const U=new it;U.setAttribute("position",new ct(P,3));const F=m(s,new lt(U,new ft({size:.026,transparent:!0,opacity:.7,color:"#c8daff",blending:Y,depthWrite:!1}))),B=q(s,o,t,.38,0,1.35,-6,18,8),W=m(s,new Q("#ecf4ff",1.8),-4,6,2),w=m(s,new Q(t,2.2),1,2,-3),d=m(s,new pt(t,3,8),0,2.4,1.5);function z(l,h,y){t.copy(h),B.material.color.copy(h),w.color.copy(h),d.color.copy(h),S.color.copy(h),W.intensity=1.75+Math.sin(l*.7)*.1,c.value=l,F.rotation.y=l*.012,F.position.y=Math.sin(l*.5)*.12,y&&(i.value=y.material.map,y.updateWorldMatrix(!0,!1),r.value.copy(y.matrixWorld).invert())}return{update:z,map:o}}const T=1.64;function b(e,a,n,t,o,c,i=0,r=0,f=0){return m(e,new k(new yt(n,t,o,2,c),a),i,r,f)}function V(e,a,n,t,o){const c=new Z({map:a,toneMapped:!1});return m(e,new k(new K(n,t),c),0,0,o)}function et(e,a,n=0){const t=document.createElement("canvas");t.width=a,t.height=a*9/16;const o=new O(t);return J(t,e,0,n,()=>{o.needsUpdate=!0}),o.colorSpace=$,o.generateMipmaps=!1,o.minFilter=gt,o}function At(e,a){const n=document.createElement("canvas");n.width=300,n.height=640;const t=new O(n);if(t.colorSpace=$,A[e].images)return J(n,e,0,3,()=>{t.needsUpdate=!0}),t;const o=n.getContext("2d"),c=[739,681,730,712,506,720][e]??511,i=a.width/1280;o.fillStyle="#080d1a",o.fillRect(0,0,300,640),o.drawImage(a,c*i,92*i,339*i,511*i,0,82,300,456),o.fillStyle="#ffffff",o.font="bold 30px Arial",o.fillText(A[e].name,19,61),o.fillRect(252,41,30,4),o.fillRect(252,51,30,4),o.fillStyle=A[e].color,o.fillRect(0,539,300,4);for(let r=0;r<3;r++)o.fillStyle=r?"#425068":"#f0f6ff",o.fillRect(41+r*81,582,55,8);return t}function Pt(e,a,n,t){const o=G("#8296a9",.74),c=G("#0a0e17",.28),i=m(e,new R,-.56,.404,.63);i.rotation.y=.29,b(i,o,1.68,.065,1.03,.031),b(i,c,1.48,.014,.52,.006,0,.033,-.146);const r=[];for(let u=0;u<5;u++)for(let p=0;p<15;p++)u===4&&p>=5&&p<10||r.push([(p-7)*.097,.045,u*.1-.35,.085,.014,.086]);r.push([0,.045,.05,.47,.014,.086]),D(i,G("#344465",.21),r),b(i,G("#637e95"),.58,.005,.3,.002,0,.034,.306);const f=m(i,new R,0,.519,-.57);f.rotation.x=-.18,b(f,o,1.67,1.03,.068,.032),b(f,c,1.64,1.01,.028,.014,0,0,.032),V(f,et(a,576,1),1.574,.885,.047);const s=m(e,new R,.842,.969,.826);return s.rotation.set(-.19,-.37,-.12),b(s,o,.554,1.121,.084,.04),b(s,c,.53,1.096,.064,.031,0,0,.021),V(s,At(a,t),.483,1.036,.054),b(s,c,.147,.036,.014,.006,0,.474,.061),b(s,n,.14,.008,.005,.002,0,-.486,.059),{phone:s,laptop:i}}function zt(e,a,n){const t=new R;t.userData.action="project:"+e;const o=new _(A[e].color),c=G("#202d4a",.58),i=G("#0e1421"),r=H("#d7f7ff"),f=H(o),s=m(t,new R,0,.206),u=(w,d,z,l)=>{const h=m(s,new k(new wt(w,w,d,64),l),0,z);h.scale.z=.677};u(2.064,.09,-.129,i),u(2.218,.024,-.078,f),u(2.24,.116,-.01,c),u(2.2,.013,.055,f),u(2.216,.09,.096,i),u(1.66,.018,.146,c);const p=[];for(let w=0;w<72;w++){const d=w*tt/72;p.push([2.067*Math.sin(d),.142,1.395*Math.cos(d),.012,.004,w%6?.058:.15,0,d])}D(s,f,p);const g=m(t,new R,0,2.42,-.62);b(g,c,4.71,2.746,.172,.078),b(g,f,4.678,2.706,.098,.048,0,0,.046),b(g,i,4.649,2.675,.115,.053,0,0,.047);const v=[704,1024,1440][a.quality],M=et(e,v),I=V(g,M,4.45,2.503,.108);D(g,r,[[-2.12,1.334,.108,.234,.015,.01],[2.12,1.334,.108,.234,.015,.01],[0,-1.297,.108,.124,.011,.01]]);const S=m(t,new R);let j;for(const[w,d,z]of[[-.54,2.3,1.78],[.8,.9,.63]]){const l=new Z({map:n,color:0,transparent:!0,depthWrite:!1,opacity:.87});m(S,new k(new K(d,z),l),w,.381,.68).rotation.x=-Math.PI/2}const P=q(g,n,o,.45,0,.4,-1.05,9.3,6.55),U=q(s,n,o,.42,0,-.11,1.364,5.1,.56);let F=-1,B=0;function W(w,d,z,l,h,y){const x=Math.abs(w),C=Math.min(1,x);if(t.visible=x<T,!t.visible)return;const L=5.32*w,ot=Math.min(1.42,x*.39)+.029*Math.sin(d*1.55+e);t.position.set(L,ot,-5.35*w*w),t.rotation.y=-.546*Math.tanh(w*2.1),t.scale.setScalar(1-E.smoothstep(x,1,T)),g.rotation.y=-.089+Math.sin(d*.39)*.037,g.rotation.x=-.024+Math.sin(d*.55)*.012,g.position.y=2.42+Math.sin(d*1.17+.24)*.043,I.material.color.setScalar(1-C*.86),S.visible=x<.93,S.visible&&(j??=Pt(S,e,f,M.image),S.scale.setScalar(1-E.smoothstep(x,.57,.93)),j.phone.position.y=1.005+Math.sin(d*1.93)*.047,j.phone.rotation.y=-.37+Math.sin(d*.83)*.115,j.laptop.rotation.y=.29+Math.cos(d*.56)*.043),B=E.damp(B,+l,6,z),P.material.opacity=.49+B*.23-C*.32,U.material.opacity=.42+B*.25+y*.26,h&&A[e].demo&&!A[e].images&&Math.abs(d-F)>1/(a.quality?23:12)&&(J(M.image,e,d,0),M.needsUpdate=!0,F=d)}return{root:t,update:W,main:I}}function Bt(e){const a=new R,n=Rt(a,e),t=new Map,o=A.map(r=>new _(r.color)),c=new _;let i=0;return{root:a,update(r){const f=E.clamp(r.project,0,A.length-1),s=Math.round(f),u=r.focus==="case"||r.focus==="preview";i=E.damp(i,u?1:0,9,r.dt);const p=E.lerp(bt(f),s,i),g=Mt(0,.18,.38,.94,1-r.archiveIntro/xt);for(let v=0;v<A.length;v++){if(!t.has(v)&&Math.abs(v-p)<T){const M=zt(v,e,n.map);a.add(M.root),t.set(v,M)}t.get(v)?.update(v-p,r.time,r.dt,r.hover==="project:"+v,v===s,v===0?g:0)}c.lerpColors(o[Math.floor(p)],o[Math.ceil(p)],p%1),n.update(r.time,c,t.get(s)?.main)}}}export{Bt as createArchive,J as drawProject};
