import {getTranslations} from "next-intl/server";
import {Partners} from "@/app/Pages/Partners";

export async function generateMetadata() {
	const t = await getTranslations('PartnersPage');

	return {
		title: t('title'),
		description: t('description'),
		alternates: {canonical: "/partners"},
		openGraph: {
			title: t('title'),
			description: t('description'),
			url: "/partners",
			locale: "ru_RU",
			type: "website",
		},
	};
}

export default Partners;