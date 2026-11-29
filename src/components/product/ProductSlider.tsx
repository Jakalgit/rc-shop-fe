"use client";

import React, {useCallback, useEffect, useMemo, useState} from 'react';
import styles from "@/styles/components/Slider.module.css";
import imageStyles from "@/components/product/ProductImage.module.css";
import {ProductImage, ProductImageCover} from "@/components/product/ProductImage";
import {motion, AnimatePresence} from "framer-motion";
import ChevronRightIcon from "@/components/icons/ChevronRightIcon";
import {usePreloadImagesWithCallback} from "@/functions/usePreloadImages";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

interface IProps {
	images: string[];
	imageAlt?: string;
}

const ProductSlider: React.FC<IProps> = ({ images, imageAlt = "Фото товара" }) => {

	const [loadingImages, setLoadingImages] = useState<boolean>(true);
	const [index, setIndex] = useState(0);
	const [isOpenPopup, setIsOpenPopup] = useState(false);

	const count = images.length;

	const updateIndex = (nextIndex: number) => {
		if (count === 0) return;
		setIndex(((nextIndex % count) + count) % count);
	};

	const openImagePopup = () => {
		if (loadingImages || count === 0) return;
		setIsOpenPopup(true);
	};

	const closeImagePopup = () => {
		setIsOpenPopup(false);
	};

	useEffect(() => {
		if (isOpenPopup || count < 2) return;

		const id = window.setInterval(() => {
			setIndex((prev) => (prev + 1) % count);
		}, 10000);

		return () => window.clearInterval(id);
	}, [isOpenPopup, count, index]);

	const imageUrls = useMemo(
		() => images.map((filename) => `${process.env.NEXT_PUBLIC_CLOUD_URL}/${filename}`),
		[images],
	);

	const handleImagesLoaded = useCallback(() => {
		setLoadingImages(false);
	}, []);

	usePreloadImagesWithCallback(imageUrls, handleImagesLoaded);

	const currentSrc = imageUrls[index] ?? "";

	return (
		<>
			<Lightbox
				open={isOpenPopup}
				close={closeImagePopup}
				plugins={[Zoom]}
				zoom={{
					maxZoomPixelRatio: 5,
					zoomInMultiplier: 2,
					doubleTapDelay: 300,
					doubleClickDelay: 300,
					scrollToZoom: true,
				}}
				index={index}
				slides={imageUrls.map((src) => ({src}))}
			/>
			<div className={styles.gallery}>
				<div className={styles.stage}>
					{count > 1 && (
						<button
							type="button"
							className={`${styles.navBtn} ${styles.navPrev}`}
							onClick={() => updateIndex(index - 1)}
							aria-label="Предыдущее фото"
							title="Предыдущее фото"
						>
							<ChevronRightIcon style={{transform: "rotate(180deg)"}}/>
						</button>
					)}
					<div
						className={styles.stageFrame}
						onClick={openImagePopup}
						role={loadingImages ? undefined : "button"}
						tabIndex={loadingImages ? undefined : 0}
						onKeyDown={(event) => {
							if (event.key === "Enter" || event.key === " ") {
								event.preventDefault();
								openImagePopup();
							}
						}}
					>
						{loadingImages && <ProductImageCover />}
						<AnimatePresence initial={false}>
							{!loadingImages && currentSrc && (
								<motion.div
									key={currentSrc}
									className={styles.stageSlide}
									initial={{opacity: 0, y: 24}}
									animate={{opacity: 1, y: 0}}
									exit={{opacity: 0, y: -24}}
									transition={{duration: 0.35}}
								>
									<ProductImage
										src={currentSrc}
										alt={imageAlt}
										fill
										sizes="(max-width: 767px) 80vw, 420px"
										className={styles.containImage}
										frameClassName={imageStyles.stretch}
										style={{objectFit: "contain"}}
									/>
								</motion.div>
							)}
						</AnimatePresence>
					</div>
					{count > 1 && (
						<button
							type="button"
							className={`${styles.navBtn} ${styles.navNext}`}
							onClick={() => updateIndex(index + 1)}
							aria-label="Следующее фото"
							title="Следующее фото"
						>
							<ChevronRightIcon/>
						</button>
					)}
				</div>
				{count > 1 && (
					<div className={styles.thumbs} role="tablist" aria-label="Фотографии товара">
						{images.map((filename, i) => (
							<button
								key={`${filename}-${i}`}
								type="button"
								role="tab"
								aria-selected={i === index}
								aria-label={`${imageAlt}, фото ${i + 1}`}
								className={`${styles.thumb} ${i === index ? styles.thumbActive : ""}`}
								onClick={() => updateIndex(i)}
							>
								<ProductImage
									src={`${process.env.NEXT_PUBLIC_CLOUD_URL}/${filename}`}
									alt=""
									fill
									sizes="80px"
									className={styles.containImage}
									frameClassName={imageStyles.stretch}
									style={{objectFit: "contain"}}
								/>
							</button>
						))}
					</div>
				)}
			</div>
		</>
	)
};

export default ProductSlider;
