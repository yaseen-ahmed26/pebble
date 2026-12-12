<script>
// @ts-nocheck

    let {
        title = "",
        description = "",
        meta = "",
        icon = "",
        image = "",
        imageAlt = "",
        href = "",
        variant = "default",
        size = "md",
        selected = false,
        disabled = false,
        chevron = false,
        truncate = false,
        onclick = undefined,
        leading = undefined,
        trailing = undefined,
        children = undefined,
        class: className = "",
        ...rest
    } = $props();

    const variants = {
        default: "rounded-xl border border-neutral-800 bg-neutral-900/60",
        ghost: "rounded-xl border border-transparent",
        bordered: "rounded-xl border border-neutral-700/70",
        glass: "rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-xl",
        purple: "rounded-xl border border-purple-500/20 bg-purple-500/5"
    };

    const hoverStyles = {
        default: "hover:border-neutral-700 hover:bg-neutral-800/70",
        ghost: "hover:bg-neutral-800/60",
        bordered: "hover:border-purple-500/40 hover:bg-neutral-900/60",
        glass: "hover:border-white/20 hover:bg-white/[0.08]",
        purple: "hover:border-purple-500/40 hover:bg-purple-500/10"
    };

    const paddings = {
        sm: "gap-2.5 px-3 py-2.5",
        md: "gap-3 px-4 py-3.5",
        lg: "gap-4 px-4 py-4 sm:px-5"
    };

    const iconSizes = {
        sm: "size-8 text-base",
        md: "size-10 text-xl",
        lg: "size-12 text-2xl"
    };

    const titleSizes = {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg"
    };

    const descriptionSizes = {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-sm sm:text-base"
    };

    let interactive = $derived(Boolean(href || onclick));

    let element = $derived(
        href && !disabled
            ? "a"
            : onclick
                ? "button"
                : "div"
    );
</script>

<div
    class="
        group flex w-full min-w-0 items-center
        transition-all duration-200
        motion-reduce:transition-none
        {variants[variant] ?? variants.default}
        {paddings[size] ?? paddings.md}
        {interactive && !disabled
            ? hoverStyles[variant] ?? hoverStyles.default
            : ''}
        {selected
            ? 'ring-1 ring-purple-400/60 shadow-[0_0_18px_rgba(168,85,247,0.08)]'
            : ''}
        {disabled ? 'opacity-45' : ''}
        {className}
    "
    inert={disabled}
>
    <svelte:element
        this={element}
        href={element === "a" ? href : undefined}
        type={element === "button" ? "button" : undefined}
        disabled={element === "button" ? disabled : undefined}
        aria-current={element === "a" && selected ? "page" : undefined}
        aria-pressed={element === "button" ? selected : undefined}
        onclick={disabled ? undefined : onclick}
        class="
            flex min-w-0 flex-1 items-center gap-3
            rounded-lg text-left
            focus-visible:outline-2 focus-visible:outline-offset-4
            focus-visible:outline-purple-400
            {interactive ? 'min-h-11 cursor-pointer' : ''}
        "
        {...rest}
    >
        {#if leading}
            <span class="shrink-0">
                {@render leading()}
            </span>
        {:else if image}
            <img
                src={image}
                alt={imageAlt}
                loading="lazy"
                class="
                    shrink-0 rounded-xl object-cover
                    {iconSizes[size] ?? iconSizes.md}
                "
            />
        {:else if icon}
            <span
                class="
                    flex shrink-0 items-center justify-center
                    rounded-xl transition-colors duration-200
                    {iconSizes[size] ?? iconSizes.md}
                    {selected || variant === 'primary' || variant === 'gradient'
                        ? 'bg-purple-500/15 text-purple-300'
                        : 'bg-neutral-800/80 text-neutral-400'}
                    {interactive
                        ? 'group-hover:bg-purple-500/15 group-hover:text-purple-300'
                        : ''}
                "
            >
                <ion-icon
                    name={icon}
                    aria-hidden="true"
                ></ion-icon>
            </span>
        {/if}

        <span class="flex min-w-0 flex-1 flex-col gap-0.5">
            {#if title}
                <span
                    class="
                        font-medium
                        {titleSizes[size] ?? titleSizes.md}
                        {selected ? 'text-purple-300' : 'text-neutral-100'}
                        {truncate ? 'truncate' : 'wrap-anywhere'}
                    "
                >
                    {title}
                </span>
            {/if}

            {#if description}
                <span
                    class="
                        text-neutral-400
                        {descriptionSizes[size] ?? descriptionSizes.md}
                        {truncate ? 'truncate' : 'wrap-anywhere'}
                    "
                >
                    {description}
                </span>
            {/if}

            {#if children}
                {@render children()}
            {/if}

            {#if meta}
                <span class="mt-0.5 wrap-anywhere text-xs text-neutral-500">
                    {meta}
                </span>
            {/if}
        </span>

        {#if chevron}
            <ion-icon
                name="chevron-forward-outline"
                aria-hidden="true"
                class="
                    shrink-0 text-lg text-neutral-500
                    transition-all duration-200
                    group-hover:translate-x-0.5
                    group-hover:text-purple-300
                "
            ></ion-icon>
        {/if}
    </svelte:element>

    {#if trailing}
        <div class="flex max-w-[45%] shrink-0 flex-wrap items-center justify-end gap-2">
            {@render trailing()}
        </div>
    {/if}
</div>