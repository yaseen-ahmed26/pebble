<script>
    let {
        height = "20rem",
        class: className = "",
        children,
        ...rest
    } = $props();
</script>

<div
    class="scroll-area w-full min-w-0 overflow-y-auto overflow-x-hidden {className}"
    style:height
    {...rest}
>
    {@render children?.()}
</div>

<style>
    .scroll-area {
        scrollbar-width: thin;
        scrollbar-color: #a855f766 transparent;
        scrollbar-gutter: stable;
    }

    .scroll-area::-webkit-scrollbar {
        width: 6px;
    }

    .scroll-area::-webkit-scrollbar-thumb {
        background: #a855f766;
        border-radius: 999px;
    }

    .scroll-area::-webkit-scrollbar-thumb:hover {
        background: #a855f7;
    }
</style>