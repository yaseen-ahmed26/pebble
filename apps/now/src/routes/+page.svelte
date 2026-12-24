<script>
    import {
        Background, PageHeader, Card, Stack, Timestamp,
        Tabs, Header, Title, Row, Button, IconButton, Modal,
        Input, Text, Grid, Container, Divider, Badge,
        ScrollArea, Expandable
    } from "pebble-ui";
    import {
        pickDescription, appDescriptions
    } from "pebble-shared";
    import { Timer } from "easytimer.js";
    import { user } from "pebble-shared";
    import { addSession, deleteSession } from "#lib/api.svelte.js";
    
    const timer = new Timer();
    timer.addEventListener("secondsUpdated", updateFormatted)
    timer.addEventListener("targetAchieved", endSession)

    const Sessions = Object.freeze({
        TIMER: 0,
        COUNTDOWN: 1
    });
    const ModalActions = Object.freeze({
        PAUSE: "pause",
        START: "start",
        RESET: "reset",
        END: "end",
        HISTORY: "history"
    });

    const modalPresets = {
        pause: {
            title: "Pause Now",
            description: "Enter the reason.",
            continueButtonText: "Pause"
        },
        start: {
            title: "Start Now",
            description: "Enter the Now title.",
            continueButtonText: "Start"
        },
        reset: {
            title: "Reset Now",
            description: "Are you sure you want to restart the Now?",
            continueButtonText: "Confirm"
        },
        end: {
            title: "Now Ended",
            description: "Now complete",
            continueButtonText: "Save"
        },
        history: {
            title: "Now History",
            description: "Your previous history.",
            continueButtonText: "Close"
        }
    };

    let sessionType = $state(Sessions.TIMER);
    
    let modalOpen = $state(false);
    let modalAction = $state(ModalActions.PAUSE);

    let sessionStarted = $state(false);
    let sessionPaused = $state(false);

    let startedAt = $state(new Date());
    let endedAt = $state(new Date());

    let pausedAt = new Date();
    let resumedAt = new Date();

    let playButtonIcon = $derived(
        sessionStarted? 
            sessionPaused? "play-outline" : "pause-outline" 
        : "play-outline"
    );

    let formattedTime = $state("00:00:00");

    let countdownMinutes = $state(1);

    let newSessionTitle = $state("");
    let newSessionPauseHistory = $state([]);

    let newSessionPauseTitle = $state("");
    let newSessionSummary = $state("");

    let tabItems = $derived([
        {
            label: "Timer",
            value: Sessions.TIMER,
            icon: "time-outline",
            disabled: sessionStarted && sessionType !== Sessions.TIMER
        },
        {
            label: "Countdown",
            value: Sessions.COUNTDOWN,
            icon: "hourglass-outline",
            disabled: sessionStarted && sessionType !== Sessions.COUNTDOWN
        }
    ]);

    const nav = [
        {label: "History", onclick: () => {modalOpen = true; modalAction = ModalActions.HISTORY}, icon: "briefcase-outline"}    
    ];

    async function startSession(){
        sessionStarted = true;
        sessionPaused = false;

        startedAt = new Date();

        timer.start({
            precision: "seconds",
            countdown: sessionType === Sessions.TIMER? false : true,
            startValues: {
                seconds: sessionType === Sessions.TIMER? 0 : countdownMinutes * 60
            },
        });
    };

    function pauseSession(){
        if(sessionPaused){
            timer.start();

            resumedAt = new Date();

            newSessionPauseHistory.push({
                title: newSessionPauseTitle || "No reason provided",
                pausedAt: pausedAt,
                resumedAt: resumedAt
            });

            newSessionPauseTitle = ""
        }else{
            pausedAt = new Date();

            timer.pause();
        };

        sessionPaused = !sessionPaused;
    };

    function endSession(preventModal = false){
        timer.stop();

        sessionPaused = false;
        sessionStarted = false;

        endedAt = new Date();

        modalOpen = true;
        modalAction = ModalActions.END

        updateFormatted();
    };

    async function clearSession(){
        await addSession(
            newSessionTitle,
            newSessionSummary,
            startedAt, endedAt,
            newSessionPauseHistory
        );

        newSessionTitle = "";
        newSessionPauseTitle = "";
        newSessionPauseHistory = [];
        newSessionSummary = "";
    }

    function updateFormatted(){
        formattedTime = timer.getTimeValues().toString();
    };

    function executeModalAction(){
        switch(modalAction){
            case ModalActions.PAUSE: pauseSession(); break;
            case ModalActions.START: startSession(); break;
            case ModalActions.RESET:
                endSession(true);
                startSession();
                break;
            case ModalActions.END:
                clearSession();
                break;
            default: console.log(`${modalAction} has no case.`);
        }
    };
</script>

