<script>
// @ts-nocheck

    import { 
        Background, Card, Image, Text, Row, Carousel, Header,
        Stack, Title, Expandable, Button, Footer, toast, PageHeader,
        Container, Link,

        ScrollArea

    } from "pebble-ui";

    const images = [
        {
            src: "/images/capture_demo.png",
            label: "Capture",
            badge: "App"
        },
        {
            src: "/images/now_demo.png",
            label: "Now",
            badge: "App"
        }
    ];

    const navErrors = {
        home: () => {toast.info("Feature not supported, we're working hard to bring it to you!")},
        language: () => {toast.info("Monthly token limit reached. Please wait until the following calender month.")},
        login: () => {toast.error("Cannot find '/logon?test=prevent' inside src.")}
    }

    const nav = [
        {label: "Language", onclick: navErrors.language, icon: "globe-outline", variant: "ghost"},
        {label: "Account", onclick: navErrors.home, icon: "person-outline", variant: "ghost"},
        {label: "Login", onclick: navErrors.login, icon: "log-out-outline", variant: "ghost"}
    ];

    const faqItems = [
        {
            title: "Why do you have a section for FAQs?",
            body: "We are very much committed to providing our customers with extensive amounts of information. We value transparency and will do anything to ensure that."
        },
        {
            title: "Can I contact customer support?",
            body: "Unfortunately, due to operating costs, we no longer have human led customer support. However, we have ensured our AI chatbots are up to date on the latest Pebble news. Humans are very much still involed in the process however, and we thank them graciously for that."
        },
        {
            title: "Is Pebble paid?",
            body: "No, it is and will always remain free*. *This applies to the 3 hour free trial. After that, it is £49.99 a month or £9999 yearly."
        },
        {
            title: "Was AI used in the creation of-",
            body: "Yes. AI was extensively used, should you not like it, we ask that you leave the site immediately. We do not take anti-AI hatred seriously."
        }
    ]

    const newsItems = [
        {
            expandableTitle: "22/12/26: Q4 2026 Report",
            expandableBody: "Our Q4 2026 financial report is now available. We are excited to continue our transparency with our users.",
            linkhref: "/reports/2026Q4",
            linkText: "2026 Q4 Report"
        },
        {
            expandableTitle: "20/12/26: Updated Terms & Conditions",
            expandableBody: "We have updated our T&C agreement. Please read through them before proceeding onto the website.",
            linkhref: "/tcs",
            linkText: "Terms & Conditions"
        }
    ]
</script>

<Background>
    <Header items={nav}/>

    <Stack gap="sm">
        <PageHeader
            title="Pebble"
            description="Why have 1 big rock when you can have small rocks?"
        />
        <Card size="xl">
            <Row wrap={false}>
                <Stack>
                    <Text size="sm">
                        We are a world leading company with 28 (and counting!) real people and 5,250 AIs worldwide. Our service, Pebble, is rapidly growing to compete with the top
                        leaders in the industry. Since you made it this far, we would be extremely grateful if you would hand over your money. We accept many types, including monopoly money!
                    </Text>
                    <Button
                        icon="cash-outline"
                        onclick={() => {
                            toast.error("Bribery is against my Terms of Use. Would you like to try something else?")
                        }}
                    >
                        Give Money: Part 1
                    </Button>
                </Stack>

                <Image
                    src="/icon.svg"
                    label="Some poorly made pebbles"
                    size="lg"
                />
            </Row>
        </Card>
        <Card size="xl">
            <Row wrap={false}>
                <Image
                    src="/images/clock.svg"
                    label="Clock"
                    size="lg"
                />

                <Stack>
                    <Text size="sm">
                        Pebble is a world leading ecosystem, rivalling even those with many more AI tokens than us!
                        Its unique asethetic will attract even the gloomiest of minds (including those who think Ethan Winters isn't on par with Leon Kennedy and Chris Redfield).
                        Anyways, see that clock to the right? It's practically screaming "hurry up and give us damn money, we're waiting" sort of thing. I say listen but I'm the messenger okay leave me alone.
                    </Text>
                    <Button
                        icon="cash-outline"
                        onclick={() => {
                            toast.error("Repeated attempts of breaking the Terms of Use violates our Terms & Conditions. Please refrain from any further attempts.")
                        }}
                    >
                        Give Money: Part 2
                    </Button>
                </Stack>
            </Row>
        </Card>
        <Container size="4xl">
            <Row wrap={false} gap="sm" justify="center">
                <Card size="full">
                    <Text
                        size="xl"
                        variant="purple"
                        text="Images"
                        align="center"
                    />
                    <Carousel items={images}>
                        {#snippet children(item)}
                            <Image
                                src={item.src}
                                label={item.label}
                                badge={item.badge}
                                size="xl"
                            />
                        {/snippet}
                    </Carousel>
                </Card>
                <Card size="full">
                    <Text
                        size="xl"
                        variant="purple"
                        text="News"
                        align="center"
                    />
                    <ScrollArea height="18rem">
                        {#each newsItems as item}
                            <Expandable 
                                title={item.expandableTitle}
                                size="sm"
                            >
                                <Text
                                    text={item.expandableBody}
                                    size="sm"
                                />

                                {#if item.linkhref}
                                    <Link
                                        href={item.linkhref}
                                        text={item.linkText}
                                        size="sm"
                                    />
                                {/if}
                            </Expandable>
                        {/each}
                    </ScrollArea> 
                </Card>
            </Row>
        </Container>
        <Card size="xl">
            <Text
                size="xl"
                variant="purple"
                text="Frequently Asked Questions"
                align="center"
            />
            {#each faqItems as item}
                <Expandable title={item.title} variant="purple" size="md">
                    <Text size="sm" text={item.body}/>
                </Expandable>
            {/each}
        </Card>
    </Stack>
    <Footer
        variant="transparent"
        brand="Pebble"
        description="Committed to bringing you quality jokes. Yes, this is a joke website, it's not real. But the part about my beloved Ethan Winters was not."
        copyright={`© ${new Date().getFullYear()} Snowstrix`}
        links={[
            {label: "Terms & Conditions", href: "/tcs"},
        ]}
    />
</Background>