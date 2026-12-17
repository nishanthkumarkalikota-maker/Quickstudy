
import { createClient } from
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://qpbwmvhyqbaeuuzwcobr.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Iql_eDep1R49_Ahb073L-Q_Z0pddfIO';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
