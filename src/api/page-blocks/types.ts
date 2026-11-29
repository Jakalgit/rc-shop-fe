
export enum PageEnum {
	DELIVERY_AND_PAYMENTS = "DELIVERY_AND_PAYMENTS",
	REPAIR = "REPAIR",
}

export type PageBlockResponse = {
	id: number;
	title: string;
	description: string;
	pageType: PageEnum;
}