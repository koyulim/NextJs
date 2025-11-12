import React, { useEffect, useState, useMemo } from 'react';
import { Memo } from "@/type/memo";
import MemoCard from "@/components/memo/MemoCard";
import { memoList } from "@/api/memo";

type MemoListProps = {
    search: string;
};

const MemoList: React.FC<MemoListProps> = ({ search }) => {
    const [memos, setMemos] = useState<Memo[]>([]);

    const fetchMemos = async () => {
        try {
            const data= await memoList();
            setMemos(data);
        } catch (err) {
            console.error('메모 목록을 가져오는 중 오류 발생:', err);
        }
    };

    useEffect(() => {
        fetchMemos();
    }, []);

    const filteredMemos = useMemo(() => {
        if (!search) {
            return memos;
        }
        const lowerCase = search.toLowerCase();

        return memos.filter(memo =>
            memo.title.toLowerCase().includes(lowerCase) ||
            memo.content.toLowerCase().includes(lowerCase) ||
            memo.author.toLowerCase().includes(lowerCase)
        );
    }, [memos, search]);

    if (filteredMemos.length === 0) {
        return (
            <div className="text-center py-10 text-gray-500">
                {search ? (
                    <p>"{search}"에 해당하는 메모를 찾을 수 없습니다.</p>
                ) : (
                    <p>아직 작성된 메모가 없습니다. 첫 메모를 작성해 보세요!</p>
                )}
            </div>
        );
    }

    return (
        <div className="relative">
            <div className="relative overflow-hidden bg-[#911A00] flex items-center justify-between px-5 py-30">
                <div className="text-white flex flex-col justify-center flex-1 items-start ml-20">
                    <div className="text-[3em] font-bold text-left">지금 뜨는 메모</div>
                    <div className="text-[2em] mt-2 text-left">다른 유저가 남기고 간 메모를 발견해보세요</div>
                </div>
                <div className="text-orange-100/20 text-[6em] font-semibold mr-20 mb-10">Memo</div>
            </div>
            <div className="overflow-hidden relative w-full -mt-15 z-10">
                <div className="flex min-w-max animate-slide">
                    {filteredMemos.map((memo, index) => (
                        <MemoCard key={index} memo={memo} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MemoList;