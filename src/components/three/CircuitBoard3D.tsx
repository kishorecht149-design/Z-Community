'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, RoundedBox } from '@react-three/drei';
import type * as THREE from 'three';

function CircuitBoardMesh({ variant = 'hero' }: { variant?: 'hero' | 'product' }) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.32) * 0.18 + (variant === 'product' ? t * 0.25 : 0);
      groupRef.current.rotation.x = 0.42 + Math.cos(t * 0.25) * 0.05;
    }
    if (pulseRef.current) {
      const s = 1 + Math.sin(t * 2.8) * 0.14;
      pulseRef.current.scale.set(s, 1, s);
    }
  });

  const pinOffsets = [-0.7, -0.5, -0.3, -0.1, 0.1, 0.3, 0.5, 0.7];

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Matte Midnight Navy FR4 PCB Substrate */}
      <RoundedBox args={[4.2, 0.14, 2.8]} radius={0.05} smoothness={4}>
        <meshStandardMaterial color="#0d1b2a" roughness={0.55} metalness={0.25} />
      </RoundedBox>

      {/* Copper Perimeter Ground Plane */}
      <mesh position={[0, 0.073, 0]}>
        <boxGeometry args={[3.95, 0.01, 2.55]} />
        <meshStandardMaterial color="#13263b" roughness={0.4} metalness={0.45} />
      </mesh>

      {/* Copper Bus Traces */}
      {[-0.85, -0.45, 0.45, 0.85].map((z, idx) => (
        <mesh key={`trace-h-${idx}`} position={[0, 0.08, z]}>
          <boxGeometry args={[3.4, 0.012, 0.035]} />
          <meshStandardMaterial color="#A86C3B" roughness={0.28} metalness={0.85} />
        </mesh>
      ))}
      {[-1.35, -0.95, 0.95, 1.35].map((x, idx) => (
        <mesh key={`trace-v-${idx}`} position={[x, 0.08, 0]}>
          <boxGeometry args={[0.035, 0.012, 2.1]} />
          <meshStandardMaterial color="#A86C3B" roughness={0.28} metalness={0.85} />
        </mesh>
      ))}

      {/* Central LQFP-100 Silicon Microcontroller */}
      <RoundedBox args={[1.1, 0.16, 1.1]} radius={0.02} position={[0, 0.15, 0]}>
        <meshStandardMaterial color="#161a20" roughness={0.35} metalness={0.4} />
      </RoundedBox>

      {/* Laser-etched Z-Labs Core Die Mark */}
      <mesh position={[0, 0.235, 0]}>
        <boxGeometry args={[0.42, 0.008, 0.42]} />
        <meshStandardMaterial color="#A86C3B" roughness={0.25} metalness={0.9} />
      </mesh>

      {/* Electric Cyan Telemetry Ring */}
      <mesh ref={pulseRef} position={[0, 0.085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.82, 0.86, 48]} />
        <meshStandardMaterial
          color="#00A6C7"
          emissive="#00A6C7"
          emissiveIntensity={1.4}
          roughness={0.2}
        />
      </mesh>

      {/* Gold ENIG QFP Pins */}
      {pinOffsets.map((offset, i) => (
        <React.Fragment key={`pins-${i}`}>
          <mesh position={[offset * 0.65, 0.11, 0.62]}>
            <boxGeometry args={[0.04, 0.04, 0.16]} />
            <meshStandardMaterial color="#d4af37" metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[offset * 0.65, 0.11, -0.62]}>
            <boxGeometry args={[0.04, 0.04, 0.16]} />
            <meshStandardMaterial color="#d4af37" metalness={0.92} roughness={0.2} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Power Inductors & MLCC Capacitors */}
      <RoundedBox args={[0.45, 0.24, 0.45]} radius={0.03} position={[-1.45, 0.19, -0.7]}>
        <meshStandardMaterial color="#2a3542" roughness={0.4} metalness={0.6} />
      </RoundedBox>
      <RoundedBox args={[0.45, 0.24, 0.45]} radius={0.03} position={[-1.45, 0.19, 0.7]}>
        <meshStandardMaterial color="#2a3542" roughness={0.4} metalness={0.6} />
      </RoundedBox>

      {/* USB-C Shielded Connector */}
      <RoundedBox args={[0.36, 0.22, 0.64]} radius={0.03} position={[1.88, 0.18, 0]}>
        <meshStandardMaterial color="#c0c8d0" roughness={0.22} metalness={0.92} />
      </RoundedBox>

      {/* Corner Mounting Copper Vias */}
      {[
        [-1.85, -1.15],
        [1.85, -1.15],
        [-1.85, 1.15],
        [1.85, 1.15],
      ].map(([x, z], idx) => (
        <mesh key={`via-${idx}`} position={[x, 0.08, z]}>
          <cylinderGeometry args={[0.09, 0.09, 0.03, 24]} />
          <meshStandardMaterial color="#A86C3B" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

export function CircuitBoard3D({
  variant = 'hero',
  className = '',
}: {
  variant?: 'hero' | 'product';
  className?: string;
}) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (reducedMotion || !webglSupported) {
    return (
      <div
        className={`relative flex items-center justify-center rounded-xl border border-[#A86C3B]/35 bg-[#0c1724] p-6 ${className}`}
      >
        <svg viewBox="0 0 400 260" className="w-full max-w-md" aria-label="Z-Electronics PCB Schematic">
          <rect x="20" y="20" width="360" height="220" rx="12" fill="#101D2B" stroke="#A86C3B" strokeWidth="1.5" />
          <path d="M50 70 H155 M245 70 H350 M50 190 H155 M245 190 H350" stroke="#A86C3B" strokeWidth="1.5" />
          <rect x="155" y="85" width="90" height="90" rx="6" fill="#192A3D" stroke="#00A6C7" strokeWidth="1.8" />
          <text x="200" y="135" textAnchor="middle" fill="#F3EDE0" fontSize="14" fontFamily="monospace">
            Z-CORE MCU
          </text>
          <circle cx="50" cy="70" r="4" fill="#00A6C7" />
          <circle cx="350" cy="190" r="4" fill="#00A6C7" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full min-h-[320px] ${className}`}>
      <Suspense
        fallback={
          <div className="w-full h-full min-h-[320px] rounded-xl bg-[#0d1826] border border-[#A86C3B]/30 flex items-center justify-center text-xs uppercase tracking-[0.2em] text-[#9FB0C2]">
            Initializing 3D PCB Workbench…
          </div>
        }
      >
        <Canvas camera={{ position: [0, 2.5, 4.4], fov: 40 }} dpr={[1, 1.75]}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[4, 6, 4]} intensity={1.8} color="#F3EDE0" />
          <pointLight position={[-3, 2, -2]} intensity={1.4} color="#00A6C7" />
          <pointLight position={[3, 1.5, 2]} intensity={1.1} color="#A86C3B" />
          <CircuitBoardMesh variant={variant} />
          <OrbitControls
            enableZoom={variant === 'product'}
            enablePan={false}
            maxPolarAngle={Math.PI / 2.1}
            minPolarAngle={Math.PI / 6}
          />
        </Canvas>
      </Suspense>
      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[#101D2B]/85 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#9FB0C2] border border-[#A86C3B]/30">
        <span className="h-2 w-2 rounded-full bg-[#00A6C7]" />
        Interactive 3D PCB · Drag to inspect
      </div>
    </div>
  );
}
