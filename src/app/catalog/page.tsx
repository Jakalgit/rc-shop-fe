import {getTranslations} from "next-intl/server";
import {Catalog} from "@/app/Pages/Catalog";

export async function generateMetadata() {
	const t = await getTranslations('CatalogPage');

	return {
		title: t('title'),
		description: t('description'),
		alternates: {canonical: "/catalog"},
		openGraph: {
			title: t('title'),
			description: t('description'),
			url: "/catalog",
			locale: "ru_RU",
			type: "website",
		},
	};
}

export default Catalog;