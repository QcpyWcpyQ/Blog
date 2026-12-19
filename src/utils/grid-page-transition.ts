/** Swup keeps this curtain outside the containers it replaces. */
type GridVisit = { animation: { animate: boolean } };

export function registerGridPageTransition(): void {
	const curtain = document.getElementById("grid-page-transition");
	if (!curtain || curtain.dataset.initialized) return;
	const shutter = curtain.querySelector<HTMLElement>(".transition-shutter");
	const sky = curtain.querySelector<HTMLElement>(".transition-sky");
	if (!shutter || !sky || !shutter.animate || !CSS.supports("translate", "1px")) {
		return;
	}
	curtain.dataset.initialized = "true";

	const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const hooks = window.swup.hooks;
	const html = document.documentElement;
	let activeVisit: GridVisit | null = null;
	let animations: Animation[] = [];
	let covered: Promise<void> = Promise.resolve();
	let watchdog: number | undefined;

	const reset = (): void => {
		if (activeVisit) html.classList.remove("is-page-transitioning");
		activeVisit = null;
		window.clearTimeout(watchdog);
		curtain.dataset.phase = "idle";
		html.removeAttribute("data-grid-transition");
		for (const animation of animations) animation.cancel();
		animations = [];
	};

	// Equal and opposite translations keep the stars and emblem still as the
	// slanted edge crosses the viewport. Only this edge gates the DOM swap.
	const sweep = async (reveal: boolean): Promise<void> => {
		const timing: KeyframeAnimationOptions = {
			duration: reveal ? 360 : 340,
			easing: reveal
				? "cubic-bezier(0.56, 0, 0.24, 1)"
				: "cubic-bezier(0.48, 0, 0.2, 1)",
			fill: "both",
		};
		const before = "calc(-100% - 40px)";
		const after = "calc(100% + 40px)";
		const mask = shutter.animate(
			{ translate: reveal ? ["0%", after] : [before, "0%"] },
			timing,
		);
		const scene = sky.animate(
			{ translate: reveal ? ["0%", before] : [after, "0%"] },
			timing,
		);
		animations.push(mask, scene);
		// Aborted visits cancel both animations and release the waiting hook.
		await Promise.allSettled([mask.finished, scene.finished]);
	};

	hooks.on("visit:start", (visit: GridVisit) => {
		reset();
		if (!visit.animation.animate || motion.matches) return;
		activeVisit = visit;
		html.classList.add("is-page-transitioning");
		curtain.dataset.phase = "covering";
		html.setAttribute("data-grid-transition", "");
		watchdog = window.setTimeout(reset, 10000);
		covered = sweep(false).then(() => {
			if (activeVisit === visit) curtain.dataset.phase = "covered";
		});
	});

	hooks.on("animation:out:await", (visit: GridVisit) =>
		activeVisit === visit ? covered : undefined,
	);

	hooks.on("animation:in:await", async (visit: GridVisit) => {
		if (activeVisit !== visit) return;
		await covered;
		if (activeVisit !== visit) return;
		html.classList.remove("is-page-transitioning");
		// 新内容已在幕布后就位，不要在揭幕后重播原有的淡入。
		for (const node of document.querySelectorAll<HTMLElement>(
			".onload-animation",
		)) {
			node.style.animation = "none";
			node.style.opacity = "1";
		}
		curtain.dataset.phase = "revealing";
		await sweep(true);
		if (activeVisit === visit) reset();
	});

	for (const event of [
		"visit:abort",
		"visit:end",
		"fetch:error",
		"fetch:timeout",
		"animation:skip",
	]) {
		hooks.on(event, (visit: GridVisit) => {
			if (activeVisit === visit) reset();
		});
	}
	hooks.on("disable", reset);
	window.addEventListener("pagehide", reset);
	window.addEventListener("pageshow", (event) => {
		if (event.persisted) reset();
	});
	motion.addEventListener("change", reset);
}
