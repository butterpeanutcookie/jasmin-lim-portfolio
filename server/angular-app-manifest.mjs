
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://butterpeanutcookie.github.io/jasmin-lim-portfolio/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/jasmin-lim-portfolio"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 559, hash: 'd40560a52d08ff09f7243db8eb2b81b506ac9fa21865de06d596061f72ab572c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1072, hash: '516b0096d9d3cdd75d002f49d48813280f8912cd5bd6fdade0ca92a72a49264b', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 20912, hash: '6a5374f64dc3c2be7673c97cfc9e7b80e7643dfe7c249f1f9e138010cde7750d', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
