<script lang="ts">
    import type { Snippet } from "svelte";

    interface Props {
        style?: keyof typeof styles;
        center?: boolean;
        class?: string;
        children?: Snippet;
    }

    let {
        style = "purple",
        center = true,
        class: className = "",
        children = undefined
    }: Props = $props();

    const styles = {
        purple: {
            glow: "bg-purple-700/65",
            gridH: "bg-[linear-gradient(to_bottom,#a855f71a_1px,transparent_1px)]",
            gridV: "bg-[linear-gradient(to_right,#a855f71a_1px,transparent_1px)]"
        },
        blue: {
            glow: "bg-blue-700/65",
            gridH: "bg-[linear-gradient(to_bottom,#3b82f61a_1px,transparent_1px)]",
            gridV: "bg-[linear-gradient(to_right,#3b82f61a_1px,transparent_1px)]"
        }
    };
</script>

<section 
    class="relative bg-neutral-950 min-h-dvh text-white px-8 py-8 flex flex-col items-center {center? "justify-center" : "justify-start"} {className}"
>
    <div class="pointer-events-none absolute z-10 w-64 h-64 {(styles[style] ?? styles.purple).glow} rounded-full blur-[110px] top-1/2 -translate-x-1/2 left-1/2 -translate-y-1/2"></div>
    <div class="pointer-events-none absolute inset-0 {(styles[style] ?? styles.purple).gridV} bg-size-[36px_36px] mask-[radial-gradient(ellipse_50%_50%_at_center,black_20%,transparent_100%)]"></div>
    <div class="pointer-events-none absolute inset-0 {(styles[style] ?? styles.purple).gridH} bg-size-[36px_36px] mask-[radial-gradient(ellipse_50%_50%_at_center,black_20%,transparent_100%)]"></div>

    <div class="relative z-20 w-full">
        {#if children}
            {@render children()}
        {/if}
    </div>
</section>