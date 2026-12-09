<script>
    import Button from "./button.svelte";

    let { items = [], children = undefined } = $props();
</script>

<header class="relative z-20 mb-6 flex w-full flex-wrap items-center justify-end gap-2.5 sm:fixed sm:top-6 sm:right-6 sm:left-6 sm:mb-0 sm:w-auto sm:gap-3">
    {#each items as item}
        <Button
            size="sm"
            variant={item.variant ?? "default"}
            icon={item.icon ?? ""}
            href={item.href ?? ""}
            onclick={item.onclick}
        >
            {item.label}
        </Button>
    {/each}

    {#if children}
        {@render children()}
    {/if}
</header>