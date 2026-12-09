<script>
    import { goto } from "$app/navigation";
    import { user, makeHTTPrequest } from "pebble-shared";
    import { Background, Header, Title, Button, Input, toast } from "pebble-ui";
    import { getNotes } from "../../lib/api.svelte";

    const nav = [
        {label: "Home", href: "/home", icon: "grid-outline"},
        {label: "Options", href: "/", icon: "home-outline"}
    ];

    let searchQuery = $state("");

    let filterMode = $state("all");
    let currentFolder = $state("");
    let collapsedFolders = $state({});

    let normalizedNotes = $derived(
        (user.notes ?? []).map((note) => {
            let clean = (note.folder_path ?? "").trim().replace(/^\/+/, "");
            if (clean && !clean.endsWith("/")) clean += "/";
            return { ...note, _folder: clean };
        })
    );

    let folderTree = $derived.by(() => {
        const pathSet = new Set();
        const exactCounts = new Map();

        for (const note of normalizedNotes) {
            exactCounts.set(note._folder, (exactCounts.get(note._folder) ?? 0) + 1);

            if (note._folder) {
                const parts = note._folder.split("/").filter(Boolean);
                let acc = "";
                for (const part of parts) {
                    acc += `${part}/`;
                    pathSet.add(acc);
                }
            }
        }

        const sortedPaths = Array.from(pathSet).sort((a, b) => a.localeCompare(b));

        return sortedPaths.map((path) => {
            const parts = path.split("/").filter(Boolean);
            const hasChildren = sortedPaths.some((other) => other !== path && other.startsWith(path));
            return {
                path,
                name: parts[parts.length - 1],
                depth: parts.length - 1,
                count: exactCounts.get(path) ?? 0,
                hasChildren
            };
        });
    });

    let visibleFolders = $derived(
        folderTree.filter((folder) => {
            const parts = folder.path.split("/").filter(Boolean);
            let ancestor = "";
            for (let i = 0; i < parts.length - 1; i++) {
                ancestor += `${parts[i]}/`;
                if (collapsedFolders[ancestor]) return false;
            }
            return true;
        })
    );

    let rootCount = $derived(
        normalizedNotes.filter((note) => note._folder === "").length
    );

    let pinnedCount = $derived(
        normalizedNotes.filter((note) => Boolean(note.pinned)).length
    );

    let visibleNotes = $derived(
        normalizedNotes
            .filter((note) => {
                if (filterMode === "pinned" && !note.pinned) return false;
                if (filterMode === "folder" && note._folder !== currentFolder) return false;

                const q = searchQuery.trim().toLowerCase();
                if (!q) return true;

                return (
                    note.title?.toLowerCase().includes(q)                );
            })
            .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
    );

    function selectAll() {
        filterMode = "all";
    }

    function selectPinned() {
        filterMode = "pinned";
    }

    function selectFolder(path) {
        filterMode = "folder";
        currentFolder = path;
    }

    function toggleCollapse(event, path) {
        event.stopPropagation();

        collapsedFolders[path] = !collapsedFolders[path];
    }

    async function deleteNote(note){
        try{
            const data = await makeHTTPrequest({
                method: "DELETE", body: {}, headers: {},
                url: `notes/${note.id}`
            });

            user.notes.splice(user.notes.indexOf(note), 1);

            toast.success("Successfully deleted note!");
        }catch(error){
            console.log(error)
            toast.error(`Failed to delete note: ${error}`);
        };
    };

    function duplicateNote(note){
        toast.info(`Set '${note.title}' as the note template.`)
        goto(`/add?id=${note.id}&mode=add`);
    };
</script>

