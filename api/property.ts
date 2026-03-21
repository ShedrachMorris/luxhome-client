import api from "./axios";
import { ApiResponse } from "@/types/property";

export const getProperties = async():Promise<ApiResponse> => {

const response = await api.get("/properties/all-properties");

return response.data;

};