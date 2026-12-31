'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function Hero3D() {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = wrapRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const canvas = renderer.domElement;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Interactive 3D metallic copper, steel, and green recycling sculpture');
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.background = 'linear-gradient(135deg, #F7F9F7 0%, #D4F7C5 55%, #F7F9F7 100%)';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 5.2);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(3, 4, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4f7c5, 0.8);
    rimLight.position.set(-3, -2, -2);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // Core recycled steel octahedron
    const coreGeo = new THREE.OctahedronGeometry(0.95, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0f6301,
      metalness: 0.45,
      roughness: 0.28,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // Copper accent ring
    const ringGeo = new THREE.TorusGeometry(1.42, 0.085, 24, 72);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xc46933,
      metalness: 0.88,
      roughness: 0.22,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.34;
    ringMesh.rotation.y = Math.PI * 0.15;
    group.add(ringMesh);

    // Brushed steel outer ring
    const steelGeo = new THREE.TorusGeometry(1.72, 0.045, 20, 72);
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xb8c4c8,
      metalness: 0.9,
      roughness: 0.25,
    });
    const steelMesh = new THREE.Mesh(steelGeo, steelMat);
    steelMesh.rotation.x = -Math.PI * 0.28;
    steelMesh.rotation.z = Math.PI * 0.2;
    group.add(steelMesh);

    let targetX = 0;
    let targetY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      targetY = Math.max(-0.4, Math.min(0.4, nx * 0.35));
      targetX = Math.max(-0.3, Math.min(0.3, ny * 0.25));
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('webglcontextlost', onContextLost);

    const onResize = () => {
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let lastTime = performance.now();
    renderer.setAnimationLoop((now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!reducedMotion) {
        coreMesh.rotation.y += dt * 0.45;
        ringMesh.rotation.z += dt * 0.3;
        steelMesh.rotation.z -= dt * 0.2;
        group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetY, 4, dt);
        group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetX, 4, dt);
      }

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      steelGeo.dispose();
      steelMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F7F9F7]"
    >
      <Image
        src="/assets/hero-poster.jpg"
        alt="Industrial scrap sorting and B2B logistics"
        width={640}
        height={420}
        priority
        className="h-full w-full object-cover"
      />
    </div>
  );
}
