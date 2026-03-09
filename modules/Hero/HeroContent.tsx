"use client"
import { Arrowheader } from "@/icon";
import Image from "next/image";
import { FC, useState } from "react";



interface HeroType  {
        title:string,
        description:string,
        images: string[],
}
import heroImage from '@/public/hero-img.png'

const HeroContent:FC<{data:HeroType}> = ({data}) => {
    const [counter, setCounter] = useState("")
    return (
        <>
        <section className="pt-36.25">
            <div className="containers flex items-center justify-between">
                <div>
                    <h2 className="text-[64px] leading-18 font-bold w-158.75">{data.title}</h2>
                    <p className="text-[20px] leading-7.5 w-117 mt-7.5">{data.description}</p>
                    <div className="flex items-center mt-11.25 gap-5.25">
                    <button className="flex items-center gap-2.5 py-3.75 px-6.25 text-[14px] text-white bg-[#2E4FD7]">
                             <span>
                               Book A Meeting
                             </span> 
                            <Arrowheader/>
                    </button>
                    <p className="text-[16px] leading-6.5 w-62.5">
                        Here you can put secondary action statement & CTA
                    </p>
                    </div>
                    <div className="flex gap-7.5 mt-11.25">
                        {data.images.map((item, index) => (<Image key={index} src={item} alt="/" width={104} height={31 }/>))}
                    </div>
                </div>
             <Image src={heroImage} alt="Hero img" width={460} height={548}  />
            </div>
        </section>
        </>
    );
}

export default HeroContent;









