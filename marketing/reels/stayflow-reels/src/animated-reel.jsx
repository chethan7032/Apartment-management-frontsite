import React from "react";
import {TransitionSeries, linearTiming} from "@remotion/transitions";
import {fade as crossfade} from "@remotion/transitions/fade";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const P = {
  ink: "#0b1530",
  blue: "#17a8ff",
  violet: "#7357ff",
  lime: "#b8f34a",
  coral: "#ff745c",
  white: "#f8fbff",
  mist: "#eaf3ff",
};

const font = "'Arial', 'Helvetica Neue', sans-serif";
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"};

const pop = (frame, fps, delay = 0) => {
  const value = spring({frame: frame - delay, fps, config: {damping: 13, stiffness: 155, mass: 0.8}});
  return {opacity: value, transform: `translateY(${(1 - value) * 80}px) scale(${0.82 + value * 0.18})`};
};

// Scene boundaries remain opaque to prevent single-frame flashes on mobile.
const wipe = () => 1;

const Icon = ({type, size = 54, color = P.ink}) => {
  const paths = {
    sheet: <><rect x="7" y="4" width="34" height="40" rx="5"/><path d="M15 15h18M15 23h18M15 31h8M27 31h6"/></>,
    chat: <><path d="M7 9a6 6 0 0 1 6-6h25a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H23L12 44v-9a6 6 0 0 1-5-6Z"/><path d="M16 17h19M16 25h12"/></>,
    book: <><path d="M9 7h25a7 7 0 0 1 7 7v27H16a7 7 0 0 1-7-7Z"/><path d="M16 7v34M22 16h12M22 24h9"/></>,
    building: <><path d="M8 44V13l18-8 16 8v31M4 44h44"/><path d="M16 18h5M29 18h5M16 27h5M29 27h5M22 44V34h8v10"/></>,
    users: <><circle cx="18" cy="16" r="7"/><circle cx="35" cy="18" r="6"/><path d="M5 43c1-11 6-16 13-16s12 5 13 16M29 29c9 0 14 5 15 14"/></>,
    money: <><rect x="4" y="9" width="40" height="30" rx="6"/><path d="M14 18h10c8 0 8 10 0 10H14M20 14v19M34 18h3M34 30h3"/></>,
    tools: <><path d="m9 40 14-14M27 22l13-13M35 5l8 8-8 8-8-8Z"/><path d="M9 25a10 10 0 0 0 14 14L10 26Z"/></>,
    check: <path d="m9 25 10 10L41 12"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 50 50" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{paths[type]}</svg>;
};

const BubbleBackground = ({frame, light = false}) => (
  <AbsoluteFill style={{overflow: "hidden", background: light ? P.white : P.ink}}>
    {[
      {x: -180, y: -140, s: 620, c: P.violet, p: 0.7},
      {x: 720, y: 180, s: 480, c: P.blue, p: 1.1},
      {x: -120, y: 1420, s: 520, c: P.coral, p: 0.9},
    ].map((b, i) => (
      <div key={i} style={{position: "absolute", left: b.x + Math.sin(frame / 35 + i) * 45, top: b.y + Math.cos(frame / 42 + i) * 55, width: b.s, height: b.s, borderRadius: "50%", background: b.c, opacity: light ? 0.12 : 0.2, filter: "blur(4px)", transform: `scale(${1 + Math.sin(frame / 28 + i) * .06})`}} />
    ))}
  </AbsoluteFill>
);

const Logo = ({dark = false}) => (
  <div style={{display: "flex", alignItems: "center", gap: 15}}>
    <Img src={staticFile("stayflow-mark.svg")} style={{width: 66, height: 66}} />
    <b style={{fontSize: 42, letterSpacing: -2, color: dark ? P.ink : P.white}}>Stayflow</b>
  </div>
);

const KineticHook = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cards = [
    {type: "sheet", label: "Excel", color: P.lime, x: 80, y: 350, rotate: -9},
    {type: "book", label: "Registers", color: P.coral, x: 550, y: 600, rotate: 8},
    {type: "chat", label: "Chats", color: P.blue, x: 150, y: 900, rotate: -4},
  ];
  return <AbsoluteFill style={{fontFamily: font, color: P.white, opacity: wipe(frame, duration)}}>
    <BubbleBackground frame={frame} />
    <div style={{position: "absolute", top: 90, left: 70, ...pop(frame, fps)}}><Logo /></div>
    <div style={{position: "absolute", top: 205, left: 70, right: 70}}>
      <div style={{...pop(frame, fps, 8), color: P.lime, fontSize: 27, fontWeight: 800, letterSpacing: 3}}>PROPERTY OWNERS, QUICK QUESTION</div>
      <h1 style={{...pop(frame, fps, 15), fontSize: 112, lineHeight: .88, letterSpacing: -7, margin: "32px 0 0"}}>Why is your<br/>business<br/><span style={{color: P.blue}}>everywhere?</span></h1>
    </div>
    {cards.map((card, i) => {
      const drift = Math.sin(frame / 12 + i) * 12;
      return <div key={card.label} style={{...pop(frame, fps, 32 + i * 7), position: "absolute", left: card.x, top: card.y + 630 + drift, width: 360, padding: "25px 28px", borderRadius: 24, background: card.color, color: P.ink, display: "flex", gap: 18, alignItems: "center", transform: `${pop(frame, fps, 32 + i * 7).transform} rotate(${card.rotate + drift / 5}deg)`, boxShadow: "0 22px 55px rgba(0,0,0,.28)"}}><Icon type={card.type} size={48}/><b style={{fontSize: 32}}>{card.label}</b></div>;
    })}
  </AbsoluteFill>;
};

