import React from "react";
import {StayflowAnimated01} from "./animated-reel";
import {StayflowReel02} from "./reel-02";
import {TransitionSeries, linearTiming} from "@remotion/transitions";
import {fade as crossfade} from "@remotion/transitions/fade";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  interpolate,
  registerRoot,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const C = {
  navy: "#101b35",
  navy2: "#162846",
  blue: "#20a9ff",
  cyan: "#78d1ff",
  white: "#f8fbff",
  muted: "#b8c8da",
  amber: "#f2ad32",
  green: "#32bc7c",
};

const font = "'Arial', 'Helvetica Neue', sans-serif";

// Keep scene boundaries opaque. Fading each scene to zero exposed the
// composition background for a frame and appeared as flicker on phones.
const fade = () => 1;

const rise = (frame, fps, delay = 0, distance = 60) => {
  const value = spring({frame: frame - delay, fps, config: {damping: 18, stiffness: 120}});
  return {opacity: value, transform: "translateY(" + (1 - value) * distance + "px)"};
};

const Brand = ({dark = true}) => (
  <div style={{display: "flex", alignItems: "center", gap: 18}}>
    <div style={{width: 68, height: 68, borderRadius: 18, background: dark ? "#fff" : C.navy, display: "grid", placeItems: "center"}}>
      <Img src={staticFile("stayflow-mark.svg")} style={{width: 60, height: 60}} />
    </div>
    <span style={{fontFamily: font, fontWeight: 800, fontSize: 47, letterSpacing: -1.5, color: dark ? C.white : C.navy}}>Stayflow</span>
  </div>
);

const Scene = ({children, frame, duration, background = C.navy, style = {}}) => (
  <AbsoluteFill style={{background, opacity: fade(frame, duration), fontFamily: font, color: C.white, padding: "100px 72px 120px", overflow: "hidden", ...style}}>
    {children}
  </AbsoluteFill>
);

const Tag = ({children}) => (
  <div style={{display: "inline-flex", padding: "12px 20px", border: "2px solid " + C.blue, borderRadius: 999, color: C.cyan, fontWeight: 700, fontSize: 24, letterSpacing: 2.4, textTransform: "uppercase"}}>
    {children}
  </div>
);

const Hook = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zoom = interpolate(frame, [0, duration], [1.05, 1.15]);
  return (
    <Scene frame={frame} duration={duration} style={{padding: 0}}>
      <Img src={staticFile("property-record-chaos.jpg")} style={{position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", transform: "scale(" + zoom + ")"}} />
      <AbsoluteFill style={{background: "linear-gradient(0deg, rgba(8,18,40,.98) 5%, rgba(8,18,40,.62) 64%, rgba(8,18,40,.25))"}} />
      <div style={{position: "absolute", left: 72, right: 72, top: 92, ...rise(frame, fps, 0, 30)}}><Brand /></div>
      <div style={{position: "absolute", left: 72, right: 72, bottom: 180}}>
        <div style={rise(frame, fps, 12)}><Tag>For property owners</Tag></div>
        <h1 style={{...rise(frame, fps, 20), fontSize: 94, lineHeight: .95, letterSpacing: -5, margin: "34px 0 0", maxWidth: 930}}>
          Still managing your PG with <span style={{color: C.cyan}}>Excel, notebooks & WhatsApp?</span>
        </h1>
        <div style={{...rise(frame, fps, 38), marginTop: 42, height: 7, width: interpolate(frame, [38, 88], [0, 780], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}), background: C.blue, borderRadius: 8}} />
      </div>
    </Scene>
  );
};

