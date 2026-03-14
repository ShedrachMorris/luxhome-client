import Pagination from "@/components/Pagination";
import PropertyGrid from "@/components/PropertyGrid";
import SearchBar from "@/components/SearchBar";
import FilterSidebar from "@/components/FilterSideBar";


export default function Discover() {
  return ( 
    <div>
        <SearchBar/>

<main className="flex gap-6">

   <FilterSidebar/>

   <PropertyGrid/>

</main>

<Pagination/>
    </div>
       
    
  )}