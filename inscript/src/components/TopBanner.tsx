import Image from "next/image";
import { Banner, left, right } from "@/assset";
import React from "react";

const TopBanner = () => {
    return(
        <div className="relative w-full min-h-230 flex flex-col justify-end items-center p-8 overflow-hidden">
            <Image src={Banner} alt="Banner" fill priority className="object-cover"/>
            <div className="relative z-10 text-white text-center">
                <div className="mb-6">
                    <h1 className="text-[5.5em] font-extrabold mb-5 font-serif italic tracking-wider leading-tight">
                        Playscripts, Playwrights - and Us
                    </h1>
                    <p className="text-[2em] mx-auto text-opacity-50 text-white/60">
                        Archiving playscripts, shaping a new theatre community
                    </p>
                </div>
                <div className="flex items-center justify-center">
                    <button className="flex items-center justify-center p-2 transition">
                        <Image src={left} alt="left" className="w-10 h-10 filter"/>
                    </button>
                    <div className="items-center mx-2 text-[2em]">
                        <span >1</span>
                        <span className="text-red-500 mx-1 ">/</span>
                        <span className="text-red-500">3</span>
                    </div>
                    <button className="flex items-center justify-center p-2 transition">
                        <Image src={right} alt="right" className="w-10 h-10 filter"/>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default TopBanner;