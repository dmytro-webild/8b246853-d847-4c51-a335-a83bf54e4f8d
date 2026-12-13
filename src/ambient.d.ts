/* eslint-disable @typescript-eslint/no-explicit-any */
declare module "matter-js" {
  const matter: any;
  export default matter;
}

declare namespace Matter {
  type Body = any;
  type Engine = any;
  type Constraint = any;
  type Composite = any;
}

declare module "maplibre-gl" {
  const maplibre: any;
  export const Map: any;
  export const Marker: any;
  export const setWorkerUrl: any;
  export type Map = any;
  export type StyleSpecification = any;
  export default maplibre;
}
