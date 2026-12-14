import { supabase } from '../../config/supabase.js'; 

export const HealthService = {
    async checkDatabase(){
        const { error } = await supabase.from('movies').select('id').limit(1);

        if (error){
            throw new Error(`Supabase check failed: ${error.message}`)
        }

        return { status: 'connected' }

    },
};