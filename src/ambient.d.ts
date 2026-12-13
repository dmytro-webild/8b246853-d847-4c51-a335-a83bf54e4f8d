/* eslint-disable @typescript-eslint/no-explicit-any */
declare namespace Matter {
  type Body = any;
  type Constraint = any;
}

declare module "matter-js" {
  const content: any;
  export default content;
  export const Engine: any;
  export const Render: any;
  export const Runner: any;
  export const Bodies: any;
  export const Composite: any;
  export const Mouse: any;
  export const MouseConstraint: any;
  export const World: any;
  export const Body: any;
  export const Constraint: any;
  export const Sleeping: any;
  export type Body = any;
  export type Constraint = any;
}

declare module "maplibre-gl" {
  const content: any;
  export default content;
  export type StyleSpecification = any;
  export type MapLibreMap = any;
  export type Map = any;
  export const setWorkerUrl: any;
  export const Marker: any;
  export const Map: any;
}
