'use client';

import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

type AnimationMode = 'turntable' | 'float' | 'inspect';

class ModelErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function NormalizedGlb({
  url,
  mode,
}: {
  url: string;
  mode: AnimationMode;
}) {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);

  const { cloned, scale, offset } = useMemo(() => {
    const copy = scene.clone(true);
    copy.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(copy);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    const s = maxDim > 0 && Number.isFinite(maxDim) ? 2.2 / maxDim : 1;

    return {
      cloned: copy,
      scale: s,
      offset: new THREE.Vector3(-center.x * s, -center.y * s, -center.z * s),
    };
  }, [scene]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    if (mode === 'turntable') {
      groupRef.current.rotation.y = t * 0.7;
      groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.08 + 0.18;
      groupRef.current.position.y = Math.sin(t * 1.4) * 0.07;
    } else if (mode === 'float') {
      groupRef.current.rotation.y = Math.sin(t * 0.85) * 0.55;
      groupRef.current.rotation.z = Math.cos(t * 0.6) * 0.12;
      groupRef.current.position.y = Math.sin(t * 2.0) * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      <group position={[offset.x, offset.y, offset.z]} scale={scale}>
        <primitive object={cloned} />
      </group>
    </group>
  );
}

export function GlbModelViewer({
  url,
  title,
  className = '',
}: {
  url: string;
  title?: string;
  className?: string;
}) {
  const [mode, setMode] = useState<AnimationMode>('turntable');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) setMode('inspect');
  }, []);

  return (
    <div className={`relative w-full h-full min-h-[300px] bg-[#0b1520] ${className}`}>
      <ModelErrorBoundary
        fallback={
          <div className="w-full h-full min-h-[300px] flex flex-col items-center justify-center p-4 text-center text-xs text-[#9FB0C2]">
            <span className="text-[#A86C3B] font-semibold uppercase tracking-wider mb-1">
              3D Model Preview Unavailable
            </span>
            <span>{title || url}</span>
          </div>
        }
      >
        <Suspense
          fallback={
            <div className="w-full h-full min-h-[300px] flex items-center justify-center text-xs uppercase tracking-[0.18em] text-[#9FB0C2]">
              Loading 3D Component…
            </div>
          }
        >
          <Canvas camera={{ position: [0, 1.35, 3.3], fov: 42 }} dpr={[1, 1.75]}>
            <ambientLight intensity={1.35} />
            <hemisphereLight args={['#ffffff', '#1a2b3c', 1.1]} />
            <directionalLight position={[5, 7, 5]} intensity={2.2} color="#FFFFFF" />
            <directionalLight position={[-5, -3, -4]} intensity={1.1} color="#00A6C7" />
            <pointLight position={[2, 3, -3]} intensity={1.0} color="#A86C3B" />
            <NormalizedGlb url={url} mode={reducedMotion ? 'inspect' : mode} />
            <OrbitControls enablePan={false} enableZoom={true} minDistance={1.4} maxDistance={7.5} />
          </Canvas>
        </Suspense>
      </ModelErrorBoundary>

      <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-[#101D2B]/90 p-1 border border-[#F3EDE0]/15">
        {(['turntable', 'float', 'inspect'] as AnimationMode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors ${
              mode === m
                ? 'bg-[#00A6C7] text-[#101D2B]'
                : 'text-[#9FB0C2] hover:text-[#F3EDE0]'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex items-center gap-2 rounded-full bg-[#101D2B]/88 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-[#9FB0C2] border border-[#A86C3B]/35">
        <span className="h-2 w-2 rounded-full bg-[#00A6C7]" />
        <span>{title ? `${title} · ` : ''}3D Interactive · Drag &amp; Scroll</span>
      </div>
    </div>
  );
}
