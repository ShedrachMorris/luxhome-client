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

export const searchProperties = async(keyword:string):Promise<ApiResponse> => {

const {data} = await api.get("/properties/search",{
params:{keyword}
});

return data;

};

export const autocompleteProperties = async(keyword:string) => {

const {data} = await api.get("/properties/autocomplete/query",{
params:{keyword}
});

return data;

};