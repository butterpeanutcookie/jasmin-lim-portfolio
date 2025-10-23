
export default {
  basePath: 'https://butterpeanutcookie.github.io/jasmin-lim-portfolio',
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};
