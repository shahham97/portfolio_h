import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Minimal, gallery-inspired 3D scroll animation on a white canvas:
 * A smooth matte-porcelain sculpted ribbon (torus knot) paired with a delicate lime ring
 * and two quiet floating accents that gently rotate and drift with page scroll.
 */
export default function ScrollTideCanvas() {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8.2);

    // Bright, airy gallery studio lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe8f5d6, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const limeBounce = new THREE.DirectionalLight(0xbef264, 1.15);
    limeBounce.position.set(-5, -4, 4);
    scene.add(limeBounce);

    const rimLight = new THREE.DirectionalLight(0xf7fee7, 0.9);
    rimLight.position.set(0, 5, -5);
    scene.add(rimLight);

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 1. Smooth sculpted porcelain-white ribbon form
    const knotGeo = new THREE.TorusKnotGeometry(1.38, 0.34, 180, 32, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f9ee,
      emissive: 0xecfccb,
      emissiveIntensity: 0.14,
      roughness: 0.28,
      metalness: 0.05,
      clearcoat: 0.55,
      clearcoatRoughness: 0.25,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculptureGroup.add(knotMesh);

    // 2. Single clean architectural lime ring
    const ringGeo = new THREE.TorusGeometry(2.55, 0.018, 16, 128);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x84cc16,
      roughness: 0.35,
      metalness: 0.1,
      transparent: true,
      opacity: 0.55,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.set(Math.PI * 0.36, Math.PI * 0.12, 0);
    sculptureGroup.add(ringMesh);

    // 3. Two subtle matte-lime accent spheres
    const sphereGeo = new THREE.SphereGeometry(0.14, 32, 32);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0xa3e635,
      roughness: 0.28,
      metalness: 0.05,
    });
    const accent1 = new THREE.Mesh(sphereGeo, sphereMat);
    accent1.position.set(2.45, 0.75, 0.5);
    sculptureGroup.add(accent1);

    const accent2 = new THREE.Mesh(sphereGeo, sphereMat);
    accent2.scale.setScalar(0.68);
    accent2.position.set(-2.3, -0.9, -0.35);
    sculptureGroup.add(accent2);

    let targetScroll = 0;
    let currentScroll = 0;
    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };

    const updateScrollTarget = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      targetScroll = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
    };

    const handlePointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentScroll += (targetScroll - currentScroll) * 0.055;
      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.04;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.04;

      const isMobile = window.innerWidth < 768;
      const xAmp = isMobile ? 0.45 : 2.35;

      // Calm, graceful horizontal sway and gentle zoom tied to scroll
      sculptureGroup.position.x =
        Math.cos(currentScroll * Math.PI * 1.6) * xAmp + smoothPointer.x * 0.18;
      sculptureGroup.position.y =
        Math.sin(currentScroll * Math.PI) * 0.35 + smoothPointer.y * 0.14;
      sculptureGroup.position.z = -Math.sin(currentScroll * Math.PI) * 0.85;

      const scaleBase = isMobile ? 0.68 : 0.94;
      sculptureGroup.scale.setScalar(scaleBase);

      if (!prefersReducedMotion) {
        knotMesh.rotation.x = elapsed * 0.08 + currentScroll * 1.45;
        knotMesh.rotation.y = elapsed * 0.11 + currentScroll * 2.1;
        ringMesh.rotation.z = elapsed * 0.06 + currentScroll * 1.1;

        accent1.position.y = 0.75 + Math.sin(elapsed * 0.9) * 0.12;
        accent2.position.y = -0.9 + Math.cos(elapsed * 0.85) * 0.12;
      }

      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      knotGeo.dispose();
      knotMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle botanical lime wash on pure white */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(217, 249, 157, 0.42) 0%, transparent 42%), radial-gradient(circle at 12% 82%, rgba(236, 252, 203, 0.55) 0%, transparent 45%)',
        }}
      />
      {!webglFailed && <div ref={mountRef} className="h-full w-full opacity-90" />}
    </div>
  );
}
