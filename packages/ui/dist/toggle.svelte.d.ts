export default Toggle;
type Toggle = {
    $on?(type: string, callback: (e: any) => void): () => void;
    $set?(props: Partial<$$ComponentProps>): void;
};
declare const Toggle: import("svelte").Component<{
    checked?: boolean;
    label?: string;
    description?: string;
    icon?: string;
    activeIcon?: string;
    disabled?: boolean;
    class?: string;
} & Record<string, any>, {}, "checked">;
type $$ComponentProps = {
    checked?: boolean;
    label?: string;
    description?: string;
    icon?: string;
    activeIcon?: string;
    disabled?: boolean;
    class?: string;
} & Record<string, any>;
