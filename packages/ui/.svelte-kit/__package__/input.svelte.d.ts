export default Input;
type Input = {
    $on?(type: string, callback: (e: any) => void): () => void;
    $set?(props: Partial<$$ComponentProps>): void;
};
declare const Input: import("svelte").Component<{
    value?: string;
    label?: string;
    type?: string;
    icon?: string;
    placeholder?: string;
    variant?: string;
    multiline?: boolean;
    rows?: number;
    clearable?: boolean;
    error?: string;
    class?: string;
} & Record<string, any>, {}, "value">;
type $$ComponentProps = {
    value?: string;
    label?: string;
    type?: string;
    icon?: string;
    placeholder?: string;
    variant?: string;
    multiline?: boolean;
    rows?: number;
    clearable?: boolean;
    error?: string;
    class?: string;
} & Record<string, any>;
