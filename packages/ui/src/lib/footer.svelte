
<script>
    // @ts-nocheck

    import Text from "./text.svelte";
    import Row from "./row.svelte";
    import Stack from "./stack.svelte";
    import Link from "./link.svelte";
    import Divider from "./divider.svelte";
    import Container from "./container.svelte";

    let {
        brand = "",
        description = "",
        links = [],
        copyright = "",
        size = "6xl",
        variant = "default",
        class: className = "",
        children = undefined,
        ...rest
    } = $props();

    const variants = {
        default: "bg-neutral-900/75 border-purple-500/20",
        glass: "bg-white/5 backdrop-blur-xl border-white/10",
        transparent: "bg-transparent border-neutral-800"
    };
</script>

<footer
    class="
        w-full border-t
        px-4 py-8 sm:px-6
        {variants[variant] ?? variants.default}
        {className}
    "
    {...rest}
>
    <Container {size}>
        <Stack gap="lg">
            {#if brand || description || links.length}
                <Row
                    justify="between"
                    align="start"
                    gap="lg"
                    wrap={false}
                >
                    {#if brand || description}
                        <Stack gap="xs" class="min-w-0 max-w-sm">
                            {#if brand}
                                <Text
                                    size="lg"
                                    weight="semibold"
                                    variant="purple"
                                >
                                    {brand}
                                </Text>
                            {/if}

                            {#if description}
                                <Text size="sm" variant="muted">
                                    {description}
                                </Text>
                            {/if}
                        </Stack>
                    {/if}

                    {#if links.length}
                        <nav aria-label="Footer navigation">
                            <Row
                                gap="md"
                                wrap
                                stackOnMobile={false}
                            >
                                {#each links as link}
                                    <Link
                                        href={link.href}
                                        external={link.external ?? false}
                                        icon={link.icon ?? ""}
                                        variant="muted"
                                        size="sm"
                                    >
                                        {link.label}
                                    </Link>
                                {/each}
                            </Row>
                        </nav>
                    {/if}
                </Row>
            {/if}

            {#if children}
                {@render children()}
            {/if}

            {#if copyright}
                <Divider spacing="none" />

                <Text
                    size="xs"
                    variant="muted"
                    align="center"
                >
                    {copyright}
                </Text>
            {/if}
        </Stack>
    </Container>
</footer>
