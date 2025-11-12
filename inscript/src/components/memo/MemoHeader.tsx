import { diamond } from "@/assset";
import Image from "next/image";

const MemoHeader = () => {
    return (
        <div className="overflow-hidden relative bg-[#911A00] py-7">
            <div className="flex whitespace-nowrap text-[#DA8248] text-4xl justify-center">
                {[...Array(3)].map((_, i) => (
                    <span key={i} className="flex items-center mr-6">
                    <Image src={diamond} alt="diamond" className="mx-6 w-7 h-7"/>
                    <span>A home for words and scripts. Spoken & Written, Together</span>
                    </span>
                ))}
            </div>
        </div>
    )
}

export default MemoHeader;