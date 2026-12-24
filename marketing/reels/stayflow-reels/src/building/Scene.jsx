import React, {useLayoutEffect, useMemo} from "react";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {Easing, interpolate, spring} from "remotion";
import * as THREE from "three";
import {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {FLOORS, ROOM, beds, due, free} from "./data";
import {FOV, cameraAt} from "./camera";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"};
const ramp = (t, a, b, from = 0, to = 1, easing = Easing.inOut(Easing.cubic)) => interpolate(t, [a, b], [from, to], {...clamp, easing});
const pop = (t, at, damping = 13) => spring({frame: (t - at) * 30, fps: 30, config: {damping, stiffness: 130}});

export const FREE_AT = 10.6;
export const DUE_AT = 13.1;
export const LIGHT_AT = 8.75;
export const slideOf = (bed, t) => {
  const f = free.findIndex((b) => b.name === bed.name);
  if (f >= 0) return pop(t, FREE_AT + f * 0.3) * (1 - ramp(t, 12.35, 12.9));
  const d = due.findIndex((b) => b.name === bed.name);
  if (d >= 0) return pop(t, DUE_AT + d * 0.3) * (1 - ramp(t, 14.95, 15.5));
  return 0;
};

const mix = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k);

const CameraRig = ({t}) => {
  const camera = useThree((s) => s.camera);
  useLayoutEffect(() => {
    const {position, target} = cameraAt(t);
    camera.position.set(...position);
    camera.lookAt(...target);
    camera.updateProjectionMatrix();
  }, [camera, t]);
  return null;
};

const useGeo = () => useMemo(() => ({
  frame: new RoundedBoxGeometry(0.66, 0.2, 1.62, 3, 0.05),
  head: new RoundedBoxGeometry(0.66, 0.56, 0.08, 3, 0.03),
  mattress: new RoundedBoxGeometry(0.6, 0.17, 1.52, 4, 0.07),
  pillow: new RoundedBoxGeometry(0.44, 0.12, 0.28, 4, 0.05),
  blanket: new RoundedBoxGeometry(0.63, 0.2, 1.06, 4, 0.08),
  body: new THREE.CapsuleGeometry(0.17, 0.72, 8, 18),
  face: new THREE.SphereGeometry(0.125, 24, 18),
}), []);

