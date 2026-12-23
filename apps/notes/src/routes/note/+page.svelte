<script>
    import {
        Background, PageHeader, Stack, Header, Card, Input,
        Badge, Container, Modal, Button, Row, Footer, Toggle,
        IconButton, toast
    } from "pebble-ui";
    import {
        user, copyTextToClipboard
    } from "pebble-shared";
    import { page } from "$app/state";
    import { goto } from "$app/navigation";
    import { addNote, updateNote } from "#lib/api.svelte.js";

    const Modes = Object.freeze({
        ADD: "add",
        EDIT: "edit",
        DUPLICATE: "duplicate"
    });

    const nav = [
        { label: "Notes", onclick: (() => {goto("/")}), icon: "document-outline" }
    ];

    let modalOpen = $state(false);

    let searchParams = $derived(page.url.searchParams);
    let pageMode = $derived(searchParams.get("mode") ?? "add");
    let noteID = $derived(Number(searchParams.get("id") ?? -1)); 
    
    let note = $derived(noteID === -1? null : user.notes.find((e) => {
        return e.id === Number(noteID)
    }));

    let noteTitle = $derived(note?.title ?? "");
    let noteBody = $derived(note?.body ?? "");
    let notePinned = $derived(note?.pinned ?? false);
    let noteTags = $derived(note?.tags ?? []);
    let noteLocked = $derived(note?.locked ?? false);

    let tagInput = $derived("");

    async function executeAction(){
        switch(pageMode){
            case Modes.ADD:
            case Modes.DUPLICATE:
                console.log($state.snapshot(notePinned))
                await addNote(noteTitle, noteBody, noteTags, notePinned, noteLocked);
                break
            case Modes.EDIT:
                await updateNote(noteTitle, noteBody, noteTags, notePinned, noteLocked, noteID);
                break;
        };

        if(noteLocked){
            goto("/")
        }else{
            if(pageMode === Modes.ADD){
                goto(`/note?mode=edit&id=${data.id}`);
            };
        };
    };

    function addTag(){
        if(tagInput.trim() === ""){
            return;
        };

        if (!noteTags.includes(tagInput.trim())) {
            noteTags = [...noteTags, tagInput.trim()];
        };

        tagInput = "";
    }

    function removeTag(tag){
        noteTags = noteTags.filter((t) => t !== tag);
    };
</script>

<Background center={false}>
    <Header items={nav}/>
    <Stack gap="xl">
        <PageHeader
            title="Pebble Notes"
            size="md"
        />
        <Container>
            <Card size="full">
                <Stack>
                    <Row wrap={false} gap="xs">
                        <Toggle
                            label="Pinned"
                            icon="pin-outline"
                            bind:checked={notePinned}
                        />
                        <Toggle
                            label="Locked"
                            icon={noteLocked? "lock-closed-outline" : "lock-open-outline"}
                            bind:checked={noteLocked}
                        />
                    </Row>
                    <Input
                        label="Title"
                        placeholder="Something interesting.."
                        icon="text-outline"
                        clearable
                        bind:value={noteTitle}
                    />
                    <Input
                        label="Body"
                        placeholder="The quick brown fox jumps over the lazy dog."
                        icon="text-outline"
                        clearable
                        multiline
                        rows={15}
                        bind:value={noteBody}
                    />
                    <Row gap="sm" justify="center" stackOnMobile={false}>
                        <IconButton
                            icon="copy-outline"
                            onclick={() => {copyTextToClipboard(noteBody)}}
                        />
                        <IconButton
                            icon="backspace-outline"
                            onclick={() => {
                                if(noteTitle === "" && noteBody === ""){
                                    toast.info("Nothing to clear.")
                                }else{
                                    modalOpen = true;
                                };
                            }}
                        />
                        <IconButton
                            icon="checkmark-outline"
                            onclick={() => {executeAction()}}
                        />
                    </Row>

                    <Stack>
                        <Row wrap={false} stackOnMobile={false}>
                            <Input
                                icon="pricetag-outline"
                                placeholder="Add a tag"
                                bind:value={tagInput}
                            />
                            <Button icon="add-outline" onclick={addTag}>
                                Add
                            </Button>
                        </Row>

                        <div class="mt-1 flex flex-wrap gap-2">
                            {#each noteTags as tag}
                                <span class="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/40 bg-purple-500/15 py-1 pr-1.5 pl-2.5 text-xs font-medium text-purple-200">
                                    <span>{tag}</span>
                                    <button
                                        type="button"
                                        aria-label="Remove {tag}"
                                        onclick={() => removeTag(tag)}
                                        class="flex h-5 w-5 items-center justify-center rounded-md text-purple-300 transition-colors hover:bg-purple-500/30 hover:text-white"
                                    >
                                        <ion-icon name="close-outline" class="text-sm"></ion-icon>
                                    </button>
                                </span>
                            {/each}
                        </div>
                    </Stack>
                </Stack>
            </Card>
        </Container>
    </Stack>
    <Footer copyright="© Snowstrix Studios" variant="transparent"/>
</Background>

<Modal
    bind:open={modalOpen}
    title="Clear Note"
    subtitle="Are you sure you want to clear the title and body?"
>
    {#snippet footer()}
        <Button variant="default" onclick={() => modalOpen = false}>
            Cancel
        </Button>
        <Button variant="danger" onclick={() => {
            noteTitle = ""; 
            noteBody = "";
            toast.info("Cleared Note title and body.");

            modalOpen = false;
        }}>
            Clear
        </Button>
    {/snippet}
</Modal>