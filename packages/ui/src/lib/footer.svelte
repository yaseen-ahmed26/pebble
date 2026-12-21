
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
        class: className = "",
        children = undefined,
        ...rest
    } = $props();
</script>

<footer
    class="
        w-full
        px-4 py-8 sm:px-6
        bg-transparent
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
