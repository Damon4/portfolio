import{at as Q,aL as ot,au as at,ah as Y,e as G,bj as E,aq as st,a3 as nt,aR as it,c as rt,i as et,am as $,h as lt,S as ct,C as W,P as ut,ae as dt,aB as tt,aZ as mt,a_ as P}from"./three-DA2MYPc3.js";import{e as pt}from"./index-CjyduFFV.js";import{s as gt,r as ht,b as ft}from"./World-DLj4lUiW.js";import"./kit-n5o-OC98.js";const X=`
  varying vec3 worldPoint;
  varying vec2 tile;
  void main() {
    tile = uv;
    worldPoint = (modelMatrix * vec4(position, 1.)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(worldPoint, 1.);
  }
`,vt=`
  uniform sampler2D dayMap, nightMap, cloudMap;
  uniform vec3 sun;
  uniform vec4 grade;
  uniform vec2 sweep;
  varying vec3 worldPoint;
  varying vec2 tile;
  void main() {
    vec3 n = normalize(worldPoint), v = normalize(cameraPosition - worldPoint);
    float mu = dot(n, sun), lit = max(mu, 0.);
    vec3 ground = texture2D(dayMap, tile).rgb;
    vec3 night = texture2D(nightMap, tile).rgb;
    float cloud = smoothstep(.15, .84, texture2D(cloudMap, tile + vec2(.0007, -.0004)).r);
    float ocean = smoothstep(.007, .031, ground.b - ground.r) * (1. - smoothstep(.09, .24, ground.g));
    float glint = pow(max(0., dot(n, normalize(sun + v))), 105.) * lit * ocean;
    vec3 warm = mix(vec3(1., .49, .2), vec3(1., .98, .92), smoothstep(0., .42, mu));
    vec3 diffuse = ground * (1.75 * pow(lit, .73) * warm + vec3(.044, .065, .105));
    diffuse *= 1. - .29 * cloud * smoothstep(0., .15, lit);
    vec3 emissions = max(night - vec3(.014, .024, .044), 0.) * vec3(1.25, .76, .42);
    emissions *= (1. - smoothstep(-.15, -.015, mu)) * (1. - .65 * cloud);
    vec3 water = glint * vec3(.77, .91, 1.) * (1. - cloud);
    vec3 terrain = diffuse + water;
    terrain = mix(terrain, terrain * .34 + vec3(.004,.012,.029), grade.y);
    vec2 axis = tile * vec2(24., 12.);
    vec2 cell = min(fract(axis), 1. - fract(axis)) / max(fwidth(axis), vec2(.0001));
    float grid = (1. - smoothstep(.2, 1.2, min(cell.x, cell.y))) * smoothstep(.12,.53,dot(n,v));
    float latitude = n.y - sweep.y;
    float beam = exp(-pow(latitude / .048, 2.)) + .27 * exp(-pow(latitude / .20, 2.));
    vec3 survey = vec3(.07,.23,.38) * grid * grade.z + vec3(.035,.14,.19) * beam * sweep.x;
    gl_FragColor = vec4(terrain + emissions * grade.x + survey, 1.);
    #include <colorspace_fragment>
  }
`,wt=`
  uniform sampler2D cloudMap;
  uniform vec3 sun;
  uniform vec4 grade;
  varying vec3 worldPoint;
  varying vec2 tile;
  void main() {
    float cloud = texture2D(cloudMap, tile).r;
    float mu = dot(normalize(worldPoint), sun);
    float light = pow(max(0., (mu + .045) / 1.045), .65);
    vec3 c = vec3(.008, .012, .020) + light * mix(vec3(.77, .39, .21), vec3(.87, .93, 1.), smoothstep(.0, .4, mu));
    c = mix(c, max(c, vec3(.52, .67, .86)), grade.y * .59);
    float opacity = smoothstep(mix(.17, .09, grade.y), .94, cloud) * grade.w;
    gl_FragColor = vec4(c, opacity);
    #include <colorspace_fragment>
  }
`,yt=`
  uniform vec3 sun;
  varying vec3 worldPoint;
  void main() {
    vec3 ray = normalize(worldPoint - cameraPosition);
    float b = dot(ray, cameraPosition), h = dot(cameraPosition, cameraPosition) - b * b;
    float shell = sqrt(max(0., 1.015 * 1.015 - h));
    float from = max(0., -b - shell), to = -b + shell;
    if (h < 1.) to = min(to, -b - sqrt(max(0., 1. - h)));
    if (to <= from) discard;
    float stepLength = (to - from) / float(SAMPLES);
    float phase = dot(ray, sun);
    vec3 scatter = vec3(0.);
    for (int j = 0; j < SAMPLES; ++j) {
      vec3 samplePoint = cameraPosition + ray * (from + (float(j) + .5) * stepLength);
      float r = length(samplePoint), mu = dot(samplePoint / r, sun);
      float horizon = -sqrt(max(0., 1. - 1. / (r * r)));
      float direct = smoothstep(horizon - .014, horizon + .009, mu);
      float depth = exp(-(r - 1.) / .00143);
      vec3 blue = vec3(.112, .38, 1.) * (.54 + .46 * phase * phase);
      vec3 dusk = vec3(1., .27, .052) * exp(-max(0., mu - horizon) * 28.) * .63;
      vec3 airglow = vec3(.028, .079, .16) * (.30 + .70 * smoothstep(-.67, -.05, mu));
      scatter += depth * (direct * (blue + dusk) + airglow);
    }
    scatter *= 15. * stepLength;
    gl_FragColor = vec4(1. - exp(-scatter), 1.);
    #include <colorspace_fragment>
  }
`;function xt(t,i,g){const l=new E(new lt(1,0,0)),C=new E(new $(1,0,0,.91)),z=new E(new et),h=new Q,c=new Q,B=new ot,s=new Set,D=[];let f=!1,u=3;function A(o,w=!0){const H=new nt(new Uint8Array([0,0,0,255]),1,1);H.needsUpdate=!0;const I=new E(H),j=B.load(`./orbital/${o}.webp`,O=>{if(f){O.dispose();return}I.value=O,u--,g()},void 0,()=>{f||(u--,s.add(o),g())});return j.wrapS=it,j.anisotropy=[2,4,8][i],w&&(j.colorSpace=rt),D.push(H,j),I}const V=A(i===2?"day":"day-2k"),_=A("night"),v=A("clouds",!1),p=[80,128,176][i],k=new at(1,p,p/2);h.add(new Y(k,new G({vertexShader:X,fragmentShader:vt,uniforms:{dayMap:V,nightMap:_,cloudMap:v,sun:l,grade:C,sweep:z}})));const L=new Y(k,new G({vertexShader:X,fragmentShader:wt,uniforms:{cloudMap:v,sun:l,grade:C},transparent:!0,depthWrite:!1}));L.scale.setScalar(1.00135),L.renderOrder=1,c.add(L);const R=new Y(k,new G({vertexShader:X,fragmentShader:yt,uniforms:{sun:l},defines:{SAMPLES:[7,12,19][i]},transparent:!0,depthWrite:!1,blending:st}));return R.scale.setScalar(1.015),R.renderOrder=4,t.add(h,c,R),{globe:h,cloudShell:c,sun:l.value,grade:C.value,sweep:z.value,get status(){return s.size?"error":u?"loading":"ready"},dispose(){f=!0;const o=[V.value,_.value,v.value];for(const w of D)o.includes(w)||w.dispose()}}}function Mt(){const t=pt(9106),i=[],g=[];for(let z=0;z<2600;z++){const h=t()*2-1,c=t()*Math.PI*2,B=Math.sqrt(1-h*h);i.push(30*B*Math.cos(c),30*h,30*B*Math.sin(c)),g.push(.23+.77*t()**3,t())}const l=new dt;l.setAttribute("position",new tt(i,3)),l.setAttribute("light",new tt(g,2));const C=new G({transparent:!0,depthWrite:!1,uniforms:{dpr:{value:1}},vertexShader:`attribute vec2 light; varying vec2 brightness; uniform float dpr;
      void main(){brightness = light; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        gl_PointSize = dpr * (1. + 2. * pow(light.x, 3.));}`,fragmentShader:`varying vec2 brightness;
      void main(){float r = length(gl_PointCoord - .5); float glow = 1. - smoothstep(.0, .5, r);
        gl_FragColor = vec4(mix(vec3(.53,.68,1.), vec3(1.,.86,.67), brightness.y), glow * brightness.x * .78);}`});return new mt(l,C)}const J={day:{heading:.69,latitude:.27,longitude:-.07,distance:3.22,sunAngle:.6,sunHeight:.64,lights:1.08,survey:0,grid:.08,clouds:.92},night:{heading:.12,latitude:.37,longitude:-.71,distance:3.14,sunAngle:-2.17,sunHeight:-.15,lights:3.55,survey:0,grid:.18,clouds:.61},cloud:{heading:.88,latitude:.31,longitude:.19,distance:3.08,sunAngle:1.22,sunHeight:.53,lights:.82,survey:.93,grid:.81,clouds:1}},St=Object.keys(J.day),F=1.68,bt=(t,i,g)=>t+(P.euclideanModulo(i-t+Math.PI,2*Math.PI)-Math.PI)*g,Z=t=>(1-Math.cos(Math.PI*t))/2;function Vt(t,i,g){const l=new ct,C=new W("#03060e"),z=new W("#040a14"),h=new W("#0b111b"),c=new ut(41,1,.04,64),B=ft(l,c,t),s=xt(l,g,()=>i.status(s.status)),D=Mt();D.material.uniforms.dpr.value=t.getPixelRatio(),l.add(D);let f=0,u=F,A="day",V=0,_=0,v=1,p=0,k=0,L=-1.12,R=-1.12;const o={...J.day},w={...o},H=gt({input:{run:({delta:e,atlasVisible:n})=>{const a=i.atlas;if(A!==a.layer&&(Object.assign(w,o),k=p,R=p>0?L:-1.12,A=a.layer,u=0),i.reduced)u=F,V=a.yaw,_=a.pitch,v=a.zoom;else{f+=e,n&&(u=Math.min(F,u+e));const r=a.dragging?24:7;V=P.damp(V,a.yaw,r,e),_=P.damp(_,a.pitch,r,e),v=P.damp(v,a.zoom,9,e)}}},choreography:{after:["input"],run:()=>{const e=u/F,n=J[A],a=Z(e);for(const d of St)o[d]=P.lerp(w[d],n[d],a);o.sunAngle=bt(w.sunAngle,n.sunAngle,Z(P.clamp((e-.05)/.79,0,1)));const r=e===1?0:Math.sin(Math.PI*e)**1.65;p=k*(1-a)+r*(1-k*.6),L=P.lerp(R,1.12,a)}}});function I(e,n,a,r){const d=e/n>1.12,y=Math.max(1,n/e);if(a){const m=i.reduced?0:1-Z(r),x=Math.max(2.18,(o.distance+.35*p+.55*m)*v*y),M=o.heading+.1*p+.15*m,S=o.latitude+.09*p;c.position.set(x*Math.cos(S)*Math.cos(M),x*Math.sin(S),x*Math.cos(S)*Math.sin(M)),s.sun.set(Math.cos(o.sunHeight)*Math.cos(o.sunAngle),Math.sin(o.sunHeight),Math.cos(o.sunHeight)*Math.sin(o.sunAngle)),s.globe.rotation.set(_,o.longitude+V+.23*m,0,"YXZ"),s.cloudShell.rotation.copy(s.globe.rotation),s.cloudShell.rotation.y+=f*(.004+.008*o.survey),s.cloudShell.scale.setScalar(1+o.survey*.005),s.grade.set(o.lights,o.survey,o.grid,o.clouds),s.sweep.set(p*.84,L),l.background=z,c.setViewOffset(e,n,0,0,e,n)}else{const m=d?3.37:Math.max(3.42,2.9*y);c.position.set(1.35,.64,2.88).setLength(m),s.sun.set(.98,.21,-.19).normalize(),s.globe.rotation.set(0,.17+f*.034,0,"YXZ"),s.cloudShell.rotation.copy(s.globe.rotation),s.cloudShell.rotation.y+=f*.002,s.cloudShell.scale.setScalar(1),s.grade.set(1,0,0,.91),s.sweep.set(0,0),l.background=C,c.setViewOffset(e,n,d?-e*.206:0,0,e,n)}c.lookAt(0,0,0)}const j=new $,O=new $,q=new et,K=new W;function N(e,n,a){if(e.width<1||e.height<1||e.bottom<=n.top||e.top>=n.bottom)return!1;const r=q.x/n.width,d=q.y/n.height,y=Math.round((e.left-n.left)*r),m=Math.round((n.bottom-e.bottom)*d),x=Math.round(e.width*r),M=Math.round(e.height*d),S=Math.max(0,y),b=Math.max(0,m),T=Math.min(q.x,y+x)-S,U=Math.min(q.y,m+M)-b;return T<=0||U<=0?!1:(I(e.width,e.height,a,P.smoothstep(U/M,.08,.86)),t.setViewport(y,m,x,M),t.setScissor(S,b,T,U),t.setScissorTest(!0),B.draw(),!0)}return i.status(s.status),{view:i,draw(e){if(document.hidden)return;const n=i.viewport?.getBoundingClientRect(),a=i.atlas.viewport?.getBoundingClientRect(),r=t.domElement.getBoundingClientRect();if(!r.width||!r.height)return;t.getSize(q);const d=!!(a&&a.top<r.bottom&&a.bottom>r.top);H({delta:Math.min(e,.05),atlasVisible:d}),t.getViewport(j),t.getScissor(O),t.getClearColor(K);const y=t.getScissorTest(),m=t.getClearAlpha(),x=t.getRenderTarget(),M=t.getActiveCubeFace(),S=t.getActiveMipmapLevel();try{if(t.setRenderTarget(null),t.setScissorTest(!1),t.setClearColor(h,1),t.clear(),n&&N(n,r,!1),a&&N(a,r,!0)&&i.atlas.viewport){const b=i.atlas.viewport,T=u<F?"moving":"settled";b.dataset.frame!==T&&(b.dataset.frame=T),T==="moving"?b.style.setProperty("--ob-sweep",String(u/F)):b.style.getPropertyValue("--ob-sweep")&&b.style.removeProperty("--ob-sweep")}}finally{t.setViewport(j),t.setScissor(O),t.setScissorTest(y),t.setRenderTarget(x,M,S),t.setClearColor(K,m)}},dispose(){ht(l),s.dispose()}}}export{Vt as createOrbitalPresentation};