const MergeScene = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = interpolate(frame, [10, 85], [0, 1], clamp);
  const sources = [
    {type: "sheet", x: 60, y: 310, c: P.lime},
    {type: "book", x: 770, y: 360, c: P.coral},
    {type: "chat", x: 90, y: 1200, c: P.blue},
    {type: "money", x: 790, y: 1240, c: P.violet},
  ];
  return <AbsoluteFill style={{fontFamily: font, color: P.ink, opacity: wipe(frame, duration)}}>
    <BubbleBackground frame={frame} light />
    <h2 style={{...pop(frame, fps, 0), position: "absolute", top: 105, left: 70, right: 70, fontSize: 84, lineHeight: .95, letterSpacing: -5, margin: 0, textAlign: "center"}}>Bring it all<br/><span style={{color: P.violet}}>into one flow.</span></h2>
    {sources.map((s, i) => {
      const targetX = 490, targetY = 830;
      const x = interpolate(progress, [0, 1], [s.x, targetX], clamp);
      const y = interpolate(progress, [0, 1], [s.y, targetY], clamp);
      const scale = interpolate(progress, [0, .75, 1], [1, 1, .2], clamp);
      return <div key={i} style={{position: "absolute", left: x, top: y, width: 180, height: 180, borderRadius: 42, background: s.c, display: "grid", placeItems: "center", transform: `translate(-50%,-50%) scale(${scale}) rotate(${frame * (i % 2 ? 1 : -1)}deg)`, opacity: interpolate(progress, [.82, 1], [1, 0], clamp)}}><Icon type={s.type} size={82}/></div>;
    })}
    <div style={{...pop(frame, fps, 70), position: "absolute", left: 85, right: 85, top: 600, height: 720, borderRadius: 54, background: P.ink, boxShadow: "0 40px 100px rgba(26,56,110,.3)", overflow: "hidden"}}>
      <div style={{height: 92, background: "#162649", display: "flex", alignItems: "center", padding: "0 32px", gap: 13}}><i style={{width: 17,height:17,borderRadius:"50%",background:P.coral}}/><i style={{width:17,height:17,borderRadius:"50%",background:P.lime}}/><i style={{width:17,height:17,borderRadius:"50%",background:P.blue}}/></div>
      <div style={{padding: 42}}><Logo/><div style={{fontSize: 31,color:"#9eb1cd",marginTop:38}}>Today at a glance</div><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginTop:24}}>{[["6","Beds free",P.lime],["₹2.4L","Collected",P.blue],["2","Rent due",P.coral],["3","Open tasks",P.violet]].map(([n,l,c])=><div key={l} style={{padding:24,borderRadius:22,background:"#1a2e54"}}><b style={{display:"block",fontSize:49,color:c}}>{n}</b><span style={{fontSize:23,color:"#adbed5"}}>{l}</span></div>)}</div></div>
    </div>
  </AbsoluteFill>;
};

