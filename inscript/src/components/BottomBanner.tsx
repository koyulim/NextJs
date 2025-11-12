import React, { useEffect, useState } from 'react';
import { bannerImageUrl } from "@/api/storege";

const BottomBanner = () => {
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    useEffect(() => {
        const fetchBannerImage = async () => {
            try {
                const url = await bannerImageUrl('banner.png');
                setImageUrl(url);
            } catch (err) {
                console.error('이미지를 가져오는 중 오류 발생:', err);
            }
        };

        fetchBannerImage();
    }, []);

    return (
        <div className="relative">
            <div className="relative overflow-hidden flex items-center justify-between px-5 py-20 bg-gradient-to-b from-[#F8F1EA] to-white">
                <div className="flex flex-col justify-center flex-1 items-start ml-20">
                    <div className="text-[3em] font-bold text-left text-[#911A00]">지금 신청할 수 있는 프로그램</div>
                    <div className="text-[1.5em] mt-2 text-left">인스크립트 프로그램에 참여하세요</div>
                </div>
                <div className="text-[#F4E4D6] text-[6em] font-semibold mr-15 mb-10">Programme</div>
            </div>

            {imageUrl && (
                <img
                    src={imageUrl}
                    alt="BottomBanner"
                    className="absolute left-1/2 -translate-x-1/2 -mt-15 h-200 w-400 object-cover"
                />
            )}

            <div className="h-230"></div>
        </div>
    );
};

export default BottomBanner;