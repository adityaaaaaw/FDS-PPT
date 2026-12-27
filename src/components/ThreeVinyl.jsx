import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeVinyl({ size = 400, closing = false }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || size;
    const height = container.clientHeight || size;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 6.75);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xd8b4fe, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0xff7a59, 28, 20);
    keyLight.position.set(4, 3, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x8b5cf6, 26, 20);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    const group = new THREE.Group();
    group.rotation.x = 0.35;
    scene.add(group);

    // Vinyl disc body
    const discGeo = new THREE.CylinderGeometry(1.75, 1.75, 0.09, 64);
    const discMat = new THREE.MeshStandardMaterial({
      color: 0x16072b,
      metalness: 0.72,
      roughness: 0.24,
    });
    const disc = new THREE.Mesh(discGeo, discMat);
    disc.rotation.x = Math.PI / 2;
    group.add(disc);

    // Concentric groove rings
    for (let r = 0.78; r <= 1.62; r += 0.14) {
      const grooveGeo = new THREE.TorusGeometry(r, 0.006, 8, 96);
      const grooveMat = new THREE.MeshBasicMaterial({
        color: r > 1.3 ? 0xc084fc : 0x6d28d9,
        transparent: true,
        opacity: r > 1.3 ? 0.36 : 0.22,
      });
      const groove = new THREE.Mesh(grooveGeo, grooveMat);
      groove.position.z = 0.05;
      group.add(groove);
    }

    // Center label
    const labelGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.11, 48);
    const labelMat = new THREE.MeshStandardMaterial({
      color: closing ? 0xff6b5b : 0x7c3aed,
      emissive: closing ? 0x991b1b : 0x4c1d95,
      emissiveIntensity: 0.45,
      metalness: 0.35,
      roughness: 0.35,
    });
    const label = new THREE.Mesh(labelGeo, labelMat);
    label.rotation.x = Math.PI / 2;
    group.add(label);

    // Inner spindle hole glow ring
    const spindleGeo = new THREE.TorusGeometry(0.11, 0.025, 12, 32);
    const spindleMat = new THREE.MeshBasicMaterial({ color: 0xffd3b6 });
    const spindle = new THREE.Mesh(spindleGeo, spindleMat);
    spindle.position.z = 0.065;
    group.add(spindle);

    // Glowing outer sound-wave orbital rings
    const waveRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.12, 0.018, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0xff8a3d, transparent: true, opacity: 0.55 })
    );
    waveRing1.rotation.x = 0.55;
    waveRing1.rotation.y = 0.35;
    scene.add(waveRing1);

    const waveRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.38, 0.012, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.42 })
    );
    waveRing2.rotation.x = -0.45;
    waveRing2.rotation.y = 0.5;
    scene.add(waveRing2);

    // Floating musical particles
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0xc084fc),
      new THREE.Color(0xff5e6c),
      new THREE.Color(0xff8a3d),
      new THREE.Color(0xffffff),
    ];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.0 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.85;
      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(phi) * 0.9;
      positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi) * 0.5;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      group.rotation.z = t * 0.45;
      group.rotation.x = 0.32 + Math.sin(t * 0.8) * 0.08;
      group.rotation.y = Math.cos(t * 0.6) * 0.14;
      waveRing1.rotation.z = t * 0.25;
      waveRing2.rotation.z = -t * 0.18;
      particles.rotation.y = t * 0.09;
      particles.rotation.x = Math.sin(t * 0.3) * 0.08;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || size;
      const h = container.clientHeight || size;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [size, closing]);

  return <div ref={mountRef} className="three-vinyl-mount" aria-hidden="true" />;
}
