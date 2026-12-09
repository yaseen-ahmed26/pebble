<script>
// @ts-nocheck

    let {
        title = "",
        subtitle = "",
        size = "md",
        center = false,
        class: className = "",
        children = undefined
    } = $props();

    const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-2xl",
        full: "max-w-full"
    };
</script>

<div
    class="relative mx-auto w-full rounded-2xl border border-purple-500/25 bg-neutral-900/75 p-6 shadow-[0_0_40px_rgba(168,85,247,0.15)] backdrop-blur-md sm:p-10 {sizes[size] ?? sizes.md} {center ? 'text-center' : ''} {className}"
>
    <div class="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent sm:inset-x-12"></div>

    {#if title}
        <h1 class="bg-gradient-to-br from-white via-purple-100 to-purple-400 bg-clip-text text-center text-3xl font-extrabold tracking-tight text-transparent drop-shadow-[0_0_15px_rgba(168,85,247,0.4)] sm:text-4xl">
            {title}
        </h1>
    {/if}

    {#if subtitle}
        <p class="mt-2 text-center text-sm text-neutral-400">
            {subtitle}
        </p>
    {/if}

    {#if children}
        <div class="{title || subtitle ? 'mt-6 sm:mt-8' : ''} flex flex-col gap-4 sm:gap-5">
            {@render children()}
        </div>
    {/if}
</div>