const ChaosToClarity = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const items = [
    ["Excel files", "Different version"],
    ["Paper register", "Hard to search"],
    ["Chat messages", "Easy to miss"],
  ];
  return (
    <Scene frame={frame} duration={duration} background={C.white} style={{color: C.navy}}>
      <div style={rise(frame, fps, 0)}><Tag>There is a better way</Tag></div>
      <h2 style={{...rise(frame, fps, 10), fontSize: 84, lineHeight: .95, letterSpacing: -4, margin: "36px 0 28px"}}>One place.<br />One reliable answer.</h2>
      <p style={{...rise(frame, fps, 24), color: "#54677e", fontSize: 37, lineHeight: 1.35, margin: 0}}>Rooms, tenants, rent, payments and daily work—connected.</p>
      <div style={{marginTop: 74, display: "grid", gap: 22}}>
        {items.map(([title, note], i) => (
          <div key={title} style={{...rise(frame, fps, 30 + i * 7, 35), display: "flex", alignItems: "center", justifyContent: "space-between", padding: "31px 34px", border: "2px solid #d9e4ef", borderRadius: 24, background: "#fff"}}>
            <div style={{display: "flex", alignItems: "center", gap: 24}}><span style={{width: 26, height: 26, borderRadius: 8, background: "#dce8f3"}} /><b style={{fontSize: 34}}>{title}</b></div>
            <span style={{fontSize: 26, color: "#7a899b", textDecoration: "line-through"}}>{note}</span>
          </div>
        ))}
      </div>
      <div style={{...rise(frame, fps, 62), marginTop: 28, padding: "34px", borderRadius: 26, background: C.navy, color: C.white, display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        <Brand /><span style={{fontSize: 30, color: C.cyan, fontWeight: 700}}>Clear. Current. Connected.</span>
      </div>
    </Scene>
  );
};

const DashboardCard = ({frame, fps}) => (
  <div style={{...rise(frame, fps, 24), marginTop: 56, padding: 34, borderRadius: 32, background: C.navy2, border: "2px solid #2b466c", boxShadow: "0 30px 90px rgba(0,0,0,.35)"}}>
    <div style={{display: "flex", justifyContent: "space-between", color: C.muted, fontSize: 25}}><b style={{color: C.white}}>Live occupancy</b><span>Today</span></div>
    <div style={{display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginTop: 28}}>
      {[["42","Occupied",C.blue],["6","Available",C.green],["2","Due",C.amber]].map(([n,l,color],i) => (
        <div key={l} style={{padding: "28px 20px", borderRadius: 22, background: "#1d3154"}}>
          <strong style={{display: "block", fontSize: 65, color}}>{Math.round(interpolate(frame, [26 + i * 5, 70 + i * 5], [0, Number(n)], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}))}</strong>
          <span style={{fontSize: 24, color: C.muted}}>{l}</span>
        </div>
      ))}
    </div>
    <div style={{height: 18, borderRadius: 20, background: "#263b5d", overflow: "hidden", marginTop: 30}}><div style={{height: "100%", width: interpolate(frame, [38, 94], [0, 87.5], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) + "%", background: C.blue}} /></div>
    <div style={{display: "flex", justifyContent: "space-between", marginTop: 16, color: C.muted, fontSize: 23}}><span>48 total beds</span><span>87.5% occupied</span></div>
  </div>
);

const OutcomeScene = ({duration, tag, title, accent, children, type}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <Scene frame={frame} duration={duration} background={C.navy}>
      <div style={rise(frame, fps, 0)}><Tag>{tag}</Tag></div>
      <h2 style={{...rise(frame, fps, 10), fontSize: 88, lineHeight: .95, letterSpacing: -4.5, margin: "38px 0 0"}}>{title}<span style={{color: accent}}>.</span></h2>
      <p style={{...rise(frame, fps, 18), maxWidth: 920, fontSize: 34, color: C.muted, lineHeight: 1.4, margin: "34px 0 0"}}>{children}</p>
      {type === "occupancy" && <DashboardCard frame={frame} fps={fps} />}
      {type === "rent" && <RentCard frame={frame} fps={fps} />}
      {type === "records" && <RecordsCard frame={frame} fps={fps} />}
    </Scene>
  );
};

const RentCard = ({frame, fps}) => (
  <div style={{...rise(frame, fps, 25), marginTop: 58, borderRadius: 34, background: C.white, color: C.navy, padding: 38}}>
    <div style={{fontSize: 27, color: "#64758a"}}>Monthly collection</div>
    <div style={{fontSize: 78, fontWeight: 800, letterSpacing: -3, marginTop: 8}}>₹2,40,000</div>
    <div style={{display: "grid", gap: 18, marginTop: 35}}>
      {[["Paid","38 tenants",C.green],["Due today","2 tenants",C.amber],["Reminder scheduled","Tomorrow · 10:00",C.blue]].map(([label,note,color],i) => (
        <div key={label} style={{...rise(frame, fps, 38 + i * 8, 30), display: "flex", alignItems: "center", justifyContent: "space-between", padding: "25px 24px", background: "#f0f5fa", borderRadius: 19}}>
          <div style={{display: "flex", alignItems: "center", gap: 18}}><i style={{width: 18, height: 18, borderRadius: "50%", background: color}} /><b style={{fontSize: 29}}>{label}</b></div><span style={{fontSize: 24, color: "#67788c"}}>{note}</span>
        </div>
      ))}
    </div>
  </div>
);

