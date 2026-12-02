import type { MetadataRoute } from "next";
import { source } from "@/lib/source";

export const dynamic = "force-static";

const baseUrl = "https://heggria.github.io/taskflow";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const pages = source.getPages().filter((page) => !page.data.redirect);

	const docsUrls = pages.map((page) => {
		const pathWithoutLocale = page.url.replace(/^\/(en|zh-cn)/, "");
		return {
			url: `${baseUrl}${page.url}/`,
			lastModified: new Date(),
			changeFrequency: "weekly" as const,
			priority:
				page.url === "/docs" ||
				page.url === "/en/docs" ||
				page.url === "/zh-cn/docs"
					? 0.9
					: 0.7,
			alternates: {
				languages: {
					en: `${baseUrl}/en${pathWithoutLocale}/`,
					"zh-CN": `${baseUrl}/zh-cn${pathWithoutLocale}/`,
					"x-default": `${baseUrl}/en${pathWithoutLocale}/`,
				},
			},
		};
	});

	const homeAlternates = {
		languages: {
			en: `${baseUrl}/en/`,
			"zh-CN": `${baseUrl}/zh-cn/`,
			"x-default": `${baseUrl}/en/`,
		},
	};

	return [
		{
			url: `${baseUrl}/`,
			lastModified: new Date(),
			changeFrequency: "weekly",
			priority: 1,
			alternates: homeAlternates,
		},
		{
			url: `${baseUrl}/en/`,
			lastModified: new Date(),
			changeFrequency: "weekly",
			priority: 0.9,
			alternates: homeAlternates,
		},
		{
			url: `${baseUrl}/zh-cn/`,
			lastModified: new Date(),
			changeFrequency: "weekly",
			priority: 0.9,
			alternates: homeAlternates,
		},
		...docsUrls,
	];
}
