export default Card;
type Card = {
    $on?(type: string, callback: (e: any) => void): () => void;
    $set?(props: Partial<$$ComponentProps>): void;
};
declare const Card: import("svelte").Component<{
    title?: string;
    subtitle?: string;
    size?: string;
    center?: boolean;
    class?: string;
    children?: any;
}, {}, "">;
type $$ComponentProps = {
    title?: string;
    subtitle?: string;
    size?: string;
    center?: boolean;
    class?: string;
    children?: any;
};
