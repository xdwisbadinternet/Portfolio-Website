import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import slides from '../data/slides';
import PasswordGate from '../components/PasswordGate';

const TRANSITION_DURATION = 2.5;
const AUTO_SLIDE_SPEED = 5000;
const PROGRESS_INTERVAL = 50;

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uTexture1;
  uniform sampler2D uTexture2;
  uniform float uProgress;
  uniform vec2 uResolution;
  uniform vec2 uTexture1Size;
  uniform vec2 uTexture2Size;
  uniform float uRefractionStrength;
  uniform float uChromaticAberration;
  uniform float uBubbleClarity;
  uniform float uEdgeGlow;
  uniform float uLiquidFlow;
  varying vec2 vUv;

  vec2 getCoverUV(vec2 uv, vec2 textureSize) {
    vec2 s = uResolution / textureSize;
    float scale = max(s.x, s.y);
    vec2 scaledSize = textureSize * scale;
    vec2 offset = (uResolution - scaledSize) * 0.5;
    return (uv * uResolution - offset) / scaledSize;
  }

  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float smoothNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(noise(i), noise(i + vec2(1.0, 0.0)), f.x),
      mix(noise(i + vec2(0.0, 1.0)), noise(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  vec4 glassEffect(vec2 uv, float progress) {
    float glassStrength = 0.08 * uRefractionStrength;
    float chromaticAberration = 0.02 * uChromaticAberration;
    float waveDistortion = 0.025;
    float clearCenterSize = 0.3 * uBubbleClarity;
    float surfaceRipples = 0.004;
    float liquidFlow = 0.015 * uLiquidFlow;
    float rimLightWidth = 0.05;
    float glassEdgeWidth = 0.025;
    float brightnessPhase = smoothstep(0.8, 1.0, progress);
    float rimLightIntensity = 0.08 * (1.0 - brightnessPhase) * uEdgeGlow;
    float glassEdgeOpacity = 0.06 * (1.0 - brightnessPhase) * uEdgeGlow;
    vec2 center = vec2(0.5, 0.5);
    vec2 p = uv * uResolution;
    vec2 uv1 = getCoverUV(uv, uTexture1Size);
    vec2 uv2_base = getCoverUV(uv, uTexture2Size);
    float maxRadius = length(uResolution) * 0.85;
    float bubbleRadius = progress * maxRadius;
    vec2 sphereCenter = center * uResolution;
    float dist = length(p - sphereCenter);
    float normalizedDist = dist / max(bubbleRadius, 0.001);
    vec2 direction = (dist > 0.0) ? (p - sphereCenter) / dist : vec2(0.0);
    float inside = smoothstep(bubbleRadius + 3.0, bubbleRadius - 3.0, dist);
    float distanceFactor = smoothstep(clearCenterSize, 1.0, normalizedDist);
    float time = progress * 5.0;
    vec2 liquidSurface = vec2(
      smoothNoise(uv * 100.0 + time * 0.3),
      smoothNoise(uv * 100.0 + time * 0.2 + 50.0)
    ) - 0.5;
    liquidSurface *= surfaceRipples * distanceFactor;
    vec2 distortedUV = uv2_base;
    if (inside > 0.0) {
      float refractionOffset = glassStrength * pow(distanceFactor, 1.5);
      vec2 flowDirection = normalize(direction + vec2(sin(time), cos(time * 0.7)) * 0.3);
      distortedUV -= flowDirection * refractionOffset;
      float wave1 = sin(normalizedDist * 22.0 - time * 3.5);
      float wave2 = sin(normalizedDist * 35.0 + time * 2.8) * 0.7;
      float wave3 = sin(normalizedDist * 50.0 - time * 4.2) * 0.5;
      float combinedWave = (wave1 + wave2 + wave3) / 3.0;
      float waveOffset = combinedWave * waveDistortion * distanceFactor;
      distortedUV -= direction * waveOffset + liquidSurface;
      vec2 flowOffset = vec2(
        sin(time + normalizedDist * 10.0),
        cos(time * 0.8 + normalizedDist * 8.0)
      ) * liquidFlow * distanceFactor * inside;
      distortedUV += flowOffset;
    }
    vec4 newImg;
    if (inside > 0.0) {
      float aberrationOffset = chromaticAberration * pow(distanceFactor, 1.2);
      vec2 uv_r = distortedUV + direction * aberrationOffset * 1.2;
      vec2 uv_g = distortedUV + direction * aberrationOffset * 0.2;
      vec2 uv_b = distortedUV - direction * aberrationOffset * 0.8;
      float r = texture2D(uTexture2, uv_r).r;
      float g = texture2D(uTexture2, uv_g).g;
      float b = texture2D(uTexture2, uv_b).b;
      newImg = vec4(r, g, b, 1.0);
    } else {
      newImg = texture2D(uTexture2, uv2_base);
    }
    if (inside > 0.0 && rimLightIntensity > 0.0) {
      float rim = smoothstep(1.0 - rimLightWidth, 1.0, normalizedDist) *
                  (1.0 - smoothstep(1.0, 1.01, normalizedDist));
      newImg.rgb += rim * rimLightIntensity;
      float edge = smoothstep(1.0 - glassEdgeWidth, 1.0, normalizedDist) *
                   (1.0 - smoothstep(1.0, 1.01, normalizedDist));
      newImg.rgb = mix(newImg.rgb, vec3(1.0), edge * glassEdgeOpacity);
    }
    vec4 currentImg = texture2D(uTexture1, uv1);
    if (progress > 0.95) {
      vec4 pureNewImg = texture2D(uTexture2, uv2_base);
      float endTransition = (progress - 0.95) / 0.05;
      newImg = mix(newImg, pureNewImg, endTransition);
    }
    return mix(currentImg, newImg, inside);
  }

  void main() {
    gl_FragColor = glassEffect(vUv, uProgress);
  }
`;

function runPreloader(wrapper) {
  let cancelled = false;
  const timers = [];
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    background: #000; display: flex; justify-content: center;
    align-items: center; z-index: 10000; transition: opacity 0.8s ease;
  `;

  const canvas = document.createElement('canvas');
  canvas.width = 300;
  canvas.height = 300;
  const ctx = canvas.getContext('2d');
  overlay.appendChild(canvas);
  document.body.appendChild(overlay);

  const centerX = 150, centerY = 150;
  const rings = [
    { radius: 20, count: 8 },
    { radius: 35, count: 12 },
    { radius: 50, count: 16 },
    { radius: 65, count: 20 },
    { radius: 80, count: 24 },
  ];
  const duration = 2000;
  let startTime = null;
  let animId;

  const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2;

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const time = (timestamp - startTime) * 0.001;
    ctx.clearRect(0, 0, 300, 300);

    ctx.beginPath();
    ctx.arc(centerX, centerY, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fill();

    rings.forEach((ring, ri) => {
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2;
        const pulseTime = time * 2 - ri * 0.4;
        const radiusPulse = easeInOutSine((Math.sin(pulseTime) + 1) / 2) * 6 - 3;
        const x = centerX + Math.cos(angle) * (ring.radius + radiusPulse);
        const y = centerY + Math.sin(angle) * (ring.radius + radiusPulse);
        const opacity = 0.3 + easeInOutSine((Math.sin(pulseTime + i * 0.2) + 1) / 2) * 0.7;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${opacity})`;
        ctx.fill();
      }
    });

    if (cancelled) return;
    if (timestamp - startTime < duration) {
      animId = requestAnimationFrame(animate);
    } else {
      overlay.style.opacity = '0';
      timers.push(setTimeout(() => {
        overlay.remove();
        timers.push(setTimeout(() => wrapper.classList.add('loaded'), 500));
      }, 800));
    }
  }

  animId = requestAnimationFrame(animate);

  return () => {
    cancelled = true;
    cancelAnimationFrame(animId);
    timers.forEach(clearTimeout);
    overlay.remove();
  };
}

function Slider() {
  const canvasRef = useRef(null);
  const navRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    const navContainer = navRef.current;
    if (!wrapper || !canvas || !navContainer) return;

    let currentSlideIndex = 0;
    let isTransitioning = false;
    let shaderMaterial, renderer, scene, camera;
    let slideTextures = [];
    let progressInterval = null;
    let renderId = null;
    let touchStartX = 0, touchEndX = 0;

    const stopPreloader = runPreloader(wrapper);

    scene = new THREE.Scene();
    camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    shaderMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTexture1: { value: null },
        uTexture2: { value: null },
        uProgress: { value: 0.0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
        uTexture1Size: { value: new THREE.Vector2(1, 1) },
        uTexture2Size: { value: new THREE.Vector2(1, 1) },
        uRefractionStrength: { value: 1.0 },
        uChromaticAberration: { value: 1.0 },
        uBubbleClarity: { value: 1.0 },
        uEdgeGlow: { value: 1.0 },
        uLiquidFlow: { value: 1.0 },
      },
      vertexShader,
      fragmentShader,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, shaderMaterial);
    scene.add(mesh);

    const loader = new THREE.TextureLoader();
    let loadedCount = 0;

    slides.forEach((slide, i) => {
      loader.load(
        slide.media,
        (texture) => {
          texture.minFilter = texture.magFilter = THREE.LinearFilter;
          texture.userData = { size: new THREE.Vector2(texture.image.width, texture.image.height) };
          slideTextures[i] = texture;
          loadedCount++;
          if (loadedCount === slides.length) {
            shaderMaterial.uniforms.uTexture1.value = slideTextures[0];
            shaderMaterial.uniforms.uTexture2.value = slideTextures[1];
            shaderMaterial.uniforms.uTexture1Size.value = slideTextures[0].userData.size;
            shaderMaterial.uniforms.uTexture2Size.value = slideTextures[1].userData.size;
            startAutoSlide();
          }
        },
        undefined,
        (err) => console.warn(`Failed to load ${slide.media}`, err)
      );
    });

    slides.forEach((slide, index) => {
      const item = document.createElement('div');
      item.className = `slide-nav-item ${index === 0 ? 'active' : ''}`;
      item.innerHTML = `
        <div class="slide-progress-line"><div class="slide-progress-fill"></div></div>
        <div class="slide-nav-title">${slide.title}</div>
      `;
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        if (index !== currentSlideIndex && !isTransitioning) navigateToSlide(index);
      });
      navContainer.appendChild(item);
    });

    function startAutoSlide() {
      stopAutoSlide();
      let progress = 0;
      const increment = (100 / AUTO_SLIDE_SPEED) * PROGRESS_INTERVAL;
      progressInterval = setInterval(() => {
        progress += increment;
        updateProgress(currentSlideIndex, Math.min(progress, 100));
        if (progress >= 100) {
          stopAutoSlide();
          fadeProgress(currentSlideIndex);
          if (!isTransitioning) handleSlideChange();
        }
      }, PROGRESS_INTERVAL);
    }

    function stopAutoSlide() {
      if (progressInterval) { clearInterval(progressInterval); progressInterval = null; }
    }

    function navigateToSlide(targetIndex) {
      if (isTransitioning || targetIndex === currentSlideIndex) return;
      stopAutoSlide();
      quickResetProgress(currentSlideIndex);
      const currentTex = slideTextures[currentSlideIndex];
      const targetTex = slideTextures[targetIndex];
      if (!currentTex || !targetTex) return;
      isTransitioning = true;
      shaderMaterial.uniforms.uTexture1.value = currentTex;
      shaderMaterial.uniforms.uTexture2.value = targetTex;
      shaderMaterial.uniforms.uTexture1Size.value = currentTex.userData.size;
      shaderMaterial.uniforms.uTexture2Size.value = targetTex.userData.size;
      currentSlideIndex = targetIndex;
      updateCounter();
      updateNavState();
      gsap.fromTo(
        shaderMaterial.uniforms.uProgress,
        { value: 0 },
        {
          value: 1,
          duration: TRANSITION_DURATION,
          ease: 'power2.inOut',
          onComplete: () => {
            shaderMaterial.uniforms.uProgress.value = 0;
            shaderMaterial.uniforms.uTexture1.value = targetTex;
            shaderMaterial.uniforms.uTexture1Size.value = targetTex.userData.size;
            isTransitioning = false;
            setTimeout(startAutoSlide, 100);
          }
        }
      );
    }

    function handleSlideChange() {
      if (isTransitioning) return;
      const next = (currentSlideIndex + 1) % slides.length;
      navigateToSlide(next);
    }

    function updateCounter() {
      const num = document.getElementById('slideNumber');
      const total = document.getElementById('slideTotal');
      if (num) num.textContent = String(currentSlideIndex + 1).padStart(2, '0');
      if (total) total.textContent = String(slides.length).padStart(2, '0');
    }

    function updateNavState() {
      const items = navContainer.querySelectorAll('.slide-nav-item');
      items.forEach((item, i) => item.classList.toggle('active', i === currentSlideIndex));
    }

    function updateProgress(slideIndex, progress) {
      const items = navContainer.querySelectorAll('.slide-nav-item');
      if (items[slideIndex]) {
        const fill = items[slideIndex].querySelector('.slide-progress-fill');
        fill.style.width = `${progress}%`;
        fill.style.opacity = '1';
      }
    }

    function fadeProgress(slideIndex) {
      const items = navContainer.querySelectorAll('.slide-nav-item');
      if (items[slideIndex]) {
        const fill = items[slideIndex].querySelector('.slide-progress-fill');
        fill.style.opacity = '0';
        setTimeout(() => { fill.style.width = '0%'; }, 300);
      }
    }

    function quickResetProgress(slideIndex) {
      const items = navContainer.querySelectorAll('.slide-nav-item');
      if (items[slideIndex]) {
        const fill = items[slideIndex].querySelector('.slide-progress-fill');
        fill.style.transition = 'width 0.2s ease-out';
        fill.style.width = '0%';
        setTimeout(() => { fill.style.transition = 'width 0.1s ease, opacity 0.3s ease'; }, 200);
      }
    }

    const onClick = (e) => {
      if (e.target.closest('.slides-navigation')) return;
      if (!isTransitioning) { stopAutoSlide(); quickResetProgress(currentSlideIndex); handleSlideChange(); }
    };

    const onKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowRight') {
        e.preventDefault();
        if (!isTransitioning) { stopAutoSlide(); quickResetProgress(currentSlideIndex); handleSlideChange(); }
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        if (!isTransitioning) {
          stopAutoSlide(); quickResetProgress(currentSlideIndex);
          const prev = (currentSlideIndex - 1 + slides.length) % slides.length;
          navigateToSlide(prev);
        }
      }
    };

    const onTouchStart = (e) => { touchStartX = e.changedTouches[0].screenX; };
    const onTouchEnd = (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (Math.abs(touchEndX - touchStartX) < 50) return;
      if (touchEndX < touchStartX && !isTransitioning) {
        stopAutoSlide(); quickResetProgress(currentSlideIndex); handleSlideChange();
      } else if (touchEndX > touchStartX && !isTransitioning) {
        stopAutoSlide(); quickResetProgress(currentSlideIndex);
        const prev = (currentSlideIndex - 1 + slides.length) % slides.length;
        navigateToSlide(prev);
      }
    };

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      shaderMaterial.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };

    const onVisibility = () => {
      if (document.hidden) stopAutoSlide();
      else if (!isTransitioning) startAutoSlide();
    };

    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('touchstart', onTouchStart);
    document.addEventListener('touchend', onTouchEnd);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    function render() {
      renderId = requestAnimationFrame(render);
      renderer.render(scene, camera);
    }
    render();

    return () => {
      stopPreloader();
      cancelAnimationFrame(renderId);
      stopAutoSlide();
      gsap.killTweensOf(shaderMaterial.uniforms.uProgress);
      navContainer.innerHTML = '';
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      slideTextures.forEach((t) => t && t.dispose());
      geometry.dispose();
      shaderMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <main className="slider-wrapper" ref={wrapperRef}>
      <canvas ref={canvasRef} className="webgl-canvas" />
      <span className="slide-number" id="slideNumber">01</span>
      <span className="slide-total" id="slideTotal">04</span>
      <nav className="slides-navigation" ref={navRef} />
    </main>
  );
}

// Slider only mounts after the password is entered, so its refs exist
// when the effect runs.
function Home() {
  return (
    <PasswordGate>
      <Slider />
    </PasswordGate>
  );
}

export default Home;   