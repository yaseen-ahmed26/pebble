export default Modal;
type Modal = {
    $on?(type: string, callback: (e: any) => void): () => void;
    $set?(props: Partial<$$ComponentProps>): void;
};
declare const Modal: import("svelte").Component<{
    open?: boolean;
    title?: string;
    subtitle?: string;
    size?: string;
    closeOnBackdrop?: boolean;
    children?: any;
    footer?: any;
}, {}, "open">;
type $$ComponentProps = {
    open?: boolean;
    title?: string;
    subtitle?: string;
    size?: string;
    closeOnBackdrop?: boolean;
    children?: any;
    footer?: any;
};
