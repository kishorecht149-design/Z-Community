'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface HeroModelSpec {
  url: string;
  label: string;
  slug: string;
  pos: [number, number, number];
  scale: number;
  speed: number;
  phase: number;
}

const HERO_MODELS: HeroModelSpec[] = [
  // Left side
  { url: '/models/esp32.glb', label: 'ESP32 Wi-Fi + BLE', slug: 'esp32-ze-esp-wroom32', pos: [-5.1, 1.85, 0.2], scale: 1.25, speed: 0.72, phase: 0.2 },
  { url: '/models/arduino_uno_r3_elegoo.glb', label: 'Arduino UNO R3', slug: 'uno-elegoo-ze-ard-unor3', pos: [-5.6, -0.35, -0.4], scale: 1.35, speed: 0.65, phase: 1.4 },
  { url: '/models/servomotor_sg90.glb', label: 'SG90 Micro Servo', slug: 'sg90-ze-trn-sg90', pos: [-4.4, -2.2, 0.35], scale: 1.15, speed: 0.85, phase: 2.3 },
  { url: '/models/resistor_680ohms.glb', label: '680Ω Resistor', slug: 'res680-ze-res-680r', pos: [-3.2, 2.55, -0.7], scale: 1.05, speed: 0.9, phase: 3.1 },
  { url: '/models/potenciometro_linear_10k.glb', label: '10K Potentiometer', slug: 'pot10k-ze-res-pot10k', pos: [-2.6, -2.65, -0.3], scale: 1.05, speed: 0.78, phase: 4.0 },

  // Right side
  { url: '/models/raspberry_pi_3.glb', label: 'Raspberry Pi 3B+', slug: 'rpi3-ze-rpi-3b', pos: [5.15, 1.75, 0.15], scale: 1.35, speed: 0.68, phase: 0.9 },
  { url: '/models/sensor_ultrasonik_3d.glb', label: 'HC-SR04 Ultrasonic', slug: 'hcsr04-ze-sen-hcsr04', pos: [5.5, -0.45, -0.3], scale: 1.25, speed: 0.75, phase: 2.0 },
  { url: '/models/display_oled_128x64.glb', label: 'OLED 128×64', slug: 'oled128-ze-dev-oled128', pos: [4.45, -2.25, 0.3], scale: 1.15, speed: 0.82, phase: 2.9 },
  { url: '/models/mpu_6050_free_download.glb', label: 'MPU-6050 IMU', slug: 'mpu6050-ze-sen-mpu6050', pos: [3.2, 2.55, -0.6], scale: 1.1, speed: 0.88, phase: 3.7 },
  { url: '/models/hc-05_bluetooth_module.glb', label: 'HC-05 Bluetooth', slug: 'hc05-ze-com-hc05', pos: [2.75, -2.65, -0.25], scale: 1.1, speed: 0.74, phase: 4.6 },

  // Top / Bottom perimeter accents
  { url: '/models/162__lcd_display.glb', label: '16×2 LCD Display', slug: 'lcd1602-ze-dev-lcd1602', pos: [-1.1, 2.75, -0.5], scale: 1.2, speed: 0.62, phase: 1.1 },
  { url: '/models/relay_1_channel_to_5v_10a_arduino_compatible.glb', label: '5V 10A Relay', slug: 'relay5v-ze-pwr-rly5v10a', pos: [1.15, 2.7, -0.45], scale: 1.15, speed: 0.7, phase: 2.6 },
  { url: '/models/dht22_temperature_sensor_module.glb', label: 'DHT22 Sensor', slug: 'dht22-ze-sen-dht22', pos: [-0.95, -2.8, 0.1], scale: 1.05, speed: 0.8, phase: 5.1 },
  { url: '/models/li-ion_18650_midpoly.glb', label: '18650 Li-Ion Cell', slug: '18650-ze-pwr-18650', pos: [1.0, -2.8, 0.15], scale: 1.05, speed: 0.76, phase: 0.5 },
  { url: '/models/buzzer_passivo.glb', label: 'Piezo Buzzer', slug: 'buzzer-ze-cap-buz5v', pos: [-6.2, 1.0, -1.1], scale: 0.95, speed: 0.84, phase: 1.8 },
  { url: '/models/arduino_nano_bella.glb', label: 'Arduino Nano V3', slug: 'nano-ze-ard-nano', pos: [6.2, 0.95, -1.1], scale: 1.05, speed: 0.79, phase: 3.4 },
];

