import { Arrowheader } from "@/icon";
import { getRequest } from "@/services";
import Image from "next/image";
import Link from "next/link";

const Header = async () => {
    const data:{id:string,content:string,path:string}[] = await getRequest("/header-data")
    return (
        <>
            <header>
                <div className="containers flex items-center justify-between pt-5.25!">
                    <div className="flex items-center gap-13.25  ">
                    <Link href={"/"}>
                    <Image src={"logo.svg"} alt="Site log" width={168} height={38}/>
                    </Link>
                    <nav className="flex gap-7.75">
                        {data.map(item => <Link key={item.id} href={item.path}>{item.content}</Link>)}
                    </nav>
                    </div>
                    <button className="flex items-center gap-2.5 py-1.25 px-4 text-[14px] text-white bg-[#2E4FD7]">
                       <span>
                        Book A Meeting
                        </span> 
                    <Arrowheader/>
                    </button>
                </div>
            </header>
        </>
    );
}

export default Header;