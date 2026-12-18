"use client";

// components/galaxy/SpaceScene.tsx
// A real-time 3D space scene for the /galaxy page hero, written from scratch in
// WebGL2 (one fragment shader, no libraries, no images, no third-party assets).
//
// What is in it:
//   - deep space: three layers of stars at different depths, a teal/violet
//     nebula and a dusty galactic band
//   - a central sun ("DPDP Act") with granulation, limb darkening, corona and bloom
//   - the topic planets as true 3D spheres lit by that sun: day and night sides,
//     city lights on the night side of the Earth-like world, drifting clouds,
//     ocean glints, gas-giant bands and storms, glowing lava cracks, craters,
//     atmospheres that glow at the rim and scatter light round the edge,
//     Saturn-style rings with the planet's shadow, and a small blue star
//   - the camera drifts slowly round the system and leans toward the mouse
//   - clicking a planet flies the camera there at warp speed (stars stretch into
//     streaks), stops in close orbit, then opens the topic page
//
// Every planet also has a real HTML link on top of it (crawlable, keyboard
// reachable). If WebGL2 is missing, or the visitor asks for reduced motion,
// the `fallback` is shown instead. Rendering resolution adapts to the device's
// speed, and the loop stops when the scene is off screen or the tab is hidden.

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

export type BodyType = "earth" | "gas" | "verdant" | "ringed" | "lava" | "ice" | "moon" | "star";
const TYPE_ID: Record<BodyType, number> = { earth: 0, gas: 1, verdant: 2, ringed: 3, lava: 4, ice: 5, moon: 6, star: 7 };
const ATM: Record<BodyType, [number, number, number]> = {
  earth: [0.35, 0.6, 1.0],
  gas: [1.0, 0.8, 0.6],
  verdant: [0.35, 1.0, 0.85],
  ringed: [1.0, 0.88, 0.6],
  lava: [1.0, 0.35, 0.1],
  ice: [0.4, 0.65, 1.0],
  moon: [0.75, 0.6, 1.0],
  star: [0.6, 0.8, 1.0],
};

export interface SceneBody {
  id: string;
  name: string;
  path: string;
  type: BodyType;
  radius: number; // world units (sun radius is 1.4)
  orbit: number; // distance from the sun
  speed: number; // radians per second along the orbit
  phase: number; // start angle
  incl?: number; // orbit tilt, radians
  tilt?: number; // axial tilt, radians
}

const VERT = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 fragColor;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uCamPos;
uniform mat3 uCamRot;
uniform float uFov;
uniform float uWarp;
uniform vec4 uPl[8];
uniform vec4 uInfo[8];   // type, spin, tilt, -
uniform vec3 uAtm[8];
uniform int uCount;
const vec3 SUN = vec3(0.);
const float SUNR = 1.4;

float h13(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
vec3 h33(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx); }
float vn(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm(vec3 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.02+vec3(1.7,9.2,4.1); a*=.5; } return s; }
float fbm3(vec3 p){ float s=0., a=.5; for(int i=0;i<3;i++){ s+=a*vn(p); p=p*2.03+vec3(3.1,1.7,7.3); a*=.5; } return s; }

mat3 rotY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rotZ(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }

