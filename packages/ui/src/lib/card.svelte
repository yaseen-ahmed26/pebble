<script>
// @ts-nocheck

    let {
        title = "",
        subtitle = "",
        variant = "default",
        size = "md",
        titleSize = "lg",
        center = false,
        class: className = "",
        children = undefined
    } = $props();

    const variants = {
        default: {
            box: "border-purple-500/25 bg-neutral-900/75 shadow-[0_0_40px_rgba(168,85,247,0.15)] backdrop-blur-md",
            line: "via-purple-400",
            title: "from-white via-purple-100 to-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]"
        },
        outline: {
            box: "border-purple-400/50 bg-transparent shadow-none",
            line: "via-purple-400/70",
            title: "from-white via-purple-100 to-purple-300"
        },
        danger: {
            box: "border-red-500/40 bg-red-950/35 shadow-[0_0_40px_rgba(239,68,68,0.15)] backdrop-blur-md",
            line: "via-red-400",
            title: "from-white via-red-100 to-red-400 drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]"
        },
        ghost: {
            box: "border-purple-500/15 bg-neutral-950/40 shadow-none",
            line: "via-purple-500/40",
            title: "from-white via-purple-100 to-purple-300"
        }
    };

    const sizes = {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-2xl",
        full: "max-w-full"
    };

    const titleSizes = {
        sm: "text-lg sm:text-xl",
        md: "text-xl sm:text-2xl",
        lg: "text-3xl sm:text-4xl"
    };

    let activeVariant = $derived(variants[variant] ?? variants.default);
</script>

<div
    class="relative mx-auto w-full rounded-2xl border p-6 sm:p-10 {activeVariant.box} {sizes[size] ?? sizes.md} {center ? 'text-center' : ''} {className}"
>
    <div class="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent {activeVariant.line} to-transparent sm:inset-x-12"></div>

    {#if title}
        <h1 class="bg-gradient-to-br {activeVariant.title} bg-clip-text text-center font-extrabold tracking-tight text-transparent {titleSizes[titleSize] ?? titleSizes.lg}">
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