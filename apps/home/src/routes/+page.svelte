<script>
    import { user, pickDescription, appDescriptions } from "pebble-shared";
    import { 
        Background, Card, Button, Row, PageHeader, Stack,
        Divider
    } from "pebble-ui";
</script>

<Background>
    <Stack gap="xl">
        <PageHeader
            title="Pebble Home"
            description="Hello, World!"
        />
        <Card variant="ghost">
            <Row full justify="center" gap="sm">
                <Button
                    href="/login"
                    icon="enter-outline"
                >
                    Login
                </Button>
                <Button
                    href="/register"
                    icon="person-outline"
                >
                    Register
                </Button>
            </Row>
            {#if user.success}
                <Divider
                    text="OR"
                />
                <Button
                    variant="primary"
                    href="/home"
                    icon="arrow-forward-outline"
                >
                    Home
                </Button>
            {/if}
        </Card>
    </Stack>
</Background>