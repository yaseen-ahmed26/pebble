<script>
    import { getCaptures, addCapture, deleteCapture } from "#lib/api.svelte.js";
    import { makeHTTPrequest, user, appDescriptions, pickDescription } from "pebble-shared";
    import { 
        Background, Button, Title, Card, Input, Timestamp, Text,
        toast, Modal, Stack, Row, PageHeader, Container
    } from "pebble-ui";

    let captureInput = $state("");
    let deleteModalOpen = $state(false);
    let captureToDelete = $state(null);

    async function copyText(capture){
        try{
            await navigator.clipboard.writeText(capture.body);
            toast.info("Copied to clipboard!")
        }catch(error){
            toast.error(`Failed to copy text: ${error}`)
        };
    }; 
</script>

<Background center={false}>
    <Stack gap="xl">
        <PageHeader
            title="Pebble Capture"
            description={pickDescription(appDescriptions.capture)}
        />
        <Container size="md">
            <Stack gap="sm">
                <Input
                    bind:value={captureInput}
                    icon="pencil-outline"
                    placeholder="Capture thoughts..."
                    clearable={true}
                />
                <Row justify="center" full={true} gap="sm">
                    <Button icon="build-outline" onclick={() => {}}>
                        Application
                    </Button>
                    <Button icon="add-outline" onclick={async () => {await addCapture(captureInput); captureInput = "";}}>
                        Add Capture
                    </Button>
                </Row>
            </Stack>
        </Container>
        <Container>
            {#each user.captures as capture, i}
                <Card center={true} size="md" variant="ghost">
                    <Stack align="center">
                        <Text text={capture.body} align="center"/>
                        <Timestamp 
                            size="xs" 
                            format="full" 
                            icon="time-outline" 
                            date={capture.created_at} 
                        />
                    </Stack>

                    <Row full={false} justify="center">
                        <Button 
                            size="sm" 
                            variant="ghost" 
                            icon="copy-outline"
                            onclick={() => copyText(capture)}
                        >
                            Copy
                        </Button>
                        <Button 
                            size="sm" 
                            variant="danger" 
                            icon="trash-outline"
                            onclick={() => {captureToDelete = capture; deleteModalOpen = true;}}
                        >
                            Delete
                        </Button>
                    </Row>
                </Card>
            {/each}
        </Container>
    </Stack>
</Background>

<Modal
    bind:open={deleteModalOpen}
    title="Delete Capture?"
    subtitle="This cannot be undone."
    size="md"
>
    {#snippet footer()}
        <Button variant="ghost" onclick={() => (deleteModalOpen = false)}>
            Cancel
        </Button>
        <Button variant="danger" onclick={async () => {deleteCapture(captureToDelete); deleteModalOpen = false;}}>
            Delete
        </Button>
    {/snippet}
</Modal>