const AudienceScene = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rows = [["PG owners","building",P.blue],["Hostel operators","users",P.lime],["Co-living teams","building",P.violet],["Apartment managers","users",P.coral]];
  return <AbsoluteFill style={{fontFamily:font,color:P.white,opacity:wipe(frame,duration)}}>
    <BubbleBackground frame={frame}/>
    <div style={{padding:"110px 70px"}}><div style={{...pop(frame,fps),fontSize:27,fontWeight:800,color:P.lime,letterSpacing:3}}>BUILT FOR THE PEOPLE WHO RUN</div><h2 style={{...pop(frame,fps,10),fontSize:92,lineHeight:.92,letterSpacing:-5,margin:"30px 0 65px"}}>Real properties.<br/>Every day.</h2>
      <div style={{display:"grid",gap:20}}>{rows.map(([label,type,c],i)=><div key={label} style={{...pop(frame,fps,26+i*8),height:175,borderRadius:30,background:"rgba(255,255,255,.09)",border:"2px solid rgba(255,255,255,.14)",display:"flex",alignItems:"center",padding:"0 34px",gap:30}}><div style={{width:92,height:92,borderRadius:28,background:c,display:"grid",placeItems:"center"}}><Icon type={type} size={56}/></div><b style={{fontSize:43}}>{label}</b><div style={{marginLeft:"auto",fontSize:48,color:c}}>→</div></div>)}</div>
    </div>
  </AbsoluteFill>;
};

const FlowScene = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const steps = [["Rooms","building",P.blue],["Tenants","users",P.violet],["Rent","money",P.lime],["Work","tools",P.coral]];
  return <AbsoluteFill style={{fontFamily:font,color:P.ink,opacity:wipe(frame,duration)}}>
    <BubbleBackground frame={frame} light/>
    <div style={{padding:"115px 70px"}}><h2 style={{...pop(frame,fps),fontSize:91,lineHeight:.92,letterSpacing:-5,margin:0}}>From daily chaos<br/><span style={{color:P.blue}}>to one clear flow.</span></h2><p style={{...pop(frame,fps,15),fontSize:34,lineHeight:1.4,color:"#53677e",margin:"34px 0 72px"}}>Each update moves through the same reliable system.</p>
      <div style={{position:"relative",display:"grid",gap:26}}><div style={{position:"absolute",left:64,top:80,width:9,height:interpolate(frame,[28,115],[0,570],clamp),background:"linear-gradient("+P.blue+","+P.violet+","+P.lime+","+P.coral+")",borderRadius:9}}/>{steps.map(([label,type,c],i)=><div key={label} style={{...pop(frame,fps,25+i*10),position:"relative",height:145,borderRadius:28,background:"#fff",border:"2px solid #dce8f6",boxShadow:"0 14px 40px rgba(30,75,130,.1)",display:"flex",alignItems:"center",padding:"0 32px",gap:28}}><div style={{width:75,height:75,borderRadius:22,background:c,display:"grid",placeItems:"center"}}><Icon type={type} size={45}/></div><b style={{fontSize:42}}>{label}</b><div style={{marginLeft:"auto",width:54,height:54,borderRadius:"50%",background:P.ink,display:"grid",placeItems:"center"}}><Icon type="check" size={31} color={P.white}/></div></div>)}</div>
    </div>
  </AbsoluteFill>;
};

