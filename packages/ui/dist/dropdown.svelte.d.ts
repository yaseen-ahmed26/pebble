export default Dropdown;
type Dropdown = {
    $on?(type: string, callback: (e: any) => void): () => void;
    $set?(props: Partial<$$ComponentProps>): void;
};
declare const Dropdown: import("svelte").Component<{
    value?: string;
    label?: string;
    options?: any[];
    placeholder?: string;
    icon?: string;
    error?: string;
    disabled?: boolean;
    class?: string;
} & Record<string, any>, {}, "value">;
type $$ComponentProps = {
    value?: string;
    label?: string;
    options?: any[];
    placeholder?: string;
    icon?: string;
    error?: string;
    disabled?: boolean;
    class?: string;
} & Record<string, any>;
