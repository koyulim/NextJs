import React, { useState } from 'react';
import Image from "next/image";
import { search, book } from "@/assset";

type SearchBarProps = {
    onSearch: (search: string) => void;
};

const MemoSearch: React.FC<SearchBarProps> = ({ onSearch }) => {
    const [inputValue, setInputValue] = useState("");

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const handleOnClick = () => {
        onSearch(inputValue);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleOnClick();
    };

    return (
        <div className="max-w-7xl mx-auto py-25 px-4 text-center">
            <Image src={book} alt="book" className="w-40 h-40 mx-auto mb-3 filter"/>

            <div className="mb-5">
                <h2 className="text-[2.5em] font-bold text-[#911A00] mb-6">
                    오늘 찾아볼 희곡은 무엇인가요?
                </h2>

                <div className="relative w-full">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        placeholder="#로맨스 #고전주의 #신화 #비극"
                        className="w-200 p-7 pr-14 text-[1.1em] font-semibold text-[#B28B7A] placeholder-[#B28B7A] border-b-2 border-[#911A00] outline-none"
                    />
                    <button
                        onClick={handleOnClick}
                        aria-label="검색"
                        className="absolute right-60 top-1/2 -translate-y-1/2"
                    >
                        <Image src={search} alt="search" className="w-10 h-10"/>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default MemoSearch;