vec3 stars(vec3 rd, float scale, float dens){
  vec3 p=rd*scale; vec3 id=floor(p); vec3 f=fract(p)-.5; vec3 h=h33(id);
  if(h.x>dens) return vec3(0.);
  vec3 c=(h33(id+7.)-.5)*.6; float d=length(f-c);
  float b=smoothstep(.05+.07*h.y,0.,d);
  vec3 col=mix(vec3(.65,.78,1.),vec3(1.,.82,.62),h.z);
  float tw=.7+.3*sin(uTime*(1.5+h.y*4.)+h.z*30.);
  return col*b*tw*(.5+1.5*h.y*h.y);
}
vec3 starfield(vec3 rd){
  return stars(rd,90.,.12)+stars(rd,190.,.10)*.8+stars(rd,420.,.10)*.55;
}
vec3 sky(vec3 rd, vec3 fwd){
  vec3 col=vec3(0.);
  if(uWarp>.01){
    // warp: stars stretched into streaks running out from the direction of travel
    for(int k=0;k<8;k++){
      float o=float(k)*.012*uWarp;
      col+=starfield(normalize(rd+(rd-fwd*dot(rd,fwd))*-o))*(1.-float(k)/8.);
    }
    col*=.45+uWarp;
  } else col=starfield(rd);
  float band=exp(-abs(dot(rd,normalize(vec3(.25,1.,.35))))*3.5);
  float n=fbm3(rd*2.3+vec3(0.,0.,uTime*.004));
  float n2=fbm3(rd*5.1+4.);
  vec3 neb=mix(vec3(.01,.11,.1),vec3(.13,.04,.19),smoothstep(.35,.72,n2));
  col+=neb*pow(n,2.)*1.6*(.25+band);
  col+=vec3(.06,.09,.1)*band*smoothstep(.35,.75,fbm3(rd*9.))*.9;
  col+=vec3(.0,.015,.02);
  return col;
}

float iSph(vec3 ro, vec3 rd, vec4 s){ vec3 oc=ro-s.xyz; float b=dot(oc,rd); float c=dot(oc,oc)-s.w*s.w; float h=b*b-c; if(h<0.) return -1.; return -b-sqrt(h); }

vec3 surface(int ty, vec3 n, vec3 N, vec3 L, vec3 rd, out float emis, out vec3 emisCol){
  emis=0.; emisCol=vec3(0.);
  float dl=dot(N,L);
  float diff=smoothstep(-.08,1.,dl);
  vec3 base; float spec=0.; float cloud=0.; float lights=0.;
  if(ty==0 || ty==2){
    float e=fbm(n*2.3);
    float land=smoothstep(.5,.53,e);
    vec3 ocean = ty==0 ? mix(vec3(.004,.02,.09),vec3(.02,.1,.25),smoothstep(.3,.5,e)) : mix(vec3(.0,.06,.07),vec3(.02,.2,.2),smoothstep(.3,.5,e));
    vec3 ground = ty==0 ? mix(vec3(.07,.18,.05),vec3(.32,.26,.14),smoothstep(.55,.72,e)) : mix(vec3(.05,.22,.12),vec3(.3,.45,.25),smoothstep(.55,.72,e));
    float ice=smoothstep(.8,.88,abs(n.y)+.06*vn(n*7.));
    base=mix(mix(ocean,ground,land),vec3(.85,.9,.95),ice);
    spec=(1.-land)*(1.-ice);
    cloud=smoothstep(.52,.75,fbm(n*3.1+vec3(uTime*.012,0.,uTime*.006)));
    if(ty==0) lights=land*(1.-ice)*step(.78,vn(n*90.))*smoothstep(.45,.6,fbm3(n*5.));
  } else if(ty==1){
    float w=fbm3(n*vec3(1.4,5.5,1.4))*1.8;
    float b=sin(n.y*13.+w*2.6);
    base=mix(vec3(.42,.25,.14),vec3(.9,.8,.62),.5+.5*b);
    base*=.82+.35*fbm3(n*vec3(5.,20.,5.));
    float d=length((n-normalize(vec3(.55,-.32,.77)))*vec3(1.,2.3,1.));
    base=mix(base,vec3(.65,.22,.12),smoothstep(.24,.12,d));
  } else if(ty==3){
    float w=fbm3(n*vec3(1.2,4.,1.2));
    base=mix(vec3(.6,.5,.32),vec3(.92,.84,.62),.5+.5*sin(n.y*17.+w*1.5));
  } else if(ty==4){
    base=mix(vec3(.03,.02,.018),vec3(.14,.09,.07),fbm(n*3.));
    float r=abs(fbm(n*4.2)-.5);
    float crack=smoothstep(.055,0.,r);
    float pulse=.75+.25*sin(uTime*2.+fbm3(n*7.)*6.);
    emis=crack*pulse; emisCol=vec3(1.,.32,.04)*3.*emis + vec3(1.,.8,.3)*pow(crack,6.)*2.;
  } else if(ty==5){
    float w=fbm3(n*vec3(1.6,4.,1.6))*1.5;
    base=mix(vec3(.04,.12,.38),vec3(.22,.45,.85),.5+.5*sin(n.y*6.+w*2.));
    base=mix(base,vec3(.85,.92,1.),smoothstep(.62,.8,fbm3(n*vec3(3.,12.,3.)))*smoothstep(.3,.05,abs(n.y+.3)));
    spec=.2;
  } else if(ty==6){
    float c=fbm(n*3.5);
    float cr=0.;
    for(int k=0;k<2;k++){ vec3 q=n*(5.+float(k)*6.); vec3 id=floor(q); vec3 f=fract(q)-.5; vec3 hh=h33(id); float d=length(f-(hh-.5)*.5); float rr=.12+.18*hh.x; cr+=smoothstep(rr,rr*.7,d)*-.25+smoothstep(rr*.9,rr*1.1,d)*smoothstep(rr*1.4,rr*1.1,d)*.2; }
    base=mix(vec3(.2,.16,.3),vec3(.55,.5,.68),c)*(1.+cr);
  } else {
    float g=fbm(n*6.+uTime*.05);
    emisCol=mix(vec3(.4,.6,1.),vec3(.9,.96,1.),g)*3.2*(.6+.4*pow(max(dot(N,-rd),0.),.5));
    emis=1.;
    return vec3(0.);
  }
  vec3 lit=base*(.012+1.15*diff);
  vec3 H=normalize(L-rd);
  lit+=vec3(1.,.95,.85)*spec*pow(max(dot(N,H),0.),70.)*diff*1.2;
  lit=mix(lit,vec3(1.)*(.012+1.05*diff),cloud*.92);
  lit+=vec3(1.,.72,.35)*lights*(1.-smoothstep(-.15,.1,dl))*.9;
  return lit;
}

