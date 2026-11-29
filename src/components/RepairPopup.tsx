"use client";

import React, {useEffect, useState} from 'react';
import {createPortal} from "react-dom";
import Button from "@/components/buttons/Button";
import {AnimatePresence, motion} from "framer-motion";
import {useTranslations} from "next-intl";
import stylesRepairPage from "@/styles/pages/Repair.module.css";
import styles from "@/styles/components/Popup.module.css";
import CloseIcon from "@/components/icons/CloseIcon";
import Input from "@/components/Input";
import Textarea from "@/components/Textarea";
import {createRequest} from "@/api/user-request/api";

const RepairPopup = ({ label }: { label?: string }) => {

	const t = useTranslations("RepairPage");
	const buttonLabel = label || t("buttonOpenPopup.title");

	const [isOpen, setIsOpen] = useState(false);

	const [phoneNumber, setPhoneNumber] = useState("");
	const [name, setName] = useState("");
	const [comment, setComment] = useState("");

	const [buttonSendLoading, setButtonSendLoading] = useState(false);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!isOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setIsOpen(false);
		};
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [isOpen]);

	const sendRequest = async () => {
		try {
			setButtonSendLoading(true);

			await createRequest({name, phone: phoneNumber, text: comment});

			setPhoneNumber("");
			setName("");
			setComment("");

			alert(t("repairPopup.successRequest"));
			setIsOpen(false);
		} catch (e: any) {
			alert(e?.response?.data?.message);
		}
		setButtonSendLoading(false);
	}

	const popup = (
			<AnimatePresence>
				{isOpen && (
					<>
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className={styles.popupBackground}
							aria-hidden="true"
							onClick={() => setIsOpen(false)}
						/>
						<motion.div
							initial={{ opacity: 0, x: "-50%", y: "-42%", scale: 0.96 }}
							animate={{ opacity: 1, x: "-50%", y: "-50%", scale: 1 }}
							exit={{ opacity: 0, x: "-50%", y: "-46%", scale: 0.98 }}
							transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
							style={{ top: "50%", left: "50%" }}
							role="dialog"
							aria-modal="true"
							aria-labelledby="repair-popup-title"
							className={`flex flex-col ${styles.popupContent}`}
						>
							<div className={`flex items-center justify-between ${styles.popupHead}`}>
								<h2 id="repair-popup-title">
									{t("repairPopup.title")}
								</h2>
								<Button
									className="p-0"
									onClick={() => setIsOpen(false)}
									title={t("repairPopup.buttonClosePopup.title")}
									aria-label={t("repairPopup.buttonClosePopup.ariaLabel")}
								>
									<CloseIcon />
								</Button>
							</div>
							<Input
								inputAttrs={{
									value: phoneNumber,
									onChange: e => setPhoneNumber(e.target.value),
									placeholder: `${t("repairPopup.phonePlaceholder")}*`,
								}}
							/>
							<Input
								inputAttrs={{
									value: name,
									onChange: e => setName(e.target.value),
									placeholder: `${t("repairPopup.namePlaceholder")}*`,
								}}
							/>
							<Textarea
								value={comment}
								onChange={e => setComment(e.target.value)}
								placeholder={t("repairPopup.commentPlaceholder")}
							/>
							<Button
								style={{ width: "100%" }}
								className={`mt-0 ${stylesRepairPage.popupButton}`}
								title={t("repairPopup.buttonSendRequest.title")}
								aria-label={t("repairPopup.buttonSendRequest.ariaLabel")}
								loading={buttonSendLoading}
								onClick={sendRequest}
							>
								{t("repairPopup.buttonSendRequest.title")}
							</Button>
						</motion.div>
					</>
				)}
			</AnimatePresence>
	);

	return (
		<>
			<Button
				title={buttonLabel}
				aria-label={buttonLabel}
				onClick={() => setIsOpen(true)}
				className={stylesRepairPage.openButton}
			>
				{buttonLabel}
			</Button>
			{mounted && createPortal(popup, document.body)}
		</>
	);
};

export default RepairPopup;