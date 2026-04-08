export default function Footerbutton() {
    return(
        <>
        <hr className="col-span-2 border-t border-[#e0e0dc] mt-10" />
                <div className="grid grid-cols-2 gap-10">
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