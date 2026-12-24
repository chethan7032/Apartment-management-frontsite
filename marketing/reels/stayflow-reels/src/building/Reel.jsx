import React, {useEffect, useState} from "react";
import {AbsoluteFill, Audio, Easing, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame} from "remotion";
import {loadFont as loadDisplay} from "@remotion/google-fonts/BricolageGrotesque";
import {loadFont as loadBody} from "@remotion/google-fonts/HankenGrotesk";
import {lines as timing, toStory} from "./story";
import {ROOM, TOTAL, due, free} from "./data";
import {project} from "./camera";
import {DUE_AT, FREE_AT, Scene, slideOf} from "./Scene";

const display = loadDisplay("normal", {weights: ["600", "700", "800"], subsets: ["latin", "latin-ext"]});
const body = loadBody("normal", {weights: ["500", "600", "700"], subsets: ["latin", "latin-ext"]});
const C = {night: "#17213b", blue: "#2c8cff", sky: "#70d2ff", amber: "#ffc247", muted: "#53607a", line: "#dbe3ee"};
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"};
const ramp = (t, a, b, from = 0, to = 1, easing = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [from, to], {...clamp, easing});
const pop = (t, at, damping = 14, stiffness = 170) => spring({frame: (t - at) * 30, fps: 30, config: {damping, stiffness}});

// Which headline is on screen, and until when.
const HEADS = [
  {lines: [0], until: 3.2, size: 106}, {lines: [1], until: 4.85, size: 124}, {lines: [2], until: 6.55, size: 124}, {lines: [3], until: 7.65, size: 150},
  {lines: [4], until: 10.2, size: 98}, {lines: [5], until: 12.7, size: 106, first: C.sky}, {lines: [6], until: 15.2, size: 106, first: C.amber}, {lines: [7], until: 19.6, size: 74},
];

