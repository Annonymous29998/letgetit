const { createClient } = require('@supabase/supabase-js');

let client = null;

function isSupabaseConfigured() {
    const url = process.env.SUPABASE_URL || '';
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
    const placeholders = ['your-service-role-key', 'paste-your-service-role-key'];

    if (!url || !serviceKey) {
        return false;
    }

    if (placeholders.some(function (text) { return serviceKey.includes(text); })) {
        return false;
    }

    return true;
}

function getSupabase() {
    if (!isSupabaseConfigured()) {
        throw new Error('Supabase is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.');
    }

    if (!client) {
        client = createClient(
            process.env.SUPABASE_URL,
            process.env.SUPABASE_SERVICE_ROLE_KEY,
            {
                auth: {
                    autoRefreshToken: false,
                    persistSession: false
                }
            }
        );
    }

    return client;
}

module.exports = {
    getSupabase,
    isSupabaseConfigured
};
