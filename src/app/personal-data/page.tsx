import {getTranslations} from "next-intl/server";
import {PersonalData} from "@/app/Pages/PersonalData";

export async function generateMetadata() {
	const t = await getTranslations('PersonalDataPage');

	return {
		title: t('title'),
		description: t('description'),
	};
}

export default PersonalData;