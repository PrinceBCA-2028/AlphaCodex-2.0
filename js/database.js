/* AlphaCodex database boundary
 *
 * This static GitHub Pages build does not provide server-side authentication
 * or a database-backed user system. The legacy local database and demo
 * credentials have been intentionally removed.
 */
'use strict';

window.AlphaDB = {
  async init() {
    throw new Error('Database integration is not configured.');
  },
};
