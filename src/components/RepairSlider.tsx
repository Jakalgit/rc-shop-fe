"use client";

import React, {useEffect, useState} from "react";
import Image from "next/image";
import {AnimatePresence, motion, useReducedMotion} from "framer-motion";
import classNames from "classnames";
import ChevronRightIcon from "@/components/icons/ChevronRightIcon";
import styles from "@/styles/pages/Repair.module.css";
import {RepairSlideResponse} from "@/api/repair-slider/types";

const FALLBACK = [
	"sett.jpg",
	"short.jpg",
	"printer1.jpg",
	"printer2.jpg",
	"oils.jpg",
	"wheels.jpg",
];

const AUTOPLAY_MS = 5000;

const RepairSlider = ({ slides }: { slides: RepairSlideResponse[] }) => {
	const reduceMotion = useReducedMotion();
	const images = slides.length > 0
		? slides
			.filter((slide) => slide.filename)
			.map((slide) => ({
				src: `${process.env.NEXT_PUBLIC_CLOUD_URL}/${slide.filename}`,
				alt: "Ремонт радиоуправляемой модели",
			}))
		: FALLBACK.map((file) => ({
			src: `/repair/${file}`,
			alt: "Ремонт радиоуправляемой модели",
		}));

	const [index, setIndex] = useState(0);
	const count = images.length;

	useEffect(() => {
		setIndex(0);
	}, [count]);

	useEffect(() => {
		if (count < 2 || reduceMotion) return;
		const timer = window.setTimeout(() => {
			setIndex((prev) => (prev + 1) % count);
		}, AUTOPLAY_MS);
		return () => window.clearTimeout(timer);
	}, [index, count, reduceMotion]);

	if (count === 0) return null;

	const goTo = (next: number) => {
		setIndex((next + count) % count);
	};

	return (
		<div className={styles.slider}>
			<div className={styles.frame}>
				<AnimatePresence initial={false}>
					<motion.div
						key={images[index].src}
						className={styles.slide}
						initial={reduceMotion ? false : {opacity: 0, scale: 1.045}}
						animate={{opacity: 1, scale: 1}}
						exit={reduceMotion ? {opacity: 0} : {opacity: 0, scale: 0.98}}
						transition={{duration: 0.75, ease: [0.22, 1, 0.36, 1]}}
					>
						<Image
							src={images[index].src}
							alt={images[index].alt}
							width={1400}
							height={900}
							sizes="(max-width: 767px) 100vw, 960px"
							className={styles.sliderImage}
							priority={index === 0}
						/>
					</motion.div>
				</AnimatePresence>
			</div>
			{count > 1 && (
				<>
					<button
						type="button"
						className={classNames(styles.nav, styles.navPrev)}
						onClick={() => goTo(index - 1)}
						aria-label="Предыдущее фото"
					>
						<ChevronRightIcon className={styles.navIconPrev} />
					</button>
					<button
						type="button"
						className={classNames(styles.nav, styles.navNext)}
						onClick={() => goTo(index + 1)}
						aria-label="Следующее фото"
					>
						<ChevronRightIcon className={styles.navIcon} />
					</button>
					<div className={styles.dots} role="tablist" aria-label="Фото ремонта">
						{images.map((image, dotIndex) => (
							<button
								key={image.src}
								type="button"
								role="tab"
								aria-label={`Фото ${dotIndex + 1}`}
								aria-selected={dotIndex === index}
								className={classNames(styles.dot, {[styles.dotActive]: dotIndex === index})}
								onClick={() => goTo(dotIndex)}
							/>
						))}
					</div>
				</>
			)}
		</div>
	);
};

export default RepairSlider;
