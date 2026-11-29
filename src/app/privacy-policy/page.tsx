import {PrivacyPolicy} from "../Pages/PrivacyPolicy";
import {getTranslations} from "next-intl/server";

export async function generateMetadata() {
	const t = await getTranslations('PrivacyPolicyPage');

	return {
		title: t('title'),
		description: t('description'),
	};
}

export default PrivacyPolicy;