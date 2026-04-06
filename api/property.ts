

import api from "./axios";
import { ApiResponse, Property } from "@/types/property";

export const getProperties = async():Promise<ApiResponse> => {
    const {data} = await api.get("/properties/all-properties");
    return data;

};

export const getPropertyById = async(id:string):Promise<Property> => {
    const {data} = await api.get(`/properties/${id}`);
    return data.property;

};
