<script>
  import { goto } from "$app/navigation";
    import {
        Background, Text, ListItem, Stack, toast, Header,
        Modal, Button, Container, Divider
    } from "pebble-ui"

    let languageCounter = $state(300);
    let modalOpen = $state(false);
    let homeModalOpen = $state(false);

    const navErrors = {
        home: () => {toast.success("Feature arriving early 2029! Check our blog for more.")},
        login: () => {toast.error("Cannot find '/logon?test=prevent' inside src.")}
    }

    const nav = [
        {label: "Home", onclick: () => {homeModalOpen = true}, icon: "globe-outline", variant: "default"},
        {label: "Language", onclick: onLanguageClicked, icon: "globe-outline", variant: "ghost"},
        {label: "Account", onclick: navErrors.home, icon: "person-outline", variant: "ghost"},
        {label: "Login", onclick: navErrors.login, icon: "log-out-outline", variant: "ghost"}
    ];

    const P1tcsItems = [
        "a. We accept various forms of currency including real money, fake money, monopoly money, digital money, physical money and tissues with £££ signs on them.",
        "b. We take bribery very seriously. Any attempts to bribe non-executive employees will result in a referral to the Money Protection for CEOs Office.",
        "c. You are generally prohibited giving money to Pebble, except when explicity asked to give money to Pebble. Any other attempts will result in an immediate ban from giving any money to Pebble.",
    ]

    const P2tcsItems = [
        "a. The 3 hour trial may be reduced to 3 hours at any point.",
        "b. Customers located in Antarctica, the Indian Ocean, Mars, the Multiverse or Silent Hill are required to disclose how many rocks are within their vicinity before usage.",
        "b.b. Users located elsewhere are required to say they are from any location in clause (b) in order to inflate report numbers.",
        "c. You may not use the words ------- or ------ at any point within the platform. These words have been added to --- moderation filter.",
        "e. Whilst on Pebble, you are required to set your phone and/or smart toaster's wallpaper to a picture of one of the following: pebble, rock, stone, pebble, Kaman K-MAX (K1200) 'synchropter' heavy lift helicopter.",
        "7. You must agree to Paragraph 1 and 3, in relation to AI usage.",
        "Customers who have read the entirety of these terms, although not exhaustive, are encouraged to find a hobby."
    ]

    function onLanguageClicked(){
        if(languageCounter >= 0){
            languageCounter--;
            toast.info(`No language specified. Token deducted. Tokens: ${languageCounter}`, 1000);
        }else{
            languageCounter = Math.random();
            toast.error(`No tokens remaining. Tokens used: ${languageCounter}`)

            return;
        }

        if(languageCounter === 250 || languageCounter === 200 || languageCounter === 100 || languageCounter === 0){
            modalOpen = true;
        };
    };
</script>

<Background>
    <Header items={nav}/>

    <Container>
        <Stack>
            <Divider text="PARAGRAPH 1"/>
            <Text
                text={`1) Money. Here at Pebble, we take money very seriously. We do not tolerate any attempts to undermine our policy of acceptable use.`}
            />
            <Stack gap="sm">
                {#each P1tcsItems as item}
                    <ListItem
                        title={item}
                        variant="glass"
                        size="sm"
                    />
                {/each}
            </Stack>
            <Divider text="PARAGRAPH I LOST COUNT"/>
            <Text
                text={`2) Other stuff. Management said we have to have these on here.`}
            />
            <Stack gap="sm">
                {#each P2tcsItems as item}
                    <ListItem
                        title={item}
                        variant="purple"
                        size="sm"
                    />
                {/each}
            </Stack>
        </Stack>
    </Container>
</Background>

<Modal
    bind:open={modalOpen}
    title="Notice"
    subtitle="Excessive usage discovered."
    closeOnBackdrop={false}
>
    <Text
        text={
            languageCounter === 250? "Hey, we noticed that our monthly AI tokens are dropping whilst you are on the site. Please could we ask you to be mindful of your usage, as our tokens are limited. Thanks!" 
                : languageCounter === 200? "We have asked you nicely to respect our boundaries when it comes to our tokens. Continuing to ignore friendly reminders can result in termination from our service." 
                    : languageCounter === 100? "We've asked you kindly twice and our credits are about to run about. We need these for development, we're currently working on adding multi-language support, we understand you would like to use the feature however it is not ready."
                        : "Zero? You used them all? You're joking, right? I told managment it wasn't a good idea to connect our account to the AI provider, but no, they didn't listen. There goes my annual leave. Oh, I'm still talking? Uh, don't tell mangement, okay? Use as many credits as you want. Deal? I'll just, blame the compamy cat or something."
        }
    />

    {#snippet footer()}
        <Button variant="primary" onclick={() => modalOpen = false}>
            {languageCounter === 0? "Deal" : "Close"}
        </Button>
    {/snippet}
</Modal>

<Modal
    bind:open={homeModalOpen}
    title="Are you sure you want to return to home?"
    subtitle="Are you sure you want to return to home?"
    closeOnBackdrop={false}
>
    <Text
        text="Are you sure you want to return to home?"
    />

    {#snippet footer()}
        <Button variant="primary" onclick={() => {homeModalOpen = false; goto("/");}}>
            Are you sure you want to return to home?
        </Button>
    {/snippet}
</Modal>