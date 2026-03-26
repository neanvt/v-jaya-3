import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

type PartType = 'default' | 'aviation';

export const IndustrialPart = ({ color = '#888888', type = 'default' }: { color?: string, type?: PartType }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    let geometry;
    if (type === 'aviation') {
      // Turbine-like shape for aviation
      geometry = new THREE.TorusKnotGeometry(1, 0.2, 128, 32, 2, 3);
    } else {
      geometry = new THREE.TorusKnotGeometry(1, 0.4, 100, 16);
    }

    const material = new THREE.MeshStandardMaterial({ 
      color: color,
      metalness: 0.9,
      roughness: 0.1,
    });
    const part = new THREE.Mesh(geometry, material);
    scene.add(part);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 1.5);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xffffff, 1);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    camera.position.z = 4;

    const animate = () => {
      requestAnimationFrame(animate);
      part.rotation.x += 0.005;
      part.rotation.y += 0.005;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mountRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, [color, type]);

  return <div ref={mountRef} className="w-full h-full" />;
};
