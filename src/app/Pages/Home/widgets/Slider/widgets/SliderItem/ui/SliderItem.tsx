"use client";

import styles from "./SliderItem.module.css";
import stylesShared from "../../../shared-styles/SliderShared.module.css";
import {AnimatePresence, motion} from "framer-motion";
import {RichText} from "@/widgets/RichText";
import ArrowRightIcon from "@/widgets/icons/ArrowRightIcon";
import React, {useCallback, useEffect} from "react";
import {SlideResponse, SliderTagEnum} from "@/api/promotion-slider/types";
import {FastAverageColor} from "fast-average-color";
import classNames from "classnames";
import {useRouter} from "next/navigation";
import {formatPrice} from "@/functions/format";

interface SliderItemProps {
	slideIndex: number;
	currentIndex: number;
	item: SlideResponse;
}

const fac = new FastAverageColor();

export const SliderItem: React.FC<SliderItemProps> = ({ slideIndex, currentIndex, item }) => {

	const router = useRouter();

	const [isLightClass, setIsLightClass] = React.useState(true);

	const showContent = useCallback(() => {
		router.push(item.href);
	}, [router, item.href])

	useEffect(() => {
		const cloudUrl = process.env.NEXT_PUBLIC_CLOUD_URL;
		if (!cloudUrl || !item.filename) return;

		let cancelled = false;
		const sample = new Image();
		const src = `${cloudUrl}/${item.filename}`;
		sample.src = `/_next/image?url=${encodeURIComponent(src)}&w=64&q=50`;
		sample.onload = () => {
			if (cancelled) return;
			try {
				setIsLightClass(fac.getColor(sample).isLight);
			} catch {
				setIsLightClass(true);
			}
		};
		sample.onerror = () => {
			if (!cancelled) setIsLightClass(true);
		};

		return () => {
			cancelled = true;
		};
	}, [item.filename]);

	const sliderTagUI: Record<Exclude<SliderTagEnum, SliderTagEnum.NONE>, { title: string, className: string }> = {
		[SliderTagEnum.NEW]: {
			title: 'Новинка',
			className: styles.new
		},
		[SliderTagEnum.ON_THE_WAY]: {
			title: 'В пути',
			className: styles.onTheWay,
		},
		[SliderTagEnum.POPULAR]: {
			title: 'Популярное',
			className: styles.popular,
		}
	}

	return (
		<AnimatePresence>
			<motion.div
				className={`relative ${styles.slideWrapper}`}
				initial={{width: currentIndex === slideIndex ? "100%" : 0}}
				animate={{width: currentIndex === slideIndex ? "100%" : 0}}
				transition={{duration: 0.8, ease: "easeInOut"}}
			>
				<div className={`absolute flex flex-col items-end justify-center w-full h-full ${styles.contentWrapper}`}>
					{(item.tagType !== SliderTagEnum.NONE || typeof item.price !== 'undefined') && (
						<div className={`absolute flex ${styles.tagsBlock}`}>
							{item.tagType !== SliderTagEnum.NONE && (
								<div
									className={`flex items-center justify-center ${styles.tag} ${sliderTagUI[item.tagType].className}`}>
									{sliderTagUI[item.tagType].title}
								</div>
							)}
							{item.price !== null && (
								<div
									className={`flex montserrat items-center justify-center ${styles.tag} ${styles.popular}`}
									style={{backgroundColor: 'var(--blue-color-1)'}}
								>
									{formatPrice(item.price, 2)}
								</div>
							)}
						</div>
					)}
					<motion.div
						className={classNames(styles.content, {[styles.light]: isLightClass}, {[styles.dark]: !isLightClass})}
						initial={{opacity: 0}}
						animate={{opacity: currentIndex === slideIndex ? 1 : 0}}
						transition={{delay: 0.6, duration: 0.2}}
					>
						<div>
							{item.title &&
                  <motion.h2
                      initial={{opacity: 0}}
                      animate={{opacity: currentIndex === slideIndex ? 1 : 0}}
                      transition={{delay: 0.8, duration: 0.5}}
                  >
										{item.title}
                  </motion.h2>
							}
							{item.text &&
                  <motion.div
                      className={styles.description}
                      initial={{opacity: 0}}
                      animate={{opacity: currentIndex === slideIndex ? 1 : 0}}
                      transition={{delay: 0.9, duration: 0.5}}
                  >
                      <RichText text={item.text}/>
                  </motion.div>
							}
							<motion.div
								initial={{opacity: 0}}
								animate={{opacity: currentIndex === slideIndex ? 1 : 0}}
								transition={{delay: 1, duration: 0.5}}
							>
								<button
									onClick={showContent}
									className={styles.buttonView}
								>
									{item.buttonText}
									<ArrowRightIcon/>
								</button>
							</motion.div>
						</div>
					</motion.div>
				</div>
				<motion.img
					src={`${process.env.NEXT_PUBLIC_CLOUD_URL}/${item.filename}`}
					alt={item.title || "Акция WORK-RC"}
					className={`absolute ${styles.image} ${stylesShared.contentHeight}`}
				/>
			</motion.div>
		</AnimatePresence>
	)
}