<Background center={false}>
    <Header items={nav} />

    <div class="mx-auto w-full max-w-6xl flex-1">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
                <Title align="left" class="text-3xl sm:text-5xl">Notes</Title>
                <p class="mt-1.5 text-sm text-neutral-400">
                    {#if filterMode === "all"}
                        Showing all notes
                    {:else if filterMode === "pinned"}
                        Showing pinned notes
                    {:else if currentFolder}
                        Folder: {currentFolder}
                    {:else}
                        Folder: None
                    {/if}
                </p>
            </div>

            <p class="text-xs tracking-wider text-neutral-400 uppercase sm:text-sm">
                {visibleNotes.length} {visibleNotes.length === 1 ? "note" : "notes"}
            </p>
        </div>

        <div class="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-start">
            <aside class="w-full shrink-0 rounded-2xl border border-purple-500/25 bg-neutral-900/75 p-4 backdrop-blur-md lg:sticky lg:top-24 lg:w-64">
                <div class="border-b border-purple-500/15 pb-3">
                    <span class="text-xs font-bold tracking-widest text-purple-300 uppercase">
                        Folders
                    </span>
                </div>

                <nav aria-label="Folders" class="mt-3 flex flex-col gap-1">
                    <button
                        type="button"
                        onclick={selectAll}
                        class="flex min-h-10 w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-all duration-200 {filterMode === 'all'
                            ? 'border border-purple-400/50 bg-purple-600/25 font-semibold text-white'
                            : 'border border-transparent text-purple-200 hover:bg-neutral-800/70 hover:text-white'}"
                    >
                        <span class="flex items-center gap-2 truncate">
                            <ion-icon name="layers-outline" class="shrink-0 text-base text-purple-400"></ion-icon>
                            <span class="truncate">All Notes</span>
                        </span>
                        <span class="shrink-0 rounded-md bg-neutral-950/80 px-2 py-0.5 text-xs text-purple-300">
                            {normalizedNotes.length}
                        </span>
                    </button>

                    <button
                        type="button"
                        onclick={selectPinned}
                        class="flex min-h-10 w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-all duration-200 {filterMode === 'pinned'
                            ? 'border border-purple-400/50 bg-purple-600/25 font-semibold text-white'
                            : 'border border-transparent text-purple-200 hover:bg-neutral-800/70 hover:text-white'}"
                    >
                        <span class="flex items-center gap-2 truncate">
                            <ion-icon name="pin-outline" class="shrink-0 text-base text-purple-400"></ion-icon>
                            <span class="truncate">Pinned</span>
                        </span>
                        <span class="shrink-0 rounded-md bg-neutral-950/80 px-2 py-0.5 text-xs text-purple-300">
                            {pinnedCount}
                        </span>
                    </button>

                    <button
                        type="button"
                        onclick={() => selectFolder("")}
                        class="flex min-h-10 w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition-all duration-200 {filterMode === 'folder' && currentFolder === ''
                            ? 'border border-purple-400/50 bg-purple-600/25 font-semibold text-white'
                            : 'border border-transparent text-purple-200 hover:bg-neutral-800/70 hover:text-white'}"
                    >
                        <span class="flex items-center gap-2 truncate">
                            <ion-icon name="document-outline" class="shrink-0 text-base text-purple-400"></ion-icon>
                            <span class="truncate">No Folder</span>
                        </span>
                        <span class="shrink-0 rounded-md bg-neutral-950/80 px-2 py-0.5 text-xs text-purple-300">
                            {rootCount}
                        </span>
                    </button>

                    {#if visibleFolders.length > 0}
                        <div class="my-1 h-px bg-purple-500/15"></div>

                        {#each visibleFolders as folder (folder.path)}
                            <div
                                style="padding-left: {0.5 + folder.depth * 0.9}rem"
                                class="flex min-h-10 w-full items-center justify-between gap-1 rounded-xl pr-3 py-1 text-sm transition-all duration-200 {filterMode === 'folder' && currentFolder === folder.path
                                    ? 'border border-purple-400/50 bg-purple-600/25 font-semibold text-white'
                                    : 'border border-transparent text-purple-200 hover:bg-neutral-800/70 hover:text-white'}"
                            >
                                {#if folder.hasChildren}
                                    <button
                                        type="button"
                                        aria-label={collapsedFolders[folder.path] ? `Expand ${folder.name}` : `Collapse ${folder.name}`}
                                        onclick={(e) => toggleCollapse(e, folder.path)}
                                        class="flex h-7 w-6 shrink-0 items-center justify-center rounded-lg text-purple-300 transition-colors hover:bg-purple-500/20 hover:text-white"
                                    >
                                        <ion-icon
                                            name={collapsedFolders[folder.path] ? "chevron-forward-outline" : "chevron-down-outline"}
                                            class="text-xs"
                                        ></ion-icon>
                                    </button>
                                {:else}
                                    <span class="inline-block w-6 shrink-0"></span>
                                {/if}

                                <button
                                    type="button"
                                    onclick={() => selectFolder(folder.path)}
                                    class="flex min-h-8 min-w-0 flex-1 items-center gap-2 text-left"
                                >
                                    <ion-icon
                                        name={filterMode === 'folder' && currentFolder === folder.path ? "folder-open" : "folder-outline"}
                                        class="shrink-0 text-base text-purple-400"
                                    ></ion-icon>
                                    <span class="truncate">{folder.name}</span>
                                </button>

                                <span class="shrink-0 rounded-md bg-neutral-950/80 px-2 py-0.5 text-xs text-purple-300">
                                    {folder.count}
                                </span>
                            </div>
                        {/each}
                    {/if}
                </nav>
            </aside>

            <div class="min-w-0 flex-1">
                <div class="mb-4">
                    <Input
                        icon="search-outline"
                        placeholder="Search Notes"
                        clearable
                        bind:value={searchQuery}
                    />
                </div>

                {#if visibleNotes.length > 0}
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {#each visibleNotes as note (note.id)}
                            <article class="relative flex flex-col justify-between rounded-2xl border bg-neutral-900/75 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 {note.pinned
                                ? 'border-purple-400/50 shadow-[0_0_30px_rgba(168,85,247,0.2)] hover:shadow-[0_0_35px_rgba(168,85,247,0.35)]'
                                : 'border-purple-500/20 shadow-[0_0_25px_rgba(168,85,247,0.08)] hover:border-purple-400/40 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]'}">
                                {#if note.pinned}
                                    <div class="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent"></div>
                                {/if}

                                <div>
                                    <div class="flex items-start justify-between gap-3">
                                        <h2 class="line-clamp-1 text-lg font-bold text-white">
                                            {note.title || "Untitled"}
                                        </h2>

                                        <span
                                            title={note.pinned ? "Pinned" : "Not pinned"}
                                            class="inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-0.5 text-xs font-medium {note.pinned
                                                ? 'border-purple-400/40 bg-purple-500/20 text-purple-200'
                                                : 'border-neutral-800 bg-neutral-950/60 text-neutral-500'}"
                                        >
                                            <ion-icon name={note.pinned ? "pin" : "pin-outline"} class="text-xs"></ion-icon>
                                            <span>{note.pinned ? "Pinned" : ""}</span>
                                        </span>
                                    </div>

                                    <p class="mt-2.5 line-clamp-3 break-words text-sm leading-relaxed whitespace-pre-line text-neutral-300">
                                        {note.body}
                                    </p>
                                </div>

                                <div class="mt-5 border-t border-purple-500/15 pt-4">
                                    <div class="flex flex-col gap-1 text-[11px] text-neutral-400">
                                        {#if note._folder}
                                            <span class="inline-flex items-center gap-1 text-purple-300/80">
                                                <ion-icon name="folder-outline" class="text-xs"></ion-icon>
                                                <span class="truncate">{note._folder}</span>
                                            </span>
                                        {/if}
                                        <span>Created: {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(note.created_at))}</span>
                                        <span>Updated: {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(note.updated_at))}</span>
                                    </div>

                                    <div class="mt-3.5 grid grid-cols-2 gap-2.5">
                                        <Button
                                            size="sm"
                                            variant="primary"
                                            icon="create-outline"
                                            onclick={() => goto(`/add?id=${note.id}&mode=edit`)}
                                        >
                                            Select
                                        </Button>

                                        <Button
                                            size="sm"
                                            icon="copy-outline"
                                            onclick={() => duplicateNote(note)}
                                        >
                                            Duplicate
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="danger"
                                            icon="trash-outline"
                                            onclick={() => deleteNote(note)}
                                        >
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            </article>
                        {/each}
                    </div>
                {:else}
                    <div class="rounded-2xl border border-purple-500/20 bg-neutral-900/60 p-8 text-center backdrop-blur-md">
                        <ion-icon name="document-text-outline" class="text-4xl text-purple-400/70"></ion-icon>
                        <p class="mt-3 text-base font-semibold text-purple-100">
                            {filterMode === "pinned" ? "No pinned notes yet" : "No notes in this folder"}
                        </p>
                        <p class="mt-1 text-sm text-neutral-400">
                            {filterMode === "pinned"
                                ? "Pin a note for it to show up at the top."
                                : "Select another folder or view."}
                        </p>
                    </div>
                {/if}
            </div>
        </div>
    </div>

    <div class="h-4 sm:hidden" aria-hidden="true"></div>
</Background>