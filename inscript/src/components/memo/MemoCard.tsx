import React from 'react';
import { Memo } from "@/type/memo";
import Image from "next/image";
import { comment, follow } from "@/assset";
import { getRelativeDate } from "@/utill/date";

type MemoCardProps = {
    memo: Memo;
};

const MemoCard: React.FC<MemoCardProps> = ({memo}) => {
    return (
        <div className="h-110 w-120 ml-5 bg-white border-none overflow-hidden flex flex-col text-lg shadow-md">
            <div className="p-8 flex-1">
                <div className="flex items-center space-x-2">
                    <div className="mr-5">{memo.user}</div>
                    <div className="text-gray-500">{getRelativeDate(memo.upDt)}</div>
                </div>
                <div className="pt-4 h-40 overflow-hidden">
                    <div className="text-gray-600">{memo.content}</div>
                </div>
            </div>
            <div className="flex justify-between items-center w-full p-8 mt-auto">
                <div className="flex space-x-4">
                    <div className="flex items-center space-x-1">
                        <Image src={follow} alt="follow" className="w-5 h-5"/>
                        <div>1</div>
                    </div>
                    <div className="flex items-center space-x-1">
                        <Image src={comment} alt="comment" className="w-5 h-5"/>
                        <div>0</div>
                    </div>
                </div>

                <div className="flex flex-col items-end">
                    <div className="text-gray-500">{memo.author}</div>
                    <div className="text-[#911A00]">{memo.title}</div>
                </div>
            </div>
        </div>
    );
};

export default MemoCard;