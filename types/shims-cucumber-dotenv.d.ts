declare module 'dotenv' {
  function config(options?: any): void;
  const dotenv: { config: typeof config };
  export default dotenv;
}

declare module '@cucumber/cucumber' {
  export function setWorldConstructor(world: any): void;
  export function Before(fn: any): void;
  export function After(fn: any): void;
  export const Status: any;
  export function Given(...args: any[]): any;
  export function Then(...args: any[]): any;
  export function When(...args: any[]): any;
}
