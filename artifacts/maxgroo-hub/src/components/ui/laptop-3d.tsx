import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Laptop3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const available = !!(window.WebGLRenderingContext && 
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      setWebglAvailable(available);
    } catch (e) {
      setWebglAvailable(false);
    }
  }, []);

  useEffect(() => {
    if (webglAvailable === false) return;
    
    const containerEl = containerRef.current;
    const canvasEl = canvasRef.current;
    if (!containerEl || !canvasEl) return;

    let reqId: number;
    let isDisposed = false;
    const screenSize = [29.4, 20];

    // ── Scene ──────────────────────────────────────────────
    let renderer: THREE.WebGLRenderer;
    try {
      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(
        40,
        containerEl.clientWidth / containerEl.clientHeight,
        10,
        1000
      );
      camera.position.z = 75;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        canvas: canvasEl,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(containerEl.clientWidth, containerEl.clientHeight);

      scene.add(new THREE.AmbientLight(0xffffff, 0.2));

      const lightHolder = new THREE.Group();
      scene.add(lightHolder);
      const pointLight = new THREE.PointLight(0xfff5e1, 0.8);
      pointLight.position.set(0, 5, 50);
      lightHolder.add(pointLight);

      const orbit = new OrbitControls(camera, renderer.domElement);
      orbit.minDistance = 45;
      orbit.maxDistance = 120;
      orbit.enablePan = false;
      orbit.enableDamping = true;

      const macGroup = new THREE.Group();
      macGroup.position.z = -10;
      scene.add(macGroup);
      const lidGroup = new THREE.Group();
      macGroup.add(lidGroup);
      const bottomGroup = new THREE.Group();
      macGroup.add(bottomGroup);

      // ── Materials ──────────────────────────────────────────
      const textLoader = new THREE.TextureLoader();
      textLoader.crossOrigin = "anonymous";

      const screenImgUrl =
        "https://images.weserv.nl/?url=i.pinimg.com/736x/49/0f/54/490f54bc85f62ef2ad60a15929228b81.jpg";

      const screenImageTexture = textLoader.load(
        screenImgUrl,
        (tex) => {
          tex.flipY = false;
          tex.wrapS = THREE.RepeatWrapping;
          tex.repeat.y =
            (tex.image.width / tex.image.height / screenSize[0]) * screenSize[1];
        }
      );

      const screenMaterial = new THREE.MeshBasicMaterial({
        map: screenImageTexture,
        transparent: true,
        opacity: 0,
        side: THREE.BackSide,
      });

      const keyboardTexture = textLoader.load(
        "https://ksenia-k.com/img/threejs/keyboard-overlay.png"
      );
      const keyboardMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        alphaMap: keyboardTexture,
        transparent: true,
      });

      const darkPlasticMaterial = new THREE.MeshStandardMaterial({
        color: 0x000000,
        roughness: 0.9,
        metalness: 0.9,
      });
      const cameraMaterial = new THREE.MeshBasicMaterial({ color: 0x333333 });
      const baseMetalMaterial = new THREE.MeshStandardMaterial({ color: 0xcecfd3 });
      const logoMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });

      // ── Render loop ────────────────────────────────────────
      const renderLoop = () => {
        if (isDisposed) return;
        orbit.update();
        lightHolder.quaternion.copy(camera.quaternion);
        renderer.render(scene, camera);
        reqId = requestAnimationFrame(renderLoop);
      }

      // ── Resize ─────────────────────────────────────────────
      const onResize = () => {
        if (!containerEl || isDisposed) return;
        camera.aspect = containerEl.clientWidth / containerEl.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(containerEl.clientWidth, containerEl.clientHeight);
      }
      window.addEventListener("resize", onResize);

      // ── Parse GLTF model ───────────────────────────────────
      const parseModel = (glb: any) => {
        [...glb.scene.children].forEach((child: any) => {
          if (child.name === "_top") {
            lidGroup.add(child);
            child.children.forEach((mesh: any) => {
              if (mesh.name === "lid") mesh.material = baseMetalMaterial;
              else if (mesh.name === "logo") mesh.material = logoMaterial;
              else if (mesh.name === "screen-frame") mesh.material = darkPlasticMaterial;
              else if (mesh.name === "camera") mesh.material = cameraMaterial;
            });
          } else if (child.name === "_bottom") {
            bottomGroup.add(child);
            child.children.forEach((mesh: any) => {
              if (mesh.name === "base") mesh.material = baseMetalMaterial;
              else if (["legs", "keyboard", "inner"].includes(mesh.name))
                mesh.material = darkPlasticMaterial;
            });
          }
        });
      }

      // ── Screen & Keyboard meshes ───────────────────────────
      const addScreen = () => {
        const screenMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(screenSize[0], screenSize[1]),
          screenMaterial
        );
        screenMesh.position.set(0, 10.5, -0.11);
        screenMesh.rotation.set(Math.PI, 0, 0);
        lidGroup.add(screenMesh);

        const screenLight = new THREE.RectAreaLight(
          0xffffff,
          0,
          screenSize[0],
          screenSize[1]
        );
        screenLight.position.set(0, 10.5, 0);
        screenLight.rotation.set(Math.PI, 0, 0);
        lidGroup.add(screenLight);

        const darkScreen = screenMesh.clone();
        darkScreen.position.set(0, 10.5, -0.111);
        darkScreen.rotation.set(Math.PI, Math.PI, 0);
        darkScreen.material = darkPlasticMaterial;
        lidGroup.add(darkScreen);

        return screenLight;
      }

      const addKeyboard = () => {
        const keys = new THREE.Mesh(
          new THREE.PlaneGeometry(27.7, 11.6),
          keyboardMaterial
        );
        keys.rotation.set(-0.5 * Math.PI, 0, 0);
        keys.position.set(0, 0.045, 7.21);
        bottomGroup.add(keys);
      }

      // ── GSAP Timelines ─────────────────────────────────────
      const createTimelines = (screenLight: THREE.RectAreaLight) => {
        const floatingTl = gsap
          .timeline({ repeat: -1 })
          .to([lidGroup.position, bottomGroup.position], {
            duration: 1.5,
            y: "+=1",
            ease: "power1.inOut",
          }, 0)
          .to([lidGroup.position, bottomGroup.position], {
            duration: 1.5,
            y: "-=1",
            ease: "power1.inOut",
          })
          .timeScale(0);

        const screenOnTl = gsap
          .timeline({ paused: true })
          .to(screenMaterial, { duration: 0.1, opacity: 0.96 }, 0)
          .to(screenLight, { duration: 0.1, intensity: 1.5 }, 0);

        const laptopOpeningTl = gsap
          .timeline({ paused: true })
          .from(lidGroup.position, { duration: 0.75, z: "+=.5" }, 0)
          .fromTo(
            lidGroup.rotation,
            { x: 0.5 * Math.PI },
            { duration: 1, x: -0.2 * Math.PI },
            0
          )
          .to(screenOnTl, { duration: 0.06, progress: 1 }, 0.05);

        const textureScrollTl = gsap
          .timeline({ paused: true })
          .to(screenImageTexture.offset, { duration: 2, y: 0.4, ease: "power1.inOut" });

        const laptopAppearTl = gsap
          .timeline({ paused: true })
          .fromTo(
            macGroup.rotation,
            { x: 0.5 * Math.PI, y: 0.2 * Math.PI },
            { duration: 2, x: 0.05 * Math.PI, y: -0.1 * Math.PI },
            0
          )
          .fromTo(macGroup.position, { y: -50 }, { duration: 1, y: -8 }, 0);

        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: containerEl,
              start: "top 85%",
            }
          })
          .to(laptopAppearTl, { duration: 1.5, progress: 1 }, 0)
          .to(laptopOpeningTl, { duration: 1, progress: 0.34 }, 0.5)
          .to(textureScrollTl, { duration: 1.5, progress: 1 }, 1.5)
          .to(textureScrollTl, { duration: 1, progress: 0 })
          .to(floatingTl, { duration: 1, timeScale: 1 }, 1);
      }

      // ── Load model ─────────────────────────────────────────
      const loader = new GLTFLoader();
      loader.load("https://ksenia-k.com/models/mac-noUv.glb", (glb) => {
        if (isDisposed) return;
        parseModel(glb);
        const screenLight = addScreen();
        addKeyboard();
        createTimelines(screenLight);
        renderLoop();
      });

      return () => {
        isDisposed = true;
        window.removeEventListener("resize", onResize);
        if (reqId) cancelAnimationFrame(reqId);
        renderer.dispose();
      };
    } catch (err) {
      console.error("Three.js initialization failed", err);
      setWebglAvailable(false);
      return () => {};
    }
  }, [webglAvailable]);

  if (webglAvailable === false) {
    return (
      <div className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center bg-slate-900/10 rounded-3xl border border-slate-800 p-6 text-center">
        <p className="text-slate-400 font-medium">3D Experience not available on this device.</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full h-[500px] md:h-[600px]">
      <canvas
        ref={canvasRef}
        className="block w-full h-full cursor-grab active:cursor-grabbing outline-none"
      />
    </div>
  );
}
