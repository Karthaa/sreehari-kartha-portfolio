"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const vertex = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
/** Layered noise, bent by a second layer, kept to the valley and cleared around the pointer. */
const fragment = `
precision highp float;
uniform vec2 r; uniform float t; uniform vec3 m; uniform float g;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+17.;a*=.5;}return v;}
void main(){
  vec2 u=gl_FragCoord.xy/r; float a=r.x/r.y;
  vec2 p=vec2(u.x*a*1.5,u.y*3.4);
  float q=fbm(p+vec2(t*.035,t*.01));
  float f=fbm(p+q*1.5+vec2(t*.06,-t*.012));
  float band=smoothstep(.1,.4,u.y)*(1.-smoothstep(.6,.9,u.y));
  float d=distance(vec2(u.x*a,u.y),vec2(m.x*a,m.y));
  float clear=1.-m.z*(1.-smoothstep(.04,.34,d));
  float k=smoothstep(.38,.82,f)*band*clear*.9;
  // As the camera flies in (g), the mist leaves the valley and fills the frame.
  float fill=smoothstep(1.-g*1.5,1.6-g*1.5,f+.35*(1.-u.y));
  k=max(k,fill);
  gl_FragColor=vec4(mix(vec3(.9,.945,.945),vec3(.863,.902,.902),g)*k,k);
}`;

/** Monsoon mist over the valley. Decorative: without WebGL or with reduced motion it is absent. */
export function Mist({ className = "", fog }: { className?: string; fog?: RefObject<{ v: number }> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const el = ref.current!;
      const host = el.closest("section")!;
      const gl = el.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
      if (!gl) return;
      const program = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        gl.attachShader(program, s);
      }
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const corner = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
      const at = (k: string) => gl.getUniformLocation(program, k);
      const [uR, uT, uM, uG] = [at("r"), at("t"), at("m"), at("g")];

      // Mist is soft, so a third of the resolution is plenty.
      const size = () => {
        el.width = Math.max(1, Math.round(el.clientWidth / 3));
        el.height = Math.max(1, Math.round(el.clientHeight / 3));
        gl.viewport(0, 0, el.width, el.height);
      };
      const ro = new ResizeObserver(size);
      ro.observe(el);

      const m = { x: 0.5, y: 0.5, z: 0 };
      const to = { x: 0.5, y: 0.5, z: 0 };
      const move = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        to.x = (e.clientX - b.left) / b.width;
        to.y = 1 - (e.clientY - b.top) / b.height;
        to.z = 1;
      };
      const leave = () => (to.z = 0);
      host.addEventListener("pointermove", move, { passive: true });
      host.addEventListener("pointerleave", leave);

      let on = true;
      const tick = (time: number, delta: number) => {
        if (!on || document.hidden) return;
        const k = 1 - Math.exp(-delta / 260);
        m.x += (to.x - m.x) * k;
        m.y += (to.y - m.y) * k;
        m.z += (to.z - m.z) * k;
        gl.uniform2f(uR, el.width, el.height);
        gl.uniform1f(uT, time + 40);
        gl.uniform3f(uM, m.x, m.y, m.z);
        gl.uniform1f(uG, fog?.current?.v ?? 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      gsap.ticker.add(tick);
      const st = ScrollTrigger.create({ trigger: host, start: "top bottom", end: "bottom top", onToggle: (s) => (on = s.isActive) });
      return () => {
        gsap.ticker.remove(tick);
        st.kill();
        ro.disconnect();
        host.removeEventListener("pointermove", move);
        host.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  }, [fog]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full motion-reduce:hidden ${className}`} />;
}
