export default Title;
type Title = {
    $on?(type: string, callback: (e: any) => void): () => void;
    $set?(props: Partial<$$ComponentProps>): void;
};
declare const Title: import("svelte").Component<{
    text?: string;
    size?: string;
    align?: string;
    class?: string;
    children?: any;
}, {}, "">;
type $$ComponentProps = {
    text?: string;
    size?: string;
    align?: string;
    class?: string;
    children?: any;
};