const RecordsCard = ({frame, fps}) => (
  <div style={{...rise(frame, fps, 25), marginTop: 54, display: "grid", gap: 18}}>
    {[["Tenant profile","Lease, contacts and family","ID"],["Payment history","Invoices and receipts","₹"],["Maintenance","Status and resolution","✓"]].map(([title,note,icon],i) => (
      <div key={title} style={{...rise(frame, fps, 34 + i * 8), display: "grid", gridTemplateColumns: "82px 1fr 48px", alignItems: "center", gap: 24, background: "#1a2c4b", border: "2px solid #2b466c", borderRadius: 25, padding: "28px 30px"}}>
        <div style={{width: 72, height: 72, borderRadius: 20, background: "#dff4ff", color: "#087dc4", display: "grid", placeItems: "center", fontSize: 28, fontWeight: 800}}>{icon}</div>
        <div><b style={{fontSize: 32}}>{title}</b><span style={{display: "block", color: C.muted, fontSize: 24, marginTop: 5}}>{note}</span></div>
        <span style={{fontSize: 32, color: C.green}}>●</span>
      </div>
    ))}
  </div>
);

const CTA = ({duration}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pulse = 1 + Math.sin(frame / 9) * .015;
  const ctaRise = rise(frame, fps, 50);
  return (
    <Scene frame={frame} duration={duration} background={C.white} style={{color: C.navy, alignItems: "center", justifyContent: "center", textAlign: "center"}}>
      <div style={{...rise(frame, fps, 0), marginBottom: 55}}><Brand dark={false} /></div>
      <div style={rise(frame, fps, 12)}><Tag>Property management, simplified</Tag></div>
      <h2 style={{...rise(frame, fps, 22), fontSize: 104, lineHeight: .92, letterSpacing: -6, margin: "45px 0 0"}}>Meet<br /><span style={{color: C.blue}}>Stayflow.</span></h2>
      <p style={{...rise(frame, fps, 35), maxWidth: 850, fontSize: 38, lineHeight: 1.4, color: "#52657b", margin: "45px auto 0"}}>One reliable place for rooms, tenants, rent, payments and everyday work.</p>
      <div style={{...ctaRise, transform: ctaRise.transform + " scale(" + pulse + ")", marginTop: 72, background: C.blue, color: "#08213a", borderRadius: 28, padding: "30px 48px"}}>
        <strong style={{display: "block", fontSize: 43}}>Book a free 15-minute demo</strong>
        <span style={{display: "block", fontSize: 29, marginTop: 11, fontWeight: 600}}>stayflowtech@gmail.com</span>
      </div>
      <p style={{...rise(frame, fps, 65), marginTop: 52, fontSize: 25, color: "#718195", textTransform: "uppercase", letterSpacing: 3}}>PG · Hostel · Co-living · Apartments</p>
    </Scene>
  );
};

export const StayflowReel01 = () => {
  const scene = 160;
  const transition = () => <TransitionSeries.Transition presentation={crossfade()} timing={linearTiming({durationInFrames: 12})} />;
  return (
    <AbsoluteFill style={{background: C.navy}}>
      <Audio src={staticFile("music/close-up-mixkit.mp3")} volume={(f) => interpolate(f, [0, 18, 840, 899], [0, 0.16, 0.16, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})} />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scene}><Hook duration={scene} /></TransitionSeries.Sequence>{transition()}
        <TransitionSeries.Sequence durationInFrames={scene}><ChaosToClarity duration={scene} /></TransitionSeries.Sequence>{transition()}
        <TransitionSeries.Sequence durationInFrames={scene}><OutcomeScene duration={scene} tag="Occupancy" title="Know every vacancy" accent={C.blue} type="occupancy">See occupied rooms and available beds without calling your staff.</OutcomeScene></TransitionSeries.Sequence>{transition()}
        <TransitionSeries.Sequence durationInFrames={scene}><OutcomeScene duration={scene} tag="Billing" title="Know who has paid" accent={C.amber} type="rent">Track invoices, balances, receipts and scheduled reminders.</OutcomeScene></TransitionSeries.Sequence>{transition()}
        <TransitionSeries.Sequence durationInFrames={scene}><OutcomeScene duration={scene} tag="Records" title="Find the full history" accent={C.green} type="records">Keep every tenant, payment and maintenance record connected.</OutcomeScene></TransitionSeries.Sequence>{transition()}
        <TransitionSeries.Sequence durationInFrames={scene}><CTA duration={scene} /></TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};

const Root = () => (<>
  <Composition id="StayflowReel01" component={StayflowReel01} durationInFrames={900} fps={30} width={1080} height={1920} />
  <Composition id="StayflowAnimated01" component={StayflowAnimated01} durationInFrames={900} fps={30} width={1080} height={1920} />
  <Composition id="StayflowReel02" component={StayflowReel02} durationInFrames={900} fps={30} width={1080} height={1920} />
</>);

registerRoot(Root);
