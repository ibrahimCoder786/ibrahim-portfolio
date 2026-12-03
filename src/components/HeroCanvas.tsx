import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle studio lighting for the inner obsidian core
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xa599ff, 1.8);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe4e4e7, 1.1);
    rimLight.position.set(-5, -3, 2);
    scene.add(rimLight);

    // Inner faceted obsidian core
    const coreGeom = new THREE.IcosahedronGeometry(1.18, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x111116,
      metalness: 0.72,
      roughness: 0.28,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    rootGroup.add(coreMesh);

    // Precision outer geodesic wireframe lattice
    const cageGeom = new THREE.IcosahedronGeometry(1.52, 2);
    const cageEdges = new THREE.EdgesGeometry(cageGeom);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x8b7cff,
      transparent: true,
      opacity: 0.34,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    rootGroup.add(cageLines);

    // Secondary crisp silver architectural ring
    const ringGeom = new THREE.TorusGeometry(2.05, 0.007, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd4d4d8,
      transparent: true,
      opacity: 0.22,
    });
    const ringOne = new THREE.Mesh(ringGeom, ringMat);
    ringOne.rotation.x = Math.PI * 0.36;
    ringOne.rotation.y = Math.PI * 0.12;
    rootGroup.add(ringOne);

    const ringTwoGeom = new THREE.TorusGeometry(2.34, 0.005, 12, 120);
    const ringTwoMat = new THREE.MeshBasicMaterial({
      color: 0x8b7cff,
      transparent: true,
      opacity: 0.24,
    });
    const ringTwo = new THREE.Mesh(ringTwoGeom, ringTwoMat);
    ringTwo.rotation.x = -Math.PI * 0.28;
    ringTwo.rotation.y = -Math.PI * 0.2;
    rootGroup.add(ringTwo);

    // Calibrated particle field (nodes around the sculpture)
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const silver = new THREE.Color(0xd4d4d8);
    const indigo = new THREE.Color(0x8b7cff);

    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + Math.random() * 1.45;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = i % 4 === 0 ? indigo : silver;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particlesGeom = new THREE.BufferGeometry();
    particlesGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.Points(particlesGeom, particlesMat);
    rootGroup.add(particles);

    // Smooth cursor parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointer.tx = Math.max(-1, Math.min(1, nx)) * 0.35;
      pointer.ty = Math.max(-1, Math.min(1, ny)) * 0.25;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(200, Math.floor(entry.contentRect.width));
      const h = Math.max(200, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        pointer.x += (pointer.tx - pointer.x) * 0.045;
        pointer.y += (pointer.ty - pointer.y) * 0.045;

        rootGroup.rotation.y = elapsed * 0.14 + pointer.x;
        rootGroup.rotation.x = Math.sin(elapsed * 0.22) * 0.08 - pointer.y;

        cageLines.rotation.y = -elapsed * 0.06;
        ringOne.rotation.z = elapsed * 0.1;
        ringTwo.rotation.z = -elapsed * 0.08;
        particles.rotation.y = elapsed * 0.04;
      }

      renderer.render(scene, camera);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      coreGeom.dispose();
      coreMat.dispose();
      cageGeom.dispose();
      cageEdges.dispose();
      cageMat.dispose();
      ringGeom.dispose();
      ringMat.dispose();
      ringTwoGeom.dispose();
      ringTwoMat.dispose();
      particlesGeom.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="h-64 w-64 rounded-full border border-white/[0.1] bg-[radial-gradient(circle_at_center,rgba(139,124,255,0.14),transparent_70%)]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative h-full w-full min-h-[340px] select-none"
    />
  );
}
