<script>
// @ts-nocheck

    import { slide } from "svelte/transition";
    import { cubicOut } from "svelte/easing";
    import { prefersReducedMotion } from "svelte/motion";

    let {
        title = "",
        description = "",
        icon = "",
        count = undefined,
        open = $bindable(false),
        variant = "default",
        size = "md",
        disabled = false,
        divider = true,
        onchange = undefined,
        class: className = "",
        children = undefined,
        ...rest
    } = $props();

    const id = $props.id();

    const variants = {
        default: "rounded-xl border border-neutral-800 bg-neutral-900/60",
        bordered: "rounded-xl border border-neutral-700/70",
        glass: "rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-xl",
        purple: "rounded-xl border border-purple-500/25 bg-purple-500/5",
        minimal: "border-b border-neutral-800"
    };

    const activeStyles = {
        default: "border-neutral-700",
        bordered: "border-purple-500/40",
        glass: "border-white/20",
        purple: "border-purple-500/50",
        minimal: "border-purple-500/40"
    };

    const paddings = {
        sm: "px-3 py-3",
        md: "px-4 py-4",
        lg: "px-4 py-5 sm:px-6"
    };

    const contentPaddings = {
        sm: "px-3 pb-3",
        md: "px-4 pb-4",
        lg: "px-4 pb-5 sm:px-6"
    };

    const titleSizes = {
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg"
    };

    function toggle() {
        if (disabled) return;

        open = !open;
        onchange?.(open);
    }
</script>

<div
    class="
        w-full min-w-0 overflow-hidden
        transition-colors duration-200
        motion-reduce:transition-none
        {variants[variant] ?? variants.default}
        {open ? activeStyles[variant] ?? activeStyles.default : ''}
        {disabled ? 'opacity-50' : ''}
        {className}
    "
    {...rest}
>
    <button
        type="button"
        id="{id}-trigger"
        aria-expanded={open}
        aria-controls="{id}-content"
        {disabled}
        onclick={toggle}
        class="
            flex min-h-11 w-full cursor-pointer items-center
            justify-between gap-3 text-left
            transition-colors duration-200
            hover:bg-white/3
            focus-visible:outline-2 focus-visible:-outline-offset-2
            focus-visible:outline-purple-400
            disabled:cursor-not-allowed
            motion-reduce:transition-none
            {paddings[size] ?? paddings.md}
        "
    >
        <span class="flex min-w-0 items-center gap-3">
            {#if icon}
                <span
                    class="
                        flex size-9 shrink-0 items-center justify-center
                        rounded-lg text-lg transition-colors duration-200
                        {open
                            ? 'bg-purple-500/15 text-purple-300'
                            : 'bg-neutral-800/70 text-neutral-400'}
                    "
                >
                    <ion-icon
                        name={icon}
                        aria-hidden="true"
                    ></ion-icon>
                </span>
            {/if}

            <span class="flex min-w-0 flex-col gap-0.5">
                <span
                    class="
                        wrap-anywhere font-medium
                        {titleSizes[size] ?? titleSizes.md}
                        {open ? 'text-purple-200' : 'text-neutral-200'}
                    "
                >
                    {title}
                </span>

                {#if description}
                    <span class="wrap-anywhere text-sm text-neutral-400">
                        {description}
                    </span>
                {/if}
            </span>
        </span>

        <span class="flex shrink-0 items-center gap-3">
            {#if count !== undefined}
                <span
                    class="
                        rounded-full px-2 py-0.5 text-xs font-medium
                        {open
                            ? 'bg-purple-500/15 text-purple-300'
                            : 'bg-neutral-800 text-neutral-400'}
                    "
                >
                    {count}
                </span>
            {/if}

            <ion-icon
                name="chevron-down-outline"
                aria-hidden="true"
                class="
                    text-lg transition-transform duration-300
                    motion-reduce:transition-none
                    {open
                        ? 'rotate-180 text-purple-300'
                        : 'text-neutral-500'}
                "
            ></ion-icon>
        </span>
    </button>

    <div
        id="{id}-content"
        aria-labelledby="{id}-trigger"
        inert={!open}
    >
        {#if open}
            <div
                transition:slide={{
                    duration: prefersReducedMotion.current ? 0 : 250,
                    easing: cubicOut
                }}
            >
                <div class="{contentPaddings[size] ?? contentPaddings.md}">
                    {#if divider}
                        <div class="mb-4 h-px bg-white/[0.07]"></div>
                    {/if}

                    {#if children}
                        {@render children()}
                    {/if}
                </div>
            </div>
        {/if}
    </div>
</div>