import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const COUNT = 15000;

const vertexShader = `
  attribute vec3 aSeed;
  attribute float aSize;
  attribute vec3 aTargetPos;

  uniform float uTime;
  uniform float uSize;
  uniform vec2 uMouse;
  uniform float uMouseIntensity;
  uniform float uRepulsionRadius;
  uniform float uMorph;
  uniform vec2 uRotation;

  varying vec4 vWorldSpace;

  void main() {
    vec3 pos = position;

    // Create random cloud position
    vec3 cloudPos = aSeed * 600.0 - 300.0;
    cloudPos.z += sin(aSeed.x * 10.0 + uTime * 0.001) * 50.0;

    // Target position from the image shape
    vec3 targetPos = aTargetPos;

    // Mix between cloud and target
    pos = mix(cloudPos, targetPos, uMorph);

    // Apply rotation based on camera
    float cosR = cos(uRotation.x);
    float sinR = sin(uRotation.x);
    float cosP = cos(uRotation.y);
    float sinP = sin(uRotation.y);

    // Yaw rotation
    float x1 = pos.x * cosR - pos.z * sinR;
    float z1 = pos.x * sinR + pos.z * cosR;
    pos.x = x1;
    pos.z = z1;

    // Pitch rotation
    float y2 = pos.y * cosP - pos.z * sinP;
    float z2 = pos.y * sinP + pos.z * cosP;
    pos.y = y2;
    pos.z = z2;

    // Mouse repulsion effect
    vec2 mouseOffset = uMouse - pos.xy;
    float mouseDist = length(mouseOffset);
    if (mouseDist < uRepulsionRadius && mouseDist > 0.0) {
      float repulsionStrength = (1.0 - mouseDist / uRepulsionRadius) * uMouseIntensity;
      float angle = atan(mouseOffset.y, mouseOffset.x);
      pos.x -= cos(angle) * repulsionStrength * 100.0;
      pos.y -= sin(angle) * repulsionStrength * 100.0;
    }

    // Ambient hover drift
    pos.y += sin(uTime * 0.002 + aSeed.x * 6.28) * 8.0;
    pos.x += cos(uTime * 0.0015 + aSeed.y * 6.28) * 5.0;

    vec4 worldPosition = modelViewMatrix * vec4(pos, 1.0);
    vWorldSpace = projectionMatrix * worldPosition;

    gl_Position = vWorldSpace;
    gl_PointSize = aSize * uSize * (400.0 / -worldPosition.z);
  }
`;

const fragmentShader = `
  #define GLSLIFY 1
  varying vec4 vWorldSpace;
  uniform vec2 uViewportRes;

  void main() {
    vec2 coverage = (vWorldSpace.xy / vWorldSpace.w) * 0.5 + 0.5;
    coverage.y = (coverage.y - 0.5) * -1.0 + 0.5;

    vec2 aspect = vec2(uViewportRes.x / uViewportRes.y, 1.0);
    float dist = distance(coverage * aspect, vec2(0.5) * aspect);

    float alpha = smoothstep(0.4, 0.0, dist);

    // Purple-blue color based on depth
    float depth = (vWorldSpace.z / vWorldSpace.w) * 0.5 + 0.5;
    vec3 color = mix(vec3(0.4, 0.15, 0.96), vec3(0.0, 0.76, 1.0), depth);

    gl_FragColor = vec4(color, alpha);
  }
`;

export default function ParticleBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.offsetWidth || window.innerWidth;
    const height = container.offsetHeight || window.innerHeight;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 5000);
    camera.position.z = 4000;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Load silhouette image and create particles
    const textureLoader = new THREE.TextureLoader();
    textureLoader.load('/images/profile-silhouette.jpg', (texture) => {
      const img = texture.image as HTMLImageElement;
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      canvas.width = 200;
      canvas.height = 200;
      ctx.drawImage(img, 0, 0, 200, 200);
      const imageData = ctx.getImageData(0, 0, 200, 200);
      const pixels = imageData.data;

      // Create geometry
      const geometry = new THREE.BufferGeometry();
      const seeds = new Float32Array(COUNT * 3);
      const sizes = new Float32Array(COUNT);
      const positions = new Float32Array(COUNT * 3);
      const targetPositions = new Float32Array(COUNT * 3);

      let pixIdx = 0;
      for (let i = 0; i < COUNT; i++) {
        const i3 = i * 3;

        seeds[i3] = Math.random();
        seeds[i3 + 1] = Math.random();
        seeds[i3 + 2] = Math.random();
        sizes[i] = Math.random() * 0.8 + 0.2;
        positions[i3] = 0;
        positions[i3 + 1] = 0;
        positions[i3 + 2] = 0;

        // Sample from image
        const px = Math.floor(Math.random() * 200);
        const py = Math.floor(Math.random() * 200);
        const idx = (py * 200 + px) * 4;
        const brightness = (pixels[idx] + pixels[idx + 1] + pixels[idx + 2]) / (3 * 255);

        targetPositions[i3] = (px - 100) * 12;
        targetPositions[i3 + 1] = (100 - py) * 12;
        targetPositions[i3 + 2] = brightness * 200 - 100;

        pixIdx++;
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
      geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
      geometry.setAttribute('aTargetPos', new THREE.BufferAttribute(targetPositions, 3));

      // Material
      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uSize: { value: 3.0 },
          uMouse: { value: new THREE.Vector2(0, 0) },
          uMouseIntensity: { value: 1.0 },
          uRepulsionRadius: { value: 300.0 },
          uMorph: { value: 1.0 },
          uRotation: { value: new THREE.Vector2(0, 0) },
          uViewportRes: { value: new THREE.Vector2(width, height) },
          uTexture: { value: texture },
        },
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      // Animation
      let startTime = performance.now();
      const animate = () => {
        frameRef.current = requestAnimationFrame(animate);
        const elapsed = performance.now() - startTime;

        material.uniforms.uTime.value = elapsed;
        material.uniforms.uMouse.value.set(mouseRef.current.x, mouseRef.current.y);

        // Subtle camera rotation based on mouse
        const targetRotX = (mouseRef.current.x / width - 0.5) * 0.3;
        const targetRotY = (mouseRef.current.y / height - 0.5) * 0.3;
        material.uniforms.uRotation.value.x += (targetRotX - material.uniforms.uRotation.value.x) * 0.05;
        material.uniforms.uRotation.value.y += (targetRotY - material.uniforms.uRotation.value.y) * 0.05;

        renderer.render(scene, camera);
      };
      animate();
    });

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current.x = (e.clientX - rect.left - rect.width / 2) * 3;
      mouseRef.current.y = -(e.clientY - rect.top - rect.height / 2) * 3;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      const w = container.offsetWidth || window.innerWidth;
      const h = container.offsetHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
