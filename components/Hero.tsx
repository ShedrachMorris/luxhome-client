import Image from 'next/image';
export default function Hero() {
    return(
        <div>
            <Image src="/hero.png" alt="Hero Image" width={500} height={100} className="w-full h-auto"/>
        </div>
    )
}