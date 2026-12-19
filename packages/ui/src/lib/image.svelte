<script>
    // @ts-nocheck

    import Text from "./text.svelte";
    import Row from "./row.svelte";
    import Badge from "./badge.svelte";

    let {
        src,
        alt = "",
        label = "",
        badge = "",
        badgeIcon = "",
        size = "full",
        align = "cemter",
        class: className = "",
        ...rest
    } = $props();

    const sizes = {
        xs: "w-1/6",
        sm: "w-1/4",
        md: "w-1/3",
        lg: "w-1/2",
        xl: "w-3/4",
        full: "w-full"
    };

    const alignments = {
        left: "mr-auto",
        center: "mx-auto",
        right: "ml-auto"
    };
</script>

<div
    class="
        relative min-w-0 shrink-0
        overflow-hidden rounded-xl
        {sizes[size] ?? sizes.full}
        {alignments[align] ?? alignments.center}
        {className}
    "
    {...rest}
>
    <img {src} {alt} class="block w-full h-auto" />

    {#if label || badge}
        <div
            class="
                pointer-events-none absolute
                inset-x-0 bottom-0 h-1/2
                bg-linear-to-t from-black/80 to-transparent
            "
        ></div>

        <Row
            justify="between"
            align="end"
            gap="sm"
            stackOnMobile={false}
            wrap={false}
            class="absolute inset-x-3 bottom-3"
        >
            {#if badge}
                <Badge icon={badgeIcon} class="shrink-0">
                    {badge}
                </Badge>
            {/if}

            {#if label}
                <Text
                    as="span"
                    size="sm"
                    weight="semibold"
                    align="right"
                    truncate
                    class="ml-auto"
                >
                    {label}
                </Text>
            {/if}
        </Row>
    {/if}
</div>