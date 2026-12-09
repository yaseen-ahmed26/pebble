export default Header;
type Header = {
    $on?(type: string, callback: (e: any) => void): () => void;
    $set?(props: Partial<$$ComponentProps>): void;
};
declare const Header: import("svelte").Component<{
    items?: any[];
    children?: any;
}, {}, "">;
type $$ComponentProps = {
    items?: any[];
    children?: any;
};
