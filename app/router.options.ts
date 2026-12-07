import type { RouterConfig } from '@nuxt/schema'

/** Hash URLs (/#/dashboard) so the generated SPA works on any static host. Remove if your host rewrites to index.html. */
export default <RouterConfig>{
  hashMode: true,
}
