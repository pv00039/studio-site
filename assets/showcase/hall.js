/* =====================================================================
   BELUSA'S FEATURED WORK — the "Mirror Hall": a ring of project cards standing on a black reflective pool
   (a true planar reflection, distorted by ripples the pointer leaves on the water). Drag to spin, click a
   card to bring it to the front, click the front card (or its caption link) to follow it. ← / → turn the
   ring when it has focus. The "Your next website" card plays a live tunnel fly-through rendered into a
   texture. index.html loads this module when the Featured work section comes near; it only renders while
   the hall is on screen and the tab is visible (and, inside a dialog, while that is open). The cards come
   from the hidden .hall-list in index.html (title, link or note, picture).
   ===================================================================== */
import * as THREE from 'three';

const ASSETS = new URL('./', import.meta.url).href;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const hexToVec3 = (hex) => { const n = parseInt(hex.slice(1), 16); return new THREE.Vector3(((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };

const P = {
  bgColor: '#000000',
  skyTop: '#01002e', skyHorizon: '#000000', skyBottom: '#000000', skyGlow: 0,
  ringRadius: 8.5, cardW: 1.68, cardH: 2.74, cardCurve: 1, cardGap: 0.36, cardLift: 0.05, cornerRadius: 0.035,
  borderWidth: 0, borderColor: '#050505', borderOpacity: 1, hoverScale: 1.035,
  fov: 58, lookY: 0.55, lookYTall: -0.5, camHeight: 2.02, autoSpin: RM ? 0 : 0.04, dragSpeed: 0.0085, inertiaDamp: 0.89, lingerSlow: 0.25,
  waterDeep: '#000000', waterTint: '#000000', reflBright: 0.25, rippleScale: 0.68, rippleDistort: 0.1,
  waterGlint: 0.04, fresnelPow: 2.1, reflScale: 1,
  waterMint: '#5ef2c4', waterMintAmt: 0.12,   // the palette's mint, laid over the water at 12% so it sits in the page
};

export function mountHall(box) {
  const canvas = box.querySelector('.hall-c');
  const dlg = box.closest('dialog');
  const CARDS = [...box.querySelectorAll('.hall-list li')].map(li => ({
    img: li.dataset.img, video: li.dataset.video, tunnel: 'tunnel' in li.dataset, linger: 'linger' in li.dataset,
    title: li.querySelector('b').textContent, note: li.querySelector('a, span'),
  }));

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, box.clientWidth > 1100 ? 1.25 : 1.5));
  const DPR = renderer.getPixelRatio();

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(P.bgColor);

  // Sky — zenith → horizon gradient on a back-faced sphere
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 24), new THREE.ShaderMaterial({
    // sky colours read as screen colours, so the zenith stays a near-black blue
    uniforms: { uTop: { value: new THREE.Color(P.skyTop) }, uHorizon: { value: new THREE.Color(P.skyHorizon) }, uBottom: { value: new THREE.Color(P.skyBottom) }, uGlow: { value: P.skyGlow } },
    side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
    fragmentShader: `uniform vec3 uTop, uHorizon, uBottom; uniform float uGlow; varying vec3 vP;
      void main(){
        float h = normalize(vP).y;
        vec3 col = mix(uBottom, uHorizon, smoothstep(-0.25, 0.02, h));
        col = mix(col, uTop, smoothstep(0.02, 0.72, h));
        col += uHorizon * exp(-pow(h * 7.0, 2.0)) * uGlow;
        gl_FragColor = vec4(max(col, 0.0), 1.0);
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = -1;
  scene.add(sky);

  const camera = new THREE.PerspectiveCamera(P.fov, 1, 0.1, 220);
  camera.position.set(0, P.camHeight, 0.001);
  const lookTarget = new THREE.Vector3(0, P.lookY, -P.ringRadius);
  camera.lookAt(lookTarget);

  // Starfield — 700 faint points (they reflect in the pool)
  (() => {
    const N = 700, pos = new Float32Array(N * 3);
    let seed = 1234.5;
    const rnd = () => { seed = Math.sin(seed * 12.9898 + 78.233) * 43758.5453; return seed - Math.floor(seed); };
    for (let i = 0; i < N; i++) {
      const r = 70 + rnd() * 80, th = rnd() * Math.PI * 2, ph = (rnd() * 0.6 + 0.2) * Math.PI;
      pos[i * 3] = Math.sin(ph) * Math.cos(th) * r; pos[i * 3 + 1] = Math.abs(Math.cos(ph)) * r * 0.7 + 5; pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * r;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const color = new THREE.Color().setRGB(0x6f / 255, 0x8b / 255, 0xb8 / 255, THREE.LinearSRGBColorSpace);
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.55, depthWrite: false })));
  })();

  // Cards — a ring of curved image panels
  const carousel = new THREE.Group(); scene.add(carousel);
  const cardMeshes = [];
  let RING_N = 0;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const loader = new THREE.TextureLoader();
  const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 0]), 1, 1); blank.needsUpdate = true;
  const tunnel = CARDS.some(c => c.tunnel) ? makeTunnel(renderer, 360, 588) : null;
  const overlay = tunnel ? makeOverlay() : null;

  function curvedCardGeo(w, h, R, curve) {
    const g = new THREE.PlaneGeometry(w, h, 28, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), d = x / R;
      const cx = R * Math.sin(d), cz = R * (1 - Math.cos(d));
      pos.setX(i, x + (cx - x) * curve);
      pos.setZ(i, cz * curve);
    }
    pos.needsUpdate = true;
    return g;
  }

  // One material per card picture, shared by every slot that shows it
  function makeCardMaterial(map, imgAspect, over) {
    return new THREE.ShaderMaterial({
      uniforms: {
        map: { value: map }, uAspect: { value: P.cardW / P.cardH }, uImgAspect: { value: imgAspect }, uRadius: { value: P.cornerRadius },
        uBorderW: { value: P.borderWidth }, uBorderCol: { value: hexToVec3(P.borderColor) }, uBorderOp: { value: P.borderOpacity },
        uOver: { value: over || blank }, uOverOn: { value: over ? 1 : 0 },
      },
      transparent: true,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,
      fragmentShader: `uniform sampler2D map, uOver; uniform float uAspect, uImgAspect, uRadius, uBorderW, uBorderOp, uOverOn; uniform vec3 uBorderCol; varying vec2 vUv;
        float sdRR(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r; }
        void main(){
          vec2 p = (vUv - 0.5); p.x *= uAspect;
          float d = sdRR(p, vec2(0.5 * uAspect, 0.5), uRadius);
          float aa = max(fwidth(d), 1e-4);
          float inside = 1.0 - smoothstep(0.0, aa, d);
          if(inside < 0.003) discard;
          vec2 s = uAspect > uImgAspect ? vec2(1.0, uImgAspect / uAspect) : vec2(uAspect / uImgAspect, 1.0);
          vec2 iuv = (vUv - 0.5) * s + 0.5;
          vec3 tex = pow(texture2D(map, iuv).rgb, vec3(2.2));
          if(uOverOn > 0.5){ vec4 o = texture2D(uOver, vUv); tex = mix(tex, pow(o.rgb, vec3(2.2)), o.a); }
          float border = smoothstep(-uBorderW - aa, -uBorderW + aa, d) * inside;
          vec3 col = mix(tex, uBorderCol, clamp(border, 0.0, 1.0) * uBorderOp);
          gl_FragColor = vec4(col, inside);
          #include <colorspace_fragment>
        }`,
    });
  }
  const vids = [];
  const mats = CARDS.map(cd => {
    if (cd.tunnel) return makeCardMaterial(tunnel.texture, tunnel.aspect, overlay);
    const m = makeCardMaterial(null, P.cardW / P.cardH);
    m.uniforms.map.value = loader.load(cd.img, t => { m.uniforms.uImgAspect.value = t.image.width / t.image.height; });
    m.uniforms.map.value.anisotropy = maxAniso;
    // a card with data-video shows its picture first, then the looping clip once it can play
    if (cd.video && !RM) {
      const v = Object.assign(document.createElement('video'), { src: cd.video, muted: true, loop: true, playsInline: true, preload: 'auto' });
      v.addEventListener('canplay', () => {
        if (m.uniforms.map.value.isVideoTexture) return;
        m.uniforms.map.value = new THREE.VideoTexture(v);
        m.uniforms.uImgAspect.value = v.videoWidth / v.videoHeight;
      }, { once: true });
      vids.push(v);
    }
    return m;
  });

  (function buildRing() {
    const circ = 2 * Math.PI * P.ringRadius;
    // a whole number of rounds of the cards, so the order never breaks at the seam
    const N = Math.max(CARDS.length, Math.floor(circ / (P.cardW + P.cardGap) / CARDS.length) * CARDS.length);
    RING_N = N;
    const cardY = P.cardLift + P.cardH / 2;
    const geo = curvedCardGeo(P.cardW, P.cardH, P.ringRadius, P.cardCurve);
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const g = new THREE.Group();
      g.position.set(Math.sin(a) * P.ringRadius, cardY, Math.cos(a) * P.ringRadius);
      g.rotation.y = a + Math.PI;
      g.userData = { scale: 1, slot: i };
      const img = new THREE.Mesh(geo, mats[i % CARDS.length]);
      img.userData.card = g; g.add(img); cardMeshes.push(img);
      carousel.add(g);
    }
  })();

  // Water — planar reflection + ripple trail
  const TRAIL_N = 14;
  const trail = Array.from({ length: TRAIL_N }, () => new THREE.Vector3(0, 0, -1000));
  const reflectRT = new THREE.WebGLRenderTarget(1, 1, { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const reflectCam = new THREE.PerspectiveCamera();
  const textureMatrix = new THREE.Matrix4();
  const wu = {
    tReflect: { value: reflectRT.texture }, uTexMatrix: { value: textureMatrix }, uTime: { value: 0 },
    uCamPos: { value: new THREE.Vector3() },
    uDeep: { value: hexToVec3(P.waterDeep) }, uTint: { value: hexToVec3(P.waterTint) },
    uReflBright: { value: P.reflBright }, uRipScale: { value: P.rippleScale }, uRipDistort: { value: P.rippleDistort },
    uGlint: { value: P.waterGlint }, uFresnel: { value: P.fresnelPow }, uTrail: { value: trail },
    uMint: { value: hexToVec3(P.waterMint) }, uMintAmt: { value: P.waterMintAmt },
  };
  const water = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), new THREE.ShaderMaterial({
    uniforms: wu,
    vertexShader: `uniform mat4 uTexMatrix; varying vec4 vRefl; varying vec3 vWpos;
      void main(){ vec4 wp = modelMatrix * vec4(position,1.); vWpos = wp.xyz; vRefl = uTexMatrix * vec4(position,1.);
        gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `
      #define TRAIL_N ${TRAIL_N}
      uniform sampler2D tReflect; uniform float uTime, uReflBright, uRipScale, uRipDistort, uGlint, uFresnel;
      uniform vec3 uCamPos, uDeep, uTint, uMint; uniform float uMintAmt; uniform vec3 uTrail[TRAIL_N];
      varying vec4 vRefl; varying vec3 vWpos;
      void wave(vec2 p, vec2 d, float k, float w, float a, inout vec2 grad){ grad += a * k * cos(dot(d,p)*k + uTime*w) * d; }
      void main(){
        vec2 p = vWpos.xz; vec2 grad = vec2(0.0); float A = uRipScale;
        wave(p, normalize(vec2( 1.0, 0.35)), 1.7, 1.30, 0.045*A, grad);
        wave(p, normalize(vec2(-0.6, 1.0 )), 2.4, 1.05, 0.034*A, grad);
        wave(p, normalize(vec2( 0.4,-1.0 )), 3.6, 1.70, 0.022*A, grad);
        wave(p, normalize(vec2(-1.0,-0.2 )), 5.1, 2.20, 0.013*A, grad);
        float crest = 0.0;
        for(int i=0;i<TRAIL_N;i++){
          vec3 e = uTrail[i]; float age = uTime - e.z;
          if(age > 0.0 && age < 2.4){
            float d = distance(p, e.xy); float rad = age * 2.1;
            float band = exp(-pow((d - rad) * 3.2, 2.0)); float decay = (1.0 - age / 2.4);
            vec2 dir = d > 1e-4 ? (p - e.xy) / d : vec2(0.0);
            grad += dir * (-sin((d - rad) * 9.0) * 9.0 * band * decay * 0.010 * A);
            crest += cos((d - rad) * 9.0) * band * decay;
          }
        }
        vec3 N = normalize(vec3(-grad.x, 1.0, -grad.y));
        vec3 V = normalize(uCamPos - vWpos);
        vec2 ruv = vRefl.xy / vRefl.w; ruv += N.xz * uRipDistort;
        vec3 refl = texture2D(tReflect, clamp(ruv, 0.001, 0.999)).rgb * uReflBright;
        float fres = 0.02 + 0.95 * pow(1.0 - clamp(dot(V, N), 0.0, 1.0), uFresnel);
        vec3 deep = mix(uDeep, uTint, 0.25 + 0.25 * N.y);
        vec3 col = mix(deep, refl, fres);
        vec3 gdir = normalize(vec3(0.2, 1.0, -0.3)); vec3 H = normalize(gdir + V);
        float spec = pow(clamp(dot(N, H), 0.0, 1.0), 200.0);
        col += vec3(0.36, 0.5, 0.7) * spec * uGlint;
        col += refl * max(crest, 0.0) * 0.09;
        float dist = length(vWpos.xz - uCamPos.xz);
        col = mix(col, uDeep, smoothstep(14.0, 50.0, dist));
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uMint, uMintAmt);   // on screen colours: a true 12% mint
      }`,
  }));
  water.rotation.x = -Math.PI / 2; scene.add(water);

  // Planar reflection: mirror the camera across the water, oblique near-clip, render into reflectRT
  const _rN = new THREE.Vector3(), _rW = new THREE.Vector3(), _cW = new THREE.Vector3(), _rot = new THREE.Matrix4();
  const _la = new THREE.Vector3(), _vw = new THREE.Vector3(), _tg = new THREE.Vector3(), _q = new THREE.Vector4(), _cl = new THREE.Vector4(), _pl = new THREE.Plane();
  function updateReflection() {
    _rW.setFromMatrixPosition(water.matrixWorld); _cW.setFromMatrixPosition(camera.matrixWorld);
    _rot.extractRotation(water.matrixWorld); _rN.set(0, 0, 1).applyMatrix4(_rot);
    _vw.subVectors(_rW, _cW); if (_vw.dot(_rN) > 0) return;
    _vw.reflect(_rN).negate().add(_rW);
    _rot.extractRotation(camera.matrixWorld);
    _la.set(0, 0, -1).applyMatrix4(_rot).add(_cW);
    _tg.subVectors(_rW, _la).reflect(_rN).negate().add(_rW);
    reflectCam.position.copy(_vw); reflectCam.up.set(0, 1, 0).applyMatrix4(_rot).reflect(_rN); reflectCam.lookAt(_tg);
    reflectCam.far = camera.far; reflectCam.updateMatrixWorld(); reflectCam.projectionMatrix.copy(camera.projectionMatrix);
    textureMatrix.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    textureMatrix.multiply(reflectCam.projectionMatrix); textureMatrix.multiply(reflectCam.matrixWorldInverse); textureMatrix.multiply(water.matrixWorld);
    _pl.setFromNormalAndCoplanarPoint(_rN, _rW).applyMatrix4(reflectCam.matrixWorldInverse);
    _cl.set(_pl.normal.x, _pl.normal.y, _pl.normal.z, _pl.constant);
    const M = reflectCam.projectionMatrix;
    _q.x = (Math.sign(_cl.x) + M.elements[8]) / M.elements[0]; _q.y = (Math.sign(_cl.y) + M.elements[9]) / M.elements[5];
    _q.z = -1.0; _q.w = (1.0 + M.elements[10]) / M.elements[14];
    _cl.multiplyScalar(2.0 / _cl.dot(_q));
    M.elements[2] = _cl.x; M.elements[6] = _cl.y; M.elements[10] = _cl.z + 1.0; M.elements[14] = _cl.w;
    water.visible = false;
    renderer.setRenderTarget(reflectRT); renderer.clear(); renderer.render(scene, reflectCam); renderer.setRenderTarget(null);
    water.visible = true;
  }

  // Focus caption — tracks the front-and-centre card
  const $ = s => box.querySelector(s);
  const focusName = $('.hall-name'), focusNum = $('.hall-num'), noteWrap = $('.hall-note');
  $('.hall-total').textContent = String(CARDS.length).padStart(2, '0');
  const focusDots = CARDS.map(() => { const d = document.createElement('i'); $('.hall-dots').appendChild(d); return d; });
  let focusIdx = -1;
  const frontSlot = () => { const s = Math.round((Math.PI - carousel.rotation.y) / (2 * Math.PI) * RING_N); return ((s % RING_N) + RING_N) % RING_N; };
  // A card marked data-linger slows the auto spin while it passes the front (about 15 s there instead of 6.5 s)
  const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
  function spinFactor() {
    if (!CARDS.some(c => c.linger)) return 1;
    const f = (Math.PI - carousel.rotation.y) / (2 * Math.PI) * RING_N, s = Math.round(f);
    if (!CARDS[((s % RING_N) + RING_N) % RING_N % CARDS.length].linger) return 1;
    return P.lingerSlow + (1 - P.lingerSlow) * smooth(0.05, 0.6, Math.abs(f - s));
  }
  function syncFocus() {
    const idx = frontSlot() % CARDS.length;
    if (idx === focusIdx) return;
    focusIdx = idx;
    focusName.textContent = CARDS[idx].title;
    focusNum.textContent = String(idx + 1).padStart(2, '0');
    const note = CARDS[idx].note.cloneNode(true); note.removeAttribute('tabindex');
    noteWrap.replaceChildren(note);
    focusDots.forEach((d, i) => d.classList.toggle('-on', i === idx));
    focusName.classList.remove('-swap'); void focusName.offsetWidth; focusName.classList.add('-swap');
  }

  // Interaction — drag to spin (inertia), hover swell, ripple trail, click to bring forward / follow
  let dragging = false, lastX = 0, spinVel = 0, rotTarget = null, holdUntil = 0, inside = false;
  let downX = 0, downY = 0, downT = 0;
  const mouseTarget = new THREE.Vector2(), mouse = new THREE.Vector2(), ndc = new THREE.Vector2();
  const raycaster = new THREE.Raycaster();
  let hovered = null, rect = canvas.getBoundingClientRect();
  const toNdc = (cx, cy, out) => out.set(((cx - rect.left) / rect.width) * 2 - 1, -(((cy - rect.top) / rect.height) * 2 - 1));
  const _ro = new THREE.Vector3(), _rd = new THREE.Vector3();
  function pointerToWater(cx, cy) {
    toNdc(cx, cy, ndc); raycaster.setFromCamera(ndc, camera);
    _ro.copy(raycaster.ray.origin); _rd.copy(raycaster.ray.direction);
    if (_rd.y > -1e-4) return null;
    const t = (0 - _ro.y) / _rd.y; if (t <= 0 || t > 80) return null;
    return { x: _ro.x + _rd.x * t, z: _ro.z + _rd.z * t };
  }
  let trailHead = 0, lastRx = 1e9, lastRz = 1e9;
  function dropRipple(cx, cy) {
    const p = pointerToWater(cx, cy); if (!p) return;
    if (Math.hypot(p.x - lastRx, p.z - lastRz) < 0.14) return;
    trail[trailHead].set(p.x, p.z, wu.uTime.value); trailHead = (trailHead + 1) % TRAIL_N; lastRx = p.x; lastRz = p.z;
  }
  const rotForSlot = (slot) => { const base = Math.PI - (slot / RING_N) * Math.PI * 2; return base + Math.round((carousel.rotation.y - base) / (Math.PI * 2)) * Math.PI * 2; };
  const goTo = (slot) => { rotTarget = rotForSlot(((slot % RING_N) + RING_N) % RING_N); spinVel = 0; holdUntil = performance.now() + 5000; wake(); };
  const follow = () => noteWrap.querySelector('a')?.click();

  canvas.addEventListener('pointerdown', (e) => {
    rect = canvas.getBoundingClientRect();
    dragging = true; lastX = e.clientX; spinVel = 0; rotTarget = null;
    downX = e.clientX; downY = e.clientY; downT = performance.now();
    canvas.classList.add('-dragging'); canvas.setPointerCapture(e.pointerId); dropRipple(e.clientX, e.clientY); box.classList.add('-nudged');
  });
  canvas.addEventListener('pointermove', (e) => {
    rect = canvas.getBoundingClientRect(); inside = true;
    toNdc(e.clientX, e.clientY, mouseTarget); dropRipple(e.clientX, e.clientY);
    if (dragging) { const dx = e.clientX - lastX; lastX = e.clientX; const d = -dx * P.dragSpeed; carousel.rotation.y += d; spinVel = d; holdUntil = performance.now() + 2500; }
  });
  canvas.addEventListener('pointerup', (e) => {
    const click = dragging && Math.hypot(e.clientX - downX, e.clientY - downY) < 7 && performance.now() - downT < 450;
    endDrag();
    if (!click) return;
    toNdc(e.clientX, e.clientY, ndc); raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(cardMeshes, false)[0]; if (!hit) return;
    const slot = hit.object.userData.card.userData.slot;
    if (slot === frontSlot() && rotTarget === null) follow(); else goTo(slot);
  });
  const endDrag = () => { dragging = false; canvas.classList.remove('-dragging'); };
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => { inside = false; mouseTarget.set(0, 0); });
  canvas.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); box.classList.add('-nudged'); goTo(frontSlot() + (e.key === 'ArrowRight' ? -1 : 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); follow(); }
  });
  function updateHover() {
    if (dragging || !inside) { hovered = null; return; }
    raycaster.setFromCamera(mouseTarget, camera);
    const hit = raycaster.intersectObjects(cardMeshes, false)[0];
    hovered = hit ? hit.object.userData.card : null;
    canvas.style.cursor = hovered ? 'pointer' : '';
  }

  // Resize — keep everything in step with the box
  function resize() {
    const w = Math.max(1, box.clientWidth), h = Math.max(1, box.clientHeight);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    lookTarget.y = w < h ? P.lookYTall : P.lookY;   // tall boxes look a little lower, so the ring sits higher
    reflectRT.setSize(Math.floor(w * DPR * P.reflScale), Math.floor(h * DPR * P.reflScale));
    rect = canvas.getBoundingClientRect();
  }
  new ResizeObserver(resize).observe(box);
  resize(); syncFocus();
  requestAnimationFrame(() => box.classList.add('-ready'));

  // Loop — runs only while the hall is on screen and the tab is visible
  let inView = false, raf = 0, prevT = 0, frameN = 0, tunnelDt = 0;
  const live = () => inView && !document.hidden && (!dlg || dlg.open);
  function wake() { if (!raf && live()) { prevT = performance.now(); raf = requestAnimationFrame(frame); vids.forEach(v => v.play().catch(() => {})); } }
  new IntersectionObserver(([en]) => { inView = en.isIntersecting; wake(); }).observe(box);
  if (dlg) new MutationObserver(wake).observe(dlg, { attributes: true, attributeFilter: ['open'] });
  document.addEventListener('visibilitychange', wake);

  function frame() {
    raf = 0; if (!live()) { vids.forEach(v => v.pause()); return; }
    raf = requestAnimationFrame(frame);
    const now = performance.now(), dt = Math.min((now - prevT) / 1000, 0.05); prevT = now; const t = now / 1000;
    if (rotTarget !== null) {
      const d = rotTarget - carousel.rotation.y; carousel.rotation.y += d * Math.min(1, dt * 6);
      if (Math.abs(d) < 1e-3) { carousel.rotation.y = rotTarget; rotTarget = null; }
    } else if (!dragging) {
      carousel.rotation.y += spinVel + (now > holdUntil ? P.autoSpin * spinFactor() * dt : 0); spinVel *= P.inertiaDamp;
    }
    updateHover(); syncFocus();
    for (const g of carousel.children) { const tgt = (g === hovered) ? P.hoverScale : 1; g.userData.scale += (tgt - g.userData.scale) * Math.min(1, dt * 12); g.scale.setScalar(g.userData.scale); }
    mouse.lerp(mouseTarget, 0.06);
    camera.position.x = mouse.x * 0.35; camera.position.y = P.camHeight + mouse.y * 0.18; camera.lookAt(lookTarget);
    wu.uTime.value = t; wu.uCamPos.value.copy(camera.position);
    if (tunnel) { tunnelDt += dt; if (++frameN % 2 === 0) { tunnel.step(tunnelDt); tunnelDt = 0; } }
    scene.updateMatrixWorld();
    updateReflection(); renderer.render(scene, camera);
  }
  wake();
}

