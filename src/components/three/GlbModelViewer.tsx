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
    const s = maxDim > 0 && Number.isFinite(maxDim) ? 2.25 / maxDim : 1;

    // Ensure double-sided rendering on thin PCB planes/silkscreens
    copy.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => {
            m.side = THREE.DoubleSide;
          });
        }
      }
    });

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
      groupRef.current.rotation.y = t * 0.72;
      groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.08 + 0.22;
      groupRef.current.position.y = Math.sin(t * 1.4) * 0.06;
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
  compact = false,
  className = '',
}: {
  url: string;
  title?: string;
  compact?: boolean;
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
    <div
      className={`relative w-full h-full ${compact ? 'min-h-[210px]' : 'min-h-[340px]'} overflow-hidden ${className}`}
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #1d2733 0%, #0b0e13 62%, #050709 100%)',
      }}
    >
      <ModelErrorBoundary
        fallback={
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-xs text-[#9FB0C2]">
            <span className="text-[#A86C3B] font-semibold uppercase tracking-wider mb-1">
              3D Model Unavailable
            </span>
            <span>{title || url}</span>
          </div>
        }
      >
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-[11px] uppercase tracking-[0.16em] text-[#9FB0C2]">
              Loading 3D…
            </div>
          }
        >
          <Canvas
            camera={{ position: [0, 1.35, 3.2], fov: 42 }}
            dpr={[1, 1.5]}
            gl={{
              antialias: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.15,
            }}
          >
            {/* Black Spotlight Studio Lighting */}
            <ambientLight intensity={0.95} />
            <hemisphereLight args={['#f3ede0', '#0a0d12', 1.1]} />
            <spotLight
              position={[0, 6, 2]}
              angle={0.55}
              penumbra={0.8}
              intensity={4.5}
              color="#ffffff"
            />
            <directionalLight position={[4, 5, 4]} intensity={1.8} color="#ffffff" />
            <directionalLight position={[-4, -2, -4]} intensity={1.0} color="#00A6C7" />
            <pointLight position={[2, 2, -3]} intensity={0.9} color="#A86C3B" />

            <NormalizedGlb url={url} mode={reducedMotion ? 'inspect' : mode} />
            <OrbitControls
              enablePan={false}
              enableZoom={!compact}
              minDistance={1.4}
              maxDistance={7.5}
            />
          </Canvas>
        </Suspense>
      </ModelErrorBoundary>

      {!compact && (
        <>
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
            <span>{title ? `${title} · ` : ''}Drag &amp; Scroll</span>
          </div>
        </>
      )}
    </div>
  );
}
