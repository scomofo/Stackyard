import { i as __toESM } from "../_runtime.mjs";
import { o as require_jsx_runtime, s as require_react } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _ as Raycaster, a as useThree, b as Vector3, d as MOUSE, h as Plane, i as useFrame, n as OrbitControls, r as Canvas, t as ContactShadows, v as TOUCH, y as Vector2 } from "../_libs/@react-three/drei+[...].mjs";
import { a as SHAPE, c as usePlayground, i as unlockAudio, n as playDrop, o as TABLE_RADIUS, r as playImpact, s as TABLE_TOP } from "./routes-hdVRgZ6f.mjs";
import { a as RigidBody, i as Physics, n as CuboidCollider, r as CylinderCollider, t as BallCollider } from "../_libs/@react-three/rapier+[...].mjs";
import { s as zA } from "../_libs/dimforge__rapier3d-compat.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/scene-CQ2z5tK6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SCENE_BG = "#0b0b0c";
var TABLE_COLOR = "#1a1a1d";
var RIM_COLOR = "#222226";
var RING_COLOR = "#2e2e32";
var spawnLockUntil = 0;
function lockSpawn() {
	spawnLockUntil = performance.now() + 120;
}
function canSpawn() {
	return performance.now() >= spawnLockUntil && !usePlayground.getState().grabbedId;
}
function CameraRig() {
	const grabbedId = usePlayground((s) => s.grabbedId);
	const { gl } = useThree();
	(0, import_react.useEffect)(() => {
		const el = gl.domElement;
		const blockMenu = (event) => event.preventDefault();
		el.addEventListener("contextmenu", blockMenu);
		return () => el.removeEventListener("contextmenu", blockMenu);
	}, [gl]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrbitControls, {
		makeDefault: true,
		enabled: !grabbedId,
		enableDamping: true,
		dampingFactor: .08,
		enablePan: true,
		minPolarAngle: .22,
		maxPolarAngle: Math.PI / 2 - .06,
		minDistance: 5,
		maxDistance: 26,
		target: [
			0,
			.55,
			0
		],
		mouseButtons: {
			LEFT: MOUSE.ROTATE,
			MIDDLE: MOUSE.DOLLY,
			RIGHT: MOUSE.PAN
		},
		touches: {
			ONE: TOUCH.ROTATE,
			TWO: TOUCH.DOLLY_PAN
		}
	});
}
function Lights() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("hemisphereLight", { args: [
			"#e8e4dc",
			"#1a1c20",
			.72
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ambientLight", { intensity: .22 }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			castShadow: true,
			position: [
				10,
				16,
				8
			],
			intensity: 1.35,
			color: "#f3efe6",
			"shadow-mapSize": [1024, 1024],
			"shadow-camera-near": 1,
			"shadow-camera-far": 40,
			"shadow-camera-left": -14,
			"shadow-camera-right": 14,
			"shadow-camera-top": 14,
			"shadow-camera-bottom": -14,
			"shadow-bias": -35e-5
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("directionalLight", {
			position: [
				-8,
				6,
				-6
			],
			intensity: .28,
			color: "#c9d2dc"
		})
	] });
}
function Table() {
	const spawnAt = usePlayground((s) => s.spawnAt);
	const down = (0, import_react.useRef)(null);
	const onPointerDown = (event) => {
		if (event.button !== 0) return;
		down.current = {
			x: event.clientX,
			y: event.clientY
		};
	};
	const onPointerUp = (event) => {
		if (event.button !== 0 || !down.current) return;
		const dx = event.clientX - down.current.x;
		const dy = event.clientY - down.current.y;
		down.current = null;
		if (dx * dx + dy * dy > 64) return;
		if (!canSpawn()) return;
		unlockAudio();
		playDrop();
		const lift = SHAPE[usePlayground.getState().kind].halfHeight * 2.4 + .4;
		spawnAt(event.point.x, event.point.y + lift, event.point.z);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RigidBody, {
		type: "fixed",
		colliders: false,
		friction: .82,
		restitution: .18,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CylinderCollider, { args: [.25, TABLE_RADIUS] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				castShadow: true,
				receiveShadow: true,
				onPointerDown,
				onPointerUp,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
					TABLE_RADIUS,
					TABLE_RADIUS,
					.5,
					64
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: TABLE_COLOR,
					roughness: .88,
					metalness: .04
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					.22,
					0
				],
				rotation: [
					Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("torusGeometry", { args: [
					TABLE_RADIUS + .04,
					.14,
					10,
					64
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
					color: RIM_COLOR,
					roughness: .9,
					metalness: .05
				})]
			}),
			[
				2.2,
				4.4,
				6.6
			].map((radius) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
				position: [
					0,
					TABLE_TOP + .002,
					0
				],
				rotation: [
					-Math.PI / 2,
					0,
					0
				],
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
					radius - .012,
					radius + .012,
					72
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
					color: RING_COLOR,
					transparent: true,
					opacity: .55
				})]
			}, radius))
		]
	});
}
function DropCursor() {
	const ref = (0, import_react.useRef)(null);
	const { camera, pointer } = useThree();
	const plane = (0, import_react.useMemo)(() => new Plane(new Vector3(0, 1, 0), -TABLE_TOP), []);
	const hit = (0, import_react.useMemo)(() => new Vector3(), []);
	const raycaster = (0, import_react.useMemo)(() => new Raycaster(), []);
	const grabbedId = usePlayground((s) => s.grabbedId);
	useFrame(() => {
		const mesh = ref.current;
		if (!mesh) return;
		if (grabbedId) {
			mesh.visible = false;
			return;
		}
		raycaster.setFromCamera(pointer, camera);
		if (raycaster.ray.intersectPlane(plane, hit)) {
			mesh.visible = Math.hypot(hit.x, hit.z) <= TABLE_RADIUS - .15;
			mesh.position.set(hit.x, TABLE_TOP + .02, hit.z);
		} else mesh.visible = false;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		ref,
		rotation: [
			-Math.PI / 2,
			0,
			0
		],
		visible: false,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ringGeometry", { args: [
			.28,
			.36,
			40
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshBasicMaterial", {
			color: "#c9cdc8",
			transparent: true,
			opacity: .55
		})]
	});
}
function ShapeMesh({ kind, scale, color, hovered, grabbed }) {
	const material = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("meshStandardMaterial", {
		color,
		roughness: .36,
		metalness: .14,
		emissive: grabbed || hovered ? "#2a2a24" : "#000000",
		emissiveIntensity: grabbed ? .7 : hovered ? .35 : 0
	});
	if (kind === "sphere") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		castShadow: true,
		receiveShadow: true,
		scale,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("sphereGeometry", { args: [
			SHAPE.sphere.radius,
			28,
			20
		] }), material]
	});
	if (kind === "box") {
		const s = SHAPE.box.half * 2;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
			castShadow: true,
			receiveShadow: true,
			scale,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("boxGeometry", { args: [
				s,
				s,
				s
			] }), material]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("mesh", {
		castShadow: true,
		receiveShadow: true,
		scale,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("cylinderGeometry", { args: [
			SHAPE.cylinder.radius,
			SHAPE.cylinder.radius,
			SHAPE.cylinder.halfHeight * 2,
			24
		] }), material]
	});
}
function ShapeCollider({ kind, scale, restitution }) {
	const friction = .56;
	if (kind === "sphere") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BallCollider, {
		args: [SHAPE.sphere.radius * scale],
		restitution,
		friction
	});
	if (kind === "box") {
		const h = SHAPE.box.half * scale;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CuboidCollider, {
			args: [
				h,
				h,
				h
			],
			restitution,
			friction
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CylinderCollider, {
		args: [SHAPE.cylinder.halfHeight * scale, SHAPE.cylinder.radius * scale],
		restitution,
		friction
	});
}
function DynamicBody({ spec }) {
	const bodyRef = (0, import_react.useRef)(null);
	const grabbed = (0, import_react.useRef)(false);
	const plane = (0, import_react.useMemo)(() => new Plane(), []);
	const hit = (0, import_react.useMemo)(() => new Vector3(), []);
	const offset = (0, import_react.useMemo)(() => new Vector3(), []);
	const last = (0, import_react.useMemo)(() => new Vector3(), []);
	const vel = (0, import_react.useMemo)(() => new Vector3(), []);
	const ndc = (0, import_react.useMemo)(() => new Vector2(), []);
	const raycaster = (0, import_react.useMemo)(() => new Raycaster(), []);
	const camDir = (0, import_react.useMemo)(() => new Vector3(), []);
	const { camera, gl, controls } = useThree();
	const restitution = usePlayground((s) => s.restitution);
	const remove = usePlayground((s) => s.remove);
	const setGrabbedId = usePlayground((s) => s.setGrabbedId);
	const isGrabbed = usePlayground((s) => s.grabbedId === spec.id);
	const [hovered, setHovered] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const body = bodyRef.current;
		if (!body) return;
		const n = body.numColliders();
		for (let i = 0; i < n; i += 1) body.collider(i).setRestitution(restitution);
	}, [restitution]);
	(0, import_react.useEffect)(() => {
		const onMove = (event) => {
			if (!grabbed.current) return;
			const rect = gl.domElement.getBoundingClientRect();
			ndc.x = (event.clientX - rect.left) / rect.width * 2 - 1;
			ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
		};
		const onUp = () => {
			if (!grabbed.current) return;
			grabbed.current = false;
			lockSpawn();
			const body = bodyRef.current;
			if (body) {
				body.setBodyType(zA.Dynamic, true);
				const speed = vel.length();
				if (speed > 16) vel.multiplyScalar(16 / speed);
				body.setLinvel({
					x: vel.x,
					y: vel.y,
					z: vel.z
				}, true);
			}
			setGrabbedId(null);
			gl.domElement.style.cursor = hovered ? "grab" : "default";
		};
		window.addEventListener("pointermove", onMove);
		window.addEventListener("pointerup", onUp);
		window.addEventListener("pointercancel", onUp);
		return () => {
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("pointerup", onUp);
			window.removeEventListener("pointercancel", onUp);
		};
	}, [
		gl,
		hovered,
		ndc,
		setGrabbedId,
		vel
	]);
	useFrame((_, delta) => {
		const body = bodyRef.current;
		if (!body) return;
		if (body.translation().y < -10) {
			remove(spec.id);
			return;
		}
		if (!grabbed.current) return;
		raycaster.setFromCamera(ndc, camera);
		if (!raycaster.ray.intersectPlane(plane, hit)) return;
		const minY = TABLE_TOP + SHAPE[spec.kind].halfHeight * spec.scale + .02;
		const x = hit.x - offset.x;
		const y = Math.max(minY, hit.y - offset.y);
		const z = hit.z - offset.z;
		const dt = Math.min(Math.max(delta, 1 / 120), .1);
		vel.set(x - last.x, y - last.y, z - last.z).multiplyScalar(1 / dt);
		last.set(x, y, z);
		if (usePlayground.getState().paused) body.setTranslation({
			x,
			y,
			z
		}, true);
		else body.setNextKinematicTranslation({
			x,
			y,
			z
		});
	});
	const onPointerDown = (event) => {
		if (event.button !== 0) return;
		event.stopPropagation();
		const body = bodyRef.current;
		if (!body) return;
		unlockAudio();
		grabbed.current = true;
		setGrabbedId(spec.id);
		const orbit = controls;
		if (orbit) orbit.enabled = false;
		gl.domElement.style.cursor = "grabbing";
		const t = body.translation();
		last.set(t.x, t.y, t.z);
		vel.set(0, 0, 0);
		camera.getWorldDirection(camDir);
		plane.setFromNormalAndCoplanarPoint(camDir.negate(), event.point);
		offset.copy(event.point).sub(last);
		offset.y -= .28;
		const rect = gl.domElement.getBoundingClientRect();
		ndc.x = (event.clientX - rect.left) / rect.width * 2 - 1;
		ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
		body.setBodyType(zA.KinematicPositionBased, true);
		body.setLinvel({
			x: 0,
			y: 0,
			z: 0
		}, true);
		body.setAngvel({
			x: 0,
			y: 0,
			z: 0
		}, true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RigidBody, {
		ref: bodyRef,
		colliders: false,
		position: spec.position,
		rotation: spec.rotation,
		linearDamping: .18,
		angularDamping: .28,
		ccd: true,
		canSleep: true,
		userData: {
			role: "dynamic",
			id: spec.id
		},
		onCollisionEnter: (payload) => {
			const a = payload.target.rigidBody?.linvel();
			const b = payload.other.rigidBody?.linvel();
			if (!a) return;
			const dx = a.x - (b?.x ?? 0);
			const dy = a.y - (b?.y ?? 0);
			const dz = a.z - (b?.z ?? 0);
			const speed = Math.hypot(dx, dy, dz);
			if (speed > 1.6) playImpact(speed);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShapeCollider, {
			kind: spec.kind,
			scale: spec.scale,
			restitution
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("group", {
			onPointerDown,
			onPointerOver: (event) => {
				event.stopPropagation();
				setHovered(true);
				if (!grabbed.current) gl.domElement.style.cursor = "grab";
			},
			onPointerOut: () => {
				setHovered(false);
				if (!grabbed.current) gl.domElement.style.cursor = "default";
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShapeMesh, {
				kind: spec.kind,
				scale: spec.scale,
				color: spec.color,
				hovered,
				grabbed: isGrabbed
			})
		})]
	});
}
function Bodies() {
	const bodies = usePlayground((s) => s.bodies);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: bodies.map((spec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DynamicBody, { spec }, spec.id)) });
}
function World() {
	const gravity = usePlayground((s) => s.gravity);
	const paused = usePlayground((s) => s.paused);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Physics, {
		gravity: [
			0,
			-gravity,
			0
		],
		timeStep: 1 / 60,
		interpolate: true,
		paused,
		numSolverIterations: 8,
		numInternalPgsIterations: 2,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Table, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bodies, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropCursor, {})
		]
	});
}
function PlaygroundScene() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Canvas, {
		shadows: "percentage",
		dpr: [1, 2],
		camera: {
			position: [
				11.2,
				7.4,
				12.4
			],
			fov: 40,
			near: .1,
			far: 80
		},
		gl: {
			antialias: true,
			powerPreference: "high-performance"
		},
		className: "h-full w-full touch-none",
		onPointerDown: () => unlockAudio(),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("color", {
				attach: "background",
				args: [SCENE_BG]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fog", {
				attach: "fog",
				args: [
					SCENE_BG,
					18,
					44
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lights, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(World, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactShadows, {
				position: [
					0,
					TABLE_TOP + .001,
					0
				],
				opacity: .42,
				scale: 22,
				blur: 2.2,
				far: 8
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraRig, {})
		]
	});
}
//#endregion
export { PlaygroundScene };
