'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

type AnimationMode = 'turntable' | 'float' | 'inspect';

function NormalizedGlb({
  url,
  mode,
}: {
  url: string;
  mode: AnimationMode;
}) {
  const { scene } = useGLTF(url);
  const groupRef = useRef<THREE.Group>(null);

  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    const box = new THREE.Box3().setFromObject(copy);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.4 / maxDim;
    copy.scale.setScalar(scale);
    return copy;
  }, [scene]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    if (mode === 'turntable') {
      groupRef.current.rotation.y = t * 0.65;
      groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.08 + 0.15;
      groupRef.current.position.y = Math.sin(t * 1.4) * 0.08;
    } else if (mode === 'float') {
      groupRef.current.rotation.y = Math.sin(t * 0.8) * 0.55;
      groupRef.current.rotation.z = Math.cos(t * 0.6) * 0.12;
      groupRef.current.position.y = Math.sin(t * 2.0) * 0.14;
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={cloned} />
      </Center>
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
    <div className={`relative w-full h-full min-h-[320px] bg-[#0b1520] ${className}`}>
      <Suspense
        fallback={
          <div className="w-full h-full min-h-[320px] flex items-center justify-center text-xs uppercase tracking-[0.18em] text-[#9FB0C2]">
            Loading 3D Component Model…
          </div>
        }
      >
        <Canvas camera={{ position: [0, 1.5, 3.6], fov: 42 }} dpr={[1, 1.75]}>
          <ambientLight intensity={1.1} />
          <directionalLight position={[4, 6, 4]} intensity={2.2} color="#FFFFFF" />
          <directionalLight position={[-4, -2, -4]} intensity={0.9} color="#00A6C7" />
          <pointLight position={[2, 2, -2]} intensity={1.1} color="#A86C3B" />
          <NormalizedGlb url={url} mode={reducedMotion ? 'inspect' : mode} />
          <OrbitControls enablePan={false} enableZoom={true} minDistance={1.6} maxDistance={7} />
        </Canvas>
      </Suspense>

      {/* Animation Mode Switcher */}
      <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-[#101D2B]/90 p-1 border border-[#F3EDE0]/15">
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

      <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-[#101D2B]/88 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-[#9FB0C2] border border-[#A86C3B]/35">
        <span className="h-2 w-2 rounded-full bg-[#00A6C7]" />
        <span>{title ? `${title} · ` : ''}Interactive 3D GLB · Drag &amp; Scroll</span>
      </div>
    </div>
  );
}
