/* Public Supabase project settings; the publishable key is safe for browser use
   only when database tables enforce Row Level Security. Never put service_role
   keys in this file. */
'use strict';

(function configureSupabase() {
  const environments = {
    development: {
      url: '',
      publishableKey: '',
    },
    production: {
      url: '',
      publishableKey: '',
    },
  };
  const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  window.ALPHACODEX_SUPABASE_CONFIG = environments[isLocal ? 'development' : 'production'];
})();
