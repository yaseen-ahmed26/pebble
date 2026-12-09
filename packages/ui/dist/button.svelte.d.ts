export default Button;
type Button = {
    $on?(type: string, callback: (e: any) => void): () => void;
    $set?(props: Partial<$$ComponentProps>): void;
};
declare const Button: import("svelte").Component<{
    variant?: string;
    size?: string;
    icon?: string;
    href?: string;
    full?: boolean;
    class?: string;
    children: any;
} & Record<string, any>, {}, "">;
type $$ComponentProps = {
    variant?: string;
    size?: string;
    icon?: string;
    href?: string;
    full?: boolean;
    class?: string;
    children: any;
} & Record<string, any>;
