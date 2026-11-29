import {DeliveryAndPayments} from "@/app/Pages/DeliveryAndPayment";
import {getTranslations} from "next-intl/server";

export async function generateMetadata() {
	const t = await getTranslations('DeliveryAndPaymentsPage');

	return {
		title: t("title"),
		description: t("description"),
		alternates: {canonical: "/delivery-and-payments"},
		openGraph: {
			title: t("title"),
			description: t("description"),
			url: "/delivery-and-payments",
			locale: "ru_RU",
			type: "website",
		},
	};
}

export default DeliveryAndPayments;