import React from 'react';
import {alert, arrow, logo, mail, profile} from "../assset";
import Image from 'next/image';

const Header = () => {
    return (
        <header className="bg-white">
            <div className="mx-auto flex items-center justify-between p-7">
                <div className="flex items-center ml-5">
                    <Image src={logo} alt="logo" className="h-15 w-auto object-contain"/>
                </div>
                <nav className="flex items-center gap-6 text-lg font-bold text-gray-500">
                    {['희곡 DB', '작가 DB', '멤버십', '프로그램', '커뮤니티', '인스크립트', '문의'].map((item, index) => (
                        <a key={index} href="#" className="flex items-center transition">
                            {item}
                            {['프로그램', '커뮤니티'].includes(item) && (<Image src={arrow} alt="arrow" className="ml-1 w-4 h-4 transform transition-transform group-hover:rotate-180 opacity-70"/>)}
                        </a>))}
                </nav>
                <div className="flex items-center gap-4 mr-7 ml-40">
                    {[alert, mail, profile].map((icon, idx) => (<Image key={idx} src={icon} alt="icon" className="w-7 h-7 cursor-pointer opacity-80 transition hover:opacity-100"/>))}
                </div>
            </div>
        </header>
    )
}

export default Header;