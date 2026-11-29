"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { projects } from "./portfolio-data";
import "./hero.css";

// One entry per product: "Truthly" and "Truthly App" would otherwise both show as "Truthly".
const railProjects = projects
  .map((p) => ({ slug: p.slug, label: p.name.replace(/ App$/, "") }))
  .filter((p, i, all) => all.findIndex((q) => q.label === p.label) === i);

const chapters = [
  {
    start: "From idea",
    end: "to product.",
    description:
      "I turn business requirements into fast, production-ready web and mobile applications.",
  },
  {
    start: "Built for",
    end: "the web.",
    description:
      "React and Next.js power my e-commerce storefronts, booking platforms and dashboards.",
  },
  {
    start: "Made for",
    end: "mobile.",
    description:
      "I build cross-platform apps with React Native, from location-based matching to real-time service booking.",
  },
  {
    start: "Engineering",
    end: "in practice.",
    description:
      "Explore the products I’ve built for businesses and their customers.",
  },
];

const chapterWindows = [
  [0.14, 0.23, 0.32, 0.4],
  [0.38, 0.46, 0.56, 0.64],
  [0.62, 0.7, 0.79, 0.86],
  [0.84, 0.91, 1, 1],
];

function smooth(value: number, from: number, to: number) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

const vertexSource = `
attribute vec3 point, normal;
uniform vec2 angle;
varying vec3 surface, direction;
void main() {
  float a = angle.x, b = angle.y;
  mat3 yaw = mat3(cos(a),0.,-sin(a),0.,1.,0.,sin(a),0.,cos(a));
  mat3 pitch = mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b));
  mat3 orientation = pitch * yaw;
  vec3 p = orientation * point;
  surface = orientation * normal;
  direction = vec3(p.xy,p.z - 5.);
  float distance = 5. - p.z;
  gl_Position = vec4(2.9*p.x,2.9*p.y,-p.z,distance);
}`;
const fragmentSource = `
precision mediump float;
varying vec3 surface, direction;
void main() {
  vec3 r = reflect(normalize(direction),normalize(surface));
  float upper = smoothstep(-.13,.52,r.y);
  vec3 metal = mix(vec3(.012,.028,.055),vec3(.48,.59,.72),upper);
  float box = smoothstep(.65,.81,dot(r,normalize(vec3(-.7,.4,.8))));
  float strip = 1. - smoothstep(.035,.16,abs(r.y + .27*r.x - .14));
  float rim = pow(1. - abs(dot(normalize(direction),normalize(surface))),3.);
  gl_FragColor = vec4(metal + vec3(.68,.77,.87)*box + vec3(.86,.90,.98)*strip + rim*vec3(.24,.48,.64),1.);
}`;