const CONVO_LINES = [
  (label: string) => `Click me! (${label})`,
  (label: string) => `Spin ${label} in 3D →`,
  () => 'Click me! Inspect pins',
  (label: string) => `Check ${label} specs!`,
  () => 'Tap me for full 3D!',
];

const BUBBLE_COLORS = ['#d8df3d', '#eda2cf', '#ffffff', '#84ade0'];

interface BubbleState {
  x: number;
  y: number;
  text: string;
  slug: string;
  bg: string;
  visible: boolean;
}

export function Hero3DCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [bubble, setBubble] = useState<BubbleState>({
    x: 0,
    y: 0,
    text: '',
    slug: '',
    bg: '#d8df3d',
    visible: false,
  });

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Bright clean studio lighting on light #f3f3f2 hero ground
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d4cc, 1.3));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 8, 7);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xe7d9ea, 1.0);
    fillLight.position.set(-6, -4, 5);
    scene.add(fillLight);

    interface LoadedNode {
      pivot: THREE.Group;
      spec: HeroModelSpec;
      basePos: THREE.Vector3;
      hoverScale: number;
    }

    const loadedNodes: LoadedNode[] = [];
    const loader = new GLTFLoader();
    let disposed = false;

    const isMobile = width < 768;
    const activeSpecs = isMobile ? HERO_MODELS.slice(0, 8) : HERO_MODELS;

    activeSpecs.forEach((spec) => {
      loader.load(
        spec.url,
        (gltf) => {
          if (disposed) return;
          const model = gltf.scene;
          const box = new THREE.Box3().setFromObject(model);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);
          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const normScale = (spec.scale * (isMobile ? 0.85 : 1)) / maxDim;

          model.scale.setScalar(normScale);
          model.position.set(
            -center.x * normScale,
            -center.y * normScale,
            -center.z * normScale
          );

          model.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              const mesh = child as THREE.Mesh;
              const mats = Array.isArray(mesh.material)
                ? mesh.material
                : [mesh.material];
              mats.forEach((mat) => {
                if (mat) mat.side = THREE.DoubleSide;
              });
            }
          });

          const pivot = new THREE.Group();
          pivot.add(model);
          const xMul = isMobile ? 0.48 : 1;
          const yMul = isMobile ? 0.92 : 1;
          const basePos = new THREE.Vector3(
            spec.pos[0] * xMul,
            spec.pos[1] * yMul,
            spec.pos[2]
          );
          pivot.position.copy(basePos);
          pivot.userData = { slug: spec.slug, label: spec.label };
          scene.add(pivot);

          loadedNodes.push({
            pivot,
            spec,
            basePos,
            hoverScale: 1,
          });
        },
        undefined,
        () => {}
      );
    });

    // Pointer tracking for parallax + raycasting
    const pointer = new THREE.Vector2(-99, -99);
    const parallax = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    let hoveredIndex = -1;
    let activeBubbleIndex = 0;
    let convoStep = 0;

    const cycleTimer = window.setInterval(() => {
      if (loadedNodes.length === 0 || hoveredIndex >= 0) return;
      activeBubbleIndex = (activeBubbleIndex + 1) % loadedNodes.length;
      convoStep += 1;
    }, 3200);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointer.set(nx, ny);
      parallax.x = nx * 0.35;
      parallax.y = ny * 0.25;

      raycaster.setFromCamera(pointer, camera);
      const pivots = loadedNodes.map((n) => n.pivot);
      const hits = raycaster.intersectObjects(pivots, true);
      if (hits.length > 0) {
        let obj: THREE.Object3D | null = hits[0].object;
        while (obj && !obj.userData?.slug) obj = obj.parent;
        const idx = loadedNodes.findIndex((n) => n.pivot === obj);
        hoveredIndex = idx;
        container.style.cursor = idx >= 0 ? 'pointer' : 'default';
      } else {
        hoveredIndex = -1;
        container.style.cursor = 'default';
      }
    };

    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(new THREE.Vector2(nx, ny), camera);
      const pivots = loadedNodes.map((n) => n.pivot);
      const hits = raycaster.intersectObjects(pivots, true);
      if (hits.length > 0) {
        let obj: THREE.Object3D | null = hits[0].object;
        while (obj && !obj.userData?.slug) obj = obj.parent;
        const slug = obj?.userData?.slug;
        if (slug) router.push(`/components/${slug}`);
      }
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('click', onClick);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let rafId = 0;
    let lastBubbleUpdate = 0;
    const clock = new THREE.Clock();
    const proj = new THREE.Vector3();

    const animate = () => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      camera.position.x += (parallax.x - camera.position.x) * 0.05;
      camera.position.y += (parallax.y - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      loadedNodes.forEach((node, idx) => {
        const bobY = Math.sin(t * node.spec.speed + node.spec.phase) * 0.22;
        const bobX = Math.cos(t * (node.spec.speed * 0.7) + node.spec.phase) * 0.12;
        node.pivot.position.set(
          node.basePos.x + bobX,
          node.basePos.y + bobY,
          node.basePos.z
        );
        node.pivot.rotation.y = t * (0.45 + (idx % 3) * 0.12) + node.spec.phase;
        node.pivot.rotation.x = Math.sin(t * 0.5 + node.spec.phase) * 0.28;
        node.pivot.rotation.z = Math.cos(t * 0.4 + node.spec.phase) * 0.14;

        const targetScale = hoveredIndex === idx ? 1.2 : 1;
        node.hoverScale += (targetScale - node.hoverScale) * 0.14;
        node.pivot.scale.setScalar(node.hoverScale);
      });

      renderer.render(scene, camera);

      // Update alternating convo bubble position at ~20fps to minimize React re-renders
      const now = performance.now();
      if (loadedNodes.length > 0 && now - lastBubbleUpdate > 45) {
        lastBubbleUpdate = now;
        const idx =
          hoveredIndex >= 0
            ? hoveredIndex
            : activeBubbleIndex % loadedNodes.length;
        const target = loadedNodes[idx];
        if (target) {
          proj.copy(target.pivot.position).project(camera);
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || window.innerHeight;
          const sx = (proj.x * 0.5 + 0.5) * w;
          const sy = (-proj.y * 0.5 + 0.5) * h;
          const lineFn = CONVO_LINES[(convoStep + idx) % CONVO_LINES.length];
          const bg = BUBBLE_COLORS[(convoStep + idx) % BUBBLE_COLORS.length];
          const inBounds = sx > 40 && sx < w - 140 && sy > 70 && sy < h - 60;
          setBubble({
            x: sx,
            y: sy - 42,
            text:
              hoveredIndex >= 0
                ? `Click me! ${target.spec.label}`
                : lineFn(target.spec.label),
            slug: target.spec.slug,
            bg,
            visible: inBounds,
          });
        }
      }
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearInterval(cycleTimer);
      window.removeEventListener('resize', onResize);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('click', onClick);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [router]);

  return (
    <div
      ref={hostRef}
      className="k-hero-3d-host"
      aria-label="Interactive floating 3D electronic components"
    >
      {bubble.visible && bubble.slug && (
        <button
          type="button"
          onClick={() => router.push(`/components/${bubble.slug}`)}
          className="k-convo-bubble"
          style={{
            left: `${bubble.x}px`,
            top: `${bubble.y}px`,
            background: bubble.bg,
          }}
        >
          <span>{bubble.text}</span>
        </button>
      )}
    </div>
  );
}
