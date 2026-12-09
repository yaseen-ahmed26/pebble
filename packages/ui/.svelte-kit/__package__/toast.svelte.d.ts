export namespace toast {
    export const list: any[];
    export function show(msg: any, duration: any): void;
    export function success(msg: any, duration: any): void;
    export function error(msg: any, duration: any): void;
    export function info(msg: any, duration: any): void;
    export { dismiss };
}
declare function dismiss(id: any): void;
export {};
