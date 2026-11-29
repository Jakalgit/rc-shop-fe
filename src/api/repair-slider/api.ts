import {$host} from "@/api";
import {RepairSlideResponse} from "@/api/repair-slider/types";

export const getRepairSlides = async (): Promise<RepairSlideResponse[]> => {
	const {data} = await $host.get("/repair-slider");
	return data;
};