const Headline = ({t, now}) => HEADS.map((head, i) => {
  const line = timing[head.lines[0]];
  if (now < line.start - 0.35 || t > head.until) return null;
  const leave = ramp(t, head.until - 0.18, head.until, 0, 1, Easing.in(Easing.quad));
  return (
    <div key={i} style={{position: "absolute", left: 70, right: 70, top: 200, fontFamily: display.fontFamily, fontWeight: 800, fontSize: head.size, lineHeight: 1.0, letterSpacing: "-0.035em", color: "#fff", opacity: 1 - leave, transform: `translateY(${-leave * 40}px)`, textShadow: "0 4px 30px rgba(10,18,42,.55)"}}>
      {line.words.map((w, j) => {
        const p = pop(now, w.at - (i === 0 && j === 0 ? 0.45 : 0.07));
        return <span key={j} style={{display: "inline-block", marginRight: "0.24em", opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 55}px) rotate(${(1 - p) * 4}deg)`, transformOrigin: "left bottom", color: /blue|yellow/i.test(w.t) ? head.first : undefined}}>{w.t}</span>;
      })}
    </div>
  );
});

const Tag = ({t, bed, at, end, text, color, index}) => {
  const p = pop(t, at + 0.18, 13);
  if (p < 0.01 || t > end) return null;
  const slide = slideOf(bed, t);
  const {x, y} = project(t, [bed.x, bed.y + 0.75, bed.z + slide * 1.35]);
  const out = ramp(t, end - 0.25, end);
  const side = x > 540 ? -1 : 1;
  const dx = Math.max(270, Math.min(745, x + side * 40));
  return (
    <>
      <div style={{position: "absolute", left: x - 3, top: y - 74 * p, width: 6, height: 74 * p, background: color, opacity: 1 - out, borderRadius: 3}} />
      <div style={{position: "absolute", left: dx, top: y - 74, transform: `translate(-50%,-100%) scale(${p * (1 - out * 0.4)})`, transformOrigin: "50% 100%", opacity: 1 - out, background: "#fff", color: C.night, borderRadius: 14, borderBottom: `9px solid ${color}`, padding: "14px 24px 12px", fontFamily: body.fontFamily, fontWeight: 700, fontSize: 40, whiteSpace: "nowrap", boxShadow: "0 18px 40px rgba(8,15,38,.38)"}}>{text}</div>
    </>
  );
};

const Count = ({t, from, to, big, small, color}) => {
  const p = pop(t, from);
  if (t < from || t > to) return null;
  return (
    <div style={{position: "absolute", left: 72, top: 462, opacity: Math.min(p, 1 - ramp(t, to - 0.2, to)), transform: `translateY(${(1 - p) * 60}px)`, display: "flex", alignItems: "baseline", gap: 18, color: "#fff", textShadow: "0 4px 30px rgba(10,18,42,.6)"}}>
      <b style={{fontFamily: display.fontFamily, fontWeight: 800, fontSize: 92, letterSpacing: "-0.04em", lineHeight: 1, color, fontVariantNumeric: "tabular-nums"}}>{big}</b>
      <span style={{fontFamily: body.fontFamily, fontWeight: 600, fontSize: 46}}>{small}</span>
    </div>
  );
};

const row = {display: "flex", justifyContent: "space-between", padding: "13px 0", borderTop: `2px solid ${C.line}`, fontSize: 37, fontWeight: 500};
const PAPERS = [
  {at: 15.45, title: "Invoice for December", bar: C.blue, body: <><div style={row}><span>Rent</span><b>₹7,000</b></div><div style={row}><span>Electricity share</span><b>₹480</b></div><div style={{...row, fontWeight: 700}}><span>Total</span><b>₹7,480</b></div></>},
  {at: 16.07, title: "Rent is due on 5 December", bar: C.amber, body: <div style={{fontSize: 38, lineHeight: 1.4, color: C.muted, fontWeight: 500}}>Hello Ravi, your rent of ₹7,480 for Room 301 is due on 5 December.</div>},
  {at: 16.82, title: "Receipt", bar: "#1f9d61", body: <div style={{display: "flex", alignItems: "center", gap: 26}}><svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="46" fill="#1f9d61" /><path d="M26 47 L41 62 L67 33" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" /></svg><div style={{fontSize: 38, fontWeight: 500, color: C.muted, lineHeight: 1.35}}><b style={{color: C.night, fontSize: 46}}>₹7,480 received</b><br />Balance ₹0</div></div>},
];
const Papers = ({t}) => {
  if (t < 15.2 || t > 20.1) return null;
  const out = ramp(t, 19.3, 19.8, 0, 1, Easing.in(Easing.cubic));
  return (
    <AbsoluteFill style={{perspective: 1600}}>
      {PAPERS.map((p, i) => {
        const k = spring({frame: (t - p.at + 0.08) * 30, fps: 30, config: {damping: 16, stiffness: 95}});
        if (k < 0.005) return null;
        const y = [500, 890, 1185][i];
        const drift = Math.sin(t * 1.3 + i * 1.7) * 7;
        return (
          <div key={p.title} style={{position: "absolute", left: [80, 150, 96][i], width: 800, top: y, opacity: Math.min(1, k * 1.6), transform: `translate3d(${(1 - k) * (i % 2 ? 700 : -600) - out * 1300}px,${(1 - k) * 260 + drift}px,${(1 - k) * -1500}px) rotateY(${(1 - k) * (i % 2 ? -75 : 75) + [9, -8, 7][i]}deg) rotateX(${(1 - k) * 35 + 4}deg) rotateZ(${[-2.2, 1.8, -1.2][i]}deg)`, background: "#fff", color: C.night, borderRadius: 24, borderTop: `16px solid ${p.bar}`, padding: "28px 40px 32px", fontFamily: body.fontFamily, boxShadow: "0 44px 90px rgba(6,12,32,.5)"}}>
            <div style={{fontFamily: display.fontFamily, fontWeight: 700, fontSize: 50, letterSpacing: "-0.02em", marginBottom: 18}}>{p.title}</div>{p.body}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const ROUTE = "M16.25 19.375H40.625C45.625 19.375 47.5 21.563 47.5 25.313C47.5 28.75 45 30.625 40.625 30.625H23.438C18.75 30.625 16.563 32.813 16.563 36.563C16.563 40.625 19.375 43.125 24.063 43.125H43.75";
const End = ({t, now}) => {
  if (t < 19.4) return null;
  const veil = ramp(t, 19.4, 19.95);
  const draw = ramp(t, 19.8, 20.65, 0, 1, Easing.inOut(Easing.quad));
  const box = pop(t, 19.62, 15, 140);
  const name = pop(now, timing[8].start - 0.1);
  const cta = pop(now, timing[10].start - 0.05, 12);
  const pulse = 1 + 0.018 * Math.max(0, Math.sin((now - timing[10].end) * 4)) * ramp(now, timing[10].end, timing[10].end + 0.4);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(23,33,59,${0.98 * veil}) 0%, rgba(23,33,59,${0.95 * veil}) 52%, rgba(23,33,59,${0.35 * veil}) 78%, rgba(23,33,59,${0.8 * veil}) 100%)`}} />
      <div style={{position: "absolute", left: 70, top: 300, display: "flex", alignItems: "center", gap: 34}}>
        <svg width="190" height="190" viewBox="0 0 64 64" style={{transform: `scale(${box}) rotate(${(1 - box) * -25}deg)`}}>
          <defs><linearGradient id="g" x1="13" y1="15" x2="51" y2="48" gradientUnits="userSpaceOnUse"><stop stopColor="#70D2FF" /><stop offset="1" stopColor="#2C8CFF" /></linearGradient></defs>
          <rect width="64" height="64" rx="14" fill="#223055" />
          <path d={ROUTE} pathLength="1" fill="none" stroke="url(#g)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - draw} opacity={draw > 0.01 ? 1 : 0} />
          <circle cx="43.75" cy="43.125" r={3.56 * pop(t, 20.6, 9)} fill="#FFC247" />
        </svg>
        <b style={{fontFamily: display.fontFamily, fontWeight: 800, fontSize: 158, letterSpacing: "-0.045em", color: "#fff", opacity: name, transform: `translateX(${(1 - name) * -60}px)`}}>Stayflow</b>
      </div>
      <div style={{position: "absolute", left: 70, right: 90, top: 560, fontFamily: display.fontFamily, fontWeight: 700, fontSize: 92, lineHeight: 1.08, letterSpacing: "-0.03em", color: "#fff"}}>
        {timing[9].words.map((w, i) => { const p = pop(now, w.at - 0.06); return <div key={i} style={{opacity: p, transform: `translateY(${(1 - p) * 50}px)`}}>{w.t}</div>; })}
      </div>
      <div style={{position: "absolute", left: 70, top: 960, opacity: Math.min(1, cta * 1.3), transform: `scale(${cta * pulse})`, transformOrigin: "0 50%"}}>
        <div style={{display: "inline-block", background: C.blue, color: C.night, borderRadius: 20, padding: "34px 56px", fontFamily: body.fontFamily, fontWeight: 700, fontSize: 62}}>Book a free demo</div>
        <div style={{marginTop: 34, color: "#fff", fontFamily: body.fontFamily, fontWeight: 600, fontSize: 54}}>stayflow.de5.net</div>
      </div>
    </AbsoluteFill>
  );
};

const step = (t, at) => [0, 1, 2].filter((i) => t >= at + i * 0.3).length;

export const BuildingReel = () => {
  const now = useCurrentFrame() / 30;
  const t = toStory(now);
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender("fonts"));
  useEffect(() => {
    Promise.all([display.waitUntilDone(), body.waitUntilDone()]).then(() => { setReady(true); continueRender(handle); });
  }, [handle]);
  if (!ready) return null;
  const day = ramp(t, 8.6, 9.9);
  const due3 = [7000, 9000, 17000];
  const d = step(t, DUE_AT);
  return (
    <AbsoluteFill style={{background: C.night}}>
      <AbsoluteFill style={{background: "radial-gradient(120% 75% at 50% 62%, #2b3d6e 0%, #1b2748 55%, #111a33 100%)"}} />
      <AbsoluteFill style={{opacity: day, background: "radial-gradient(125% 80% at 50% 62%, #5b8fe0 0%, #2f58a6 48%, #1d356d 100%)"}} />
      <Scene t={t} />
      <AbsoluteFill style={{background: "linear-gradient(180deg, rgba(14,22,48,.62) 0%, rgba(14,22,48,.28) 24%, rgba(14,22,48,0) 36%, rgba(14,22,48,0) 70%, rgba(14,22,48,.55) 100%)"}} />
      <AbsoluteFill style={{background: "rgba(14,22,48,.45)", opacity: ramp(t, 15.3, 16) * (1 - ramp(t, 19.6, 20))}} />
      {free.map((b, i) => <Tag key={b.name} t={t} bed={b} at={FREE_AT + i * 0.3} end={12.6} text={b.name} color={C.blue} index={i} />)}
      {due.map((b, i) => <Tag key={b.name} t={t} bed={b} at={DUE_AT + i * 0.3} end={15.2} text={`${b.name}: ${b.amount}`} color={C.amber} index={i} />)}
      <Count t={t} from={FREE_AT} to={12.65} big={step(t, FREE_AT)} small={`of ${TOTAL} beds are free`} color={C.sky} />
      <Count t={t} from={DUE_AT} to={15.2} big={`₹${due3[Math.max(0, d - 1)].toLocaleString("en-IN")}`} small="still to collect" color={C.amber} />
      <Papers t={t} />
      <Headline t={t} now={now} />
      <End t={t} now={now} />
      <Audio src={staticFile("building-01/soundtrack.wav")} />
    </AbsoluteFill>
  );
};
