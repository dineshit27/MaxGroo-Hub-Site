"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cn } from "@/lib/utils";

const vertexShader = `
uniform float uTime;
uniform float uSpeed;
varying vec2 vUv;
varying vec3 vPosition;

// Simplex 3D Noise 
vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

float snoise(vec3 v){ 
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 = v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  vec3 x1 = x0 - i1 + 1.0 * C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

  i = mod(i, 289.0 ); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 1.0/7.0; 
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z *ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1), 
                                dot(p2,x2), dot(p3,x3) ) );
}

void main() {
    vUv = uv;
    vPosition = position;
    
    vec3 pos = position;
    float noiseFreq = 1.5;
    float noiseAmp = 0.4;
    vec3 noisePos = vec3(pos.x * noiseFreq + uTime * 0.1 * uSpeed, pos.y * noiseFreq + uTime * 0.1 * uSpeed, pos.z);
    pos.z += snoise(noisePos) * noiseAmp;
    
    vPosition = pos;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
uniform float uIntensity;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;
uniform vec3 uDarkNavy;
varying vec2 vUv;
varying vec3 vPosition;

void main() {
    float displacement = vPosition.z;
    
    // Dynamic color mixing based on displacement and UV
    float mixFactor1 = sin(vUv.x * 4.0 + uTime * 0.5) * 0.5 + 0.5;
    float mixFactor2 = cos(vUv.y * 3.0 - uTime * 0.4) * 0.5 + 0.5;
    
    vec3 color = mix(uColor1, uColor2, mixFactor1);
    color = mix(color, uColor3, mixFactor2);
    
    // Intensify based on displacement
    float highlight = smoothstep(-0.2, 0.4, displacement) * uIntensity;
    color = mix(uDarkNavy, color, highlight);
    
    // Add glowing crests
    vec3 highlightColor = vec3(1.0, 1.0, 1.0);
    float glow = smoothstep(0.2, 0.5, displacement) * 0.5;
    color += highlightColor * glow;

    // Darker edges for depth
    float edge = smoothstep(0.0, 1.0, 1.0 - length(vUv - 0.5) * 1.5);
    color = mix(uDarkNavy, color, edge);

    gl_FragColor = vec4(color, 1.0);
}
`;

interface LiquidMeshProps {
  speed?: number;
  intensity?: number;
  darkNavyColor?: string;
  color1?: string;
  color2?: string;
  color3?: string;
}

const LiquidMesh = ({ 
  speed = 1.5, 
  intensity = 2.5,
  darkNavyColor = "#0a0a1a",
  color1 = "#4c1d95", // violet
  color2 = "#db2777", // pink
  color3 = "#2563eb", // blue
}: LiquidMeshProps) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSpeed: { value: speed },
      uIntensity: { value: intensity },
      uDarkNavy: { value: new THREE.Color(darkNavyColor) },
      uColor1: { value: new THREE.Color(color1) },
      uColor2: { value: new THREE.Color(color2) },
      uColor3: { value: new THREE.Color(color3) },
    }),
    [speed, intensity, darkNavyColor, color1, color2, color3]
  );

  return (
    <mesh rotation={[-Math.PI / 3, 0, 0]} scale={[2.5, 2.5, 2.5]}>
      <planeGeometry args={[5, 5, 128, 128]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent={true}
      />
    </mesh>
  );
};

export interface LiquidSurfaceProps {
  className?: string;
  showCursor?: boolean;
  intensity?: number;
  speed?: number;
  darkNavyColor?: string;
}

export function LiquidSurfaceBackground({ 
  className,
  intensity = 2.5,
  speed = 1.5,
  darkNavyColor = "#0a0a1a"
}: LiquidSurfaceProps) {
  return (
    <div className={cn("relative w-full h-full overflow-hidden", className)} style={{ backgroundColor: darkNavyColor }}>
      <Canvas 
        camera={{ position: [0, 0, 2.5], fov: 50 }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <LiquidMesh speed={speed} intensity={intensity} darkNavyColor={darkNavyColor} />
      </Canvas>
    </div>
  );
}

export default LiquidSurfaceBackground;
