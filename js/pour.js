/* pour.js: a steel tumbler, a davara and a metre of falling coffee, drawn live. Scrolling pulls the tumbler up; then you fall down with the coffee. */
(() => {
'use strict';
const { D, W, env, clamp, lerp, ease, map } = App, M = App.m4;
const NOISE = `float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}`;
/* the pink studio the steel reflects: soft boxes, black cards, and the colour of the page itself */
const ENV = `uniform vec3 uBg;float bx(float a,float l,float r,float s){return smoothstep(l-s,l+s,a)*(1.-smoothstep(r-s,r+s,a));}
vec3 env(vec3 d){float a=atan(d.x,-d.y),z=d.z;vec3 nb=mix(uBg,vec3(.93,.94,.97),.40);vec3 c=mix(uBg*uBg*.74,nb,smoothstep(-1.,-.02,z));c=mix(c,mix(nb,vec3(1.),.80),smoothstep(-.02,.42,z));
 c*=1.-.66*bx(a,-.56,-.44,.03)*bx(z,-.8,.8,.1);c*=1.-.74*bx(a,.98,1.18,.04)*bx(z,-.8,.86,.1);c*=1.-.55*bx(a,2.3,2.62,.06);c*=1.-.5*bx(a,-2.5,-2.2,.06);c*=1.-.30*bx(a,.16,.40,.10)*bx(z,-.7,.7,.2);
 c+=vec3(1.60,1.57,1.60)*bx(a,-1.36,-.66,.05)*bx(z,-.42,.96,.08);c+=vec3(1.40)*bx(a,.58,.84,.03)*bx(z,-.55,.92,.08);c+=vec3(.60)*bx(a,-.22,-.12,.02)*bx(z,-.6,.8,.1);c+=vec3(.9)*smoothstep(.80,.97,z);return c;}`;
const VS = `attribute vec3 aP,aN;attribute vec2 aT;uniform mat4 uM,uV;varying vec3 w,n;varying vec2 t;varying float z;void main(){vec4 p=uM*vec4(aP,1.);w=p.xyz;n=(uM*vec4(aN,0.)).xyz;t=aT;z=aP.z;gl_Position=uV*p;}`;
const STEEL = `varying vec3 w,n;varying vec2 t;varying float z;uniform vec3 uEye,uAx;uniform vec4 uIn;uniform float uWarm;${NOISE}${ENV}
void main(){vec3 N=normalize(n),V=normalize(uEye-w);if(dot(N,V)<0.)N=-N;float g=ns(vec2(t.y*240.,1.))*.65+ns(vec2(t.y*610.,4.))*.35;N=normalize(N+uAx*(g-.5)*.020);vec3 R=reflect(-V,N);vec3 c=env(R)*.46+env(normalize(R+uAx*.13))*.27+env(normalize(R-uAx*.13))*.27;float f=pow(1.-max(dot(N,V),0.),4.);c*=mix(vec3(.80,.81,.84),vec3(1.),f);
 float in1=step(uIn.x,t.y);float dp=smoothstep(uIn.y,uIn.z,z);c*=mix(1.,mix(.16,1.,dp*dp),in1);c+=in1*uWarm*vec3(.34,.15,.06)*(1.-dp);c=mix(c,c*c*(3.-2.*min(c,vec3(1.))),.22);gl_FragColor=vec4(min(c,vec3(1.)),1.);}`;
/* the stream: a rope of coffee that twists, thins as it speeds up, and starts to bead near the bottom */
const SV = `attribute vec2 aP;uniform mat4 uV;uniform vec3 uTop;uniform float uBot,uT,uR,uPush,uLean,uSpill,uSway;varying vec3 w,n;varying float d,a;
float th2(float x){float e=exp(2.*x);return (e-1.)/(e+1.);}
/* the stream swings from side to side down the metre, which leaves a clear bay beside each line of text */
float sway(float z,float q){float c=z/.193;return th2(2.4*cos(3.14159*(c-86.)/28.))/.984*smoothstep(9.,27.,c)*(1.-smoothstep(94.,108.,c))*smoothstep(.4,4.2,q)*uSway;}
vec3 at(float s,float th){float D=max(uTop.z-uBot,.01);float q=s*D;float r=uR/pow(1.+q*.42,.26);float ph=q*1.05-uT*3.4;float e=1.+.32*cos(2.*(th-ph))*exp(-q*.06);float bd=smoothstep(5.,18.,q);e*=1.+bd*.20*sin(q*2.9-uT*17.)*(.6+.4*sin(q*1.3+uT*2.));r*=e*smoothstep(0.,.03,s+.02)*uSpill;float x=uTop.x-uPush*(1.-exp(-q*1.6))+uLean*q*.05+sin(q*.7-uT*2.1)*.010*min(q,9.)*(.4+bd*.6)+sway(uTop.z-q,q);float y=uTop.y+cos(q*.9-uT*1.7)*.008*q;return vec3(x+cos(th)*r,y+sin(th)*r,uTop.z-q);}
void main(){float th=aP.x*6.28318;d=aP.y*max(uTop.z-uBot,0.);a=aP.x;vec3 p=at(aP.y,th),q=at(aP.y,th+.12),u=at(aP.y+.004,th);n=normalize(cross(q-p,p-u));w=p;gl_Position=uV*vec4(p,1.);}`;
const SF = `varying vec3 w,n;varying float d,a;uniform vec3 uEye;uniform float uT;${NOISE}${ENV}
void main(){vec3 N=normalize(n),V=normalize(uEye-w);if(dot(N,V)<0.)N=-N;float f=pow(1.-max(dot(N,V),0.),2.2);float s=ns(vec2(sin(a*6.28318)*1.6+3.,d*.9-uT*7.))*.65+ns(vec2(cos(a*6.28318)*2.4+9.,d*2.1-uT*12.))*.35;N=normalize(N+vec3((s-.5)*.34,0.,(s-.5)*.30));vec3 b=mix(vec3(.40,.185,.08),vec3(.74,.44,.24),f*.55+s*.42);vec3 c=b*(.66+.50*max(dot(N,normalize(vec3(-.6,-.6,.5))),0.));c+=env(reflect(-V,N))*(.07+.50*f);c+=vec3(1.,.93,.86)*pow(max(dot(N,normalize(vec3(-.55,-.80,.18))),0.),46.)*.85;gl_FragColor=vec4(min(c,vec3(1.)),1.);}`;
/* froth: bubbles of every size, brown where the coffee shows through */
const FV = `attribute vec2 aP;uniform mat4 uV,uM;uniform float uH,uR,uT;varying vec2 q;varying vec3 w;varying float e;${NOISE}void main(){float th=aP.x*6.28318,r=aP.y;e=r;q=vec2(cos(th),sin(th))*r;float z=uH*(1.-pow(r,6.))+(.5-ns(q*4.+uT*.2))*.10*uH*(1.-r*r);vec4 p=uM*vec4(q*uR,z,1.);w=p.xyz;gl_Position=uV*p;}`;
const FF = `varying vec2 q;varying vec3 w;varying float e;uniform float uT,uFr,uR;uniform vec3 uEye;${NOISE}
vec3 cell(vec2 p){vec2 i=floor(p),f=fract(p);float m=9.;vec2 o=vec2(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));vec2 r=g+vec2(h(i+g),h(i+g+7.3))*.86-f;float k=dot(r,r)/(.35+.65*h(i+g+3.1));if(k<m){m=k;o=r;}}return vec3(sqrt(m),o);}
void main(){vec2 p=q*uR;vec3 a=cell(p*13.+uT*.05),b=cell(p*29.+3.);float r1=smoothstep(.62,.40,a.x),r2=smoothstep(.62,.42,b.x);float sp1=smoothstep(.24,.08,length(a.yz+vec2(.13,-.16)*1.)),sp2=smoothstep(.20,.06,length(b.yz+vec2(.12,-.14)));float sw=ns(q*3.+vec2(uT*.06,0.)+ns(q*6.)*1.4);vec3 br=vec3(.36,.16,.07),mi=vec3(.93,.76,.58),wt=vec3(1.,.95,.90);vec3 c=mix(br,mi,smoothstep(.25,.75,sw)*uFr+uFr*.25);c=mix(c,wt,uFr*.35*smoothstep(.55,.9,sw));c*=.80+.26*r1*uFr+.12*r2*uFr;c+=(sp1*.40+sp2*.20)*uFr;c*=1.-.45*smoothstep(.86,1.,e);gl_FragColor=vec4(min(c,vec3(1.)),1.);}`;
/* drops thrown up where it lands */
const PV = `attribute vec4 aS;uniform mat4 uV;uniform float uT,uPx,uOn;uniform vec3 uO;varying float k;void main(){float l=fract(uT*(.9+aS.w*.7)+aS.x);float a=aS.y*6.283,v=.5+aS.z*1.3;vec3 p=uO+vec3(cos(a)*v*.55*l,sin(a)*v*.55*l,(1.9+aS.w*2.3)*l-4.6*l*l);k=step(p.z,uO.z-.35);gl_Position=uV*vec4(p,1.);gl_PointSize=uPx*(.028+.05*aS.z*aS.z)*uOn/gl_Position.w*(1.-l*.3);}`;
const PF = `varying float k;uniform vec3 uBg;void main(){vec2 p=gl_PointCoord*2.-1.;float d=dot(p,p);if(d>1.||k>.5)discard;float z=sqrt(1.-d);vec3 c=mix(vec3(.30,.13,.05),vec3(.66,.36,.18),z*.6+.2*(1.-p.y));c+=smoothstep(.22,.05,length(p-vec2(-.35,-.4)))*.9;gl_FragColor=vec4(min(c,vec3(1.)),1.);}`;
const DAV = [[0, .06], [.5, .06], [.52, 0], [.60, 0], [.63, .05], [.72, .16], [.80, .29], [.86, .42], [.91, .57], [.95, .72], [.985, .92], [1.03, .945], [1.10, .955], [1.135, .985], [1.12, 1.0], [1.02, .985], [.945, .94], [.905, .72], [.87, .56], [.82, .44], [.76, .30], [.68, .2], [.56, .1], [0, .09]];
const TUM = [[0, 0], [.5, 0], [.53, .03], [.545, .18], [.56, .35], [.59, .68], [.62, 1.0], [.645, 1.28], [.665, 1.52], [.70, 1.66], [.735, 1.685], [.775, 1.70], [.79, 1.725], [.77, 1.74], [.70, 1.72], [.655, 1.66], [.62, 1.5], [.60, 1.25], [.58, 1.0], [.55, .68], [.52, .36], [.49, .06], [0, .05]];
const tIn = (p, from) => { let L = [0]; for (let i = 1; i < p.length; i++) L[i] = L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L[from] / L[p.length - 1]; };
App.CM = 19.3 / 100;                                              /* one real centimetre, in the size this set is modelled at */
App.pour = (cv, o = {}) => {
  if (env.reduce) return null; const g = App.gl3(cv, { alpha: true, max: 2 }); if (!g) return null; const gl = g.gl; let S, St, Fr, Pt;
  try { S = g.prog(VS, STEEL); St = g.prog(SV, SF); Fr = g.prog(FV, FF); Pt = g.prog(PV, PF); } catch (e) { console.warn('Pour skipped:', e.message); g.kill(); return null; }
  const dav = App.lathe(g, DAV, 112), tum = App.lathe(g, TUM, 112), rope = App.grid(g, 22, 120), disc = App.grid(g, 72, 18), dIn = tIn(DAV, 15), uIn = tIn(TUM, 14), n = 70, sd = new Float32Array(n * 4).map(() => Math.random()), pts = g.mesh({ aS: [sd, 4] }, new Uint16Array([...Array(n).keys()]));
  let t = 0; const st = { bg: App.rgb(o.bg || '#F7A1BF'), lip: 2, tilt: 0, zc: 1.25, h: 6.2, el: .24, fill: 0, front: 1, spill: 0, cup: 1, froth: 0, tx: 0, lean: 0, shift: 0, sway: 0 };
  const api = {
    g, st, scale: () => cv.clientHeight / st.h,                   /* pixels to one unit at the middle of the scene */
    frame(dt) {
      if (g.dead) return; t += Math.min(dt, 60) / 1000; const w = cv.clientWidth, H = cv.clientHeight, a = w / Math.max(1, H), fov = .44, dist = st.h / 2 / Math.tan(fov / 2), el = st.el + App.tilt.y * .05, sx = App.tilt.x * .10, eye = [Math.sin(sx) * dist * Math.cos(el), -Math.cos(sx) * Math.cos(el) * dist, st.zc + Math.sin(el) * dist], P = M.persp(fov, a, .5, 80); P[8] = -st.shift; const V = M.mul(P, M.look(eye, [0, 0, st.zc]));
      g.begin(dt); gl.enable(gl.DEPTH_TEST); const bg = st.bg;
      /* davara, and what is in it */
      g.draw(S, dav, { uM: M.id(), uV: V, uEye: eye, uAx: [0, 0, 1], uIn: [dIn, .1, 1, 0], uWarm: clamp(st.fill * 2), uBg: bg });
      const lv = .11 + .72 * st.fill, rd = lv < .44 ? lerp(.56, .82, clamp((lv - .1) / .34)) : lerp(.82, .945, clamp((lv - .44) / .5)); if (st.fill > .004) g.draw(Fr, disc, { uM: M.move(0, 0, lv), uV: V, uR: rd * .995, uH: .02 + .34 * st.froth, uT: t, uFr: clamp(.12 + st.froth * 1.1), uEye: eye });
      /* tumbler: it turns about its lip, the way a hand does it */
      if (st.cup > .001) { const f = st.tilt, A = [-Math.sin(f), 0, Math.cos(f)], R = [-Math.cos(f), 0, -Math.sin(f)], up = clamp(f / 1.2), LX = 0, lipZ = st.lip, c = [lerp(0, LX - (A[0] * 1.72 + R[0] * .76), up) + st.tx, 0, lerp(st.lip - 1.72, lipZ - (A[2] * 1.72 + R[2] * .76), up)], m = M.mul(M.move(...c), M.rot('y', -f)); api.m = m;
        g.draw(S, tum, { uM: m, uV: V, uEye: eye, uAx: A, uIn: [uIn, .1, 1.62, 0], uWarm: 1, uBg: bg });
        const full = 1 - clamp(f / 1.25); if (full > .02) g.draw(Fr, disc, { uM: M.mul(m, M.move(0, 0, 1.30 + .22 * full)), uV: V, uR: .63, uH: .05, uT: t, uFr: 1, uEye: eye }); }
      /* the metre of coffee */
      if (st.spill > .01) { const bot = lerp(st.lip, lv, st.front); g.draw(St, rope, { uV: V, uTop: [st.tx * .4 - .02, 0, st.lip + .02], uBot: bot, uT: t, uR: .118 * (st.thick || 1), uPush: .10, uLean: App.tilt.x * .35 + st.lean, uSway: st.sway, uSpill: st.spill, uEye: eye, uBg: bg });
        if (st.front > .98) { const u = Pt.u; gl.useProgram(Pt.p); const b = pts.b.aS; gl.bindBuffer(gl.ARRAY_BUFFER, b.b); gl.enableVertexAttribArray(Pt.a.aS); gl.vertexAttribPointer(Pt.a.aS, 4, gl.FLOAT, false, 0, 0); gl.uniformMatrix4fv(u.uV.l, false, V); gl.uniform1f(u.uT.l, t); gl.uniform1f(u.uPx.l, cv.height * 2.1); gl.uniform1f(u.uOn.l, st.spill); gl.uniform3fv(u.uO.l, [st.tx * .4 - .12, 0, lv + .05]); if (u.uBg) gl.uniform3fv(u.uBg.l, bg); gl.drawArrays(gl.POINTS, 0, n); gl.disableVertexAttribArray(Pt.a.aS); } }
    }
  };
  App.off?.push(() => g.kill()); return api;
};
/* the whole move, from 0 to 1 */
App.pourAt = (st, p, tall) => {
  const cm = App.CM, up = ease(.05, .19, p), climb = map(p, .19, .37), cl = climb * climb * (3 - 2 * climb), fall = map(p, .44, .82), fl = fall < .5 ? 2 * fall * fall : 1 - Math.pow(-2 * fall + 2, 2) / 2, top = 100 * cm, v0 = tall ? 6.6 : 4.9, vs = tall ? 8.2 : 6.0, L1 = tall ? 4.9 : 3.9;
  st.h = lerp(lerp(v0, vs, up), v0 * .98, ease(.80, .95, p)); st.tilt = 1.86 * ease(.07, .19, p) - 1.86 * 0; st.lip = lerp(lerp(1.86, L1, up), top + .95, cl); st.spill = ease(.145, .18, p); st.front = map(p, .15, .205);
  const base = lerp(tall ? .46 : 1.52, tall ? 2.55 : 1.95, up), high = top - (tall ? 2.5 : 1.7); st.zc = lerp(lerp(base, high, cl), tall ? 1.75 : 1.1, fl); st.el = lerp(.25, .13, up) + .17 * ease(.70, .92, p); st.fill = .16 * ease(.19, .3, p) + .84 * ease(.62, .96, p); st.froth = .15 * ease(.2, .3, p) + .85 * ease(.74, 1, p); st.cup = 1; st.sway = (tall ? 1.02 : 1.7); st.cm = clamp((st.zc - (tall ? 1.75 : 1.1)) / (high - (tall ? 1.75 : 1.1))) * 100; return st;
};
})();
