<script>
    import { getCaptures } from "#lib/api.svelte.js";
    import { makeHTTPrequest, user } from "pebble-shared";
    import { Background, Button, Title, Card, Input, toast, Modal } from "pebble-ui";

    const descriptions = [
        "Make a capture.",
        "Project Pebble",
        "Keep the capture short, or what's the point?"
    ];

    let captureInput = $state("");
    let deleteModalOpen = $state(false);
    let captureToDelete = $state(null);

    let randomElement = descriptions[Math.floor(Math.random() * descriptions.length)];
    let description = $state(randomElement);

    async function createCapture(){
        if(captureInput === ""){
            toast.info("Capture cannot be empty")
            return;
        };

        try{
            const data = await makeHTTPrequest({
                method: "POST", body: {body: captureInput}, 
                headers: {"Content-Type": "application/json"}, url: "captures/"
            });

            user.captures.unshift(data);

            captureInput = "";
            toast.success("Created capture!");
        }catch(error){
            toast.error(`Failed to make capture: ${error}`);
        };
    };

    async function deleteCapture(){
        try{
            const data = await makeHTTPrequest({
                method: "DELETE", body: {}, 
                headers: {}, url: `captures/${captureToDelete.id}`
            });

            user.captures.splice(user.captures.indexOf(captureToDelete), 1);

            toast.info("Deleted capture");
        }catch(error){
            toast.error(`Failed to delete capture: ${error}`);
        }finally{
            captureToDelete = null;
            deleteModalOpen = false;
        }
    };

    async function copyText(capture){
        try{
            await navigator.clipboard.writeText(capture.body);
            toast.info("Copied to clipboard!")
        }catch(error){
            toast.error(`Failed to copy text: ${error}`)
        };
    }; 

    function openDeleteModal(capture){
        captureToDelete = capture;
        deleteModalOpen = true;
    };
</script>

<Background center={false}>
    <div class="text-center" >
        <Title text="Pebble Capture"/>
        <p class="mt-2 text-neutral-400">{description}</p>
    </div>

    <div class="mx-auto mt-8 flex max-w-xl items-center gap-3">
        <Input 
            icon="pencil-outline" placeholder="Capture thoughts.." 
            clearable={true} bind:value={captureInput}
        />
        <Button 
            variant="default" icon="add-outline"
            onclick={() => createCapture()}
        >Add</Button>
    </div>

    <div class="mx-auto mt-8 flex max-w-3xl flex-col gap-4">
        {#each user.captures as capture, i}
            <Card center={true} size="full" variant="ghost">
                <p class="text-lg font-semibold text-white">{capture.body}</p>
                <p class="text-xs text-neutral-400">Created: {new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date(capture.created_at))}</p>

                <div class="flex justify-center gap-3">
                    <Button 
                        size="sm" 
                        variant="default" 
                        icon="copy-outline"
                        onclick={() => copyText(capture)}
                    >
                        Copy
                    </Button>
                    <Button 
                        size="sm" 
                        variant="danger" 
                        icon="trash-outline"
                        onclick={() => (openDeleteModal(capture))}
                    >
                        Delete
                    </Button>
                </div>
            </Card>
        {/each}
    </div>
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
        <Button variant="danger" onclick={() => deleteCapture()}>
            Delete
        </Button>
    {/snippet}
</Modal>