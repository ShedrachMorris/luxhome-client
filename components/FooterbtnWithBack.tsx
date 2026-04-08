import Image from "next/image";
import { useRouter } from "next/navigation";
export default function Footerbutton() {
        const router = useRouter();
        const handleBack = () => router.back();
    return(
        
        <>
        <hr className="col-span-2 border-t border-[#e0e0dc] mt-10" />
                <div className="grid grid-cols-3 gap-10">
                    <button onClick={handleBack} type="button" className="border-[0.5px] border-[#b0b0aa] rounded-[3px] py-4 px-6 text-sm font-thin text-[#b0b0aa] hover:bg-[#b0b0aa] hover:bg-white hover:border-black hover:text-black transition-colors duration-300 cursor-pointer">
                        <Image src="/backArrow.svg" alt="back arrow" width={30} height={30} className="inline-block mr-2" />
                        BACK 
                    </button>
                    <button type="button" className="border-[0.5px] border-[#b0b0aa] rounded-[3px] py-4 px-6 text-sm font-thin text-[#b0b0aa] hover:bg-[#b0b0aa] hover:bg-white hover:border-black hover:text-black transition-colors duration-300 cursor-pointer">
                        SAVE DRAFT 
                    </button>
                    <button type="submit" className="border-[0.5px] border-[#b0b0aa] rounded-[3px] py-4 px-6 text-sm font-thin text-white bg-black hover:bg-[#b0b0aa] hover:bg-white hover:border-black hover:text-black transition-colors duration-300 cursor-pointer right-0">
                        CONTINUE 
                    
                    </button>
                    
                </div>
        </>
    )
}