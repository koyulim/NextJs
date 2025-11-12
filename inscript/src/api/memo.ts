import { supabase } from '@/lib/supabase';
import { Memo } from '@/type/memo';

export const memoList = async (): Promise<Memo[]> => {
    try {
        const { data, error } = await supabase.from('memos').select('*').order("upDt");
        return data as Memo[];
    } catch (err) {
        console.error('메모 목록을 가져오는 중 오류 발생:', err);
        throw err;
    }
};