async function mountMonogram(canvas: HTMLCanvasElement, signal: AbortSignal) {
  const response = await fetch("/hero/initials.bin", { signal });
  if (!response.ok) return;
  const geometry = new Float32Array(await response.arrayBuffer());
  if (signal.aborted) return;
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  const shaders: WebGLShader[] = [];
  const buffer = gl.createBuffer();
  const dispose = () => {
    gl.deleteBuffer(buffer);
    shaders.forEach((shader) => gl.deleteShader(shader));
    gl.deleteProgram(program);
  };
  signal.addEventListener("abort", dispose, { once: true });
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return;
    shaders.push(shader);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, geometry, gl.STATIC_DRAW);
  for (const [name, offset] of [
    ["point", 0],
    ["normal", 12],
  ] as const) {
    const attribute = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 3, gl.FLOAT, false, 24, offset);
  }
  const angle = gl.getUniformLocation(program, "angle");
  gl.enable(gl.DEPTH_TEST);
  return (yaw: number, pitch: number) => {
    const size = Math.round(
      canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2),
    );
    if (!size) return;
    if (canvas.width !== size || canvas.height !== size) {
      canvas.width = size;
      canvas.height = size;
      gl.viewport(0, 0, size, size);
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(angle, yaw, pitch);
    gl.drawArrays(gl.TRIANGLES, 0, geometry.length / 6);
    canvas.dataset.ready = "true";
  };
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const stage = section.querySelector<HTMLElement>(".jh-stage")!;
    const intro = section.querySelector<HTMLElement>(".jh-intro")!;
    const rail = section.querySelector<HTMLElement>(".jh-clients")!;
    const scenes = Array.from(
      section.querySelectorAll<HTMLElement>(".jh-chapter"),
    );
    const mark = section.querySelector<HTMLButtonElement>(".jh-mark")!;
    const canvas = mark.querySelector("canvas")!;
    const abort = new AbortController();
    const options = { signal: abort.signal, passive: true };
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = false,
      inView = true,
      frame = 0,
      lastTime = 0,
      progress = 0,
      spin = 0;
    let drag: { x: number; y: number } | null = null,
      yaw = 0,
      pitch = -0.14;
    let draw: Awaited<ReturnType<typeof mountMonogram>>;
    let requested = false;

    function tick(time: number) {
      frame = 0;
      if (!section || reduced || !inView || document.hidden) {
        lastTime = 0;
        return;
      }
      const dt = lastTime ? Math.min(0.08, (time - lastTime) / 1000) : 1 / 60;
      lastTime = time;
      const target = Math.min(
        1,
        Math.max(
          0,
          -section.getBoundingClientRect().top /
            Math.max(1, section.offsetHeight - stage.clientHeight),
        ),
      );
      progress += (target - progress) * (1 - Math.exp(-12 * dt));
      if (Math.abs(target - progress) < 0.0001) progress = target;
      const hide = smooth(progress, 0.025, 0.14);
      intro.style.opacity = rail.style.opacity = String(1 - hide);
      intro.style.transform = `translateY(${-100 * hide}px) scale(${1 - 0.1 * hide})`;
      intro.style.filter = `blur(${6 * hide}px)`;
      intro.inert = rail.inert = hide > 0.98;
      section.style.setProperty(
        "--jh-glow",
        String(1 - smooth(progress, 0.08, 0.28)),
      );
      const appear = smooth(progress, 0, 0.22);
      const left = smooth(progress, 0.34, 0.46),
        right = smooth(progress, 0.57, 0.69),
        center = smooth(progress, 0.8, 0.9);
      const mobile = stage.clientWidth <= 800;
      const x = mobile
        ? 50
        : 50 + (-24 * left + 48 * right - 24 * center) * appear;
      const y = mobile
        ? 50 + (18 - 34 * center) * appear
        : 50 + (20 - 20 * left - 18 * center) * appear;
      mark.style.left = x + "%";
      mark.style.top = y + "%";
      mark.style.opacity = String(appear);
      mark.style.setProperty("--jh-scale", String(0.04 + 0.96 * appear));
      mark.inert = appear < 0.97;
      section.style.setProperty("--jh-x", x + "%");
      section.style.setProperty("--jh-y", y + "%");
      section.style.setProperty(
        "--jh-light",
        String(
          0.72 * smooth(progress, 0.06, 0.24) * (1 - smooth(progress, 0.91, 1)),
        ),
      );
      scenes.forEach((node, i) => {
        const [a, b, c, d] = chapterWindows[i];
        const enter = smooth(progress, a, b),
          leave = i === scenes.length - 1 ? 0 : smooth(progress, c, d);
        node.style.opacity = String(enter * (1 - leave));
        node.style.transform = `translateY(${(1 - enter) * 64 - 80 * leave}px) scale(${0.94 + 0.06 * enter - 0.04 * leave})`;
        node.style.filter = `blur(${(1 - enter + leave) * 6}px)`;
      });
      if (appear > 0.005) {
        if (!requested) {
          requested = true;
          mountMonogram(canvas, abort.signal)
            .then((renderer) => {
              draw = renderer;
              schedule();
            })
            .catch(() => {});
        }
        if (!drag) spin += (dt * Math.PI) / 12;
        draw?.(0.729 + yaw + spin, pitch);
      }
      if (progress !== target || (draw && appear > 0.005 && !drag)) schedule();
    }
    function schedule() {
      if (
        !frame &&
        !abort.signal.aborted &&
        !reduced &&
        inView &&
        !document.hidden
      )
        frame = requestAnimationFrame(tick);
    }
    function setMotion() {
      if (!section) return;
      reduced =
        document.documentElement.dataset.motion === "reduced" ||
        (document.documentElement.dataset.motion !== "full" && media.matches);
      section.dataset.motion = reduced ? "static" : "scroll";
      if (reduced) {
        [intro, rail, ...scenes].forEach((el) => {
          el.removeAttribute("style");
          el.inert = false;
        });
        mark.inert = true;
      }
      schedule();
    }
    mark.addEventListener(
      "pointerdown",
      (event) => {
        drag = { x: event.clientX, y: event.clientY };
        mark.setPointerCapture(event.pointerId);
      },
      options,
    );
    mark.addEventListener(
      "pointermove",
      (event) => {
        if (!drag) return;
        yaw += (event.clientX - drag.x) * 0.013;
        pitch = Math.min(
          0.75,
          Math.max(-0.75, pitch + (event.clientY - drag.y) * 0.013),
        );
        drag = { x: event.clientX, y: event.clientY };
        schedule();
      },
      options,
    );
    mark.addEventListener(
      "lostpointercapture",
      () => {
        drag = null;
        schedule();
      },
      options,
    );
    mark.addEventListener(
      "keydown",
      (event) => {
        switch (event.key) {
          case "ArrowRight":
            yaw += 0.2;
            break;
          case "ArrowLeft":
            yaw -= 0.2;
            break;
          case "ArrowUp":
            pitch = Math.max(-0.75, pitch - 0.15);
            break;
          case "ArrowDown":
            pitch = Math.min(0.75, pitch + 0.15);
            break;
          case "Enter":
            yaw = spin = 0;
            pitch = -0.14;
            break;
          default:
            return;
        }
        event.preventDefault();
        schedule();
      },
      { signal: abort.signal },
    );
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      lastTime = 0;
      schedule();
    });
    observer.observe(section);
    window.addEventListener("scroll", schedule, options);
    window.addEventListener("resize", schedule, options);
    window.addEventListener("portfolio-motion", setMotion, options);
    document.addEventListener("visibilitychange", schedule, options);
    media.addEventListener("change", setMotion, options);
    setMotion();
    return () => {
      abort.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={root}
      className="jatin-hero"
      aria-labelledby="jatin-introduction"
    >
      <div className="jh-stage">
        <div className="jh-atmosphere" aria-hidden="true" />
        <div className="jh-grid" aria-hidden="true" />
        <div className="jh-anchor">
          <div className="jh-intro">
            <h1 id="jatin-introduction">
              <span>I’m Jatin,</span>
              <span>
                I build <em>products.</em>
              </span>
            </h1>
            <p>
              Full-stack, mobile &amp; AI developer based in Chandigarh, India. I
              build web apps, mobile apps and AI tools for clients worldwide.
            </p>
            <Link className="jh-cta" href="/contact">
              <span>Start a project</span>
            </Link>
          </div>
        </div>
        <div className="jh-clients" aria-label="Selected projects">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy ? true : undefined}>
              {railProjects.map((p) => (
                <li key={p.slug}>
                  <Link
                    tabIndex={copy ? -1 : undefined}
                    href={`/work/${p.slug}`}
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
        <button
          className="jh-mark"
          type="button"
          aria-label="Rotate Jatin’s chrome monogram. Drag or use the arrow keys. Press Enter to reset."
        >
          <canvas aria-hidden="true" />
          <strong aria-hidden="true">JS</strong>
        </button>
        <div className="jh-chapters">
          {chapters.map((c) => (
            <article className="jh-chapter" key={c.end}>
              <h2>
                {c.start}
                <br />
                <em>{c.end}</em>
              </h2>
              <p>{c.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
