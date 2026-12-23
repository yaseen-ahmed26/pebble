<script>
    import {
        Background, Stack, PageHeader, Input, Container, Card,
        Text, Badge, Grid, Timestamp, Row, IconButton, Modal,
        Multiselect, Button, Header, Footer, ScrollArea,

        toast

    } from "pebble-ui";
    import {
        appDescriptions, pickDescription, user, copyTextToClipboard
    } from "pebble-shared";
    import { goto } from "$app/navigation";
    import { deleteNote, updateNote } from "#lib/api.svelte.js";

    const nav = [
        { label: "Add", onclick: (() => {goto("/note?mode=add")}), icon: "add-outline" }
    ];

    let viewModalOpen = $state(false);
    let noteToView = $state(null);

    let modalOpen = $state(false);
    let noteToDelete = $state(null);

    let searchQuery = $state("");

    let visibleNotes = $derived(user.notes.filter((e) => {
        return e.title.toLowerCase().includes(searchQuery.toLowerCase());
    }).sort((a, b) => {return Number(a.pinned) - Number(b.pinned)}).reverse());

    async function unlockNote(note){
        await updateNote(
            note.title, note.body, note.tags,
            note.pinned, false, note.id
        );

        toast.success("Unlocked Note!");
    };
</script>

<Background center={false}>
    <Header items={nav} />

    <Stack gap="lg">
        <PageHeader
            title="Pebble Notes"
            description={pickDescription(appDescriptions.notes)}
            size="md"
        />
        <Container size="sm">
            <Input
                bind:value={searchQuery}
                placeholder="Search Notes"
                icon="search-outline"
            />
        </Container>
        <Container size="3xl">
            <Grid gap="sm">
                {#each visibleNotes as note}
                    <Card>
                        <Stack gap="xs">
                            <Text 
                                text={note.title}
                                variant="purple"
                                align="center"
                                size="lg"
                                truncate
                            />
                            <Text 
                                text={note.body}
                                variant="purple"
                                align="center"
                                truncate
                            />
                        </Stack>
                        <Stack gap="sm">
                            <Row justify="center" stackOnMobile={false}>
                                <Timestamp 
                                    date={note.created_at}
                                    format="datetime"
                                    prefix="Created: "
                                    size="xs"
                                />
                            </Row>
                            <Row wrap={false} justify="center" gap="xs" stackOnMobile={false}>
                                {#if note.locked}
                                    <IconButton
                                        icon="lock-open-outline"
                                        size="sm"
                                        variant="purple"
                                        onclick={() => {unlockNote(note);}}
                                    />
                                {:else}
                                    <IconButton
                                        icon="pencil-outline"
                                        size="sm"
                                        onclick={() => {goto(`/note?mode=edit&id=${note.id}`)}}
                                    />
                                {/if}
                                <IconButton
                                    icon="information-outline"
                                    size="sm"
                                    onclick={() => {viewModalOpen = true; noteToView = note;}}
                                />
                                <IconButton
                                    icon="copy-outline"
                                    size="sm"
                                    onclick={() => {copyTextToClipboard(note.body)}}
                                />
                                <IconButton
                                    icon="documents-outline"
                                    size="sm"
                                    onclick={() => {goto(`/note?mode=duplicate&id=${note.id}`)}}
                                />
                                <IconButton
                                    icon="trash-outline"
                                    size="sm"
                                    variant="danger"
                                    onclick={() => {modalOpen = true; noteToDelete = note;}}
                                />
                            </Row>
                            <Row gap="sm" justify="center" stackOnMobile={false}>
                                {#if note.locked}
                                    <Badge
                                        icon="lock-closed-outline"
                                        variant="error"
                                        pill
                                        size="sm"
                                    />
                                {/if}
                                {#if note.pinned}
                                    <Badge
                                        icon="pin-outline"
                                        variant="success"
                                        pill
                                        size="sm"
                                    />
                                {/if}
                                {#each note.tags as tag}
                                    <Badge
                                        text={tag}
                                        size="sm"
                                    />
                                {/each}
                            </Row>
                        </Stack>
                    </Card>
                {/each}
            </Grid>
        </Container>
    </Stack>
    {#if user.notes.length > 0}
        <Footer copyright="© Snowstrix Studios" variant="transparent"/>
    {/if}
</Background>

<Modal
    bind:open={modalOpen}
    title="Delete Note"
    subtitle="Are you sure you want to delete this Note?"
>
    {#snippet footer()}
        <Button variant="default" onclick={() => modalOpen = false}>
            Cancel
        </Button>
        <Button variant="danger" onclick={() => {
            modalOpen = false;
            deleteNote(noteToDelete);
            noteToDelete = null;
        }}>
            Delete
        </Button>
    {/snippet}
</Modal>

<Modal
    bind:open={viewModalOpen}
    title="View Note"
>
    <Card>
        <Text text={noteToView.title}/>
        <ScrollArea>
            <Text
                text={noteToView.body}
            />
        </ScrollArea>
        <Timestamp date={noteToView.updated_at} format="datetime" prefix="Updated: "/>
    </Card>

    {#snippet footer()}
        <Button variant="primary" onclick={() => {
            viewModalOpen = false;
            noteToView = null;
        }}>
            Close
        </Button>
    {/snippet}
</Modal>