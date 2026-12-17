"use client";

import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { LENS_SERVICES as services, type Vertical } from "@/lib/ecosystem";
import s from "./ecosystemLensDial.module.css";

const step = 360 / services.length;
const wrap = (angle: number) => ((angle % 360) + 360) % 360;
const shortest = (angle: number) => wrap(angle + 180) - 180;

type Props = {
  activeIndex: number;
  vertical: Vertical;
  onSelect: (index: number) => void;
  running: boolean;
  reduced: boolean;
};

function angleAt(event: PointerEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect();
  return Math.atan2(event.clientY - rect.top - rect.height / 2,
    event.clientX - rect.left - rect.width / 2) * 180 / Math.PI;
}

export function LensDial({ activeIndex, vertical, onSelect, running, reduced }: Props) {
  const active = services[activeIndex];
  const lens = useRef<HTMLDivElement>(null);
  const rotor = useRef<HTMLDivElement>(null);
  const marker = useRef<SVGSVGElement>(null);
  const rotation = useRef(0);
  const spin = useRef(0);
  const drag = useRef<{ id: number; angle: number; time: number; velocity: number } | null>(null);
  const [turning, setTurning] = useState(false);
  const [hover, setHover] = useState(false);
  const advancing = running && !hover && !turning;

  function rotate(degrees: number) {
    rotation.current = degrees;
    rotor.current?.style.setProperty("--turn", degrees + "deg");
    marker.current?.style.setProperty("--turn", degrees + "deg");
  }

  useLayoutEffect(() => {
    if (!turning) rotate(rotation.current + shortest(activeIndex * step - rotation.current));
  }, [activeIndex, turning]);

  useLayoutEffect(() => () => cancelAnimationFrame(spin.current), []);

  useLayoutEffect(() => {
    const element = lens.current!;
    if (reduced || turning) return;
    let x = 0, y = 0, goalX = 0, goalY = 0, frame = 0;
    const paint = () => {
      frame = 0;
      x += (goalX - x) * .14;
      y += (goalY - y) * .14;
      if (Math.abs(goalX - x) + Math.abs(goalY - y) > .01) {
        frame = requestAnimationFrame(paint);
      } else {
        x = goalX;
        y = goalY;
      }
      element.style.setProperty("--rx", x + "deg");
      element.style.setProperty("--ry", y + "deg");
    };
    const tilt = (event?: globalThis.PointerEvent) => {
      if (event?.pointerType === "touch") return;
      const rect = element.getBoundingClientRect();
      const clamp = (n: number) => Math.max(-6, Math.min(6, n));
      goalX = event ? clamp(6 - 12 * (event.clientY - rect.top) / rect.height) : 0;
      goalY = event ? clamp(12 * (event.clientX - rect.left) / rect.width - 6) : 0;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const reset = () => tilt();
    element.addEventListener("pointermove", tilt);
    element.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", tilt);
      element.removeEventListener("pointerleave", reset);
      element.style.removeProperty("--rx");
      element.style.removeProperty("--ry");
    };
  }, [reduced, turning]);

  function start(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || drag.current) return;
    cancelAnimationFrame(spin.current);
    event.currentTarget.setPointerCapture(event.pointerId);
    const matrix = new DOMMatrixReadOnly(getComputedStyle(rotor.current!).transform);
    const actual = Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
    rotate(rotation.current + shortest(actual - rotation.current));
    drag.current = { id: event.pointerId, angle: angleAt(event), time: event.timeStamp, velocity: 0 };
    setTurning(true);
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    const angle = angleAt(event);
    const delta = shortest(angle - state.angle);
    rotate(rotation.current + delta);
    const speed = delta * 16.67 / Math.max(8, event.timeStamp - state.time);
    state.velocity = Math.max(-9, Math.min(9, speed));
    state.time = event.timeStamp;
    state.angle = angle;
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const state = drag.current;
    if (!state || state.id !== event.pointerId) return;
    drag.current = null;
    let velocity = reduced || event.type !== "pointerup" || event.timeStamp - state.time > 80
      ? 0 : state.velocity;
    const coast = () => {
      velocity *= .88;
      if (Math.abs(velocity) > .18) {
        rotate(rotation.current + velocity);
        spin.current = requestAnimationFrame(coast);
      } else {
        onSelect(wrap(Math.round(rotation.current / step) * step) / step);
        setTurning(false);
      }
    };
    coast();
  }

  return (
    <div className={s.stage} role="group" aria-label="Media services"
      onPointerEnter={event => { if (event.pointerType === "mouse") setHover(true); }}
      onPointerLeave={() => setHover(false)}>
      <div className={s.calibration} aria-hidden="true" data-turning={turning}>
        <svg className={s.outer} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="49.9" pathLength="360" strokeDasharray="39 6" strokeDashoffset="-3" />
        </svg>
        <svg className={s.inner} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="49.9" pathLength="360" strokeDasharray="30 6" strokeDashoffset="15" />
        </svg>
        <svg className={s.marker} ref={marker} viewBox="0 0 100 100">
          <path d="M44.784 .373 A49.9 49.9 0 0 1 55.216 .373" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <svg className={s.spokes} viewBox="0 0 100 100" aria-hidden="true">
        {services.map((service, i) => (
          <g key={service.id} transform={`rotate(${i * step} 50 50)`} data-active={activeIndex === i}>
            <path d="M50 15V24.6" pathLength="1" vectorEffect="non-scaling-stroke" />
            <circle cx="50" cy="24.6" r=".43" />
          </g>
        ))}
      </svg>
      <div className={s.lens} ref={lens} data-turning={turning}
        onPointerDown={start} onPointerMove={move} onPointerUp={release}
        onPointerCancel={release} onLostPointerCapture={release}>
        <div className={s.assembly}>
          <div className={s.rotor} ref={rotor}>
            <div key={active.id} className={s.pulse}>
              {/* eslint-disable-next-line @next/next/no-img-element -- local transparent dial artwork */}
              <img src="/images/buzzly-lens.png" alt="Buzzly cinema prime lens" draggable={false} />
            </div>
          </div>
          <svg className={s.progress} viewBox="0 0 100 100" aria-hidden="true">
            <circle key={active.id} cx="50" cy="50" r="47" pathLength="1"
              data-running={advancing} vectorEffect="non-scaling-stroke"
              onAnimationEnd={() => { if (advancing) onSelect((activeIndex + 1) % services.length); }} />
          </svg>
        </div>
        <div className={s.center} key={active.id + vertical}>
          <span>{active.id} / 10 · {active.focal} · {active.tStop}</span>
          <h3 aria-label={active.title}>{active.shortLabel}</h3>
          <p>{active.punchline}</p>
        </div>
      </div>
      {services.map((item, i) => {
        const radians = i * step * Math.PI / 180;
        const side = i === 0 || i === 5 ? "middle" : i < 5 ? "right" : "left";
        return (
          <button key={item.id} type="button" className={s.node} data-side={side}
            aria-label={item.id + " " + item.title} aria-pressed={i === activeIndex}
            style={{ "--x": Math.sin(radians).toFixed(6), "--y": (-Math.cos(radians)).toFixed(6) } as React.CSSProperties}
            onClick={() => onSelect(i)}
            onPointerEnter={event => { if (event.pointerType === "mouse" && !turning) onSelect(i); }}>
            <span>{item.id}</span><strong>{item.shortLabel}</strong>
          </button>
        );
      })}
    </div>
  );
}