const Bed = ({bed, t, lit, geo}) => {
  const slide = slideOf(bed, t);
  const isFree = bed.kind === "f";
  const paid = bed.kind === "d" ? ramp(t, 17.4, 17.9) : 1;
  const accent = isFree ? "#2c8cff" : "#ffb21f";
  const glow = Math.min(1, slide) * (isFree ? 0.95 : 0.8);
  const dim = 0.35 + 0.65 * lit;
  const cloth = bed.kind === "d" ? mix("#c9bfae", accent, Math.min(1, slide)) : new THREE.Color("#c9bfae");
  return (
    <group position={[bed.x, bed.y + slide * 0.1, bed.z + slide * 1.35]}>
      <mesh geometry={geo.frame} position={[0, 0.16, 0]} castShadow receiveShadow><meshStandardMaterial color={mix("#7a5a48", "#a06f4e", lit)} roughness={0.6} /></mesh>
      <mesh geometry={geo.head} position={[0, 0.34, -0.8]} castShadow><meshStandardMaterial color={mix("#7a5a48", "#a06f4e", lit)} roughness={0.6} /></mesh>
      <mesh geometry={geo.mattress} position={[0, 0.33, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={isFree ? mix("#f3f6fb", accent, Math.min(1, slide)) : "#f3f6fb"} emissive={accent} emissiveIntensity={isFree ? glow : 0} roughness={0.8} />
      </mesh>
      <mesh geometry={geo.pillow} position={[0, 0.45, -0.56]} rotation={[-0.12, 0, 0]} castShadow><meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.12 * dim} roughness={0.9} /></mesh>
      {!isFree && (
        <>
          <mesh geometry={geo.blanket} position={[0, 0.37, 0.2]} castShadow><meshStandardMaterial color={cloth} emissive={accent} emissiveIntensity={bed.kind === "d" ? glow * (1 - paid * 0) : 0} roughness={0.9} /></mesh>
          <mesh geometry={geo.body} position={[0, 0.44, 0.12]} rotation={[Math.PI / 2, 0, 0]} castShadow><meshStandardMaterial color={cloth} emissive={accent} emissiveIntensity={bed.kind === "d" ? glow : 0} roughness={0.9} /></mesh>
          <mesh geometry={geo.face} position={[0, 0.55, -0.52]} scale={[1, 0.95, 1.1]} castShadow><meshStandardMaterial color="#9c6a4a" roughness={0.7} /></mesh>
          <mesh geometry={geo.face} position={[0, 0.575, -0.57]} scale={[1.07, 0.95, 1.05]}><meshStandardMaterial color="#1c1a22" roughness={0.9} /></mesh>
        </>
      )}
    </group>
  );
};

const Box = ({at, size, color, emissive = "#000", power = 0, rough = 0.85}) => (
  <mesh position={at} castShadow receiveShadow><boxGeometry args={size} /><meshStandardMaterial color={color} emissive={emissive} emissiveIntensity={power} roughness={rough} /></mesh>
);

const Building = ({t, geo}) => {
  const W = ROOM.w * 3;
  const H = ROOM.h * FLOORS.length;
  return (
    <group>
      {FLOORS.map((_, i) => {
        const lit = ramp(t, LIGHT_AT + i * 0.28, LIGHT_AT + 0.18 + i * 0.28, 0, 1, Easing.out(Easing.quad));
        const y = i * ROOM.h;
        const wall = mix("#4b5c8f", "#fbf0dc", lit);
        return (
          <group key={i}>
            <Box at={[0, y, 0]} size={[W + 0.3, 0.14, ROOM.d + 0.3]} color={mix("#6a7bb0", "#ffffff", lit)} />
            <Box at={[0, y + ROOM.h / 2, -ROOM.d / 2]} size={[W + 0.1, ROOM.h, 0.1]} color={wall} emissive="#ffcf87" power={lit * 0.42} />
            {[0, 1, 2, 3].map((c) => <Box key={c} at={[(c - 1.5) * ROOM.w, y + ROOM.h / 2, 0]} size={[0.1, ROOM.h, ROOM.d]} color={wall} emissive="#ffcf87" power={lit * 0.26} />)}
            {[0, 1, 2].map((r) => (
              <group key={r} position={[(r - 1) * ROOM.w, y, 0]}>
                <Box at={[0, 1.3, -ROOM.d / 2 + 0.07]} size={[0.86, 0.72, 0.05]} color="#ffffff" />
                <Box at={[0, 1.3, -ROOM.d / 2 + 0.1]} size={[0.74, 0.6, 0.04]} color="#20325e" emissive="#6fa8ff" power={0.25 + lit * 0.35} rough={0.2} />
                <Box at={[0, 1.3, -ROOM.d / 2 + 0.13]} size={[0.04, 0.6, 0.03]} color="#ffffff" />
                <mesh position={[0, ROOM.h - 0.17, 0.1]}><sphereGeometry args={[0.1, 20, 14]} /><meshStandardMaterial color="#fff3d6" emissive="#ffd68a" emissiveIntensity={lit * 2.2} /></mesh>
              </group>
            ))}
            {beds.filter((b) => b.floor === i).map((b) => <Bed key={b.name} bed={b} t={t} lit={lit} geo={geo} />)}
          </group>
        );
      })}
      <Box at={[0, H, 0]} size={[W + 0.5, 0.2, ROOM.d + 0.5]} color="#2c8cff" />
      <Box at={[0, H + 0.24, ROOM.d / 2 + 0.2]} size={[W + 0.5, 0.3, 0.08]} color="#2c8cff" />
      <group position={[2.7, H + 0.1, -0.3]} scale={0.62}>
        <mesh position={[0, 0.75, 0]} castShadow><cylinderGeometry args={[0.55, 0.55, 0.95, 32]} /><meshStandardMaterial color="#17213b" roughness={0.5} /></mesh>
        <mesh position={[0, 1.27, 0]} castShadow><cylinderGeometry args={[0.24, 0.58, 0.16, 32]} /><meshStandardMaterial color="#17213b" roughness={0.5} /></mesh>
      </group>
      <Box at={[0, -0.16, 0.7]} size={[W + 2.6, 0.2, ROOM.d + 3]} color="#3d5185" />
    </group>
  );
};

const label = (w, h, draw) => {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
};

// The old way: a phone, two registers and a clock that keeps running.
const OldWay = ({t}) => {
  const maps = useMemo(() => {
    const spine = (text, bg) => label(1024, 210, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = "#fff"; g.fillRect(70, 32, w - 140, h - 64); g.fillStyle = "#17213b"; g.font = "700 92px 'Bricolage Grotesque'"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, w / 2, h / 2 + 6); });
    return {
      rent: spine("Rent register", "#b3303a"),
      tenant: spine("Tenant register", "#23714f"),
      phone: label(560, 1120, (g, w, h) => { g.fillStyle = "#101a33"; g.fillRect(0, 0, w, h); g.fillStyle = "#70d2ff"; g.beginPath(); g.arc(w / 2, 360, 120, 0, 7); g.fill(); g.fillStyle = "#17213b"; g.font = "700 130px 'Bricolage Grotesque'"; g.textAlign = "center"; g.fillText("R", w / 2, 407); g.fillStyle = "#fff"; g.font = "700 76px 'Bricolage Grotesque'"; g.fillText("Raju, 2nd floor", w / 2, 600); g.font = "500 58px 'Hanken Grotesk'"; g.fillStyle = "#c3cee3"; g.fillText("Calling…", w / 2, 690); g.fillStyle = "#e5484d"; g.beginPath(); g.arc(w / 2, 930, 88, 0, 7); g.fill(); }),
      clock: label(512, 512, (g, w) => { g.fillStyle = "#fff"; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); g.fillStyle = "#17213b"; for (let i = 0; i < 12; i++) { g.save(); g.rotate((i * Math.PI) / 6); g.fillRect(-7, -222, 14, i % 3 ? 26 : 50); g.restore(); } }),
    };
  }, []);
  if (t < 3.2 || t > 9.2) return null;
  const drop = (at, y, h = 11) => { const p = spring({frame: (t - at + 0.32) * 30, fps: 30, config: {damping: 11, stiffness: 120, mass: 0.8}}); return y + (1 - p) * h; };
  const out = ramp(t, 7.85, 8.65, 0, 1, Easing.in(Easing.cubic));
  const shake = t > 3.7 && t < 4.75 ? Math.sin(t * 95) * 0.035 : 0;
  const S = [-0.95, 1.05, 5];
  const rise = pop(t, 3.22, 18);
  return (
    <>
    <pointLight position={[-1.5, 6.5, 11]} intensity={130 * rise * (1 - out)} distance={16} color="#ffe9c9" />
    <group position={[S[0] - out * 17, S[1] - (1 - rise) * 6 + out * 3, S[2]]} rotation={[0, 0, out * 0.9]}>
      <Box at={[0, -0.16, 0.1]} size={[6.1, 0.3, 3]} color="#c08a5c" rough={0.55} />
      <group visible={t > 4.89} position={[1.05, drop(5.25, 0.34), 0.1]} rotation={[0, 0.1, 0]}>
        <Box at={[0, 0, 0]} size={[3.5, 0.68, 2.3]} color="#b3303a" />
        <mesh position={[0, 0, 1.156]}><planeGeometry args={[3.5, 0.68]} /><meshStandardMaterial map={maps.rent} roughness={0.7} /></mesh>
      </group>
      <group visible={t > 5.39} position={[0.95, drop(5.75, 1.01), 0.12]} rotation={[0, -0.13, 0]}>
        <Box at={[0, 0, 0]} size={[3.35, 0.66, 2.2]} color="#23714f" />
        <mesh position={[0, 0, 1.106]}><planeGeometry args={[3.35, 0.66]} /><meshStandardMaterial map={maps.tenant} roughness={0.7} /></mesh>
      </group>
      <group visible={t > 3.14} position={[-1.75 + shake, drop(3.5, 1.27), 0.6]} rotation={[-0.14, 0.32, shake * 0.8]}>
        <mesh castShadow><boxGeometry args={[1.32, 2.6, 0.14]} /><meshStandardMaterial color="#0b1122" roughness={0.3} /></mesh>
        <mesh position={[0, 0, 0.076]}><planeGeometry args={[1.2, 2.42]} /><meshStandardMaterial map={maps.phone} emissive="#ffffff" emissiveMap={maps.phone} emissiveIntensity={0.7} roughness={0.4} /></mesh>
      </group>
      <group visible={t > 6.39} position={[1.15, drop(6.75, 2.24), 0.3]} rotation={[-0.1, -0.12, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><cylinderGeometry args={[0.92, 0.92, 0.24, 48]} /><meshStandardMaterial color="#ffb21f" roughness={0.4} /></mesh>
        <mesh position={[0, 0, 0.125]}><circleGeometry args={[0.8, 48]} /><meshStandardMaterial map={maps.clock} roughness={0.6} /></mesh>
        <group position={[0, 0, 0.15]} rotation={[0, 0, -Math.max(0, t - 6.6) * 11]}><mesh position={[0, 0.29, 0]}><boxGeometry args={[0.055, 0.62, 0.02]} /><meshBasicMaterial color="#17213b" /></mesh></group>
        <group position={[0, 0, 0.17]} rotation={[0, 0, -Math.max(0, t - 6.6) * 1.1 - 1]}><mesh position={[0, 0.19, 0]}><boxGeometry args={[0.075, 0.42, 0.02]} /><meshBasicMaterial color="#e5484d" /></mesh></group>
      </group>
    </group>
    </>
  );
};

export const Scene = ({t}) => {
  const geo = useGeo();
  const day = ramp(t, 8.6, 9.9);
  return (
    <ThreeCanvas width={1080} height={1920} shadows camera={{fov: FOV, near: 0.1, far: 200, position: [0, 6, 22]}} gl={{antialias: true, toneMapping: THREE.ACESFilmicToneMapping}}>
      <CameraRig t={t} />
      <hemisphereLight args={["#d5e0ff", "#4a5a8c", 1.55 + day * 0.65]} />
      <directionalLight position={[7, 15, 13]} intensity={1.35 + day * 1.25} color={mix("#b9caff", "#fff4e0", day)} castShadow shadow-mapSize={[4096, 4096]} shadow-radius={5} shadow-bias={-0.0005} shadow-normalBias={0.03}>
        <orthographicCamera attach="shadow-camera" args={[-13, 13, 13, -13, 1, 50]} />
      </directionalLight>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.27, 0]} receiveShadow><planeGeometry args={[200, 200]} /><shadowMaterial opacity={0.32} /></mesh>
      <Building t={t} geo={geo} />
      <OldWay t={t} />
    </ThreeCanvas>
  );
};
