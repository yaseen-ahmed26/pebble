export function makeHTTPrequest({ method, body, headers, url }: {
    method: any;
    body: any;
    headers: any;
    url: any;
}, retried?: boolean): Promise<any>;
export function getCurrentUser(): Promise<void>;
export function automaticLogin(): Promise<void>;
export function logOut(): Promise<void>;
export namespace user {
    let account: {};
    let notes: never[];
    let success: boolean;
    let loading: boolean;
}
