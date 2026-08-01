import {createClient} from "@/lib/supabase/client";

export default async function getStatus() {
    const supabase = createClient();

    const {data} = await supabase.from('avaliablity').select('*').eq('id', 1);
    return data;
}