/* The text layer of the "Your next website" card, in the website's own type (drawn again once the fonts are ready). */
function makeOverlay() {
  const c = document.createElement('canvas'); c.width = 600; c.height = 980;
  const tex = new THREE.CanvasTexture(c);
  const draw = () => {
    const x = c.getContext('2d'), W = c.width, H = c.height;
    x.clearRect(0, 0, W, H);
    const g = x.createLinearGradient(0, H * 0.24, 0, H);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.35, 'rgba(0,0,0,.62)'); g.addColorStop(1, 'rgba(0,0,0,.86)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    const lines = [
      ['YOUR NEXT', (z) => `400 ${z}px "Fragment Mono", ui-monospace, monospace`, '#ff7ae0'],
      ['website', (z) => `600 ${z}px Inter, system-ui, sans-serif`, '#fff'],
      ['starts here.', (z) => `italic 400 ${z}px "Instrument Serif", Georgia, serif`, '#fff'],
    ];
    let size = 104;
    for (const [txt, font] of lines) { x.font = font(size); size = Math.min(size, Math.floor(size * (W - 56) / x.measureText(txt).width)); }
    const y0 = H * 0.46, step = size * 1.06;
    lines.forEach(([txt, font, col], i) => { x.fillStyle = col; x.font = font(size); x.fillText(txt, W / 2, y0 + i * step); });
    const bw = 360, bh = 84, bx = (W - bw) / 2, by = y0 + 2 * step + 54;
    x.fillStyle = '#ff4fd8'; x.beginPath(); x.roundRect(bx, by, bw, bh, bh / 2); x.fill();
    x.fillStyle = '#0a0410'; x.font = '600 38px Inter, system-ui, sans-serif';
    x.fillText('Book a call  →', W / 2, by + bh / 2 + 13);
    tex.needsUpdate = true;
  };
  draw(); document.fonts?.ready.then(draw);
  return tex;
}

