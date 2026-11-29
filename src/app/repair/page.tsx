import React from 'react';
import MotionMain from "@/components/MotionMain";
import {getTranslations} from "next-intl/server";
import styles from "@/styles/pages/Repair.module.css";
import {Container} from "react-bootstrap";
import RepairSlider from "@/components/RepairSlider";
import RepairPopup from "@/components/RepairPopup";
import parse from 'html-react-parser';
import "@/styles/globals.css";
import {getRepairServices} from "@/api/repair-service/api";
import {getRepairSlides} from "@/api/repair-slider/api";
import {getPageBlocks} from "@/api/page-blocks/api";
import {PageBlockResponse, PageEnum} from "@/api/page-blocks/types";
import {RepairSlideResponse} from "@/api/repair-slider/types";
import {RichText} from "@/widgets/RichText";

export async function generateMetadata({ params }: {params: Promise<{locale: string}>}) {
	const { locale } = await params;

	const t = await getTranslations({ locale, namespace: 'RepairPage' });

	return {
		title: t('title'),
		description: t('description'),
		alternates: {canonical: "/repair"},
		openGraph: {
			title: t('title'),
			description: t('description'),
			url: "/repair",
			locale: "ru_RU",
			type: "website",
		},
	};
}

export default async function RepairPage() {

	const t = await getTranslations("RepairPage");

	const [services, slides, blocks] = await Promise.all([
		getRepairServices(),
		getRepairSlides().catch(() => [] as RepairSlideResponse[]),
		getPageBlocks(PageEnum.REPAIR).catch(() => [] as PageBlockResponse[]),
	]);

	const phrase = blocks[0]?.description;
	const buttonLabel = blocks[1]?.title;
	const noteTitle = blocks[2]?.title;
	const noteBody = blocks[2]?.description;

	return (
		<MotionMain>
			<section>
				<Container>
					<h1 className="headText">{t("head")}</h1>
					<RepairSlider slides={slides} />
					<div className="flex justify-center">
						<p className={styles.lead}>
							{phrase
								? <RichText text={phrase} />
								: t.rich("text1", {
									bold: (chunks) => <strong>{chunks}</strong>
								})}
						</p>
					</div>
					<div className={styles.actions}>
						<RepairPopup label={buttonLabel} />
					</div>
					{(noteTitle || noteBody) && (
						<article className={styles.note}>
							{noteTitle && <h2>{noteTitle}</h2>}
							{noteBody && (
								<p>
									<RichText text={noteBody} />
								</p>
							)}
						</article>
					)}
					{!noteTitle && !noteBody && (
						<article className={styles.note}>
							<h2>Сроки</h2>
							<p>
								{t.rich("text2", {
									bold: (chunks) => <strong>{chunks}</strong>
								})}
							</p>
						</article>
					)}
				</Container>
			</section>
			<section>
				<div className={styles.repairServicesSection}>
					<Container>
						<table className={styles.table}>
							<thead>
								<tr>
									<th scope="col">{t("services")}</th>
									<th scope="col">{t("prices")}</th>
								</tr>
							</thead>
							<tbody>
								{services.map((item, i) =>
									<tr key={i}>
										<td className="flex items-center justify-center">
											<div className={styles.tableCircle}/>
											{item.service}
										</td>
										<td className="montserrat text-center">{parse(item.price)}</td>
									</tr>
								)}
							</tbody>
						</table>
					</Container>
				</div>
			</section>
		</MotionMain>
	)
}
