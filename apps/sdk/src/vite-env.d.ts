/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

declare module '*.module.less' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
