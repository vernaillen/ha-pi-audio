// node_modules/.pnpm/@fft-visualizer+core@1.0.0/node_modules/@fft-visualizer/core/dist/fft-visualizer-core.js
var e, t, n, r, i, a, o, s;
(async () => {
	i = {
		classic: [
			{
				stop: 0,
				color: "#c21400"
			},
			{
				stop: .6,
				color: "#ff8c00"
			},
			{
				stop: 1,
				color: "#ffc400"
			}
		],
		rainbow: [
			{
				stop: 0,
				color: "#881177"
			},
			{
				stop: 1 / 11,
				color: "#aa3355"
			},
			{
				stop: 2 / 11,
				color: "#cc6666"
			},
			{
				stop: 3 / 11,
				color: "#ee9944"
			},
			{
				stop: 4 / 11,
				color: "#eedd00"
			},
			{
				stop: 5 / 11,
				color: "#99dd55"
			},
			{
				stop: 6 / 11,
				color: "#44dd88"
			},
			{
				stop: 7 / 11,
				color: "#22ccbb"
			},
			{
				stop: 8 / 11,
				color: "#00bbcc"
			},
			{
				stop: 9 / 11,
				color: "#0099cc"
			},
			{
				stop: 10 / 11,
				color: "#3366bb"
			},
			{
				stop: 1,
				color: "#663399"
			}
		],
		blue: [
			{
				stop: 0,
				color: "#001a66"
			},
			{
				stop: .6,
				color: "#00ccff"
			},
			{
				stop: 1,
				color: "#ffffff"
			}
		],
		prism: [
			{
				stop: 0,
				color: "#ff0000"
			},
			{
				stop: .25,
				color: "#ffff00"
			},
			{
				stop: .5,
				color: "#00ff00"
			},
			{
				stop: .75,
				color: "#00ffff"
			},
			{
				stop: 1,
				color: "#4040ff"
			}
		],
		orangered: [
			{
				stop: 0,
				color: "#3d0000"
			},
			{
				stop: .6,
				color: "#ff4500"
			},
			{
				stop: 1,
				color: "#ffd700"
			}
		],
		steelblue: [
			{
				stop: 0,
				color: "#0c1a2e"
			},
			{
				stop: .6,
				color: "#4682b4"
			},
			{
				stop: 1,
				color: "#b0c4de"
			}
		],
		sunset: [
			{
				stop: 0,
				color: "#2d1b69"
			},
			{
				stop: .45,
				color: "#b83280"
			},
			{
				stop: .75,
				color: "#ff6b35"
			},
			{
				stop: 1,
				color: "#ffd166"
			}
		],
		aurora: [
			{
				stop: 0,
				color: "#001233"
			},
			{
				stop: .45,
				color: "#0f9b8e"
			},
			{
				stop: .7,
				color: "#5eead4"
			},
			{
				stop: 1,
				color: "#c084fc"
			}
		],
		dusk: [
			{
				stop: 0,
				color: "#1e0533"
			},
			{
				stop: .6,
				color: "#7b2ff7"
			},
			{
				stop: 1,
				color: "#f72585"
			}
		],
		mono: [{
			stop: 0,
			color: "#404040"
		}, {
			stop: 1,
			color: "#ffffff"
		}]
	}, Object.keys(i), s = function(e) {
		return Array.isArray(e) && e.length > 0 ? [...e].sort((e, t) => e.stop - t.stop) : typeof e == "string" && e in i ? i[e] : i.classic;
	}, t = function(e, t = 256) {
		let n = () => {
			let e = new Uint8Array(t * 4);
			return e.fill(255), e;
		};
		if (typeof document > "u") return n();
		let r = document.createElement("canvas");
		r.width = t, r.height = 1;
		let i = r.getContext("2d", { willReadFrequently: !0 });
		if (!i) return n();
		let a = i.createLinearGradient(0, 0, t, 0);
		for (let { stop: t, color: n } of e) try {
			a.addColorStop(Math.min(1, Math.max(0, t)), n);
		} catch {
			console.warn(`[FFTVisualizer] Invalid gradient color: ${n}`);
		}
		return i.fillStyle = a, i.fillRect(0, 0, t, 1), new Uint8Array(i.getImageData(0, 0, t, 1).data);
	};
	function c(e, t) {
		if (t >= e.length) return e;
		let n = new Uint8Array(t), r = e.length / t;
		for (let i = 0; i < t; i++) {
			let t = Math.floor(i * r), a = Math.floor((i + 1) * r), o = 0;
			for (let n = t; n < a; n++) e[n] > o && (o = e[n]);
			n[i] = o;
		}
		return n;
	}
	function l(e, t) {
		if (t >= e.length) return e;
		let n = new Float32Array(t), r = e.length / t;
		for (let i = 0; i < t; i++) {
			let t = Math.floor(i * r), a = Math.floor((i + 1) * r), o = 0;
			for (let n = t; n < a; n++) e[n] > o && (o = e[n]);
			n[i] = o;
		}
		return n;
	}
	function u(e, t) {
		let n = new Uint8Array(t);
		for (let r = 0; r < t; r++) n[r] = Math.min(255, Math.floor(e[r] * 255));
		return n;
	}
	function d(e, t) {
		if (t <= 0) return;
		for (let n = 0; n < e.length; n++) e[n] = e[n] > t ? e[n] - t : 0;
		let n = 255 / (255 - t);
		for (let t = 0; t < e.length; t++) e[t] = Math.min(255, Math.floor(e[t] * n));
	}
	function f(e, t, n) {
		if (!(n <= 0)) for (let r = 0; r < e.length; r++) t[r] = n * t[r] + (1 - n) * e[r], e[r] = Math.floor(t[r]);
	}
	function p(e, t, n) {
		for (let r = 0; r < t.length; r++) {
			let i = t[r] / 255;
			i > e[r] ? e[r] = i : e[r] *= n;
		}
	}
	n = function(e) {
		let t = e?.fftSize ?? 2048, n = e?.bins ?? 80, r = e?.startFreq ?? 100, i = e?.endFreq ?? 18e3, a = e?.onData, o = e?.onStateChange, s = new Uint8Array(n), c = !1, l = "mic", u = [], d = e?.deviceId, f = null, p = null, m = null, h = null, g = null, _ = null, v = null;
		function y() {
			o?.();
		}
		async function b() {
			return (await navigator.mediaDevices.enumerateDevices()).filter((e) => e.kind === "audioinput").map((e) => ({
				deviceId: e.deviceId,
				label: e.label || `Microphone (${e.deviceId.slice(0, 8)})`
			}));
		}
		function x() {
			if (!h || !_ || !v) return;
			h.getFloatTimeDomainData(v);
			let e = _.process(v);
			s = e, a?.(e), g = requestAnimationFrame(x);
		}
		async function S(e) {
			let { FftProcessor: a } = await import("./fft_wasm-Ddi-Ds00-DH6K7Tv0.js").then(async (e) => (await e.__tla, e));
			p = e, f = new AudioContext(), m = f.createMediaStreamSource(p), h = f.createAnalyser(), h.fftSize = t, m.connect(h), _ = new a(t, n, r, i, f.sampleRate), v = new Float32Array(t), c = !0, y(), g = requestAnimationFrame(x);
		}
		function C() {
			g !== null && (cancelAnimationFrame(g), g = null), _ &&= (_.free(), null), m &&= (m.disconnect(), null), f &&= (f.close(), null), p &&= (p.getTracks().forEach((e) => e.stop()), null), h = null, v = null, c = !1, s = new Uint8Array(n), y();
		}
		return {
			get fftData() {
				return s;
			},
			get isActive() {
				return c;
			},
			get sourceType() {
				return l;
			},
			get devices() {
				return u;
			},
			get activeDeviceId() {
				return d;
			},
			getDevices: async function() {
				let e = await navigator.mediaDevices.getUserMedia({ audio: !0 }), t = await b();
				return e.getTracks().forEach((e) => e.stop()), u = t, y(), t;
			},
			start: async function(e) {
				c && C();
				let t = e ?? d, n = {
					echoCancellation: !1,
					noiseSuppression: !1,
					autoGainControl: !1
				};
				t && (n.deviceId = { exact: t });
				let r = await navigator.mediaDevices.getUserMedia({ audio: n });
				d = r.getAudioTracks()[0]?.getSettings().deviceId, l = "mic", u = await b(), y(), await S(r);
			},
			startDisplay: async function() {
				c && C();
				let e = await navigator.mediaDevices.getDisplayMedia({
					audio: !0,
					video: !0
				});
				e.getVideoTracks().forEach((e) => e.stop()), e.getAudioTracks()[0]?.addEventListener("ended", () => {
					C();
				}), d = void 0, l = "display", y(), await S(e);
			},
			stop: C
		};
	};
	let m, h, g;
	m = {
		mode: "websocket",
		showPeaks: !0,
		peakDecay: .997,
		bands: 80,
		ledBars: !1,
		ledShape: "segment",
		lumiBars: !1,
		radial: !1,
		radialInnerRadius: .35,
		barSpace: .25,
		reflexRatio: 0,
		reflexAlpha: .25,
		glow: 0,
		rotation: 0,
		gradient: "classic",
		gradientDirection: "vertical",
		colorMode: "gradient",
		noiseFloor: 0,
		smoothing: 0,
		stereo: !1,
		background: "#0a0a0a",
		autoReconnect: !1,
		debug: !1
	}, h = "\n  attribute vec2 a_position;\n  void main() {\n    gl_Position = vec4(a_position, 0.0, 1.0);\n  }\n", g = "\n  precision mediump float;\n\n  uniform vec2 u_resolution;\n  uniform float u_dpr; // device pixel ratio, for pixel-exact LED gaps\n  uniform vec3 u_bgColor; // background / empty-area color\n  uniform float u_bgAlpha; // 1 = opaque background; < 1 enables a transparent canvas\n  uniform float u_bins;\n  uniform bool u_showPeaks;\n  uniform bool u_ledBars;\n  uniform bool u_ledMeter;\n  uniform bool u_lumiBars;\n  uniform bool u_gradientHorizontal;\n  uniform bool u_barLevelColor;\n  uniform bool u_stereo;\n  uniform bool u_radial;\n  uniform float u_radialInner;\n  uniform float u_barSpace;\n  uniform float u_reflexRatio;\n  uniform float u_reflexAlpha;\n  uniform float u_glow;\n  uniform float u_rotation; // clockwise quarter turns (0-3)\n  uniform sampler2D u_fftData;\n  uniform sampler2D u_peakData;\n  uniform sampler2D u_fftDataRight;\n  uniform sampler2D u_peakDataRight;\n  uniform sampler2D u_gradientTex;\n\n  vec3 getGradientColor(float t) {\n    return texture2D(u_gradientTex, vec2(clamp(t, 0.0, 1.0), 0.5)).rgb;\n  }\n\n  // Render one channel in \"column space\": x = band axis (0-1), y = level axis (0-1).\n  // levelPx is y expressed in device pixels along the level axis (measured from\n  // the bar base); barWidthPx is one bar's pitch in device pixels (0 when the\n  // metric doesn't apply, e.g. radial). Both drive the LED gap placement.\n  // Works for linear bars and (via polar transform) radial.\n  vec4 renderBars(float x, float y, float levelPx, float barWidthPx, sampler2D fftTex, sampler2D peakTex, float peakHalf) {\n    vec4 bgColor = vec4(u_bgColor, u_bgAlpha);\n\n    float barLocalX = fract(x * u_bins);\n    if (barLocalX > (1.0 - u_barSpace)) {\n      return bgColor;\n    }\n\n    float texCoord = (floor(x * u_bins) + 0.5) / u_bins;\n    float fftValue = texture2D(fftTex, vec2(texCoord, 0.5)).r;\n    float peakValue = texture2D(peakTex, vec2(texCoord, 0.5)).r;\n\n    // LED gaps.\n    //  - 'segment': fixed 2px-wide black line every 20 CSS px, anchored to device\n    //    pixels so gaps look identical at any canvas size or DPR.\n    //  - 'meter': short, wide segments sized from bar width (pitch ~= half a bar\n    //    width, so lit cells run ~2:1 wider than tall) with thin proportional\n    //    gaps, like a classic LED meter. Scales with bar width, so it varies with\n    //    bands/canvas size.\n    float ledSpacing = 20.0 * u_dpr;\n    float ledGapPx = 2.0 * u_dpr;\n    if (u_ledMeter && barWidthPx > 0.0) {\n      ledSpacing = barWidthPx * 0.5;\n      ledGapPx = u_barSpace * ledSpacing;\n    }\n    bool inLedGap = u_ledBars && mod(levelPx, ledSpacing) < ledGapPx;\n\n    if (u_lumiBars) {\n      // Full-height bars whose brightness follows the level\n      if (inLedGap) return bgColor;\n      float gradientPos = u_barLevelColor ? fftValue : (u_gradientHorizontal ? x : y);\n      vec3 color = getGradientColor(gradientPos);\n      // Opaque bg: blend brightness into the bg color. Transparent: fade via alpha.\n      if (u_bgAlpha >= 1.0) return vec4(mix(bgColor.rgb, color, fftValue), 1.0);\n      return vec4(color, fftValue);\n    }\n\n    if (y <= fftValue) {\n      if (inLedGap) return bgColor;\n      float gradientPos = u_barLevelColor ? fftValue : (u_gradientHorizontal ? x : y);\n      return vec4(getGradientColor(gradientPos), 1.0);\n    } else if (u_showPeaks && y >= peakValue - peakHalf && y <= peakValue + peakHalf) {\n      float peakGradientPos = (u_barLevelColor || !u_gradientHorizontal) ? peakValue : x;\n      return vec4(getGradientColor(peakGradientPos), 0.5);\n    }\n\n    if (u_glow > 0.0) {\n      // Soft light rising from the bar top, in the bar-top's color. Faded out\n      // for near-silent bars so idle columns stay dark.\n      float g = u_glow * exp((fftValue - y) * 10.0) * smoothstep(0.0, 0.05, fftValue);\n      vec3 glowColor = getGradientColor((u_barLevelColor || !u_gradientHorizontal) ? fftValue : x);\n      // Opaque bg: blend glow into the bg color. Transparent: glow rides on alpha.\n      if (u_bgAlpha >= 1.0) return vec4(mix(bgColor.rgb, glowColor, clamp(g, 0.0, 1.0)), 1.0);\n      return vec4(glowColor, clamp(g, 0.0, 1.0));\n    }\n    return bgColor;\n  }\n\n  void main() {\n    vec2 uv = gl_FragCoord.xy / u_resolution;\n    vec4 bgColor = vec4(u_bgColor, u_bgAlpha);\n\n    if (u_radial) {\n      // Polar transform: angle -> band axis, radius -> level axis\n      vec2 p = uv - 0.5;\n      p.x *= u_resolution.x / u_resolution.y;\n      float outerR = 0.5;\n      float innerR = u_radialInner * outerR;\n      float r = length(p);\n      if (r > outerR) {\n        gl_FragColor = bgColor;\n        return;\n      }\n\n      float level;\n      float levelPx;\n      float radialDim = 1.0;\n      if (r >= innerR) {\n        level = (r - innerR) / (outerR - innerR);\n        levelPx = (r - innerR) * u_resolution.y;\n      } else if (u_reflexRatio > 0.0) {\n        // Reflection inside the inner circle. There is no band to reserve here —\n        // the inner radius is u_radialInner's job — so u_reflexRatio scales how\n        // far the mirror reaches inward: 1.0 would match the main bar's radial\n        // length, 0.5 reproduces the old fixed-half look. Clipped at the centre\n        // when the inner circle is smaller than the mirror.\n        level = (innerR - r) / (outerR - innerR) / u_reflexRatio;\n        levelPx = (innerR - r) * u_resolution.y;\n        radialDim = u_reflexAlpha;\n      } else {\n        gl_FragColor = bgColor;\n        return;\n      }\n\n      float angle = atan(p.x, p.y); // 0 at 12 o'clock, +/-pi at 6 o'clock\n      // Rotation: offset the angle (rotating uv would break the aspect fix)\n      angle = mod(angle - u_rotation * 1.5707963 + 3.14159265, 6.28318531) - 3.14159265;\n      vec4 c;\n      if (u_stereo) {\n        // Left channel sweeps the right half, right channel mirrors on the left\n        float x = abs(angle) / 3.14159265;\n        if (angle >= 0.0) {\n          c = renderBars(x, level, levelPx, 0.0, u_fftData, u_peakData, 0.006);\n        } else {\n          c = renderBars(x, level, levelPx, 0.0, u_fftDataRight, u_peakDataRight, 0.006);\n        }\n      } else {\n        float x = angle / 6.28318531 + 0.5;\n        c = renderBars(x, level, levelPx, 0.0, u_fftData, u_peakData, 0.006);\n      }\n      // Opaque bg: dim the reflection toward the bg color. Transparent: dim via alpha.\n      if (u_bgAlpha >= 1.0) {\n        gl_FragColor = vec4(mix(bgColor.rgb, c.rgb, radialDim), c.a);\n      } else {\n        gl_FragColor = vec4(c.rgb, c.a * radialDim);\n      }\n      return;\n    }\n\n    // Rotation (clockwise): sample the un-rotated content for this pixel.\n    // Content is stretched to the canvas, so 90/270 also swap the axes' span.\n    bool axisSwap = false;\n    if (u_rotation > 2.5) {\n      uv = vec2(uv.y, 1.0 - uv.x);\n      axisSwap = true;\n    } else if (u_rotation > 1.5) {\n      uv = vec2(1.0 - uv.x, 1.0 - uv.y);\n    } else if (u_rotation > 0.5) {\n      uv = vec2(1.0 - uv.y, uv.x);\n      axisSwap = true;\n    }\n    // Pixel extents of the axes; 90/270 rotations swap width and height.\n    float levelRes = axisSwap ? u_resolution.x : u_resolution.y;\n    float bandRes = axisSwap ? u_resolution.y : u_resolution.x;\n    float barWidthPx = bandRes / u_bins;\n\n    if (u_stereo) {\n      // Thin black divider line between left and right channels\n      float dividerHalf = 1.0 / u_resolution.y;\n      if (abs(uv.y - 0.5) < dividerHalf) {\n        gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);\n        return;\n      }\n      // Left channel grows up from center, right channel grows down from center\n      if (uv.y >= 0.5) {\n        gl_FragColor = renderBars(uv.x, (uv.y - 0.5) * 2.0, (uv.y - 0.5) * levelRes, barWidthPx, u_fftData, u_peakData, 0.006);\n      } else {\n        gl_FragColor = renderBars(uv.x, (0.5 - uv.y) * 2.0, (0.5 - uv.y) * levelRes, barWidthPx, u_fftDataRight, u_peakDataRight, 0.006);\n      }\n      return;\n    }\n\n    // Mono, with optional mirrored reflection in the bottom u_reflexRatio of the canvas\n    float y = uv.y;\n    float levelPx = uv.y * levelRes;\n    float dim = 1.0;\n    if (u_reflexRatio > 0.0) {\n      if (uv.y < u_reflexRatio) {\n        // The reflection is scaled to the band it was given, so a full-height bar\n        // mirrors exactly down to the canvas bottom. Scaling it independently\n        // (a fixed half of the bar height) left the band partly empty once\n        // u_reflexRatio passed ~0.33, so the slider only pushed the analyzer up.\n        y = (u_reflexRatio - uv.y) / u_reflexRatio;\n        levelPx = (u_reflexRatio - uv.y) * levelRes;\n        dim = u_reflexAlpha;\n      } else {\n        y = (uv.y - u_reflexRatio) / (1.0 - u_reflexRatio);\n        levelPx = (uv.y - u_reflexRatio) * levelRes;\n      }\n    }\n    vec4 c = renderBars(uv.x, y, levelPx, barWidthPx, u_fftData, u_peakData, 0.003);\n    // Opaque bg: dim the reflection toward the bg color. Transparent: dim via alpha.\n    if (u_bgAlpha >= 1.0) {\n      gl_FragColor = vec4(mix(bgColor.rgb, c.rgb, dim), c.a);\n    } else {\n      gl_FragColor = vec4(c.rgb, c.a * dim);\n    }\n  }\n", e = class {
		canvas;
		options;
		bgColorRgb = [
			.04,
			.04,
			.04
		];
		bgAlpha = 1;
		_isConnected = !1;
		_fps = 0;
		serverBins = 80;
		smoothedFftData = /* @__PURE__ */ new Float32Array(80);
		peakData = /* @__PURE__ */ new Float32Array(80);
		smoothedFftDataLeft = /* @__PURE__ */ new Float32Array(80);
		peakDataLeft = /* @__PURE__ */ new Float32Array(80);
		smoothedFftDataRight = /* @__PURE__ */ new Float32Array(80);
		peakDataRight = /* @__PURE__ */ new Float32Array(80);
		displayFftData;
		displayPeakData;
		displayFftDataLeft;
		displayPeakDataLeft;
		displayFftDataRight;
		displayPeakDataRight;
		localAudio;
		websocket = null;
		animationId = null;
		frameCount = 0;
		lastFpsTime = 0;
		reconnectAttempts = 0;
		reconnectTimer = null;
		RECONNECT_BASE_MS = 1e3;
		RECONNECT_MAX_MS = 3e4;
		resizeObserver = null;
		usingWindowResize = !1;
		transparentMode = !1;
		gl = null;
		program = null;
		positionBuffer = null;
		fftTexture = null;
		peakTexture = null;
		fftTextureRight = null;
		peakTextureRight = null;
		gradientTexture = null;
		uResolutionLoc = null;
		uDprLoc = null;
		uBgColorLoc = null;
		uBgAlphaLoc = null;
		uBinsLoc = null;
		uShowPeaksLoc = null;
		uLedBarsLoc = null;
		uLedMeterLoc = null;
		uLumiBarsLoc = null;
		uRadialLoc = null;
		uRadialInnerLoc = null;
		uBarSpaceLoc = null;
		uReflexRatioLoc = null;
		uReflexAlphaLoc = null;
		uGlowLoc = null;
		uRotationLoc = null;
		uGradientTexLoc = null;
		uGradientHorizontalLoc = null;
		uBarLevelColorLoc = null;
		uStereoLoc = null;
		uFftDataLoc = null;
		uPeakDataLoc = null;
		uFftDataRightLoc = null;
		uPeakDataRightLoc = null;
		listeners = {
			connected: /* @__PURE__ */ new Set(),
			disconnected: /* @__PURE__ */ new Set(),
			error: /* @__PURE__ */ new Set(),
			frame: /* @__PURE__ */ new Set(),
			audiostate: /* @__PURE__ */ new Set()
		};
		constructor(e, t) {
			this.canvas = e, this.options = {
				...m,
				...t
			};
			let r = this.options.bands;
			if (this.displayFftData = new Uint8Array(r), this.displayPeakData = new Float32Array(r), this.displayFftDataLeft = new Uint8Array(r), this.displayPeakDataLeft = new Float32Array(r), this.displayFftDataRight = new Uint8Array(r), this.displayPeakDataRight = new Float32Array(r), this.localAudio = n({
				bins: r,
				onData: (e) => {
					this.options.mode !== "local" || !this.localAudio.isActive || (e.length !== this.serverBins && this.initBuffers(e.length), this.processMonoData(new Uint8Array(e)));
				},
				onStateChange: () => {
					!this.localAudio.isActive && this._isConnected && this.options.mode === "local" && (this.stopRendering(), this._isConnected = !1, this.emit("disconnected", void 0)), this.emit("audiostate", void 0);
				}
			}), this.applyBackground(this.options.background), this.handleResize(), !this.initWebGL()) {
				this.debugLog("Failed to initialize WebGL"), this.emit("error", "WebGL initialization failed");
				return;
			}
			let i = this.canvas.parentElement;
			i && typeof ResizeObserver < "u" ? (this.resizeObserver = new ResizeObserver(this.handleResize), this.resizeObserver.observe(i)) : typeof window < "u" && (this.usingWindowResize = !0, window.addEventListener("resize", this.handleResize)), this.connect();
		}
		get isConnected() {
			return this._isConnected;
		}
		get fps() {
			return this._fps;
		}
		get audioDevices() {
			return this.localAudio.devices;
		}
		get activeAudioDeviceId() {
			return this.localAudio.activeDeviceId;
		}
		getAudioDevices() {
			return this.localAudio.getDevices();
		}
		on(e, t) {
			return this.listeners[e].add(t), () => this.off(e, t);
		}
		off(e, t) {
			this.listeners[e].delete(t);
		}
		setOptions(e) {
			let t = this.options;
			this.options = {
				...t,
				...e
			}, e.background !== void 0 && e.background !== t.background && this.applyBackground(this.options.background), e.gradient !== void 0 && e.gradient !== t.gradient && this.uploadGradientTexture(), e.bands !== void 0 && e.bands !== t.bands && this.reallocDisplay(e.bands), e.mode !== void 0 && e.mode !== t.mode ? (this.disconnect(), this.connect()) : (e.websocketUrl !== void 0 && e.websocketUrl !== t.websocketUrl && this.options.mode === "websocket" && (this.disconnect(), this.connect()), this.options.mode === "external" && (e.data !== void 0 && e.data !== t.data && e.data && this.feedExternal(e.data), (e.dataLeft !== void 0 && e.dataLeft !== t.dataLeft && e.dataLeft || e.dataRight !== void 0 && e.dataRight !== t.dataRight && e.dataRight) && (e.dataLeft && this.feedExternalLeft(e.dataLeft), e.dataRight && this.feedExternalRight(e.dataRight))));
		}
		refreshGradient() {
			this.uploadGradientTexture();
		}
		feedData(e, t, n) {
			t && n ? (t.length !== this.serverBins && this.initBuffers(t.length), this.processLeftData(new Uint8Array(t)), this.processRightData(new Uint8Array(n))) : (e.length !== this.serverBins && this.initBuffers(e.length), this.processMonoData(new Uint8Array(e)));
		}
		connect() {
			this.options.mode === "local" ? this.startLocalAudio() : this.options.mode === "external" ? (this._isConnected = !0, this.emit("connected", void 0), this.startRendering()) : this.connectWebSocket();
		}
		disconnect() {
			this.options.mode === "local" ? this.stopLocalAudio() : this.options.mode === "external" ? (this.stopRendering(), this._isConnected = !1, this.emit("disconnected", void 0)) : this.disconnectWebSocket();
		}
		destroy() {
			this.resizeObserver ? (this.resizeObserver.disconnect(), this.resizeObserver = null) : this.usingWindowResize && typeof window < "u" && window.removeEventListener("resize", this.handleResize), this.disconnect();
			let e = this.gl;
			e && (this.fftTexture && e.deleteTexture(this.fftTexture), this.peakTexture && e.deleteTexture(this.peakTexture), this.fftTextureRight && e.deleteTexture(this.fftTextureRight), this.peakTextureRight && e.deleteTexture(this.peakTextureRight), this.gradientTexture && e.deleteTexture(this.gradientTexture), this.positionBuffer && e.deleteBuffer(this.positionBuffer), this.program && e.deleteProgram(this.program));
			for (let e of Object.values(this.listeners)) e.clear();
		}
		emit(e, t) {
			for (let n of this.listeners[e]) n(t);
		}
		debugLog(...e) {
			this.options.debug && console.log("[FFTVisualizer]", ...e);
		}
		emitFrame() {
			if (this.listeners.frame.size !== 0) {
				if (this.options.stereo) {
					let e = this.displayFftDataLeft, t = this.displayFftDataRight, n = new Uint8Array(e.length);
					for (let r = 0; r < n.length; r++) n[r] = e[r] > t[r] ? e[r] : t[r];
					this.emit("frame", {
						data: n,
						left: e,
						right: t
					});
				} else this.emit("frame", {
					data: this.displayFftData,
					left: null,
					right: null
				});
			}
		}
		applyBackground(e) {
			let [t, n, r, i] = a(e);
			this.bgColorRgb = [
				t,
				n,
				r
			], this.bgAlpha = i;
		}
		reallocDisplay(e) {
			this.displayFftData = new Uint8Array(e), this.displayPeakData = new Float32Array(e), this.displayFftDataLeft = new Uint8Array(e), this.displayPeakDataLeft = new Float32Array(e), this.displayFftDataRight = new Uint8Array(e), this.displayPeakDataRight = new Float32Array(e);
		}
		feedExternal(e) {
			e.length !== this.serverBins && this.initBuffers(e.length), this.processMonoData(new Uint8Array(e));
		}
		feedExternalLeft(e) {
			e.length !== this.serverBins && this.initBuffers(e.length), this.processLeftData(new Uint8Array(e));
		}
		feedExternalRight(e) {
			e.length !== this.serverBins && this.initBuffers(e.length), this.processRightData(new Uint8Array(e));
		}
		createShader(e, t, n) {
			let r = e.createShader(t);
			return r ? (e.shaderSource(r, n), e.compileShader(r), e.getShaderParameter(r, e.COMPILE_STATUS) ? r : (console.error("Shader compile error:", e.getShaderInfoLog(r)), e.deleteShader(r), null)) : null;
		}
		createTexture(e, t = !1) {
			let n = e.createTexture();
			if (!n) return null;
			let r = t ? e.NEAREST : e.LINEAR;
			return e.bindTexture(e.TEXTURE_2D, n), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, r), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, r), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), n;
		}
		initWebGL() {
			let e = this.canvas;
			this.transparentMode = this.bgAlpha < 1;
			let t = e.getContext("webgl", {
				antialias: !1,
				alpha: this.transparentMode,
				premultipliedAlpha: !1,
				preserveDrawingBuffer: !0
			});
			if (!t) return console.error("WebGL not supported"), !1;
			this.gl = t, this.transparentMode && (t.enable(t.BLEND), t.blendFunc(t.SRC_ALPHA, t.ONE_MINUS_SRC_ALPHA));
			let n = this.createShader(t, t.VERTEX_SHADER, h), r = this.createShader(t, t.FRAGMENT_SHADER, g);
			if (!n || !r) return !1;
			let i = t.createProgram();
			if (!i) return !1;
			if (this.program = i, t.attachShader(i, n), t.attachShader(i, r), t.linkProgram(i), !t.getProgramParameter(i, t.LINK_STATUS)) return console.error("Program link error:", t.getProgramInfoLog(i)), !1;
			t.useProgram(i), this.positionBuffer = t.createBuffer(), t.bindBuffer(t.ARRAY_BUFFER, this.positionBuffer), t.bufferData(t.ARRAY_BUFFER, new Float32Array([
				-1,
				-1,
				1,
				-1,
				-1,
				1,
				-1,
				1,
				1,
				-1,
				1,
				1
			]), t.STATIC_DRAW);
			let a = t.getAttribLocation(i, "a_position");
			return t.enableVertexAttribArray(a), t.vertexAttribPointer(a, 2, t.FLOAT, !1, 0, 0), this.uResolutionLoc = t.getUniformLocation(i, "u_resolution"), this.uDprLoc = t.getUniformLocation(i, "u_dpr"), this.uBgColorLoc = t.getUniformLocation(i, "u_bgColor"), this.uBgAlphaLoc = t.getUniformLocation(i, "u_bgAlpha"), this.uBinsLoc = t.getUniformLocation(i, "u_bins"), this.uShowPeaksLoc = t.getUniformLocation(i, "u_showPeaks"), this.uLedBarsLoc = t.getUniformLocation(i, "u_ledBars"), this.uLedMeterLoc = t.getUniformLocation(i, "u_ledMeter"), this.uLumiBarsLoc = t.getUniformLocation(i, "u_lumiBars"), this.uRadialLoc = t.getUniformLocation(i, "u_radial"), this.uRadialInnerLoc = t.getUniformLocation(i, "u_radialInner"), this.uBarSpaceLoc = t.getUniformLocation(i, "u_barSpace"), this.uReflexRatioLoc = t.getUniformLocation(i, "u_reflexRatio"), this.uReflexAlphaLoc = t.getUniformLocation(i, "u_reflexAlpha"), this.uGlowLoc = t.getUniformLocation(i, "u_glow"), this.uRotationLoc = t.getUniformLocation(i, "u_rotation"), this.uGradientTexLoc = t.getUniformLocation(i, "u_gradientTex"), this.uGradientHorizontalLoc = t.getUniformLocation(i, "u_gradientHorizontal"), this.uBarLevelColorLoc = t.getUniformLocation(i, "u_barLevelColor"), this.uStereoLoc = t.getUniformLocation(i, "u_stereo"), this.uFftDataLoc = t.getUniformLocation(i, "u_fftData"), this.uPeakDataLoc = t.getUniformLocation(i, "u_peakData"), this.uFftDataRightLoc = t.getUniformLocation(i, "u_fftDataRight"), this.uPeakDataRightLoc = t.getUniformLocation(i, "u_peakDataRight"), t.activeTexture(t.TEXTURE0), this.fftTexture = this.createTexture(t), t.activeTexture(t.TEXTURE1), this.peakTexture = this.createTexture(t, !0), t.activeTexture(t.TEXTURE2), this.fftTextureRight = this.createTexture(t), t.activeTexture(t.TEXTURE3), this.peakTextureRight = this.createTexture(t, !0), t.activeTexture(t.TEXTURE4), this.gradientTexture = this.createTexture(t), t.uniform1i(this.uFftDataLoc, 0), t.uniform1i(this.uPeakDataLoc, 1), t.uniform1i(this.uFftDataRightLoc, 2), t.uniform1i(this.uPeakDataRightLoc, 3), t.uniform1i(this.uGradientTexLoc, 4), this.uploadGradientTexture(), !0;
		}
		uploadGradientTexture() {
			let e = this.gl;
			if (!e || !this.gradientTexture) return;
			let n = t(s(this.options.gradient));
			e.activeTexture(e.TEXTURE4), e.bindTexture(e.TEXTURE_2D, this.gradientTexture), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA, 256, 1, 0, e.RGBA, e.UNSIGNED_BYTE, n);
		}
		processFFTData(e, t, n, r, i) {
			d(e, this.options.noiseFloor), f(e, t, this.options.smoothing), p(n, e, this.options.peakDecay), r(c(e, this.options.bands)), i(l(n, this.options.bands));
		}
		processMonoData(e) {
			this.processFFTData(e, this.smoothedFftData, this.peakData, (e) => {
				this.displayFftData = e;
			}, (e) => {
				this.displayPeakData = e;
			}), this.options.stereo && (this.displayFftDataLeft = this.displayFftData, this.displayPeakDataLeft = this.displayPeakData, this.displayFftDataRight = this.displayFftData, this.displayPeakDataRight = this.displayPeakData), this.frameCount++, this.emitFrame();
		}
		processLeftData(e) {
			this.processFFTData(e, this.smoothedFftDataLeft, this.peakDataLeft, (e) => {
				this.displayFftDataLeft = e;
			}, (e) => {
				this.displayPeakDataLeft = e;
			});
		}
		processRightData(e) {
			this.processFFTData(e, this.smoothedFftDataRight, this.peakDataRight, (e) => {
				this.displayFftDataRight = e;
			}, (e) => {
				this.displayPeakDataRight = e;
			}), this.frameCount++, this.emitFrame();
		}
		initBuffers(e) {
			this.serverBins = e, this.smoothedFftData = new Float32Array(e), this.peakData = new Float32Array(e), this.smoothedFftDataLeft = new Float32Array(e), this.peakDataLeft = new Float32Array(e), this.smoothedFftDataRight = new Float32Array(e), this.peakDataRight = new Float32Array(e);
			let t = this.options.bands;
			this.displayFftData = new Uint8Array(t), this.displayPeakData = new Float32Array(t), this.displayFftDataLeft = new Uint8Array(t), this.displayPeakDataLeft = new Float32Array(t), this.displayFftDataRight = new Uint8Array(t), this.displayPeakDataRight = new Float32Array(t);
		}
		scheduleReconnect() {
			if (!this.options.autoReconnect || this.options.mode !== "websocket") return;
			this.reconnectTimer && clearTimeout(this.reconnectTimer);
			let e = Math.min(this.RECONNECT_MAX_MS, this.RECONNECT_BASE_MS * 2 ** this.reconnectAttempts);
			this.reconnectAttempts++, this.debugLog(`Reconnecting in ${e}ms (attempt ${this.reconnectAttempts})`), this.reconnectTimer = setTimeout(() => {
				this.reconnectTimer = null, this.options.mode === "websocket" && this.connectWebSocket();
			}, e);
		}
		connectWebSocket() {
			if (this.websocket || !this.options.websocketUrl) return;
			this.debugLog("Connecting to:", this.options.websocketUrl);
			let e = new WebSocket(this.options.websocketUrl);
			this.websocket = e, e.binaryType = "arraybuffer", e.onopen = () => {
				this.debugLog("Connected"), this.reconnectAttempts = 0, this._isConnected = !0, this.emit("connected", void 0), this.startRendering();
			}, e.onmessage = (e) => {
				let t = e.data;
				if (typeof t == "string") try {
					let e = JSON.parse(t);
					e.type === "config" && e.mode === "fft" && (this.initBuffers(e.bins || 80), this.debugLog(`Config: ${e.bins} server bins, displaying ${this.options.bands} bands @ ${e.fps}fps`));
				} catch (e) {
					this.debugLog("Failed to parse config:", e);
				}
				else if (t instanceof ArrayBuffer) {
					let e = new Uint8Array(t);
					e.length === this.serverBins && this.processMonoData(e);
				}
			}, e.onerror = (e) => {
				this.debugLog("WebSocket error:", e), this.emit("error", "WebSocket connection error");
			}, e.onclose = () => {
				this.debugLog("Disconnected"), this._isConnected = !1, this.websocket = null, this.emit("disconnected", void 0), this.stopRendering(), this.scheduleReconnect();
			};
		}
		disconnectWebSocket() {
			this.reconnectTimer &&= (clearTimeout(this.reconnectTimer), null), this.reconnectAttempts = 0, this.websocket &&= (this.websocket.onopen = null, this.websocket.onmessage = null, this.websocket.onerror = null, this.websocket.onclose = null, this.websocket.close(), null), this.stopRendering(), this._isConnected = !1;
		}
		async startLocalAudio() {
			try {
				this.options.audioSource === "display" ? await this.localAudio.startDisplay() : await this.localAudio.start(this.options.audioDeviceId), this._isConnected = !0, this.emit("connected", void 0), this.startRendering();
			} catch (e) {
				this.debugLog("Local audio error:", e), this.emit("error", e instanceof Error ? e.message : "Failed to start local audio");
			}
		}
		stopLocalAudio() {
			this._isConnected = !1, this.localAudio.stop(), this.stopRendering(), this.emit("disconnected", void 0);
		}
		startRendering() {
			if (this.animationId) return;
			let e = () => {
				this.drawSpectrum(), this.animationId = requestAnimationFrame(e);
				let t = performance.now();
				t - this.lastFpsTime >= 1e3 && (this._fps = this.frameCount, this.frameCount = 0, this.lastFpsTime = t);
			};
			this.lastFpsTime = performance.now(), this.frameCount = 0, e();
		}
		stopRendering() {
			this.animationId &&= (cancelAnimationFrame(this.animationId), null);
		}
		uploadTexture(e, t, n, r) {
			let i = this.gl;
			i && (i.activeTexture(i.TEXTURE0 + e), i.bindTexture(i.TEXTURE_2D, t), i.texImage2D(i.TEXTURE_2D, 0, i.LUMINANCE, r, 1, 0, i.LUMINANCE, i.UNSIGNED_BYTE, n));
		}
		drawSpectrum() {
			let e = this.gl;
			if (!e || !this.program) return;
			let t = this.canvas, n = this.options.bands, r = this.options.stereo;
			r ? (this.uploadTexture(0, this.fftTexture, this.displayFftDataLeft, n), this.uploadTexture(1, this.peakTexture, u(this.displayPeakDataLeft, n), n), this.uploadTexture(2, this.fftTextureRight, this.displayFftDataRight, n), this.uploadTexture(3, this.peakTextureRight, u(this.displayPeakDataRight, n), n)) : (this.uploadTexture(0, this.fftTexture, this.displayFftData, n), this.uploadTexture(1, this.peakTexture, u(this.displayPeakData, n), n));
			let i = this.options;
			e.uniform2f(this.uResolutionLoc, t.width, t.height), e.uniform1f(this.uDprLoc, typeof window < "u" && window.devicePixelRatio || 1), e.uniform3f(this.uBgColorLoc, this.bgColorRgb[0], this.bgColorRgb[1], this.bgColorRgb[2]), e.uniform1f(this.uBgAlphaLoc, this.bgAlpha), e.uniform1f(this.uBinsLoc, n), e.uniform1i(this.uShowPeaksLoc, +!!i.showPeaks), e.uniform1i(this.uLedBarsLoc, +!!i.ledBars), e.uniform1i(this.uLedMeterLoc, +(i.ledShape === "meter")), e.uniform1i(this.uLumiBarsLoc, +!!i.lumiBars), e.uniform1i(this.uRadialLoc, +!!i.radial), e.uniform1f(this.uRadialInnerLoc, Math.min(.9, Math.max(0, i.radialInnerRadius))), e.uniform1f(this.uBarSpaceLoc, Math.min(.9, Math.max(0, i.barSpace))), e.uniform1f(this.uReflexRatioLoc, Math.min(.7, Math.max(0, i.reflexRatio))), e.uniform1f(this.uReflexAlphaLoc, Math.min(1, Math.max(0, i.reflexAlpha))), e.uniform1f(this.uGlowLoc, Math.min(1, Math.max(0, i.glow))), e.uniform1f(this.uRotationLoc, (Math.round(i.rotation / 90) % 4 + 4) % 4), e.uniform1i(this.uGradientHorizontalLoc, +(i.gradientDirection === "horizontal")), e.uniform1i(this.uBarLevelColorLoc, +(i.colorMode === "bar-level")), e.uniform1i(this.uStereoLoc, +!!r), e.viewport(0, 0, t.width, t.height), this.transparentMode && (e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT)), e.drawArrays(e.TRIANGLES, 0, 6);
		}
		handleResize = () => {
			let e = this.canvas, t = e.parentElement, n = (t ?? e).getBoundingClientRect(), r = typeof window < "u" && window.devicePixelRatio || 1;
			e.width = n.width * r, e.height = n.height * r, t && (e.style.width = `${n.width}px`, e.style.height = `${n.height}px`), this.gl && this.gl.viewport(0, 0, e.width, e.height);
		};
	}, a = function(e) {
		if (typeof document > "u") return [
			.04,
			.04,
			.04,
			1
		];
		let t = document.createElement("canvas");
		t.width = t.height = 1;
		let n = t.getContext("2d");
		if (!n) return [
			.04,
			.04,
			.04,
			1
		];
		n.clearRect(0, 0, 1, 1), n.fillStyle = e, n.fillRect(0, 0, 1, 1);
		let [r, i, a, o] = n.getImageData(0, 0, 1, 1).data;
		return [
			r / 255,
			i / 255,
			a / 255,
			o / 255
		];
	}, o = function(e, t, n) {
		let r, i, a;
		if (t === 16) {
			let t = new Int16Array(e), o = Math.floor(t.length / n);
			r = new Float32Array(o), i = new Float32Array(o), a = new Float32Array(o);
			for (let e = 0; e < o; e++) {
				let o = t[e * n] / 32768, s = n > 1 ? t[e * n + 1] / 32768 : o;
				i[e] = o, a[e] = s, r[e] = (o + s) / 2;
			}
		} else if (t === 24) {
			let t = new Uint8Array(e), o = Math.floor(t.length / (3 * n));
			r = new Float32Array(o), i = new Float32Array(o), a = new Float32Array(o);
			for (let e = 0; e < o; e++) {
				let o = e * n * 3, s = t[o] | t[o + 1] << 8 | t[o + 2] << 16;
				s & 8388608 && (s |= 0xff000000);
				let c = s / 8388608, l;
				if (n > 1) {
					let r = (e * n + 1) * 3, i = t[r] | t[r + 1] << 8 | t[r + 2] << 16;
					i & 8388608 && (i |= 0xff000000), l = i / 8388608;
				} else l = c;
				i[e] = c, a[e] = l, r[e] = (c + l) / 2;
			}
		} else if (t === 32) {
			let t = new Int32Array(e), o = Math.floor(t.length / n);
			r = new Float32Array(o), i = new Float32Array(o), a = new Float32Array(o);
			for (let e = 0; e < o; e++) {
				let o = t[e * n] / 0x80000000, s = n > 1 ? t[e * n + 1] / 0x80000000 : o;
				i[e] = o, a[e] = s, r[e] = (o + s) / 2;
			}
		} else {
			let e = /* @__PURE__ */ new Float32Array();
			return {
				mono: e,
				left: e,
				right: e
			};
		}
		return {
			mono: r,
			left: i,
			right: a
		};
	}, r = function(e) {
		let t = e?.fftSize ?? 2048, n = e?.bins ?? 80, r = e?.startFreq ?? 100, i = e?.endFreq ?? 18e3, a = Math.min(.75, Math.max(0, e?.overlap ?? 0)), s = Math.max(1, Math.round(t * (1 - a))), c = e?.autoReconnect ?? !1, l = e?.onData, u = e?.onConnectionChange, d = new Uint8Array(n), f = new Uint8Array(n), p = new Uint8Array(n), m = !1, h = null, g = null, _ = null, v = null, y = null, b = 16, x = 2, S = 0, C = null, w = null, T = !1;
		function E(e) {
			m !== e && (m = e, u?.(e));
		}
		function D() {
			if (!c || !w) return;
			C && clearTimeout(C);
			let e = Math.min(3e4, 1e3 * 2 ** S);
			S++, C = setTimeout(() => {
				C = null, w && (T = !0, P(w), T = !1);
			}, e);
		}
		let O = /* @__PURE__ */ new Float32Array(), k = /* @__PURE__ */ new Float32Array(), A = /* @__PURE__ */ new Float32Array();
		async function j(e) {
			h &&= (h.free(), null), g &&= (g.free(), null), _ &&= (_.free(), null), y = e;
			let { FftProcessor: a } = await import("./fft_wasm-Ddi-Ds00-DH6K7Tv0.js").then(async (e) => (await e.__tla, e));
			h = new a(t, n, r, i, y), g = new a(t, n, r, i, y), _ = new a(t, n, r, i, y);
		}
		function M() {
			if (h && g && _) for (; O.length >= t && k.length >= t && A.length >= t;) {
				let e = O.slice(0, t), n = k.slice(0, t), r = A.slice(0, t);
				O = O.slice(s), k = k.slice(s), A = A.slice(s), d = h.process(e), f = g.process(n), p = _.process(r), l?.(d, f, p);
			}
		}
		function N(e, t) {
			let n = new Float32Array(e.length + t.length);
			return n.set(e), n.set(t, e.length), n;
		}
		function P(e) {
			T || (S = 0), w = e, F(), v = new WebSocket(e), v.binaryType = "arraybuffer", v.onopen = () => {
				E(!0), S = 0;
			}, v.onmessage = async (e) => {
				let t = e.data;
				if (typeof t == "string") try {
					let e = JSON.parse(t);
					e.type === "config" && e.mode === "pcm" && (b = e.bitDepth || 16, x = e.channels || 2, await j(e.sampleRate || 48e3));
				} catch {}
				else if (t instanceof ArrayBuffer && h) {
					let { mono: e, left: n, right: r } = o(t, b, x);
					O = N(O, e), k = N(k, n), A = N(A, r), M();
				}
			}, v.onerror = () => {
				E(!1);
			}, v.onclose = () => {
				E(!1), v = null, D();
			};
		}
		function F() {
			C &&= (clearTimeout(C), null), v &&= (v.onopen = null, v.onmessage = null, v.onerror = null, v.onclose = null, v.close(), null), E(!1), O = /* @__PURE__ */ new Float32Array(), k = /* @__PURE__ */ new Float32Array(), A = /* @__PURE__ */ new Float32Array();
		}
		return {
			get fftData() {
				return d;
			},
			get fftDataLeft() {
				return f;
			},
			get fftDataRight() {
				return p;
			},
			get isConnected() {
				return m;
			},
			connect: P,
			disconnect: F,
			processSamples: function(e) {
				h && (O = N(O, e), k = N(k, e), A = N(A, e), M());
			},
			free: function() {
				F(), h &&= (h.free(), null), g &&= (g.free(), null), _ &&= (_.free(), null);
			}
		};
	};
})();
var c = {
	bins: 80,
	fftSize: 1024,
	startFreq: 100,
	endFreq: 18e3,
	overlap: .5,
	autoReconnect: !0
}, l = /* @__PURE__ */ new Uint8Array(80), u = 120, d = [
	"bands",
	"showPeaks",
	"peakDecay",
	"ledBars",
	"lumiBars",
	"radial",
	"radialInnerRadius",
	"barSpace",
	"reflexRatio",
	"reflexAlpha",
	"glow",
	"rotation",
	"gradient",
	"gradientDirection",
	"noiseFloor",
	"smoothing",
	"stereo"
];
function f(e = {}) {
	let t = {};
	for (let n of d) e[n] !== void 0 && (t[n] = e[n]);
	return e.barLevelColor !== void 0 && (t.colorMode = e.barLevelColor ? "bar-level" : "gradient"), t;
}
var p = class extends HTMLElement {
	config;
	container;
	status;
	idleReason = "";
	connected = !1;
	visualizer;
	engine;
	options = {};
	optionsKey = "";
	wantedUrl = "";
	streamUrl = "";
	fadeFrames = 0;
	static getStubConfig() {
		return {
			entity: "media_player.pi_audio",
			url: "https://pi-audio.example.com"
		};
	}
	setConfig(e) {
		if (!e.entity) throw Error("entity is required");
		if (!e.url) throw Error("url is required");
		this.config = e, this.applyHeight();
	}
	set hass(e) {
		if (!this.config) return;
		let t = e.states[this.config.entity], n = t?.attributes.visualizer_device, r = "";
		if (this.idleReason = t ? typeof n == "string" ? `Not playing (${t.state})` : `${this.config.entity} is not a Pi Audio media player` : `Entity ${this.config.entity} not found`, t?.state === "playing" && typeof n == "string") {
			let e = new URL("/audio-ws", this.config.url);
			e.protocol = e.protocol === "http:" ? "ws:" : "wss:", e.searchParams.set("device", n), e.searchParams.set("optimized", "true"), r = e.href;
		}
		this.wantedUrl = r;
		let i = {
			...f(t?.attributes.fft_settings),
			...this.config.options
		}, a = JSON.stringify(i);
		a !== this.optionsKey && (this.optionsKey = a, this.options = i, this.visualizer?.setOptions(i)), this.syncStream();
	}
	connectedCallback() {
		if (!this.shadowRoot) {
			let e = this.attachShadow({ mode: "open" });
			e.innerHTML = "\n        <style>\n          :host { display: block; height: 100%; }\n          ha-card { position: relative; height: 100%; overflow: hidden; }\n          div { position: relative; height: 100%; min-height: 200px; }\n          canvas { display: block; }\n          p {\n            position: absolute; inset: 0; margin: 0; display: flex; align-items: center; justify-content: center;\n            padding: 16px; text-align: center; color: rgba(255, 255, 255, 0.5); pointer-events: none;\n          }\n        </style>\n        <ha-card><div></div><p></p></ha-card>", this.container = e.querySelector("div"), this.status = e.querySelector("p"), this.applyHeight();
		}
		let t = document.createElement("canvas");
		this.container.replaceChildren(t), this.visualizer = new e(t, {
			...this.options,
			mode: "external"
		}), this.engine = r({
			...c,
			onConnectionChange: (e) => {
				this.connected = e, this.showStatus();
			},
			onData: (e, t, n) => {
				this.options.stereo ? this.visualizer?.feedData(e, t, n) : this.visualizer?.feedData(e);
			}
		}), document.addEventListener("visibilitychange", this.syncStream), this.syncStream();
	}
	disconnectedCallback() {
		document.removeEventListener("visibilitychange", this.syncStream), this.fadeFrames = 0, this.streamUrl = "", this.engine?.free(), this.engine = void 0, this.visualizer?.destroy(), this.visualizer = void 0;
	}
	getCardSize() {
		return 4;
	}
	getGridOptions() {
		return {
			columns: 12,
			rows: 4,
			min_rows: 2
		};
	}
	applyHeight() {
		if (!this.container) return;
		let e = this.config?.height;
		this.container.style.height = e ? `${e}px` : "", this.container.style.minHeight = e ? "0" : "";
	}
	syncStream = () => {
		if (!this.engine) return;
		let e = document.hidden ? "" : this.wantedUrl;
		this.showStatus(), e !== this.streamUrl && (this.streamUrl = e, e ? (this.fadeFrames = 0, this.engine.connect(e)) : (this.engine.disconnect(), this.fadeFrames = u, requestAnimationFrame(this.fade)));
	};
	showStatus() {
		this.status && (this.wantedUrl ? this.connected ? this.status.textContent = "" : this.status.textContent = `No connection to the audio stream at ${new URL(this.wantedUrl).host}` : this.status.textContent = this.idleReason);
	}
	fade = () => {
		this.fadeFrames <= 0 || !this.visualizer || (this.fadeFrames--, this.options.stereo ? this.visualizer.feedData(l, l, l) : this.visualizer.feedData(l), requestAnimationFrame(this.fade));
	};
};
customElements.define("pi-audio-fft-card", p), (window.customCards ??= []).push({
	type: "pi-audio-fft-card",
	name: "Pi Audio FFT visualizer",
	description: "Live spectrum of what plays on pi-audio"
});
