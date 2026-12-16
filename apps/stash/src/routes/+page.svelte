<script>
    import {
        Background, PageHeader, Container, Icon,
        ListItem, Stack, Timestamp, Badge, Button, 
        Header, Slider, Modal, Input, Card, Text,
        Link, Row, IconButton, Grid, Dropdown
    } from "pebble-ui";
    import {
        siYoutube, siReddit
    } from "simple-icons";
    import {
        pickDescription, appDescriptions, user
    } from "pebble-shared"
    import { addStash, deleteStash } from "#lib/api.svelte.js"

    const OrderBy = Object.freeze({
        ASCENDING: "Ascending",
        DESCENDING: "Descending"
    })

    let addModalOpen = $state(false);
    let pickModalOpen = $state(false);
    let chosenModalOpen = $state(false);

    let newStashTitle = $state("");
    let newStashBody = $state("");
    let newStashTag = $state("");
    let newStashLength = $state(0);

    let minutesFree = $state(0);
    let orderBy = $state(OrderBy.ASCENDING);
    let amount = $state(1);

    let chosenStash = $state({});

    const icons = {
        youtube: siYoutube,
        reddit: siReddit
    };
    const nav = [
        {label: "Pick", onclick: () => pickModalOpen = true, icon: "checkmark-outline"},
        {label: "Add", onclick: () => addModalOpen = true, icon: "add-outline"}
    ];

    async function makeAddRequest(){
        addModalOpen = false;

        await addStash(
            newStashTitle, newStashBody, newStashTag, newStashLength
        );

        newStashTitle = "";
        newStashBody = "";
        newStashTag = "";
        newStashLength = 0;
    };

    async function copyText(){

    };
    async function makeDeleteRequest(title, id){
        await deleteStash(
            title, id
        );
    };

    async function pickStash(){
        chosenStash = {
            title: "YouTube",
            body: "Watch The Game Awards",
            brand: "youtube"
        };

        chosenModalOpen = true;
    };
</script>

<Background center={false}>
    <Header items={nav} />

    <Stack gap="xl">
        <PageHeader 
            title="Pebble Stash" 
            description={pickDescription(appDescriptions.stash)}
        />

        <Grid>
            {#each user.stashes as item}
                <ListItem 
                    title={item.title} 
                    variant="glass"
                >
                    <Stack>
                        {#if item.body.startsWith("http")}
                            <Link
                                href={item.body}
                                external={false}
                                text={item.body}
                                variant="muted"
                                size="sm"
                            />
                        {:else}
                            <Text 
                                text={item.body}
                                variant="purple"
                                size="sm"
                            />
                        {/if}
                        <Stack gap="xs">
                            <p></p>
                        
                            <Row gap="sm" stackOnMobile={false}>
                                {#if item.brand}
                                    <Badge>
                                        <Icon logo={icons[item.brand] ?? siReddit} color="white" size="sm"/>
                                    </Badge>
                                {/if}
                                <Badge>
                                    {item.tag}
                                </Badge>
                                <Timestamp date={item.created_at}/>
                            </Row>  
                        </Stack>  
                    </Stack>

                    {#snippet trailing()}
                        <Stack gap="sm">
                            <IconButton
                                icon="copy-outline"
                                variant="purple"
                                onclick={copyText}
                            />
                            <IconButton
                                icon="trash-outline"
                                variant="danger"
                                onclick={() => {makeDeleteRequest(item.title, item.id)}}
                            />
                        </Stack>
                    {/snippet}
                </ListItem>
            {/each}
        </Grid>
    </Stack>
</Background>

<Modal
    bind:open={addModalOpen}
    title="Add Stash"
    subtitle="Enter the details of the Stash below."
    size="md"
>
    <Input 
        label="Title"
        type="text"
        placeholder="YouTube video about FastAPI"
        variant="ghost"
        bind:value={newStashTitle}
    />

    <Input 
        label="Body"
        type="text"
        placeholder="https://youtube.com"
        variant="ghost"
        bind:value={newStashBody}
    />

    <Input 
        label="Tag"
        type="text"
        placeholder="Video"
        variant="ghost"
        bind:value={newStashTag}
    />

    <Slider
        bind:value={newStashLength}
        max={60}
        label="Estimated Length (minutes)"
        suffix="m"
        icon="time-outline"
        variant="gradient"
    />

    {#snippet footer()}
        <Button variant="ghost" onclick={() => (addModalOpen = false)}>
            Cancel
        </Button>
        <Button variant="default" onclick={() => makeAddRequest()}>
            Add
        </Button>
    {/snippet}
</Modal>

<Modal
    bind:open={pickModalOpen}
    title="Pick Stash"
    subtitle="What constraints do you have?"
    size="md"
>
    <Slider
        bind:value={minutesFree}
        max={60}
        label="Minutes Available"
        suffix="m"
        icon="time-outline"
        variant="gradient"
    />
    <Slider
        bind:value={amount}
        max={3}
        label="Amount"
        icon="layers-outline"
        variant="gradient"
    />

    <Dropdown
        bind:value={orderBy}
        label="Order By (date)"
        options={[OrderBy.ASCENDING, OrderBy.DESCENDING]}
    />

    {#snippet footer()}
        <Button variant="ghost" onclick={() => (pickModalOpen = false)}>
            Cancel
        </Button>
        <Button variant="default" onclick={() => {
            pickModalOpen = false;
            setTimeout(pickStash, 500)
        }}>
            Pick
        </Button>
    {/snippet}
</Modal>

<Modal
    bind:open={chosenModalOpen}
    title="A Stash has been chosen!"
    size="md"
>
    <Card
        title={chosenStash.title}
        subtitle={chosenStash.body}
    />

    {#snippet footer()}
        {#if icons[chosenStash.brand]}
            <Badge>
                <Icon logo={icons[chosenStash.brand]} color="white" size="sm"/>
            </Badge>
        {/if}    
        
        <Button variant="default" onclick={() => (copyText(chosenStash.body))}>
            Copy
        </Button>
        <Button variant="primary" onclick={() => chosenModalOpen = false}>
            Close
        </Button>
    {/snippet}
</Modal>