const ResultScene = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = ["Fewer calls.","Fewer mistakes.","More control."];
  return <AbsoluteFill style={{fontFamily:font,color:P.white,opacity:wipe(frame,duration),background:P.violet,overflow:"hidden"}}>
    <div style={{position:"absolute",inset:-200,background:"repeating-linear-gradient(135deg,transparent 0 80px,rgba(255,255,255,.05) 80px 84px)",transform:`translateX(${frame*2}px)`}}/>
    <div style={{position:"absolute",left:70,right:70,top:140}}><div style={{...pop(frame,fps),fontSize:26,fontWeight:800,letterSpacing:3,color:P.lime}}>WHAT CHANGES?</div>{words.map((w,i)=><div key={w} style={{...pop(frame,fps,15+i*18),fontSize:i===2?101:82,lineHeight:1,letterSpacing:-5,fontWeight:900,marginTop:54,color:i===2?P.lime:P.white}}>{w}</div>)}<div style={{...pop(frame,fps,82),marginTop:95,padding:"42px",borderRadius:32,background:P.ink,display:"flex",alignItems:"center",gap:26}}><Icon type="check" size={70} color={P.lime}/><span style={{fontSize:33,lineHeight:1.3}}>You see what needs attention before it becomes a problem.</span></div></div>
  </AbsoluteFill>;
};

const AnimatedCTA = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ring = interpolate(frame,[0,duration],[0,360]);
  return <AbsoluteFill style={{fontFamily:font,color:P.white,opacity:wipe(frame,duration)}}>
    <BubbleBackground frame={frame}/>
    <div style={{position:"absolute",left:"50%",top:235,width:260,height:260,borderRadius:"50%",border:`5px dashed ${P.blue}`,transform:`translateX(-50%) rotate(${ring}deg)`}}/>
    <div style={{...pop(frame,fps,5),position:"absolute",left:"50%",top:280,transform:`translateX(-50%) ${pop(frame,fps,5).transform}`,width:170,height:170,borderRadius:45,background:P.white,display:"grid",placeItems:"center"}}><Img src={staticFile("stayflow-mark.svg")} style={{width:145,height:145}}/></div>
    <div style={{position:"absolute",left:65,right:65,top:590,textAlign:"center"}}><div style={{...pop(frame,fps,20),fontSize:29,color:P.lime,fontWeight:800,letterSpacing:3}}>MEET STAYFLOW</div><h2 style={{...pop(frame,fps,30),fontSize:101,lineHeight:.92,letterSpacing:-6,margin:"36px 0 0"}}>Run your property<br/><span style={{color:P.blue}}>with clarity.</span></h2><p style={{...pop(frame,fps,45),fontSize:35,lineHeight:1.45,color:"#b7c8de",margin:"48px auto 0",maxWidth:870}}>Rooms, tenants, rent, payments and daily work in one reliable place.</p><div style={{...pop(frame,fps,63),marginTop:75,padding:"32px 28px",borderRadius:28,background:P.lime,color:P.ink}}><b style={{display:"block",fontSize:42}}>Book a free 15-minute demo</b><span style={{display:"block",fontSize:28,marginTop:10}}>stayflowtech@gmail.com</span></div></div>
  </AbsoluteFill>;
};

export const StayflowAnimated01 = () => {
  const scene = 160;
  const transition = () => <TransitionSeries.Transition presentation={crossfade()} timing={linearTiming({durationInFrames:12})}/>;
  return <AbsoluteFill style={{background:P.ink}}>
    <Audio src={staticFile("music/close-up-mixkit.mp3")} volume={(f) => interpolate(f, [0, 18, 840, 899], [0, 0.16, 0.16, 0], clamp)} />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={scene}><KineticHook duration={scene}/></TransitionSeries.Sequence>{transition()}
      <TransitionSeries.Sequence durationInFrames={scene}><MergeScene duration={scene}/></TransitionSeries.Sequence>{transition()}
      <TransitionSeries.Sequence durationInFrames={scene}><AudienceScene duration={scene}/></TransitionSeries.Sequence>{transition()}
      <TransitionSeries.Sequence durationInFrames={scene}><FlowScene duration={scene}/></TransitionSeries.Sequence>{transition()}
      <TransitionSeries.Sequence durationInFrames={scene}><ResultScene duration={scene}/></TransitionSeries.Sequence>{transition()}
      <TransitionSeries.Sequence durationInFrames={scene}><AnimatedCTA duration={scene}/></TransitionSeries.Sequence>
    </TransitionSeries>
  </AbsoluteFill>;
};
