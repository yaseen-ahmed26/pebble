export default Background;
type Background = {
    $on?(type: string, callback: (e: any) => void): () => void;
    $set?(props: Partial<$$ComponentProps>): void;
};
declare const Background: import("svelte").Component<{
    center?: boolean;
    class?: string;
    children?: any;
}, {}, "">;
type $$ComponentProps = {
    center?: boolean;
    class?: string;
    children?: any;
};