/* =====================================================================
   The tunnel fly-through on the "Your next website" card: a cyan-to-violet wireframe tunnel on black with
   artwork panels, rendered into a texture every other frame. Ported from the Tunnel Gallery scene with its
   given parameters; the pointer, hover, focus and on-screen chrome are left out (it lives on a card).
   ===================================================================== */
function makeTunnel(renderer, RW, RH) {
  const CONFIG = {
    gridColor: '#b48cff', accentColor: '#ff4fd8', frameColor: '#ff7ae0',
    speed: 0.012, gridIntensity: 0.35, mouseAmp: 0.18, fadeFar: 70, panelFar: 72, floorReflect: 0.2, cell: 0.5,
  };
  const SEG = 420, HW = 3.2, HH = 3.2, GAP = 0, STATIONS = 110, RING_RADIUS = 92;
  const params = { speed: CONFIG.speed, cell: CONFIG.cell, gridIntensity: CONFIG.gridIntensity, floorReflect: CONFIG.floorReflect, fadeFar: CONFIG.fadeFar, panelFar: CONFIG.panelFar };

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x000000);
  const camera = new THREE.PerspectiveCamera(70, RW / RH, 0.1, 160);
  camera.fov = camera.aspect < 0.75 ? 84 : 70; camera.updateProjectionMatrix();
  const rt = new THREE.WebGLRenderTarget(RW, RH);

  let seed = 20260725;
  function rand() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }

  // Path
  const pathPoints = [];
  const RING_POINTS = 24;
  for (let i = 0; i < RING_POINTS; i++) {
    const a = (i / RING_POINTS) * Math.PI * 2;
    const r = RING_RADIUS * (1 + Math.sin(a * 3) * 0.14 + (rand() - 0.5) * 0.06);
    pathPoints.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a * 2) * 7 + Math.sin(a * 5) * 2.5, Math.sin(a) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pathPoints, true, 'catmullrom', 0.5);
  curve.arcLengthDivisions = 4000;
  const totalLength = curve.getLength();
  const frames = curve.computeFrenetFrames(SEG, true);
  const ringPoints = [];
  for (let i = 0; i <= SEG; i++) ringPoints.push(curve.getPointAt((i % SEG) / SEG));
  const cellV = totalLength / Math.round(totalLength / params.cell);

  // Tunnel
  const HWi = HW * (1 - GAP), HHi = HH * (1 - GAP);
  const FACES = [
    { off: [HW, 0], a: [0, -HHi], b: [0, HHi] },
    { off: [-HW, 0], a: [0, -HHi], b: [0, HHi] },
    { off: [0, HH], a: [-HWi, 0], b: [HWi, 0] },
    { off: [0, -HH], a: [-HWi, 0], b: [HWi, 0] },
  ];
  function buildTunnel() {
    const pos = [], uv = [], edge = [], idx = [];
    const tmp = new THREE.Vector3();
    FACES.forEach((face) => {
      const base = pos.length / 3;
      const span = Math.hypot(face.b[0] - face.a[0], face.b[1] - face.a[1]);
      for (let i = 0; i <= SEG; i++) {
        const p = ringPoints[i], N = frames.normals[i % SEG], B = frames.binormals[i % SEG];
        const v = (i / SEG) * totalLength;
        for (let k = 0; k < 2; k++) {
          const c = k === 0 ? face.a : face.b;
          tmp.copy(p).addScaledVector(B, face.off[0] + c[0]).addScaledVector(N, face.off[1] + c[1]);
          pos.push(tmp.x, tmp.y, tmp.z); uv.push(k * span, v); edge.push(k);
        }
      }
      for (let i = 0; i < SEG; i++) { const a = base + i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('aEdge', new THREE.Float32BufferAttribute(edge, 1));
    geo.setIndex(idx);
    return geo;
  }
  const gridMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uCellU: { value: params.cell }, uCellV: { value: cellV },
      uColor: { value: new THREE.Color(CONFIG.gridColor) }, uAccent: { value: new THREE.Color(CONFIG.accentColor) },
      uIntensity: { value: params.gridIntensity }, uTime: { value: 0 }, uFar: { value: params.fadeFar },
      uHeadV: { value: 0 }, uLoop: { value: totalLength },
    },
    vertexShader: /* glsl */ `
      attribute float aEdge;
      varying vec2 vUv; varying float vEdge; varying float vDist;
      void main() {
        vUv = uv; vEdge = aEdge;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vDist = -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uCellU; uniform float uCellV; uniform vec3 uColor; uniform vec3 uAccent;
      uniform float uIntensity; uniform float uTime; uniform float uFar; uniform float uHeadV; uniform float uLoop;
      varying vec2 vUv; varying float vEdge; varying float vDist;
      float gridLine(float x, float cell) {
        float c = x / cell;
        float d = abs(fract(c - 0.5) - 0.5) / max(fwidth(c), 1e-5);
        return 1.0 - clamp(d, 0.0, 1.0);
      }
      void main() {
        float lu = gridLine(vUv.x, uCellU);
        float lv = gridLine(vUv.y, uCellV);
        float line = max(lu, lv);
        float e = min(vEdge, 1.0 - vEdge);
        float rim = 1.0 - clamp(e / max(fwidth(vEdge), 1e-5), 0.0, 1.0);
        float wave = 0.5 + 0.5 * sin(vUv.y * 0.055 - uTime * 0.35);
        float dv = mod(vUv.y - uHeadV + uLoop * 0.5, uLoop) - uLoop * 0.5;
        float win = smoothstep(-16.0, -7.0, dv) * (1.0 - smoothstep(uFar * 0.3, uFar, dv));
        float fadeNear = smoothstep(0.6, 7.0, vDist);
        float fade = win * fadeNear;
        float a = (line * 0.8 + rim * 0.95) * uIntensity * fade;
        a *= mix(0.78, 1.12, wave);
        if (a < 0.002) discard;
        vec3 col = mix(uColor, uAccent, rim * 0.5 + wave * 0.12);
        gl_FragColor = vec4(col, a);
      }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
  });
  const tunnel = new THREE.Mesh(buildTunnel(), gridMaterial);
  tunnel.frustumCulled = false;
  scene.add(tunnel);

  // Media — 8 artworks (served from assets/showcase/tunnel/) + 5 procedural loops
  const ART = (slug) => `${ASSETS}tunnel/${slug}.webp`;
  const MEDIA = [
    { type: 'image', src: ART('teal-space') }, { type: 'image', src: ART('blue-flame') },
    { type: 'image', src: ART('blue-light-cascade') }, { type: 'image', src: ART('blue-swirl') },
    { type: 'image', src: ART('neon-glow-loop') }, { type: 'image', src: ART('butterfly') },
    { type: 'image', src: ART('metal-human') }, { type: 'image', src: ART('violet-chrome-waves') },
    { type: 'loop', src: 'gen:deep' }, { type: 'loop', src: 'gen:cells' }, { type: 'loop', src: 'gen:flux' },
    { type: 'loop', src: 'gen:scan' }, { type: 'loop', src: 'gen:moire' },
  ];
  const INK = '#04070d';
  function bg(ctx, w, h) {
    ctx.fillStyle = INK; ctx.fillRect(0, 0, w, h);
    const g = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h * 0.45, Math.hypot(w, h) * 0.55);
    g.addColorStop(0, 'rgba(111,212,255,0.10)'); g.addColorStop(1, 'rgba(111,212,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }
  const PATTERNS = {
    deep(ctx, w, h, t) {
      bg(ctx, w, h);
      const cx = w / 2, cy = h / 2, R = Math.hypot(w, h) * 0.62;
      for (let i = 0; i < 26; i++) {
        const p = ((i / 26 + t * 0.06) % 1 + 1) % 1;
        ctx.beginPath(); ctx.arc(cx, cy, p * R, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(111,212,255,${0.55 * (1 - p)})`; ctx.lineWidth = 1 + (1 - p) * 2.6; ctx.stroke();
      }
    },
    cells(ctx, w, h, t) {
      bg(ctx, w, h);
      const n = 16, cw = w / n, ch = h / n, m = cw * 0.16;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const v = 0.5 + 0.5 * Math.sin(x * 0.9 + y * 0.6 + t * 1.3 + Math.sin(y * 1.7 - t * 0.6) * 1.2);
        if (v < 0.5) continue;
        ctx.fillStyle = `rgba(143,166,200,${((v - 0.5) / 0.5) * 0.72})`;
        ctx.fillRect(x * cw + m, y * ch + m, cw - m * 2, ch - m * 2);
      }
    },
    flux(ctx, w, h, t) {
      bg(ctx, w, h); ctx.lineWidth = 2;
      for (let i = 0; i < 44; i++) {
        const y0 = (i / 44) * h;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 16) {
          const y = y0 + Math.sin(x * 0.012 + t * 0.9 + i * 0.32) * 14 + Math.sin(x * 0.03 - t * 0.5) * 6;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(111,212,255,${0.16 + 0.26 * (0.5 + 0.5 * Math.sin(i * 0.5 + t))})`; ctx.stroke();
      }
    },
    scan(ctx, w, h, t) {
      bg(ctx, w, h);
      const sweep = ((((t * 0.18) % 1) + 1) % 1) * h;
      for (let y = 0; y < h; y += 4) {
        const d = Math.abs(y - sweep) / (h * 0.28);
        ctx.fillStyle = `rgba(143,166,200,${0.1 + 0.6 * Math.max(0, 1 - d)})`; ctx.fillRect(0, y, w, 1.6);
      }
      ctx.fillStyle = 'rgba(111,212,255,0.14)'; ctx.fillRect(0, sweep - 2, w, 4);
    },
    moire(ctx, w, h, t) {
      bg(ctx, w, h);
      ctx.globalCompositeOperation = 'lighter';
      const R = Math.hypot(w, h);
      for (let k = 0; k < 2; k++) {
        ctx.save(); ctx.translate(w / 2, h / 2);
        ctx.rotate((k ? -1 : 1) * (0.06 + 0.05 * Math.sin(t * 0.35 + k)));
        ctx.strokeStyle = k ? 'rgba(111,212,255,0.34)' : 'rgba(143,166,200,0.34)'; ctx.lineWidth = 2;
        for (let x = -R / 2; x < R / 2; x += 9) { ctx.beginPath(); ctx.moveTo(x, -R / 2); ctx.lineTo(x, R / 2); ctx.stroke(); }
        ctx.restore();
      }
      ctx.globalCompositeOperation = 'source-over';
    },
  };

  const textureLoader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const imageSlots = new Map(), loopSlots = new Map(), loopEntries = [];
  function loadMedia(entry, onAspect) {
    if (entry.type === 'image') {
      let slot = imageSlots.get(entry.src);
      if (!slot) {
        slot = { aspect: 1, ready: false, waiting: [] };
        slot.texture = textureLoader.load(entry.src, (t) => {
          slot.aspect = t.image.width / t.image.height; slot.ready = true;
          slot.waiting.forEach((fn) => fn(slot.aspect)); slot.waiting.length = 0;
        });
        slot.texture.colorSpace = THREE.SRGBColorSpace; slot.texture.anisotropy = maxAniso;
        imageSlots.set(entry.src, slot);
      }
      if (slot.ready) onAspect(slot.aspect); else slot.waiting.push(onAspect);
      return { texture: slot.texture };
    }
    let slot = loopSlots.get(entry.src);
    if (!slot) {
      const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 640;
      const ctx = canvas.getContext('2d');
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
      slot = { src: entry.src, canvas, ctx, texture: tex, aspect: canvas.width / canvas.height, draw: PATTERNS[entry.src.slice(4)], active: true, panels: [] };
      slot.draw(ctx, canvas.width, canvas.height, 0);
      loopSlots.set(entry.src, slot); loopEntries.push(slot);
    }
    onAspect(slot.aspect);
    return { texture: slot.texture, loopSlot: slot };
  }

  const panelVertex = /* glsl */ `
    varying vec2 vUv; varying float vDist;
    void main() {
      vUv = uv;
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vDist = -mv.z;
      gl_Position = projectionMatrix * mv;
    }`;
  const panelFragment = /* glsl */ `
    uniform sampler2D uMap; uniform vec2 uCrop; uniform vec3 uFrame; uniform float uHover;
    uniform float uReflect; uniform float uFar; uniform float uOpacity;
    varying vec2 vUv; varying float vDist;
    void main() {
      vec2 uv = 0.5 + (vUv - 0.5) * uCrop;
      vec3 col = texture2D(uMap, uv).rgb;
      vec2 d = min(vUv, 1.0 - vUv);
      float edge = 1.0 - smoothstep(0.0, 0.012, min(d.x, d.y));
      float halo = 1.0 - smoothstep(0.012, 0.06, min(d.x, d.y));
      col *= mix(1.0, 1.16, uHover);
      col += uFrame * edge * mix(0.22, 0.85, uHover);
      col += uFrame * halo * mix(0.03, 0.16, uHover);
      float fade = 1.0 - smoothstep(uFar * 0.55, uFar, vDist);
      if (uReflect > 0.5) {
        float a = uOpacity * fade * (1.0 - smoothstep(0.0, 0.8, vUv.y));
        if (a < 0.004) discard;
        gl_FragColor = vec4(col * 0.72, a);
      } else {
        gl_FragColor = vec4(col * fade, 1.0);
      }
    }`;

  const panels = [];
  const WALL_FOOTPRINTS = [[3, 5], [4, 6], [6, 4], [2, 3], [5, 5], [3, 4], [7, 4]];
  const CAP_FOOTPRINTS = [[5, 3], [4, 4], [6, 4], [3, 2]];
  const FACE_ORDER = [0, 1, 2, 0, 1, 3, 0, 1, 2, 0, 1, 0, 1, 3, 0, 1, 2, 0, 1, 0, 3, 1, 0, 2, 1, 0];
  const IMAGES = MEDIA.filter((m) => m.type === 'image');
  const LOOPS = MEDIA.filter((m) => m.type === 'loop');
  const mediaFor = (i) => (i % 3 === 2 ? LOOPS[Math.floor(i / 3) % LOOPS.length] : IMAGES[(i - Math.floor(i / 3)) % IMAGES.length]);
  const CELLS_ACROSS = Math.round((2 * HW) / params.cell);
  let vSlot = 0;
  const _p = new THREE.Vector3(), _n = new THREE.Vector3(), _b = new THREE.Vector3(), _v = new THREE.Vector3();

  function frameAt(t, outP, outN, outB) {
    const tt = ((t % 1) + 1) % 1, f = tt * SEG;
    const i0 = Math.floor(f) % SEG, i1 = (i0 + 1) % SEG, k = f - Math.floor(f);
    outP.copy(curve.getPointAt(tt));
    outN.copy(frames.normals[i0]).lerp(frames.normals[i1], k).normalize();
    outB.copy(frames.binormals[i0]).lerp(frames.binormals[i1], k).normalize();
  }
  function surfacePoint(faceId, v, across, out) {
    frameAt(v / totalLength, _p, _n, _b);
    out.copy(_p);
    if (faceId === 0) out.addScaledVector(_b, HW - 0.03).addScaledVector(_n, across);
    else if (faceId === 1) out.addScaledVector(_b, -(HW - 0.03)).addScaledVector(_n, across);
    else if (faceId === 2) out.addScaledVector(_n, HH - 0.03).addScaledVector(_b, across);
    else out.addScaledVector(_n, -(HH - 0.03)).addScaledVector(_b, across);
    return out;
  }
  function buildPanelGeometry(faceId, v0, v1, a0, a1) {
    const wall = faceId < 2;
    const steps = Math.max(2, Math.ceil(Math.abs(v1 - v0) / (cellV * 0.34)));
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= steps; j++) {
      const s = j / steps, v = v0 + (v1 - v0) * s;
      for (let k = 0; k < 2; k++) {
        surfacePoint(faceId, v, k === 0 ? a0 : a1, _v);
        pos.push(_v.x, _v.y, _v.z);
        if (wall) uv.push(faceId === 0 ? 1 - s : s, k); else uv.push(faceId === 2 ? 1 - k : k, s);
      }
    }
    for (let j = 0; j < steps; j++) { const b = j * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx); geo.computeBoundingSphere();
    return geo;
  }
  function makePanel(i) {
    const media = mediaFor(i);
    const faceId = FACE_ORDER[i % FACE_ORDER.length];
    const wall = faceId < 2;
    const fp = wall ? WALL_FOOTPRINTS[Math.floor(rand() * WALL_FOOTPRINTS.length)] : CAP_FOOTPRINTS[Math.floor(rand() * CAP_FOOTPRINTS.length)];
    const cellsAlong = wall ? fp[0] : fp[1], cellsAcross = wall ? fp[1] : fp[0];
    const totalSlots = Math.round(totalLength / cellV);
    const stride = Math.floor(totalSlots / STATIONS);
    vSlot = Math.max(vSlot, i * stride);
    const kStart = vSlot % totalSlots;
    vSlot += cellsAlong + 2 + Math.floor(rand() * 3);
    const vA = kStart * cellV + 0.01, vB = (kStart + cellsAlong) * cellV - 0.01;
    const t = (((vA + vB) * 0.5) / totalLength) % 1;
    const mMax = CELLS_ACROSS - cellsAcross;
    const m = Math.max(0, Math.min(mMax, 1 + Math.floor(rand() * (mMax - 1))));
    const aA = m * params.cell - HW + 0.01, aB = (m + cellsAcross) * params.cell - HW - 0.01;
    const w = wall ? vB - vA : aB - aA, h = wall ? aB - aA : vB - vA;
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uMap: { value: null }, uCrop: { value: new THREE.Vector2(1, 1) }, uFrame: { value: new THREE.Color(CONFIG.frameColor) },
        uHover: { value: 0 }, uReflect: { value: 0 }, uFar: { value: params.panelFar }, uOpacity: { value: 1 },
      },
      vertexShader: panelVertex, fragmentShader: panelFragment, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(buildPanelGeometry(faceId, vA, vB, aA, aB), material);
    mesh.frustumCulled = false; scene.add(mesh);
    let reflection = null;
    if (wall && params.floorReflect > 0) {
      const refMat = material.clone();
      refMat.uniforms.uMap = material.uniforms.uMap; refMat.uniforms.uCrop = material.uniforms.uCrop; refMat.uniforms.uHover = material.uniforms.uHover;
      refMat.uniforms.uReflect.value = 1; refMat.uniforms.uOpacity.value = params.floorReflect;
      refMat.transparent = true; refMat.depthWrite = false;
      reflection = new THREE.Mesh(buildPanelGeometry(faceId, vA, vB, -2 * HH - aA, -2 * HH - aB), refMat);
      reflection.frustumCulled = false; scene.add(reflection);
    }
    const panel = {
      index: i, mesh, reflection, t,
      setAspect(a) { const pa = w / h, crop = material.uniforms.uCrop.value; if (a > pa) crop.set(pa / a, 1); else crop.set(1, a / pa); },
    };
    const loaded = loadMedia(media, (a) => panel.setAspect(a));
    material.uniforms.uMap.value = loaded.texture;
    if (loaded.loopSlot) { loaded.loopSlot.panels.push(panel); panel.center = surfacePoint(faceId, (vA + vB) * 0.5, (aA + aB) * 0.5, new THREE.Vector3()); }
    panels.push(panel);
  }
  for (let i = 0; i < STATIONS; i++) makePanel(i);

  // Travel
  const state = { t: 0 };
  const travelPos = new THREE.Vector3(), lookTarget = new THREE.Vector3(), mUp = new THREE.Vector3(), mAxis = new THREE.Vector3();
  const lookMatrix = new THREE.Matrix4(), aimQuat = new THREE.Quaternion(), aimEuler = new THREE.Euler();
  const rawQuat = new THREE.Quaternion(), smoothQuat = new THREE.Quaternion();
  let quatReady = false, smoothRoll = 0;
  const frameIndexAt = (t) => ((Math.round(t * SEG) % SEG) + SEG) % SEG;
  function normalAt(t, out) {
    const f = ((t % 1) + 1) * SEG, i0 = Math.floor(f) % SEG, i1 = (i0 + 1) % SEG;
    return out.copy(frames.normals[i0]).lerp(frames.normals[i1], f - Math.floor(f)).normalize();
  }
  function updateTravel(dt) {
    state.t = (state.t + params.speed * dt) % 1;
    const t = state.t;
    travelPos.copy(curve.getPointAt(t));
    lookTarget.copy(curve.getPointAt((t + 0.022) % 1));
    normalAt(t, mUp);
    lookMatrix.lookAt(travelPos, lookTarget, mUp);
    rawQuat.setFromRotationMatrix(lookMatrix);
    if (!quatReady) { smoothQuat.copy(rawQuat); quatReady = true; } else smoothQuat.slerp(rawQuat, 1 - Math.exp(-2.6 * dt));
    camera.quaternion.copy(smoothQuat);
    mAxis.copy(frames.tangents[frameIndexAt(t)]).cross(frames.tangents[frameIndexAt((t + 0.02) % 1)]);
    const targetRoll = THREE.MathUtils.clamp(mAxis.dot(mUp) * 3.5, -0.1, 0.1);
    smoothRoll += (targetRoll - smoothRoll) * (1 - Math.exp(-1.8 * dt));
    aimEuler.set(0, 0, smoothRoll, 'YXZ'); aimQuat.setFromEuler(aimEuler);
    camera.quaternion.multiply(aimQuat);
    camera.position.copy(travelPos);
  }
  const AHEAD = 0.085, BEHIND = 0.012;
  function updatePanelVisibility() {
    panels.forEach((p) => {
      let d = p.t - state.t; if (d < 0) d += 1;
      const near = d < AHEAD || d > 1 - BEHIND;
      p.mesh.visible = near; if (p.reflection) p.reflection.visible = near;
    });
  }

  let elapsed = 0, loopTimer = 0, activityTimer = 0;
  function step(dt) {
    elapsed += dt;
    updateTravel(dt);
    gridMaterial.uniforms.uTime.value = elapsed;
    gridMaterial.uniforms.uHeadV.value = state.t * totalLength;
    updatePanelVisibility();
    activityTimer += dt;
    if (activityTimer > 0.4) {
      activityTimer = 0;
      loopEntries.forEach((s) => { s.active = s.panels.some((p) => p.center.distanceToSquared(camera.position) < 55 * 55); });
    }
    loopTimer += dt;
    if (loopTimer > 1 / 24) {
      loopTimer = 0;
      loopEntries.forEach((s) => { if (!s.active) return; s.draw(s.ctx, s.canvas.width, s.canvas.height, elapsed); s.texture.needsUpdate = true; });
    }
    renderer.setRenderTarget(rt); renderer.render(scene, camera); renderer.setRenderTarget(null);
  }
  return { texture: rt.texture, aspect: RW / RH, step };
}
