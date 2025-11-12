import { supabase } from '@/lib/supabase';

export const bannerImageUrl = async (fileName: string): Promise<string> => {
    try {
        const { data} = supabase.storage.from('banners').getPublicUrl(fileName);
        return data.publicUrl;
    } catch (err) {
        console.error('이미지 URL 가져오는 중 오류 발생:', err);
        throw err;
    }
};