import type { Metadata } from "next";

const title = "taskflow 1.0 — Trusted Effects for Coding Agents";
const description =
	"Declare coding-agent effects, verify typed paths, and commit admitted filesystem changes through one resource authority. Taskflow 1.0 public contract.";
const canonical = "https://heggria.github.io/taskflow/en/";

export const metadata: Metadata = {
	title,
	description,
	alternates: {
		canonical,
		languages: {
			en: "https://heggria.github.io/taskflow/en/",
			"zh-CN": "https://heggria.github.io/taskflow/zh-cn/",
			"x-default": "https://heggria.github.io/taskflow/en/",
		},
	},
	openGraph: {
		title,
		description,
		type: "website",
		url: canonical,
		images: [`${canonical}opengraph-image`],
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		images: [`${canonical}opengraph-image`],
	},
	verification: { google: "iBm6KBJfiBJLOmW6jAtJCJlCbTiP7W9PhrDW6afMltw" },
};

export default function RootPage() {
	return <meta httpEquiv="refresh" content="0; url=./en/" />;
}
