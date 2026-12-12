<script>
// @ts-nocheck

    import Text from "./text.svelte";
    import Row from "./row.svelte";
    import Stack from "./stack.svelte";
    import Divider from "./divider.svelte";

    let {
        title = "",
        description = "",
        icon = "",
        variant = "default",
        size = "md",
        gap = "md",
        align = "left",
        divider = false,
        class: className = "",
        children = undefined,
        actions = undefined,
        footer = undefined,
        ...rest
    } = $props();

    const variants = {
        default: "",
        bordered: "rounded-2xl border border-neutral-800",
        filled: "rounded-2xl bg-neutral-900/70",
        glass: "rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl",
        purple: "rounded-2xl border border-purple-500/20 bg-purple-500/5",
        gradient: "rounded-2xl border border-purple-500/20 bg-linear-to-br from-purple-500/10 via-neutral-900/60 to-neutral-950/40",
        danger: "rounded-2xl border border-red-500/20 bg-red-500/5",
        success: "rounded-2xl border border-emerald-500/20 bg-emerald-500/5",
        warning: "rounded-2xl border border-amber-500/20 bg-amber-500/5"
    };

    const paddings = {
        sm: "p-3 sm:p-4",
        md: "p-4 sm:p-6",
        lg: "p-5 sm:p-8"
    };

    const titleSizes = {
        sm: "text-base",
        md: "text-lg sm:text-xl",
        lg: "text-xl sm:text-2xl"
    };

    const titleColours = {
        primary: "text-purple-300",
        gradient: "text-purple-200",
        danger: "text-red-400",
        success: "text-emerald-400",
        warning: "text-amber-400"
    };

    const iconColours = {
        primary: "bg-purple-500/15 text-purple-300",
        gradient: "bg-purple-500/15 text-purple-300",
        danger: "bg-red-500/15 text-red-400",
        success: "bg-emerald-500/15 text-emerald-400",
        warning: "bg-amber-500/15 text-amber-400"
    };

    let hasHeader = $derived(
        Boolean(title || description || icon || actions)
    );
</script>

<section
    class="
        w-full min-w-0
        {variants[variant] ?? variants.default}
        {variant !== 'default' ? paddings[size] ?? paddings.md : ''}
        {className}
    "
    {...rest}
>
    <Stack {gap}>
        {#if hasHeader}
            <Row
                justify={align === "center" ? "center" : "between"}
                gap="md"
                full
            >
                {#if title || description || icon}
                    <div
                        class="
                            flex min-w-0 gap-3
                            {align === 'center'
                                ? 'w-full flex-col items-center text-center'
                                : 'items-start'}
                        "
                    >
                        {#if icon}
                            <div
                                class="
                                    flex size-10 shrink-0 items-center justify-center
                                    rounded-xl text-xl
                                    {iconColours[variant] ?? 'bg-neutral-800 text-neutral-300'}
                                "
                            >
                                <ion-icon name={icon} aria-hidden="true"></ion-icon>
                            </div>
                        {/if}

                        <div class="min-w-0 space-y-1">
                            {#if title}
                                <h2
                                    class="
                                        wrap-anywhere font-semibold tracking-tight
                                        {titleSizes[size] ?? titleSizes.md}
                                        {titleColours[variant] ?? 'text-white'}
                                    "
                                >
                                    {title}
                                </h2>
                            {/if}

                            {#if description}
                                <Text
                                    variant="muted"
                                    size="sm"
                                    {align}
                                >
                                    {description}
                                </Text>
                            {/if}
                        </div>
                    </div>
                {/if}

                {#if actions}
                    <div class="flex max-w-full flex-wrap items-center gap-2 {align === 'center' ? 'justify-center' : ''}">
                        {@render actions()}
                    </div>
                {/if}
            </Row>

            {#if divider}
                <Divider spacing="none" />
            {/if}
        {/if}

        {#if children}
            {@render children()}
        {/if}

        {#if footer}
            <Divider spacing="none" />

            {@render footer()}
        {/if}
    </Stack>
</section>