void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  vec3 rd=normalize(uCamRot*vec3(uv*uFov*2.,-1.));
  vec3 fwd=normalize(uCamRot*vec3(0.,0.,-1.));
  vec3 ro=uCamPos;
  vec3 col=sky(rd,fwd);

  float tBest=1e9; int hit=-1;
  for(int i=0;i<8;i++){ if(i>=uCount) break; float t=iSph(ro,rd,uPl[i]); if(t>0. && t<tBest){ tBest=t; hit=i; } }
  float tSun=iSph(ro,rd,vec4(SUN,SUNR));

  // sun glow (bloom) for every ray
  vec3 toS=SUN-ro; float ts=dot(toS,rd);
  float dS=length(toS-rd*ts);
  if(ts>0.){
    float g=exp(-(dS-SUNR)/(SUNR*.5));
    float rays=.6+.4*fbm3(vec3(atan(uv.y-0.,uv.x)*3.,uTime*.08,0.));
    col+=vec3(1.,.62,.25)*g*.9*rays + vec3(1.,.8,.55)*.06/(pow(max(dS-SUNR*.6,.05),1.6)+.02)*.08;
  }

  // planets behind the sun are hidden by it
  if(tSun>0. && tSun<tBest){
    vec3 P=ro+rd*tSun; vec3 N=normalize(P-SUN);
    float gr=fbm(N*7.+uTime*.03);
    float limb=pow(max(dot(N,-rd),0.),.45);
    col=mix(vec3(1.,.45,.1),vec3(1.,.93,.75),gr)*(1.2+2.2*limb);
    hit=-1; tBest=tSun;
  }

  // atmosphere halos of planets the ray passes close to
  for(int i=0;i<8;i++){
    if(i>=uCount) break;
    vec4 s=uPl[i]; vec3 oc=s.xyz-ro; float tc=dot(oc,rd);
    if(tc<0. || tc>tBest+s.w) continue;
    float d=length(oc-rd*tc);
    if(d>s.w*1.6 || (i==hit)) continue;
    vec3 cp=ro+rd*tc; vec3 L=normalize(SUN-s.xyz);
    float lf=smoothstep(-.5,.6,dot(normalize(cp-s.xyz),L));
    float h=exp(-max(d-s.w,0.)/(s.w*.09))*step(s.w*.999,d);
    int ty=int(uInfo[i].x);
    if(ty==7) { h=exp(-max(d-s.w,0.)/(s.w*.5)); lf=1.; }
    col+=uAtm[i]*h*(.15+lf)*1.1;
  }

  if(hit>=0){
    vec4 s=uPl[hit]; vec3 P=ro+rd*tBest; vec3 N=normalize(P-s.xyz);
    vec3 L=normalize(SUN-P);
    int ty=int(uInfo[hit].x);
    vec3 n=rotY(uInfo[hit].y)*rotZ(-uInfo[hit].z)*N;
    float em; vec3 emc;
    vec3 c=surface(ty,n,N,L,rd,em,emc);
    // shadow from other planets (eclipses)
    c+=emc;
    float fres=pow(1.-max(dot(N,-rd),0.),2.6);
    float dl=dot(N,L);
    vec3 atm=uAtm[hit];
    vec3 sunset=mix(atm,vec3(1.,.45,.2),smoothstep(.35,0.,abs(dl))*.6);
    if(ty!=7) c+=sunset*fres*smoothstep(-.35,.5,dl)*1.6;
    col=c;
  }

  // rings round the ringed planet
  for(int i=0;i<8;i++){
    if(i>=uCount) break;
    if(int(uInfo[i].x)!=3) continue;
    vec4 s=uPl[i];
    vec3 rn=normalize(rotZ(uInfo[i].z)*vec3(0.,1.,0.));
    float den=dot(rd,rn); if(abs(den)<1e-4) continue;
    float t=dot(s.xyz-ro,rn)/den;
    if(t<0. || t>tBest) continue;
    vec3 P=ro+rd*t; float r=length(P-s.xyz)/s.w;
    if(r<1.35 || r>2.35) continue;
    float a=smoothstep(1.35,1.42,r)*smoothstep(2.35,2.25,r)*(.45+.55*vn(vec3(r*55.,0.,0.)))*(1.-.7*smoothstep(1.86,1.9,r)*smoothstep(1.98,1.94,r));
    vec3 L=normalize(SUN-P);
    float sh=iSph(P,L,s)>0. ? .12 : 1.;
    vec3 rc=vec3(.86,.76,.56)*(.08+.95*sh*(.35+.65*abs(dot(rn,L))));
    col=mix(col,rc,a*.85);
  }

  // filmic tone map, warp vignette
  col*=1.05;
  col=col/(1.+col*.85);
  col=pow(col,vec3(.4545));
  float vig=1.-dot(uv,uv)*(.25+.35*uWarp);
  col*=vig;
  fragColor=vec4(col,1.);
}`;

interface Props {
  bodies: SceneBody[];
  /** shown when WebGL2 is not available or motion is reduced */
  fallback?: ReactNode;
  className?: string;
  /** called when a flight starts (e.g. to fade the hero text) */
  onTravelStart?: () => void;
  /** called once the first frame is on screen (to fade the scene in over a poster) */
  onReady?: () => void;
  /** called when the device cannot run the scene smoothly (or has no WebGL2) */
  onGiveUp?: () => void;
}

type V3 = [number, number, number];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => mul(a, 1 / Math.hypot(a[0], a[1], a[2]));
const lerp3 = (a: V3, b: V3, t: number): V3 => add(a, mul(sub(b, a), t));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function SpaceScene({ bodies, fallback, className = "", onTravelStart, onReady, onGiveUp }: Props) {
  const router = useRouter();
  const routerRef = useRef(router);
  routerRef.current = router;
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const fadeRef = useRef<HTMLDivElement>(null);
  const flyTo = useRef<(i: number) => void>(() => {});
  const [mode, setMode] = useState<"pending" | "gl" | "fallback">("pending");
  const [travelling, setTravelling] = useState<string | null>(null);
  const travelCb = useRef(onTravelStart);
  travelCb.current = onTravelStart;
  const readyCb = useRef(onReady);
  readyCb.current = onReady;
  const giveUpCb = useRef(onGiveUp);
  giveUpCb.current = onGiveUp;

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMode("fallback");
      giveUpCb.current?.();
      return;
    }
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "high-performance" });
    if (!gl) {
      setMode("fallback");
      giveUpCb.current?.();
      return;
    }
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) || "shader");
      return sh;
    };
    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) || "link");
    } catch (err) {
      console.warn("SpaceScene: falling back", err);
      setMode("fallback");
      giveUpCb.current?.();
      return;
    }
    setMode("gl");
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = U("uRes"), uTime = U("uTime"), uCamPos = U("uCamPos"), uCamRot = U("uCamRot"), uFov = U("uFov"), uWarp = U("uWarp");
    const uPl = U("uPl"), uInfo = U("uInfo"), uAtm = U("uAtm"), uCount = U("uCount");

    const n = Math.min(8, bodies.length);
    gl.uniform1i(uCount, n);
    const atm = new Float32Array(24);
    bodies.slice(0, n).forEach((b, i) => atm.set(ATM[b.type], i * 3));
    gl.uniform3fv(uAtm, atm);

    // ---- resolution that adapts to the device ----
    // (rendered below screen resolution and scaled up: the scene is soft anyway,
    // and this keeps the graphics card work small)
    let scale = 0.6;
    const MIN_SCALE = 0.4;
    let W = 0, H = 0;
    const resize = () => {
      W = box.clientWidth;
      H = box.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(2, Math.round(W * dpr * scale));
      canvas.height = Math.max(2, Math.round(H * dpr * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    // ---- camera state ----
    const pl = new Float32Array(32);
    const info = new Float32Array(32);
    let orbitTime = 0; // planets move only while not travelling
    let camAngle = 0.6;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const idleCam = (): { pos: V3; look: V3 } => {
      const a = camAngle + mouse.x * 0.25;
      const dist = W < 700 ? 50 : 28;
      // look above the sun so the system sits in the lower part of the hero, under the heading
      return { pos: [Math.sin(a) * dist, (W < 700 ? 22 : 13) - mouse.y * 3, Math.cos(a) * dist], look: [0, (W < 700 ? 16 : 6.4) - mouse.y * 1.2, 0] };
    };
    let cam = idleCam();
    let fov = W < 700 ? 0.62 : 0.5;
    let warp = 0;
    let flight: null | { i: number; t0: number; from: { pos: V3; look: V3 }; fov0: number } = null;
    let arrived = false;

    const bodyPos = (b: SceneBody, t: number): V3 => {
      const a = b.phase + t * b.speed;
      const inc = b.incl ?? 0.05;
      return [Math.cos(a) * b.orbit, Math.sin(a) * b.orbit * Math.sin(inc), Math.sin(a) * b.orbit];
    };

    flyTo.current = (i: number) => {
      if (flight) return;
      flight = { i, t0: performance.now(), from: { pos: [...cam.pos] as V3, look: [...cam.look] as V3 }, fov0: fov };
      routerRef.current.prefetch(bodies[i].path);
      setTravelling(bodies[i].name);
      travelCb.current?.();
    };

    const basis = (pos: V3, look: V3) => {
      const f = norm(sub(look, pos));
      const r = norm(cross(f, [0, 1, 0]));
      const u = cross(r, f);
      return { f, r, u };
    };

    let raf = 0;
    let last = performance.now();
    let visible = true;
    let slowFrames = 0;
    let drawn = 0;
    let gaveUp = false;
    const FLIGHT = 1500; // short flight: the topic page opens quickly
    const FRAME_MS = 1000 / 30; // 30 fps is smooth for a slow drift and halves the work

    const frame = (now: number) => {
      raf = visible && !document.hidden && !gaveUp ? requestAnimationFrame(frame) : 0;
      if (now - last < FRAME_MS - 2 && !flight) return; // frame cap (full speed only while flying)
      const gap = now - last;
      const dt = Math.min(gap / 1000, 0.06);
      // lower the resolution if the device struggles; if it still struggles, stop
      if (drawn > 3 && gap > 55) {
        if (++slowFrames > 12) {
          slowFrames = 0;
          if (scale > MIN_SCALE) {
            scale = Math.max(MIN_SCALE, scale - 0.1);
            resize();
          } else if (!flight) {
            gaveUp = true;
            cancelAnimationFrame(raf);
            raf = 0;
            giveUpCb.current?.();
            return;
          }
        }
      } else slowFrames = Math.max(0, slowFrames - 1);
      last = now;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      if (!flight) {
        orbitTime += dt;
        camAngle += dt * 0.025;
        cam = idleCam();
      }
      const positions: V3[] = bodies.slice(0, n).map((b) => bodyPos(b, orbitTime));

      if (flight) {
        const b = bodies[flight.i];
        const P = positions[flight.i];
        const k = Math.min(1, (now - flight.t0) / FLIGHT);
        const e = easeInOut(k);
        // end point: close to the planet, on its sunlit side, a little above
        const toCam = norm(sub(flight.from.pos, P));
        const toSun = norm(mul(P, -1));
        const dir = norm(add(add(mul(toCam, 0.55), mul(toSun, 0.45)), [0, 0.28, 0]));
        const end = add(P, mul(dir, b.radius * 3.4));
        // curved path: bow out sideways mid-flight
        const mid = add(lerp3(flight.from.pos, end, 0.5), mul(norm(cross(sub(end, flight.from.pos), [0, 1, 0])), 2.5));
        const a1 = lerp3(flight.from.pos, mid, e), a2 = lerp3(mid, end, e);
        cam = { pos: lerp3(a1, a2, e), look: lerp3(flight.from.look, P, Math.min(1, e * 1.4)) };
        warp = Math.pow(Math.sin(Math.PI * Math.min(1, k * 1.05)), 1.4);
        fov = flight.fov0 + Math.sin(Math.PI * k) * 0.28 - e * 0.05;
        if (k >= 1 && !arrived) {
          arrived = true;
          if (fadeRef.current) fadeRef.current.style.opacity = "1";
          setTimeout(() => routerRef.current.push(b.path), 180);
        }
      } else {
        warp *= 0.9;
      }

      const { f, r, u } = basis(cam.pos, cam.look);
      // uCamRot = [right, up, -forward] as columns
      gl.uniformMatrix3fv(uCamRot, false, new Float32Array([...r, ...u, ...mul(f, -1)]));
      gl.uniform3f(uCamPos, cam.pos[0], cam.pos[1], cam.pos[2]);
      gl.uniform1f(uFov, fov);
      gl.uniform1f(uWarp, warp);
      gl.uniform1f(uTime, now / 1000);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      bodies.slice(0, n).forEach((b, i) => {
        const p = positions[i];
        pl.set([p[0], p[1], p[2], b.radius], i * 4);
        info.set([TYPE_ID[b.type], (now / 1000) * (b.type === "gas" || b.type === "ringed" ? 0.35 : 0.18) + i, b.tilt ?? 0.3, 0], i * 4);
      });
      gl.uniform4fv(uPl, pl);
      gl.uniform4fv(uInfo, info);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      // place the HTML links over the planets
      const halfH = H / 2;
      positions.forEach((p, i) => {
        const el = labelRefs.current[i];
        if (!el) return;
        const v = sub(p, cam.pos);
        const z = dot(v, f);
        if (z <= 0.5 || flight) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }
        // same projection as the shader: screen offset = (x / z) / (2 * fov) * height
        const sx = W / 2 + (dot(v, r) / z / (fov * 2)) * H;
        const sy = halfH - (dot(v, u) / z / (fov * 2)) * H;
        const rad = Math.max(18, (bodies[i].radius / z / (fov * 2)) * H);
        // hidden behind the sun?
        const vs = mul(cam.pos, -1);
        const behindSun = dot(vs, vs) < dot(v, v) && (() => {
          const zs = dot(vs, f);
          if (zs <= 0) return false;
          const ssx = (dot(vs, r) / zs / (fov * 2)) * H, ssy = (dot(vs, u) / zs / (fov * 2)) * H;
          const px = (dot(v, r) / z / (fov * 2)) * H, py = (dot(v, u) / z / (fov * 2)) * H;
          return Math.hypot(px - ssx, py - ssy) < (1.4 / zs / (fov * 2)) * H;
        })();
        el.style.opacity = behindSun ? "0" : "1";
        el.style.pointerEvents = behindSun ? "none" : "auto";
        el.style.transform = `translate(${(sx - rad).toFixed(1)}px, ${(sy - rad).toFixed(1)}px)`;
        el.style.width = el.style.height = `${(rad * 2).toFixed(1)}px`;
        el.style.zIndex = String(1000 - Math.round(z * 10));
        // keep the name label inside the screen on the left and right edges
        const label = el.firstElementChild as HTMLElement | null;
        if (label) {
          const half = label.offsetWidth / 2;
          const shift = Math.min(0, W - 6 - (sx + half)) + Math.max(0, 6 - (sx - half));
          label.style.marginLeft = `${shift.toFixed(0)}px`;
        }
      });

      if (++drawn === 2) readyCb.current?.();
    };
    const start = () => {
      if (raf || gaveUp) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(box);
    const onVis = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVis);
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rr = box.getBoundingClientRect();
      mouse.tx = (e.clientX - rr.left) / rr.width - 0.5;
      mouse.ty = (e.clientY - rr.top) / rr.height - 0.5;
    };
    window.addEventListener("pointermove", onMove);
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        flight = null;
        arrived = false;
        setTravelling(null);
        if (fadeRef.current) fadeRef.current.style.opacity = "0";
      }
    };
    window.addEventListener("pageshow", onShow);
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pageshow", onShow);
    };
    // the scene is built once; bodies are fixed for the page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (mode === "fallback") return <>{fallback}</>;

  return (
    <div ref={boxRef} className={`relative h-full w-full overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      {/* real links over each planet */}
      {bodies.slice(0, 8).map((b, i) => (
        <Link
          key={b.id}
          href={b.path}
          ref={(el) => {
            labelRefs.current[i] = el;
          }}
          aria-label={b.name}
          title={b.name}
          onClick={(e) => {
            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            flyTo.current(i);
          }}
          className="group absolute left-0 top-0 rounded-full opacity-0 outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          style={{ width: 0, height: 0 }}
        >
          <span
            className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] text-white/85 transition-colors group-hover:border-cyan-300/70 group-hover:text-white group-focus-visible:border-cyan-300/70 sm:text-xs"
          >
            {b.name}
          </span>
        </Link>
      ))}
      {travelling && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[10%] z-[1100] text-center">
          <p className="inline-block rounded-full border border-white/15 bg-black/50 px-4 py-2 text-sm text-white/90 backdrop-blur-sm">
            Travelling to <span className="font-semibold text-cyan-200">{travelling}</span>…
          </p>
        </div>
      )}
      <div ref={fadeRef} className="pointer-events-none absolute inset-0 z-[1200] bg-[#03100d] opacity-0 transition-opacity duration-200" />
    </div>
  );
}
