import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, r as Slot, s as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as Cylinder, i as Pause, n as Trash2, o as Circle, r as Play, s as Box } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { i as SliderTrack, n as SliderRange, r as SliderThumb, t as Slider$1 } from "../_libs/@radix-ui/react-slider+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-hdVRgZ6f.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var TABLE_TOP = .26;
var TABLE_RADIUS = 8.6;
var SHAPE = {
	sphere: {
		radius: .5,
		halfHeight: .5
	},
	box: {
		half: .5,
		halfHeight: .5
	},
	cylinder: {
		radius: .38,
		halfHeight: .58
	}
};
var KIND_HSL = {
	sphere: [
		14,
		38,
		56
	],
	box: [
		138,
		16,
		54
	],
	cylinder: [
		204,
		22,
		52
	]
};
function colorFor(kind) {
	const [h, s, l] = KIND_HSL[kind];
	const hh = h + (Math.random() - .5) * 12;
	const ss = Math.max(8, s + (Math.random() - .5) * 8);
	const ll = Math.max(42, Math.min(64, l + (Math.random() - .5) * 10));
	return `hsl(${hh.toFixed(1)} ${ss.toFixed(1)}% ${ll.toFixed(1)}%)`;
}
var seq = 0;
function nextId(prefix) {
	seq += 1;
	return `${prefix}-${seq.toString(36)}`;
}
function makeStarter() {
	const bodies = [];
	const gap = 1.06;
	[
		[
			-1.06,
			0,
			1.06
		],
		[-.53, .53],
		[0]
	].forEach((xs, layer) => {
		xs.forEach((x, i) => {
			bodies.push({
				id: `seed-box-${layer}-${i}`,
				kind: "box",
				position: [
					x,
					TABLE_TOP + SHAPE.box.halfHeight + layer * gap,
					0
				],
				rotation: [
					0,
					0,
					0
				],
				color: colorFor("box"),
				scale: 1
			});
		});
	});
	bodies.push({
		id: "seed-sphere-0",
		kind: "sphere",
		position: [
			2.55,
			TABLE_TOP + SHAPE.sphere.halfHeight + .02,
			1.35
		],
		rotation: [
			0,
			0,
			0
		],
		color: colorFor("sphere"),
		scale: 1
	}, {
		id: "seed-sphere-1",
		kind: "sphere",
		position: [
			3.35,
			TABLE_TOP + SHAPE.sphere.halfHeight + .02,
			.35
		],
		rotation: [
			0,
			0,
			0
		],
		color: colorFor("sphere"),
		scale: 1.08
	}, {
		id: "seed-cyl-0",
		kind: "cylinder",
		position: [
			-2.7,
			TABLE_TOP + SHAPE.cylinder.halfHeight + .02,
			1.1
		],
		rotation: [
			0,
			.35,
			0
		],
		color: colorFor("cylinder"),
		scale: 1
	});
	return bodies;
}
var usePlayground = create((set, get) => ({
	kind: "sphere",
	gravity: 9.81,
	restitution: .38,
	paused: false,
	bodies: makeStarter(),
	grabbedId: null,
	setKind: (kind) => set({ kind }),
	setGravity: (gravity) => set({ gravity }),
	setRestitution: (restitution) => set({ restitution }),
	setPaused: (paused) => set({ paused }),
	setGrabbedId: (grabbedId) => set({ grabbedId }),
	spawnAt: (x, y, z, kind) => {
		const state = get();
		if (state.bodies.length >= 72) return;
		const nextKind = kind ?? state.kind;
		const scale = .88 + Math.random() * .28;
		const yaw = Math.random() * Math.PI * 2;
		set({ bodies: [...state.bodies, {
			id: nextId(nextKind),
			kind: nextKind,
			position: [
				x,
				y,
				z
			],
			rotation: [
				0,
				yaw,
				0
			],
			color: colorFor(nextKind),
			scale
		}] });
	},
	dropSelected: () => {
		const angle = Math.random() * Math.PI * 2;
		const radius = Math.random() * 1.4;
		get().spawnAt(Math.cos(angle) * radius, 5.859999999999999, Math.sin(angle) * radius);
	},
	remove: (id) => set((state) => ({
		bodies: state.bodies.filter((body) => body.id !== id),
		grabbedId: state.grabbedId === id ? null : state.grabbedId
	})),
	clear: () => set({
		bodies: [],
		grabbedId: null,
		paused: false
	})
}));
var ctx = null;
var lastImpact = 0;
function getCtx() {
	if (typeof window === "undefined") return null;
	if (!ctx) {
		const AudioCtx = window.AudioContext || window.webkitAudioContext;
		if (!AudioCtx) return null;
		ctx = new AudioCtx();
	}
	if (ctx.state === "suspended") ctx.resume();
	return ctx;
}
function unlockAudio() {
	getCtx();
}
function playDrop() {
	const audio = getCtx();
	if (!audio) return;
	const now = audio.currentTime;
	const osc = audio.createOscillator();
	const gain = audio.createGain();
	osc.type = "sine";
	osc.frequency.setValueAtTime(220, now);
	osc.frequency.exponentialRampToValueAtTime(90, now + .12);
	gain.gain.setValueAtTime(.045, now);
	gain.gain.exponentialRampToValueAtTime(1e-4, now + .16);
	osc.connect(gain);
	gain.connect(audio.destination);
	osc.start(now);
	osc.stop(now + .18);
}
function playImpact(speed) {
	const audio = getCtx();
	if (!audio) return;
	const t = performance.now();
	if (t - lastImpact < 80) return;
	lastImpact = t;
	const now = audio.currentTime;
	const osc = audio.createOscillator();
	const gain = audio.createGain();
	const intensity = Math.min(1, speed / 10);
	osc.type = "triangle";
	osc.frequency.setValueAtTime(70 + intensity * 90, now);
	osc.frequency.exponentialRampToValueAtTime(42, now + .09);
	gain.gain.setValueAtTime(.02 + intensity * .05, now);
	gain.gain.exponentialRampToValueAtTime(1e-4, now + .12);
	osc.connect(gain);
	gain.connect(audio.destination);
	osc.start(now);
	osc.stop(now + .14);
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium transition-[background-color,color,opacity,transform,box-shadow] duration-[var(--motion-quick)] ease-[var(--ease-out)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-accent text-accent-fg hover:bg-fg",
			ghost: "bg-transparent text-fg hover:bg-surface-2",
			outline: "bg-transparent text-fg shadow-border hover:bg-surface-2 hover:shadow-border-hover",
			selected: "bg-fg text-bg hover:bg-fg",
			quiet: "bg-surface-2 text-fg hover:bg-fg/10"
		},
		size: {
			default: "h-11 px-4",
			sm: "h-10 px-3 text-sm",
			icon: "size-11",
			toolbar: "h-11 px-3.5"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var Slider = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Slider$1, {
	ref,
	className: cn("relative flex h-11 w-full touch-none select-none items-center", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderTrack, {
		className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-fg/12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderRange, { className: "absolute h-full bg-accent" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SliderThumb, { className: "relative block size-4 rounded-full bg-fg shadow-border transition-[box-shadow,transform] duration-[var(--motion-quick)] ease-[var(--ease-out)] after:absolute after:left-1/2 after:top-1/2 after:size-11 after:-translate-x-1/2 after:-translate-y-1/2 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 disabled:pointer-events-none" })]
}));
Slider.displayName = Slider$1.displayName;
var SHAPES = [
	{
		kind: "sphere",
		label: "Sphere",
		icon: Circle
	},
	{
		kind: "box",
		label: "Box",
		icon: Box
	},
	{
		kind: "cylinder",
		label: "Cylinder",
		icon: Cylinder
	}
];
function Overlay() {
	const kind = usePlayground((s) => s.kind);
	const gravity = usePlayground((s) => s.gravity);
	const restitution = usePlayground((s) => s.restitution);
	const paused = usePlayground((s) => s.paused);
	const count = usePlayground((s) => s.bodies.length);
	const setKind = usePlayground((s) => s.setKind);
	const setGravity = usePlayground((s) => s.setGravity);
	const setRestitution = usePlayground((s) => s.setRestitution);
	const setPaused = usePlayground((s) => s.setPaused);
	const dropSelected = usePlayground((s) => s.dropSelected);
	const clear = usePlayground((s) => s.clear);
	const holdRef = (0, import_react.useRef)(null);
	const [slidersReady, setSlidersReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setSlidersReady(true);
	}, []);
	const drop = () => {
		unlockAudio();
		playDrop();
		dropSelected();
	};
	const startHold = () => {
		drop();
		stopHold();
		holdRef.current = window.setInterval(drop, 170);
	};
	const stopHold = () => {
		if (holdRef.current != null) {
			window.clearInterval(holdRef.current);
			holdRef.current = null;
		}
	};
	(0, import_react.useEffect)(() => () => stopHold(), []);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			const target = event.target;
			if (target && (target.tagName === "INPUT" || target.isContentEditable)) return;
			if (event.code === "Digit1") setKind("sphere");
			else if (event.code === "Digit2") setKind("box");
			else if (event.code === "Digit3") setKind("cylinder");
			else if (event.code === "Space") {
				event.preventDefault();
				drop();
			} else if (event.code === "KeyP") setPaused(!usePlayground.getState().paused);
			else if (event.code === "KeyC" || event.code === "Delete") clear();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [
		clear,
		setKind,
		setPaused
	]);
	const full = count >= 72;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-3 sm:p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto max-w-64",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl leading-tight tracking-display text-balance text-fg sm:text-3xl",
					children: "Stackyard"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm leading-snug text-pretty text-muted",
					children: "Drop, stack, and topple."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "pointer-events-auto rounded-3xl bg-surface px-3 py-2 shadow-border",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-widest text-subtle",
					children: "Bodies"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-mono text-lg tabular-nums leading-tight text-fg",
					children: [count, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-muted",
						children: ["/", 72]
					})]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pointer-events-auto mx-auto flex w-full max-w-3xl flex-col gap-2 pb-[env(safe-area-inset-bottom)]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "hidden px-1 text-center text-xs text-subtle sm:block",
					children: "Click the table to drop · Drag a body to throw · Right-drag or two-finger look"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-1 text-center text-xs text-subtle sm:hidden",
					children: "Tap to drop · Drag to throw · Two-finger look"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-3xl bg-surface p-2 shadow-border",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [SHAPES.map((shape) => {
							const Icon = shape.icon;
							const selected = kind === shape.kind;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: selected ? "selected" : "quiet",
								size: "toolbar",
								"aria-pressed": selected,
								"aria-label": shape.label,
								onClick: () => setKind(shape.kind),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden sm:inline",
									children: shape.label
								})]
							}, shape.kind);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "default",
									size: "toolbar",
									disabled: full,
									onPointerDown: startHold,
									onPointerUp: stopHold,
									onPointerLeave: stopHold,
									onPointerCancel: stopHold,
									children: "Drop"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									size: "icon",
									"aria-label": paused ? "Resume" : "Pause",
									onClick: () => setPaused(!paused),
									children: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									variant: "ghost",
									size: "icon",
									"aria-label": "Clear the yard",
									onClick: () => clear(),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 grid grid-cols-2 gap-3 rounded-2xl bg-bg px-3 py-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-14 shrink-0 text-xs font-medium text-muted",
									children: "Gravity"
								}),
								slidersReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									min: 0,
									max: 20,
									step: .1,
									value: [gravity],
									onValueChange: ([value]) => setGravity(value ?? 0),
									"aria-label": "Gravity"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 flex-1" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-10 shrink-0 text-right font-mono text-xs tabular-nums text-fg",
									children: gravity.toFixed(1)
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-14 shrink-0 text-xs font-medium text-muted",
									children: "Bounce"
								}),
								slidersReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Slider, {
									min: 0,
									max: .92,
									step: .01,
									value: [restitution],
									onValueChange: ([value]) => setRestitution(value ?? 0),
									"aria-label": "Restitution"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-11 flex-1" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-10 shrink-0 text-right font-mono text-xs tabular-nums text-fg",
									children: restitution.toFixed(2)
								})
							]
						})]
					})]
				})
			]
		})]
	});
}
function LoadingYard({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex h-full flex-col items-center justify-center bg-bg px-6 text-center", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-4xl tracking-display text-fg",
			children: "Stackyard"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 text-sm text-muted",
			children: "Warming the table…"
		})]
	});
}
var scenePromise = typeof window === "undefined" ? null : import("./scene-CQ2z5tK6.mjs");
function Playground() {
	const [Scene, setScene] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		if (!scenePromise) return;
		scenePromise.then((mod) => {
			if (active) setScene(() => mod.PlaygroundScene);
		});
		return () => {
			active = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative h-dvh min-h-dvh overflow-hidden bg-bg text-fg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0",
			children: Scene ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scene, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingYard, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay, {})]
	});
}
var routes_exports = /* @__PURE__ */ __exportAll({ component: () => Home });
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Playground, {});
}
//#endregion
export { SHAPE as a, usePlayground as c, unlockAudio as i, playDrop as n, TABLE_RADIUS as o, playImpact as r, TABLE_TOP as s, routes_exports as t };
