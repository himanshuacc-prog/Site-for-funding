"use strict";

document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const navLinks = Array.from(document.querySelectorAll(".site-header nav a[href^='#']"));
const inPageLinks = document.querySelectorAll("a[href^='#']");

inPageLinks.forEach((link) => {
	link.addEventListener("click", (event) => {
		const targetId = link.getAttribute("href");
		const target = targetId ? document.querySelector(targetId) : null;

		if (!target) return;

		event.preventDefault();
		target.scrollIntoView({
			behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
			block: "start"
		});

		if (window.history && window.history.replaceState) {
			window.history.replaceState(null, "", targetId);
		}
	});
});

const setActiveNavLink = () => {
	let activeId = "";
	navLinks.forEach((link) => {
		const section = document.querySelector(link.getAttribute("href"));
		if (section && section.getBoundingClientRect().top <= 150) activeId = link.getAttribute("href");
	});

	navLinks.forEach((link) => {
		const isActive = link.getAttribute("href") === activeId;
		link.classList.toggle("active", isActive);
		if (isActive) link.setAttribute("aria-current", "location");
		else link.removeAttribute("aria-current");
	});
};

const updateScrollProgress = () => {
	const progress = document.querySelector(".scroll-progress");
	if (!progress) return;
	const scrollable = document.documentElement.scrollHeight - window.innerHeight;
	const value = scrollable > 0 ? window.scrollY / scrollable : 0;
	progress.style.transform = `scaleX(${Math.min(1, Math.max(0, value))})`;
};

window.addEventListener("scroll", () => {
	setActiveNavLink();
	updateScrollProgress();
}, { passive: true });
setActiveNavLink();
updateScrollProgress();

const revealTargets = document.querySelectorAll(
	".intro-grid, .scope-banner, .section-heading, .steps li, .engineering-layout, " +
	".team-grid li, .timeline-item, .results-heading, .metrics article, .budget-card, " +
	".support-intro, .support-card, .journal-empty, .faq-layout, .proposal-copy, .proposal-actions"
);

if ("IntersectionObserver" in window) {
	revealTargets.forEach((target, index) => {
		target.classList.add("reveal");
		target.style.setProperty("--item-index", index % 5);
	});

	const revealObserver = new IntersectionObserver((entries, observer) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;
			entry.target.classList.add("is-visible");
			observer.unobserve(entry.target);
		});
	}, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });

	revealTargets.forEach((target) => revealObserver.observe(target));
}

const filterButtons = document.querySelectorAll(".filter-button");
const timelineItems = document.querySelectorAll(".timeline-item");
const timelineEmpty = document.querySelector(".timeline-empty");

filterButtons.forEach((button) => {
	button.addEventListener("click", () => {
		const filter = button.dataset.filter;
		let visibleCount = 0;

		filterButtons.forEach((item) => {
			const isActive = item === button;
			item.classList.toggle("is-active", isActive);
			item.setAttribute("aria-pressed", String(isActive));
		});

		timelineItems.forEach((item) => {
			const isVisible = filter === "all" || item.dataset.status === filter;
			item.hidden = !isVisible;
			if (isVisible) visibleCount += 1;
		});

		if (timelineEmpty) timelineEmpty.hidden = visibleCount > 0;
	});
});

const downloadButton = document.querySelector("#download-proposal");
const proposalLetter = document.querySelector("#proposal-letter");

if (downloadButton && proposalLetter) {
	downloadButton.addEventListener("click", () => {
		const file = new Blob([proposalLetter.innerText.trim()], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(file);
		const link = document.createElement("a");

		link.href = url;
		link.download = "mini-interceptor-project-summary.txt";
		document.body.append(link);
		link.click();
		link.remove();
		window.setTimeout(() => URL.revokeObjectURL(url), 1000);
	});
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
