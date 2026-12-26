"use strict";

document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const hero = document.querySelector(".hero");
const concept = document.querySelector(".concept");

if (header) {
	const progress = document.createElement("div");
	progress.className = "scroll-progress";
	progress.setAttribute("aria-hidden", "true");
	header.append(progress);

	const updateScrollProgress = () => {
		const scrollable = document.documentElement.scrollHeight - window.innerHeight;
		const progressValue = scrollable > 0 ? window.scrollY / scrollable : 0;
		progress.style.transform = `scaleX(${Math.min(1, Math.max(0, progressValue))})`;
	};

	window.addEventListener("scroll", updateScrollProgress, { passive: true });
	updateScrollProgress();
}

const revealTargets = document.querySelectorAll(
	".split-section, .section-heading, .steps li, .engineering-grid, .timeline, .table-wrap, " +
	".funding-summary, .team-list, .outcomes-grid, .proposal-paper, .closing"
);

revealTargets.forEach((target) => target.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries, observer) => {
	entries.forEach((entry) => {
		if (!entry.isIntersecting) return;
		entry.target.classList.add("is-visible");
		observer.unobserve(entry.target);
	});
}, {
	threshold: 0.12,
	rootMargin: "0px 0px -8% 0px"
});

revealTargets.forEach((target, index) => {
	const items = target.matches(".steps li, .info-card, .timeline-item, .team-list li, .outcomes-grid p")
		? [target]
		: target.querySelectorAll(".steps li, .info-card, .timeline-item, .team-list li, .outcomes-grid p");

	items.forEach((item, itemIndex) => item.style.setProperty("--item-index", itemIndex));
	revealObserver.observe(target);
});

if (hero && concept && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
	let ticking = false;

	const updateHeroDepth = () => {
		const rect = hero.getBoundingClientRect();
		const offset = Math.max(-18, Math.min(18, rect.top * -0.025));
		concept.style.setProperty("--concept-y", `${offset}px`);
		ticking = false;
	};

	window.addEventListener("scroll", () => {
		if (ticking) return;
		ticking = true;
		window.requestAnimationFrame(updateHeroDepth);
	}, { passive: true });
	updateHeroDepth();
}

if (!window.matchMedia("(pointer: coarse)").matches) {
	window.addEventListener("pointermove", (event) => {
		document.body.style.setProperty("--pointer-x", `${event.clientX}px`);
		document.body.style.setProperty("--pointer-y", `${event.clientY}px`);
	}, { passive: true });
}

const downloadButton = document.querySelector("#download-proposal");
const proposalLetter = document.querySelector("#proposal-letter");
const proposalHeading = document.querySelector(".letter-heading");

if (downloadButton && proposalLetter && proposalHeading) {
	downloadButton.addEventListener("click", () => {
		const proposalText = [proposalHeading.innerText.trim(), proposalLetter.innerText.trim()].join("\n\n");
		const file = new Blob([proposalText], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(file);
		const link = document.createElement("a");

		link.href = url;
		link.download = "mini-interceptor-funding-proposal.txt";
		document.body.append(link);
		link.click();
		link.remove();
		window.setTimeout(() => URL.revokeObjectURL(url), 1000);
	});
}
