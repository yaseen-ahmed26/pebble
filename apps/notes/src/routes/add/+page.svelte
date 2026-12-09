<script>
    import { page } from "$app/state";
    import { untrack } from "svelte";
    import { Background, Header, Card, Input, Toggle, Button, toast } from "pebble-ui";
    import { user, makeHTTPrequest } from "pebble-shared";
    import { getNotes } from "#lib/api.svelte.js";
  import { goto } from "$app/navigation";

    const templates = {
        1: {
            title: "Project Pebble",
            body: "This is a Pebble.",
            folder_path: "A/B/"
        },
        2: {
            title: "Hello World",
            body: "Bye World.",
            pinned: true
        }
    };

    const nav = [
        {label: "Notes", href: "/select", icon: "document-text-outline"},
        {label: "Home", href: "/", icon: "home-outline"}
    ];

    let searchParams = $derived(page.url.searchParams);

    let note = $derived(setNote());
    let mode = $derived(searchParams.get("mode"));

    let newTitle = $derived(note !== undefined? note.title : "");
    let newBody = $derived(note !== undefined? note.body : "");
    let newPinned = $derived(note !== undefined? note.pinned : false);
    let newFolderPath = $derived(note !== undefined? note.folder_path : "");
    let newTags = $derived(note !== undefined? note.tags : []);
    let tagInput = $state("");

    async function createNote(){
        let requestBody = {
            title: newTitle || null,
            body: newBody || null,
            pinned: newPinned,
            tags: newTags,
            folder_path: newFolderPath || null
        };

        try{
            if(mode === "add"){
                const data = await makeHTTPrequest({
                    method: "POST", body: requestBody,
                    headers: {"Content-Type": "application/json"},
                    url: `notes/`
                });

                toast.success("Successfully created note!")

                goto(`/add?id=${data.id}&mode=edit`);
            }else if(mode === "edit"){
                const data = await makeHTTPrequest({
                    method: "PATCH", body: requestBody,
                    headers: {"Content-Type": "application/json"},
                    url: `notes/${note.id}`
                });

                let index = user.notes.indexOf(note);
                user.notes[index] = data

                setNote();

                toast.success("Successfully updated note!")
            };

            await getNotes();
        }catch(error){
            toast.error(`Failed to perform action '${mode}': ${error}`)
        };
    };

    function setTemplate(index){
        let template = templates[index];

        newTitle = template?.title ?? "";
        newBody = template?.body ?? "";
        newPinned = template?.pinned ?? false,
        newFolderPath = template?.folder_path ?? ""
    };

    function addTag(){
        if (!newTags.includes(tagInput.trim())) {
            newTags = [...newTags, tagInput.trim()];
        };

        tagInput = "";
    }

    function removeTag(tag){
        newTags = newTags.filter((t) => t !== tag);
    };

    function setNote(){
        if(!searchParams.get("id")) return undefined;

        return user.notes.find((e) => 
            String(e.id) === searchParams.get("id")
        );
    };
</script>

<Background class="sm:pt-24 sm:pb-12">
    <Header items={nav} />

    <Card title={mode === "add"? "New Note" : "Edit Note"} subtitle={mode === "add"? "Write a new note." : "Update existing note."} size="lg">
        <div>
            <span class="block text-xs font-bold tracking-widest text-purple-300/80 uppercase">
                Templates
            </span>
            <div class="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                {#each Object.entries(templates) as [id, tpl]}
                    <button
                        type="button"
                        onclick={() => setTemplate(Number(id))}
                        class="group flex flex-col items-start rounded-xl border border-purple-500/25 bg-neutral-950/75 p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-purple-400/60 hover:bg-neutral-950 hover:shadow-[0_0_20px_rgba(168,85,247,0.25)] active:scale-[0.99]"
                    >
                        <div class="flex w-full items-center justify-between gap-2">
                            <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-300 group-hover:text-white">
                                <ion-icon name="sparkles-outline" class="text-sm text-purple-400"></ion-icon>
                                <span>Template {id}</span>
                            </span>
                            {#if tpl.pinned}
                                <span class="inline-flex items-center gap-1 rounded-md border border-purple-400/35 bg-purple-500/15 px-1.5 py-0.5 text-[10px] font-medium text-purple-200">
                                    <ion-icon name="pin" class="text-[10px]"></ion-icon>
                                    <span>Pinned</span>
                                </span>
                            {/if}
                        </div>
                        <p class="mt-1.5 truncate text-sm font-bold text-white">{tpl.title}</p>
                        <p class="mt-0.5 truncate text-xs text-neutral-400">{tpl.body}</p>
                        <p class="mt-0.5 truncate text-xs text-neutral-400">Folder: {tpl?.folder_path ?? "None"}</p>
                    </button>
                {/each}
            </div>
        </div>

        <Input
            label="Title"
            icon="text-outline"
            placeholder="Note Title"
            bind:value={newTitle}
        />

        <Input
            label="Body"
            multiline
            rows={5}
            placeholder="Note Body"
            bind:value={newBody}
        />

        <Input
            label="Folder"
            icon="folder-outline"
            placeholder="Folder Path (e.g. A/B/)"
            clearable
            bind:value={newFolderPath}
        />

        <div class="flex flex-col gap-2 text-sm font-medium text-purple-200">
            <span>Tags</span>
            <div class="flex gap-2">
                <Input
                    icon="pricetag-outline"
                    placeholder="Add a tag"
                    bind:value={tagInput}
                />
                <Button icon="add-outline" onclick={addTag} class="shrink-0">
                    Add
                </Button>
            </div>

            {#if newTags.length > 0}
                <div class="mt-1 flex flex-wrap gap-2">
                    {#each newTags as tag (tag)}
                        <span class="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/40 bg-purple-500/15 py-1 pr-1.5 pl-2.5 text-xs font-medium text-purple-200">
                            <span>#{tag}</span>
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
            {/if}
        </div>

        <Toggle
            label="Pin Note"
            icon="pin-outline"
            activeIcon="pin"
            bind:checked={newPinned}
        />

        <Button
            variant="primary"
            icon="checkmark-circle-outline"
            full
            onclick={createNote}
            class="mt-1"
        >
            Save
        </Button>
    </Card>
</Background>