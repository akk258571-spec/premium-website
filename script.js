"use strict";

const root = document.documentElement;
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
const desktopQuery = window.matchMedia("(min-width: 721px)");
const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

if (menuButton && navigation) {
  const closeMenu = ({ restoreFocus = false } = {}) => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Открыть меню");
    navigation.classList.remove("is-open");
    if (restoreFocus) menuButton.focus();
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMenu();
      return;
    }
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Закрыть меню");
    navigation.classList.add("is-open");
  });

  navigation.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;
      closeMenu();
      if (target instanceof HTMLElement) target.focus({ preventScroll: true });
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      closeMenu({ restoreFocus: true });
    }
  });

  document.addEventListener("pointerdown", (event) => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    const inside = navigation.contains(event.target) || menuButton.contains(event.target);
    if (isOpen && !inside) closeMenu();
  });

  document.addEventListener("focusin", (event) => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    const inside = navigation.contains(event.target) || menuButton.contains(event.target);
    if (isOpen && !inside) closeMenu();
  });

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const revealItems = [...document.querySelectorAll(".reveal")];
if (reduceMotionQuery.matches || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
  reduceMotionQuery.addEventListener("change", (event) => {
    if (event.matches) {
      revealObserver.disconnect();
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  });
}

root.classList.add("js", "motion-ready");

const heroHost = document.querySelector("#hero-scene");
const heroCanvas = document.querySelector("#hero-canvas");

async function initializeHeroScene() {
  if (!heroHost || !heroCanvas) return;

  try {
    const THREE = await import("three");
    const renderer = new THREE.WebGLRenderer({
      canvas: heroCanvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
    camera.position.set(0, 0, 8.5);

    const ambient = new THREE.AmbientLight(0xc7c9dc, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(3.5, 4.5, 5);
    scene.add(keyLight);

    const violetLight = new THREE.PointLight(0x8170ff, 28, 12);
    violetLight.position.set(-3.5, 1.4, 2.5);
    scene.add(violetLight);

    const limeLight = new THREE.PointLight(0xd9ff72, 22, 10);
    limeLight.position.set(2.7, -2.4, 2);
    scene.add(limeLight);

    const sculpture = new THREE.Group();
    scene.add(sculpture);

    const knotGeometry = new THREE.TorusKnotGeometry(1.28, 0.38, 240, 32, 2, 3);
    const knotMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xc9ccd6,
      metalness: 0.74,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      emissive: 0x151621,
      emissiveIntensity: 0.32,
    });
    const knot = new THREE.Mesh(knotGeometry, knotMaterial);
    knot.rotation.set(0.25, -0.25, 0.2);
    sculpture.add(knot);

    const coreGeometry = new THREE.SphereGeometry(0.48, 64, 48);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x9eaa79,
      metalness: 0.48,
      roughness: 0.22,
      clearcoat: 1,
      emissive: 0x28331c,
      emissiveIntensity: 0.45,
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    sculpture.add(core);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xd9ff72,
      transparent: true,
      opacity: 0.62,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.009, 8, 180), ringMaterial);
    ringA.rotation.set(1.08, 0.22, -0.42);
    sculpture.add(ringA);

    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(2.34, 0.006, 8, 180),
      new THREE.MeshBasicMaterial({ color: 0x9b8cff, transparent: true, opacity: 0.48 }),
    );
    ringB.rotation.set(0.42, 1.1, 0.65);
    sculpture.add(ringB);

    const particleCount = window.matchMedia("(max-width: 720px)").matches ? 260 : 520;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 2.5 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xd7d9e6,
      size: 0.018,
      transparent: true,
      opacity: 0.68,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    let width = 1;
    let height = 1;
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const renderFrame = (time = 0) => {
      if (!visible || document.hidden) return;
      const seconds = time * 0.001;
      sculpture.rotation.y += (targetX - sculpture.rotation.y) * 0.035;
      sculpture.rotation.x += (targetY - sculpture.rotation.x) * 0.035;
      knot.rotation.z = Math.sin(seconds * 0.34) * 0.09;
      core.rotation.y = seconds * 0.16;
      ringA.rotation.z += 0.0008;
      ringB.rotation.x -= 0.00045;
      particles.rotation.y = seconds * 0.018;
      renderer.render(scene, camera);
    };

    const resize = () => {
      const bounds = heroHost.getBoundingClientRect();
      width = Math.max(1, Math.round(bounds.width));
      height = Math.max(1, Math.round(bounds.height));
      camera.aspect = width / height;
      camera.position.z = width < 520 ? 9.5 : 8.5;
      camera.updateProjectionMatrix();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, width < 720 ? 1.25 : 1.6);
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      if (reduceMotionQuery.matches) renderFrame(0);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(heroHost);
    resize();

    const onPointerMove = (event) => {
      if (reduceMotionQuery.matches || event.pointerType !== "mouse") return;
      const bounds = heroHost.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / Math.max(1, bounds.width);
      pointerY = (event.clientY - bounds.top) / Math.max(1, bounds.height);
      targetX = (pointerX - 0.5) * 0.5;
      targetY = (pointerY - 0.5) * 0.28;
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    heroHost.addEventListener("pointermove", onPointerMove, { passive: true });
    heroHost.addEventListener("pointerleave", onPointerLeave, { passive: true });

    const visibilityObserver = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible && reduceMotionQuery.matches) renderFrame(0);
    }, { threshold: 0.01 });
    visibilityObserver.observe(heroHost);

    const syncMotionPreference = () => {
      if (reduceMotionQuery.matches) {
        renderer.setAnimationLoop(null);
        targetX = 0;
        targetY = 0;
        sculpture.rotation.set(0, 0, 0);
        knot.rotation.set(0.25, -0.25, 0.2);
        renderer.render(scene, camera);
      } else {
        renderer.setAnimationLoop(renderFrame);
      }
    };

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && visible && !reduceMotionQuery.matches) {
        renderer.setAnimationLoop(renderFrame);
      }
    });

    heroCanvas.addEventListener("webglcontextlost", (event) => {
      event.preventDefault();
      renderer.setAnimationLoop(null);
      heroHost.classList.remove("webgl-ready");
    });

    reduceMotionQuery.addEventListener("change", syncMotionPreference);
    heroHost.classList.add("webgl-ready");
    syncMotionPreference();

    window.addEventListener("pagehide", () => {
      renderer.setAnimationLoop(null);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      heroHost.removeEventListener("pointermove", onPointerMove);
      heroHost.removeEventListener("pointerleave", onPointerLeave);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
    }, { once: true });
  } catch {
    heroHost.classList.add("webgl-failed");
  }
}

initializeHeroScene();

document.querySelectorAll(".magnetic").forEach((button) => {
  if (reduceMotionQuery.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  button.addEventListener("pointermove", (event) => {
    const bounds = button.getBoundingClientRect();
    const x = event.clientX - bounds.left - bounds.width / 2;
    const y = event.clientY - bounds.top - bounds.height / 2;
    button.style.transform = `translate3d(${x * 0.08}px, ${y * 0.12}px, 0)`;
  });

  button.addEventListener("pointerleave", () => {
    button.style.removeProperty("transform");
  });
});
