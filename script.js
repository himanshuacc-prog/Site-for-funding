"use strict";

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
