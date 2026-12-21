import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import { updateInkLineResolutions } from "./utils/InkHelpers.js";
import { TempleWorld } from "./world/TempleWorld.js";
import { DirectorTimeline } from "./camera/DirectorTimeline.js";
import { CaptionRenderer } from "./captions/CaptionRenderer.js";

const TARGET_WIDTH = 1080;
const TARGET_HEIGHT = 1920;

const FastDofShader = {
  uniforms: {
    tDiffuse: { value: null }, // overridden by composer, ignored in favor of tSceneColor
    tSceneColor: { value: null },
    tDepth: { value: null },
    focus: { value: 6.0 },
    aperture: { value: 0.0014 },
    maxblur: { value: 0.0075 },
    aspect: { value: TARGET_WIDTH / TARGET_HEIGHT },
    nearClip: { value: 0.25 },
    farClip: { value: 90.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    #include <packing>
    uniform sampler2D tSceneColor;
    uniform sampler2D tDepth;
    uniform float focus;
    uniform float aperture;
    uniform float maxblur;
    uniform float aspect;
    uniform float nearClip;
    uniform float farClip;
    varying vec2 vUv;

    void main() {
      float rawDepth = texture2D(tDepth, vUv).x;
      float viewZ = perspectiveDepthToViewZ(rawDepth, nearClip, farClip);
      float coc = clamp(abs(focus + viewZ) * aperture, 0.0, maxblur);

      vec4 sum = texture2D(tSceneColor, vUv);
      if (coc > 0.0004) {
        vec2 aspectScale = vec2(1.0, aspect) * coc;
        vec2 taps[12];
        taps[0]  = vec2( 1.00,  0.00);
        taps[1]  = vec2( 0.86,  0.50);
        taps[2]  = vec2( 0.50,  0.86);
        taps[3]  = vec2( 0.00,  1.00);
        taps[4]  = vec2(-0.50,  0.86);
        taps[5]  = vec2(-0.86,  0.50);
        taps[6]  = vec2(-1.00,  0.00);
        taps[7]  = vec2(-0.86, -0.50);
        taps[8]  = vec2(-0.50, -0.86);
        taps[9]  = vec2( 0.00, -1.00);
        taps[10] = vec2( 0.50, -0.86);
        taps[11] = vec2( 0.86, -0.50);

        for (int i = 0; i < 12; i++) {
          float ring = (i % 2 == 0) ? 0.55 : 1.0;
          sum += texture2D(tSceneColor, vUv + taps[i] * ring * aspectScale);
        }
        sum /= 13.0;
      }
      gl_FragColor = sum;
    }
  `,
};

async function boot() {
  const params = new URLSearchParams(window.location.search);
  const renderMode = params.get("render") === "1";
  if (renderMode) {
    document.body.classList.add("render-mode");
  }

  const res = await fetch("./public/timings.json");
  const timings = await res.json();

  const webglCanvas = document.getElementById("webgl-canvas");
  const captionCanvas = document.getElementById("caption-canvas");

  const renderer = new THREE.WebGLRenderer({
    canvas: webglCanvas,
    antialias: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: renderMode,
  });
  renderer.setPixelRatio(1);
  renderer.setSize(TARGET_WIDTH, TARGET_HEIGHT, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x1d2b4c, 0.015);

  // Subtle metallic bronze reflections via RoomEnvironment PMREM
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.28;

  const camera = new THREE.PerspectiveCamera(42, TARGET_WIDTH / TARGET_HEIGHT, 0.25, 90);

  // Dedicated single-pass scene target carrying HDR color + DepthTexture (isolated from composer ping-pong!)
  const depthTexture = new THREE.DepthTexture(TARGET_WIDTH, TARGET_HEIGHT);
  depthTexture.type = THREE.UnsignedIntType;
  const sceneTarget = new THREE.WebGLRenderTarget(TARGET_WIDTH, TARGET_HEIGHT, {
    type: THREE.HalfFloatType,
    samples: 0,
    depthTexture,
  });

  const composerTarget = new THREE.WebGLRenderTarget(TARGET_WIDTH, TARGET_HEIGHT, {
    type: THREE.HalfFloatType,
    samples: 0,
  });
  const composer = new EffectComposer(renderer, composerTarget);
  composer.setPixelRatio(1);
  composer.setSize(TARGET_WIDTH, TARGET_HEIGHT);

  const bokehPass = new ShaderPass(FastDofShader);
  bokehPass.uniforms.tSceneColor.value = sceneTarget.texture;
  bokehPass.uniforms.tDepth.value = sceneTarget.depthTexture;
  composer.addPass(bokehPass);

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(TARGET_WIDTH, TARGET_HEIGHT),
    0.26, // restrained glow keeping marble & stickman faces completely un-washed
    0.36,
    1.15  // strict HDR-only threshold > 1.0
  );
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  updateInkLineResolutions(TARGET_WIDTH, TARGET_HEIGHT);

  const world = new TempleWorld(scene, pmrem);
  const timeline = new DirectorTimeline(world, camera, timings, bokehPass);
  const captionRenderer = new CaptionRenderer(captionCanvas, timings.captions);

  // Compositor helper for crisp single-pass RGBA/PNG extraction in Stage 5
  const exportCanvas = document.createElement("canvas");
  exportCanvas.width = TARGET_WIDTH;
  exportCanvas.height = TARGET_HEIGHT;
  const exportCtx = exportCanvas.getContext("2d");

  let currentTime = 0;
  let playing = false;
  let activeBeatId = "B01";

  const audio = renderMode ? null : new Audio("./public/audio/master_mix.mp3");
  const scrub = document.getElementById("scrub");
  const btnPlay = document.getElementById("btn-play");
  const btnSafe = document.getElementById("btn-safe");
  const safeGuide = document.getElementById("safe-guide");
  const timeReadout = document.getElementById("time-readout");
  const beatLabel = document.getElementById("beat-label");
  const beatsGrid = document.getElementById("beats-grid");

  scrub.max = timings.duration.toFixed(3);

  const beatButtons = new Map();
  for (const b of timings.beats) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = `${b.id} (${b.start.toFixed(1)}s)`;
    btn.addEventListener("click", () => {
      setTime(b.start + 0.05);
      if (audio) audio.currentTime = currentTime;
    });
    beatsGrid.appendChild(btn);
    beatButtons.set(b.id, btn);
  }

  function renderAt(t) {
    currentTime = Math.max(0, Math.min(timings.duration, t));
    const { beat } = timeline.applyTime(currentTime);
    activeBeatId = beat.id;
    renderer.setRenderTarget(sceneTarget);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    composer.render();
    captionRenderer.render(currentTime);

    if (!renderMode) {
      scrub.value = currentTime.toFixed(3);
      timeReadout.textContent = `${currentTime.toFixed(2)} / ${timings.duration.toFixed(2)}s`;
      beatLabel.textContent = `${beat.id} — ${beat.title} (${beat.cameraCue})`;
      for (const [id, btn] of beatButtons) {
        btn.classList.toggle("active", id === beat.id);
      }
    }
  }

  function setTime(t) {
    renderAt(t);
  }

  function getFrameDataUrl(mimeType = "image/jpeg", quality = 0.94) {
    exportCtx.clearRect(0, 0, TARGET_WIDTH, TARGET_HEIGHT);
    exportCtx.drawImage(webglCanvas, 0, 0, TARGET_WIDTH, TARGET_HEIGHT);
    exportCtx.drawImage(captionCanvas, 0, 0, TARGET_WIDTH, TARGET_HEIGHT);
    return exportCanvas.toDataURL(mimeType, quality);
  }

  if (!renderMode) {
    btnPlay.addEventListener("click", async () => {
      playing = !playing;
      btnPlay.textContent = playing ? "Pause" : "Play";
      btnPlay.classList.toggle("active", playing);
      if (playing && audio) {
        if (currentTime >= timings.duration - 0.05) {
          currentTime = 0;
        }
        audio.currentTime = currentTime;
        try {
          await audio.play();
        } catch {
          // Ignore autoplay restriction if user scrubs manually first
        }
      } else if (audio) {
        audio.pause();
      }
    });

    btnSafe.addEventListener("click", () => {
      const shown = !safeGuide.hidden;
      safeGuide.hidden = shown;
      btnSafe.classList.toggle("active", !shown);
    });

    scrub.addEventListener("input", () => {
      const nextT = parseFloat(scrub.value);
      setTime(nextT);
      if (audio) audio.currentTime = nextT;
    });

    const timer = new THREE.Timer();
    timer.connect(document);

    renderer.setAnimationLoop(() => {
      timer.update();
      const dt = timer.getDelta();
      if (playing) {
        if (audio && !audio.paused && !audio.ended) {
          renderAt(audio.currentTime);
        } else {
          const next = currentTime + dt;
          if (next >= timings.duration) {
            playing = false;
            btnPlay.textContent = "Play";
            btnPlay.classList.remove("active");
            renderAt(timings.duration);
          } else {
            renderAt(next);
          }
        }
      }
    });
  }

  // Initial deterministic Frame 0 render!
  renderAt(0);

  window.__DIRECTOR__ = {
    timings,
    setTime,
    getFrameDataUrl,
    getState: () => ({
      time: currentTime,
      beatId: activeBeatId,
      width: TARGET_WIDTH,
      height: TARGET_HEIGHT,
    }),
    ready: true,
  };
}

boot().catch((err) => {
  console.error("Boot error:", err);
  window.__DIRECTOR_ERROR__ = String(err);
});
