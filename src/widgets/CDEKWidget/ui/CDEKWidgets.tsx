'use client';

import React, {useEffect, useCallback} from 'react';
import {CdekOfficeAddressType, CdekDeliveryEnum, CdekTariffCode, CdekDoorAddressType} from "../model/types";

const CDEK_WIDGET_SRC = "https://cdn.jsdelivr.net/npm/@cdek-it/widget@3";

const getCdekServicePath = () => {
	const configured = process.env.NEXT_PUBLIC_CDEK_PHP_URL || "/service.php";
	if (typeof window === "undefined") return configured;

	try {
		const url = new URL(configured, window.location.origin);
		const isLocal = url.hostname === "localhost" || url.hostname === "127.0.0.1";
		if (!isLocal && url.origin !== window.location.origin) {
			return `${window.location.origin}/service.php`;
		}
	} catch {
		return `${window.location.origin}/service.php`;
	}

	return configured;
};

export interface CDEKWidgetType {
	open: () => void; // Method to open the widget
}

interface CdekWidgetProps {
	goods: {width: number, height: number, length: number, weight: number}[];
	onChoosePointAction: (delivery: CdekDeliveryEnum, rate: CdekTariffCode, address: CdekOfficeAddressType | CdekDoorAddressType) => void;
	onReady?: () => void;
	widget: React.RefObject<CDEKWidgetType | null>;
}

export const CdekWidget: React.FC<CdekWidgetProps> = ({ goods, onChoosePointAction, onReady, widget }) => {
	// Function to log errors
	const logError = (message: string, error: any) => {
		console.error(message, error);
	};

	// Function to initialize the CDEK widget
	const initializeWidget = useCallback(() => {
		if ((window as any).CDEKWidget) {
			try {
				widget.current = new (window as any).CDEKWidget(getWidgetConfig());
			} catch (error) {
				logError('Error initializing CDEK Widget:', error);
			}
		} else {
			logError('CDEK Widget is not available', null);
		}
	}, []);

	// Widget configuration
	const getWidgetConfig = () => ({
		from: {
			country_code: 'RU',
			city: 'Москва',
			postal_code: 105082,
			code: 44,
			address: 'Спартаковская площадь, 10с12',
		},
		apiKey: process.env.NEXT_PUBLIC_YANDEX_MAPS_API_KEY, // API key for Yandex Maps
		canChoose: true, // Ability to choose the pickup point
		servicePath: getCdekServicePath(),
		hideFilters: {
			have_cashless: false, // Control visibility of the "Cashless Payment" filter
			have_cash: false, // Control visibility of the "Cash Payment" filter
			is_dressing_room: false, // Control visibility of the "Dressing Room Available" filter
			type: false, // Display the "Pickup Point Type" filter
		},
		debug: true, // Enable debug information output
		defaultLocation: 'Москва', // Default address
		lang: 'rus', // Widget language
		hideDeliveryOptions: {
			office: false, // Ability to choose delivery to the pickup point
			door: false, // Hide delivery to the door
		},
		goods,
		currency: 'RUB',
		tariffs: {
			office: [136, 234, 291],
			door: [137, 233, 294],
			pickup: [368, 378]
		},
		popup: true, // Open the widget in a modal window

		// Function called after the widget finishes loading
		onReady,
		// Function called after the customer selects a pickup point
		onChoose: onChoosePointAction,
	});

	useEffect(() => {
		let cancelled = false;

		const start = () => {
			if (!cancelled) initializeWidget();
		};

		if ((window as any).CDEKWidget) {
			start();
			return () => {
				cancelled = true;
			};
		}

		let script = document.querySelector<HTMLScriptElement>(`script[src="${CDEK_WIDGET_SRC}"]`);
		if (!script) {
			script = document.createElement("script");
			script.src = CDEK_WIDGET_SRC;
			script.async = true;
			document.body.appendChild(script);
		}

		const onLoad = () => {
			script?.setAttribute("data-loaded", "true");
			start();
		};
		const onError = () => logError("CDEK Widget script failed to load", null);

		script.addEventListener("load", onLoad);
		script.addEventListener("error", onError);
		if (script.getAttribute("data-loaded") === "true") start();

		return () => {
			cancelled = true;
			script?.removeEventListener("load", onLoad);
			script?.removeEventListener("error", onError);
		};
	}, [initializeWidget]);

	return null;
};