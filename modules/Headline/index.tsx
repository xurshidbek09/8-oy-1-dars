import { Arrowheader } from "@/icon";
import { getRequest } from "@/services";


const Headline = async () => {
    const data:{id:string,title:string, desc:string}[] = await getRequest("/headline-data")
   
    
    return (<>
        <section>
            <div className="containers flex items-center justify-between  pt-32.75! pb-38!">
                <div className="flex flex-col gap-12.5">
                {data.map(item => (
                    <div key={item.id} className="flex items-center">
                        <div>
                            <p className="text-[#191919] text-[20px] font-bold mb-1.75">{item.title}</p>
                            <p className="text-[#1E1E1E] text-[16px] w-82.5!">{item.desc}</p>
                        </div>
                    </div>
                ))}
                </div>
                <div>
                    <h2 className="text-[#191919] text-[52px] font-bold w-135">Headline of Modern and Digital Lending Platform Seconds</h2>
                    <p className="text-[#1E1E1E] text-[16px] w-82.5! mt-4 mb-7">Nowadays, it isn’t uncommon to see lenders rapidly adopting a digital lending strategy</p>
                     <button className="flex items-center gap-2.5 py-3.75 px-6.25 text-[14px] text-white bg-[#2E4FD7]">
                             <span>
                               Book A Meeting
                             </span> 
                            <Arrowheader/>
                    </button>
                </div>
            </div>
        </section>
    
    </>);
}

export default Headline;