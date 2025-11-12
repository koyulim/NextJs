'use client';

import React, { useState } from 'react';
import TopBanner from '@/components/TopBanner';
import Header from "@/components/Header";
import MemoHeader from "@/components/memo/MemoHeader";
import MemoSearch from "@/components/memo/MemoSearch";
import MemoList from "@/components/memo/MemoList";
import BottomBanner from "@/components/BottomBanner";

export default function Home() {
    const [search, setSearch] = useState('');

    return (
        <main>
            {/*1. 상단 헤더*/}
            <Header />

            {/* 2. 상단 배너 */}
            <TopBanner />

            {/*3. 메모 헤더*/}
            <MemoHeader />

            {/*4. 메모 검색*/}
            <MemoSearch onSearch={setSearch} />

            {/*5. 메모 목록*/}
            <MemoList search={search} />

            {/*6. 하단 배너*/}
            <BottomBanner />
        </main>
    );
}