import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface DynamicBackdropProps {
  sectionTheme: 'hero' | 'aqua' | 'outro';
  outroProgress: number; // 0..1 as user scrolls through black void into SCROLL TO LAB
  labOpen: boolean;
  labCharge: number; // 0..100
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec3 uBaseColor;
  uniform float uOutroMix;
  uniform float uOutroProgress;
  uniform float uLabMix;
  uniform float uCharge;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 centered = (uv - 0.5) * aspect;
    vec2 mouseOffset = (uMouse - 0.5) * 0.1 * aspect;
    vec2 p = centered - mouseOffset * 0.4;

    // 1. Teal + Rotating Pinwheel + Soft Rose Center Glow
    float angle = atan(p.y, p.x);
    float pinwheel = sin(angle * 7.0 + uTime * 0.22) * 0.5 + 0.5;
    float dCenter = length(p);
    float roseGlow = smoothstep(0.58, 0.0, dCenter);

    vec3 tealLight = uBaseColor * 1.08;
    vec3 tealShade = uBaseColor * 0.86;
    vec3 lightScene = mix(tealShade, tealLight, pinwheel * 0.58);

    vec3 roseTint = vec3(0.92, 0.63, 0.72);
    lightScene = mix(lightScene, roseTint, roseGlow * 0.42);

    // 2. Black Void Outro:
    // Phase A (uOutroProgress 0..0.55): Spinning 8-beam volumetric crimson starburst
    // Phase B (uOutroProgress 0.55..1.0): Pure #000000 void behind Hyperspeed
    float starPhase = 1.0 - smoothstep(0.42, 0.62, uOutroProgress);
    float beamAngle = angle + uTime * 0.55;
    float beams = pow(abs(cos(beamAngle * 4.0)), 6.0);
    float starFalloff = exp(-dCenter * 5.2);
    float starCore = exp(-dCenter * 14.0);
    vec3 outroScene = vec3(1.0, 0.08, 0.34) * (beams * starFalloff * 1.35 + starCore * 0.9) * starPhase;

    // 3. Full Lab Crimson Radial Gradient
    vec3 labOuter = vec3(0.168, 0.012, 0.055);
    vec3 labInner = vec3(0.541, 0.043, 0.169);
    vec3 labScene = mix(labOuter, labInner, smoothstep(0.85, 0.0, dCenter));

    vec3 col = mix(lightScene, outroScene, uOutroMix);
    col = mix(col, labScene, uLabMix);

    // Film grain
    float grain = (hash(uv * uResolution + fract(uTime * 19.0)) - 0.5) * 0.06;
    col += grain;

    gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
  }
`;

export function DynamicBackdrop({
  sectionTheme,
  outroProgress,
  labOpen,
  labCharge,
}: DynamicBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ sectionTheme, outroProgress, labOpen, labCharge });
  stateRef.current = { sectionTheme, outroProgress, labOpen, labCharge };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 5.4;

    // 1. Fullscreen Shader Quad
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uBaseColor: { value: new THREE.Color('#3CC8BC') },
      uOutroMix: { value: 0 },
      uOutroProgress: { value: 0 },
      uLabMix: { value: 0 },
      uCharge: { value: 0 },
    };

    const bgQuad = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms,
        depthWrite: false,
        depthTest: false,
      })
    );
    bgScene.add(bgQuad);

    // 2. Soft Glowing Expanding Neon-Magenta 3D Rectangular Prism Portal
    const prismGeo = new THREE.BoxGeometry(0.95, 1.45, 0.45);
    const prismMat = new THREE.ShaderMaterial({
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        uOpacity: { value: 0 },
        uCharge: { value: 0 },
      },
      vertexShader: `
        varying vec2 vFaceUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vFaceUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPos.xyz;
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        varying vec2 vFaceUv;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        uniform float uOpacity;
        uniform float uCharge;
        void main() {
          vec3 N = normalize(vNormal);
          vec3 V = normalize(vViewPos);
          float fresnel = pow(1.0 - abs(dot(N, V)), 1.4);
          vec2 edgeDist = abs(vFaceUv - 0.5) * 2.0;
          float edgeGlow = smoothstep(0.65, 1.0, max(edgeDist.x, edgeDist.y));
          vec3 coreCol = vec3(0.96, 0.08, 0.34);
          vec3 brightEdge = vec3(1.0, 0.38, 0.56);
          vec3 col = mix(coreCol, brightEdge, max(fresnel, edgeGlow) * 0.72);
          float alpha = (0.62 + max(fresnel, edgeGlow) * 0.38) * uOpacity;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
        }
      `,
    });

    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    scene.add(prismMesh);

    const targetMouse = new THREE.Vector2(0.5, 0.5);
    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = e.clientX / window.innerWidth;
      targetMouse.y = 1.0 - e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', onResize);

    const heroColor = new THREE.Color('#35AFA5');
    const aquaColor = new THREE.Color('#3DCABE');
    const clock = new THREE.Clock();
    let rafId = 0;

    renderer.autoClear = false;

    const animate = () => {
      clock.getDelta();
      const elapsed = clock.getElapsedTime();
      const {
        sectionTheme: theme,
        outroProgress: oProg,
        labOpen: isLab,
        labCharge: charge,
      } = stateRef.current;

      uniforms.uTime.value = elapsed;
      uniforms.uMouse.value.lerp(targetMouse, 0.06);

      const targetColor = theme === 'hero' ? heroColor : aquaColor;
      uniforms.uBaseColor.value.lerp(targetColor, 0.06);

      const targetOutro = theme === 'outro' && !isLab ? 1 : 0;
      const targetLab = isLab ? 1 : 0;
      const targetCharge = charge / 100;

      uniforms.uOutroMix.value += (targetOutro - uniforms.uOutroMix.value) * 0.09;
      uniforms.uOutroProgress.value += (oProg - uniforms.uOutroProgress.value) * 0.1;
      uniforms.uLabMix.value += (targetLab - uniforms.uLabMix.value) * 0.09;
      uniforms.uCharge.value += (targetCharge - uniforms.uCharge.value) * 0.12;

      renderer.clear();
      renderer.render(bgScene, bgCamera);

      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      prismGeo.dispose();
      prismMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
