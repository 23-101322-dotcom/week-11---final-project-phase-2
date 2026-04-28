import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://uakababtilebegltefoz.supabase.co';
const supabaseKey = 'sb_publishable_JN46YGn_NDHyTQ0wylZbSQ_UNFSSMmV';

export const supabase = createClient(supabaseUrl, supabaseKey);