<Background center={false}>
    <Header items={nav}/>
    <Stack align="center">
        <PageHeader 
            title="Pebble Now"
            description={pickDescription(appDescriptions.now)}
        />
        <Tabs
            bind:value={sessionType}
            items={tabItems}
            variant="glass"
            full
        />
        <Row gap="sm" stackOnMobile={false}>
            <Badge
                size="sm"
                text="Active"
                icon={sessionStarted? "checkmark-circle-outline" : "close-circle-outline"}
                variant={sessionStarted? "success" : "danger"}
            />
            <Badge
                size="sm"
                text="Paused"
                icon={
                    sessionStarted? 
                        sessionPaused? "checkmark-circle-outline" : "close-circle-outline"
                    : "remove-circle-outline"}
                variant={sessionStarted? 
                        sessionPaused? "warning" : "success"
                    : "danger"}
            />
        </Row>
        <Card>
            {#if sessionType === Sessions.COUNTDOWN}
                <Row justify="evenly">
                    {#if !sessionStarted}
                        <Button onclick={() => countdownMinutes++}>
                            +
                        </Button>
                    {/if}

                    <Title text={sessionStarted? formattedTime : `${countdownMinutes}m`}/>

                    {#if !sessionStarted}
                        <Button onclick={() => { countdownMinutes !== 1 ? countdownMinutes-- : null }}>
                            -
                        </Button>
                    {/if}
                </Row>
            {:else if sessionType === Sessions.TIMER}
                <Title text={formattedTime}/>
            {/if}
            <Text text={
                sessionStarted? 
                    newSessionTitle === ""? "No title" : newSessionTitle
                : ""
            } align="center"/>
        </Card>
        <Row gap="sm" stackOnMobile={false}>
            <IconButton
                icon={playButtonIcon}
                variant="glass"
                onclick={() => {
                    if(!sessionStarted){
                        modalAction = ModalActions.START;
                        modalOpen = true;
                    }else if (!sessionPaused){
                        modalAction = ModalActions.PAUSE;
                        modalOpen = true;
                    }else{
                        pauseSession();
                    }
                }}
            />
            <IconButton
                icon="stop-outline"
                variant="glass"
                onclick={() => {
                    endSession();
                }}
                disabled={!sessionStarted || sessionPaused}
            />
            <IconButton
                icon="reload-outline"
                variant="glass"
                onclick={() => {modalOpen = true; modalAction = ModalActions.RESET}}
                disabled={!sessionStarted || sessionPaused}
            />
        </Row>
        <Container>
            <Grid gap="xl" columns={2}>
                {#each newSessionPauseHistory as pause}
                    <Card variant="ghost" size="sm" center>
                        <Text text={pause.title} align="center"/>
                        <Stack align="center" gap="xs">
                            <Timestamp prefix="Paused: " date={pause.pausedAt} format="time"/>
                            <Divider variant="purple"/>
                            <Timestamp prefix="Resumed: " date={pause.resumedAt} format="time"/>
                        </Stack>
                    </Card>
                {/each}
            </Grid>
        </Container>
    </Stack>
</Background>

<Modal
    bind:open={modalOpen}
    title={modalPresets[modalAction].title}
    subtitle={modalPresets[modalAction].description}
    closeOnBackdrop={false}
>
    {#if modalAction === ModalActions.START}
        <Input
            bind:value={newSessionTitle}
            label="Title"
            icon="text-outline" 
            placeholder="Project Pebble: (App) Now"
            variant="ghost"
            clearable
        />
    {:else if modalAction === ModalActions.PAUSE}
        <Input
            bind:value={newSessionPauseTitle}
            label="Reason"
            icon="text-outline" 
            variant="ghost"
            clearable
        />
    {:else if modalAction === ModalActions.END}
        <Timestamp format="time" date={startedAt} prefix="Started at: "/>
        <Timestamp format="time" date={endedAt} prefix="Ended at: "/>
        <Text text={`You paused ${newSessionPauseHistory.length} time${newSessionPauseHistory.length == 1? "" : "s"}!`}/>
        <Input
            bind:value={newSessionSummary}
            label="Summary"
            icon="text-outline" 
            variant="ghost"
            clearable
        />
    {:else if modalAction === ModalActions.HISTORY}
        <ScrollArea>
            {#each user.sessions as session}
                <Expandable variant="purple" title={session.title} description={session.body}>
                    <Stack gap="sm">
                        <Row justify="between" stackOnMobile={false}>
                            <Row>
                                <Timestamp format="time" date={session.started_at} prefix="Started: "/>
                                <Text text="•"/>
                                <Timestamp format="time" date={session.ended_at} prefix="Ended: "/>
                            </Row>
                            <IconButton icon="trash-outline" variant="danger" onclick={async () => {await deleteSession(session.title, session.id); modalOpen = false;}}/>
                        </Row>
                        {#if session.pauses.length > 0}
                            <Card variant="outline">
                                {#each session.pauses as p, i}
                                    <Text variant="purple" text={`Pause ${i + 1}: ${p.title}`}/>
                                    <Row stackOnMobile={false}>
                                        <Timestamp format="time" date={p.pausedAt} prefix="Paused: "/>
                                        <Text text="•"/>
                                        <Timestamp format="time" date={p.resumedAt} prefix="Resumed: "/>
                                    </Row>
                                {/each}
                            </Card>
                        {:else}
                            <Text variant="purple" align="left" size="sm" text="No pauses!"/>
                        {/if}
                    </Stack>
                </Expandable>
            {/each}
        </ScrollArea>
    {/if}

    {#snippet footer()}
        {#if modalAction !== ModalActions.END && modalAction !== ModalActions.HISTORY}
            <Button variant="default" onclick={() => modalOpen = false}>
                Cancel
            </Button>
        {/if}
        <Button variant="primary" onclick={() => {
            modalOpen = false;
            executeModalAction();
        }}>
            {modalPresets[modalAction].continueButtonText}
        </Button>
    {/snippet}
</Modal>