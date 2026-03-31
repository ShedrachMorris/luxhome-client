import { create } from "zustand";
import { Property } from "@/types/property";
import { getProperties, searchProperties } from "@/api/property";

interface PropertyState{

properties:Property[];

searchResults:Property[];

count:number;

loading:boolean;

error:string | null;

fetchProperties:()=>Promise<void>;

searchPropertyResults:(keyword:string)=>Promise<void>;

}

export const usePropertyStore = create<PropertyState>((set)=>({

properties:[],

searchResults:[],

count:0,

loading:false,

error:null,

fetchProperties: async()=>{

set({loading:true,error:null});

try{

const response = await getProperties();

set({

properties:response.properties,



loading:false

});

}catch(error:any){

set({

error:error.response?.data?.message || "Failed to fetch properties",

loading:false

});

}

},

searchPropertyResults: async(keyword)=>{

if(keyword.length < 2) return;

set({loading:true,error:null});

try{

const response = await searchProperties(keyword);

set({

searchResults:response.properties,

loading:false

});

}catch{

set({

error:"Search failed",

loading:false

});

}

}

}));