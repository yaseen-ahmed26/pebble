<script>
    import {
        Background, PageHeader, Tabs, Row, Dropdown,
        Stack, Container, Divider, Card, Text, Modal,
        Expandable, Button, Grid, ScrollArea, Badge,
        Header, Slider
    } from "pebble-ui"

    const descriptions = [
        "Project Pebble", "What's it gonna be, A or B?"
    ];
    const Actions = Object.freeze({
        EDIT_TITLE: 0,
        ADD_POINT: 1,
        RESET_OPTION: 2
    });
    const nav = [
        {label: "Queue", onclick: () => queueModalOpen = true, icon: "layers-outline"}    
    ];
    
    let queueModalOpen = $state(false);

    let optionModalOpen = $state(false);
    let chosenAction = Actions.ADD_POINT;
    let chosenOption = $state("");

    let option1 = $state({
        title: "Option A",
        body: "Description here",
        weight: 4,
        options: [
            {title: "A", body: "Hello"},
            {title: "B", body: "Cheese"},
            {title: "C", body: "Bye"},
            {title: "D", body: "World"},
        ]
    });
    let option2 = $state({
        title: "Option B",
        body: "Description here",
        weight: 10,
        options: [
            {title: "E", body: "An option"},
            {title: "F", body: "Something"}
        ]
    })

    let description = $state(descriptions[Math.floor(Math.random() * descriptions.length)]);
    
    async function executeAction(){
        if(chosenAction === Actions.EDIT_TITLE){
            await editTitle();
        }else if(chosenAction === Actions.ADD_POINT){
            await addPoint();
        }else if(chosenAction === Actions.RESET_OPTION){
            await resetOptions();
        }
    };

    async function editTitle(){
        console.log("edit title");
    };

    async function addPoint(){
        console.log("add point");
    };

    async function resetOptions(){
        console.log("reset options");
    };
</script>

<Background center={false}>
    <Header items={nav} />

    <Stack align="center" gap="xl">
        <PageHeader
            title="Pebble Decide"
            description={description}
        />
        <Grid columns={2} gap="lg" class="max-w-4xl">
            <Card 
                title={option1.title}
                titleSize="md"
                subtitle={option1.body} 
                variant="outline"
            >
                <ScrollArea>
                    {#each option1.options as item}
                        <Expandable title={item.title}>
                            <Stack>
                                 <Text 
                                    text={item.body}
                                />
                                <Row>
                                    <Button 
                                        icon="copy-outline"
                                        size="sm"
                                        variant="ghost"
                                        onclick={() => {
                            
                                        }}
                                    >
                                        Copy
                                    </Button>
                                    <Button 
                                        icon="pencil-outline"
                                        size="sm"
                                        variant="ghost"
                                        onclick={() => {
                            
                                        }}
                                    >
                                        Edit
                                    </Button>
                                    <Button 
                                        icon="trash-outline"
                                        variant="danger"
                                        size="sm"
                                        onclick={() => {
                                        }}
                                    >
                                        Delete
                                    </Button>
                                </Row>
                            </Stack>
                        </Expandable>
                    {/each}
                </ScrollArea>
                <Expandable title={`Weight: ${option1.weight}`} variant="minimal">
                    <Slider
                        bind:value={option1.weight}
                        max={10}
                        label="Total Weight"
                        icon="close-circle-outline"
                        endIcon="checkmark-circle-outline"
                        variant="gradient"
                    />
                </Expandable>
            </Card>
            <Card
                title={option2.title}
                titleSize="md"
                subtitle={option2.body} 
                variant="outline"
            >
                <ScrollArea>
                    {#each option2.options as item}
                        <Expandable title={item.title}>
                            <Text 
                                text={item.body}
                            />
                        </Expandable>
                    {/each}
                </ScrollArea>
                <Expandable title={`Weight: ${option2.weight}`} variant="minimal">
                    <Slider
                        bind:value={option2.weight}
                        max={10}
                        label="Total Weight"
                        icon="close-circle-outline"
                        endIcon="checkmark-circle-outline"
                        variant="gradient"
                    />
                </Expandable>
            </Card>
        </Grid>
        <Row gap="sm">
            <Button 
                icon="pencil-outline"
                onclick={() => {
                    optionModalOpen = true;
                    chosenAction = Actions.EDIT_TITLE;
                }}
            >
                Edit Title
            </Button>
            <Button 
                icon="add-outline"
                onclick={() => {
                    optionModalOpen = true;
                    chosenAction = Actions.ADD_POINT;
                }}
            >
                Add Point
            </Button>
            <Button 
                icon="reload-outline"
                onclick={() => {
                    optionModalOpen = true;
                    chosenAction = Actions.RESET_OPTION;
                }}
            >
                Reset Option
            </Button>
        </Row>
    </Stack>
</Background>

<Modal
    bind:open={optionModalOpen}
    title="Chosen an option"
    size="md"
>
    <Dropdown
        options={[
            option1.title,
            option2.title
        ]}
        placeholder={option1.title}
        bind:value={chosenOption}
    />

    {#snippet footer()}
        <Button variant="default" onclick={() => optionModalOpen = false}>
            Cancel
        </Button>
        <Button variant="primary" onclick={() => {
            optionModalOpen = false;
            executeAction();
        }}>
            Choose
        </Button>
    {/snippet}
</Modal>