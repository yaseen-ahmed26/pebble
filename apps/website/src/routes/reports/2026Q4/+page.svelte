<script>
    import {
        Background, Expandable, PageHeader, Stack, Text, Link,
        Container, Divider
    } from "pebble-ui"

    const monthItems = {
        october: {
            pt1: [
                "• Direct Cash: £4,637,647,268",
                "• Physical Cash: £-54 (loss, we misplaced it)",
                "• Digital Cash: £0",
                "• Outgoing Cash: £5,636.53",
            ],
            pt2: [
                "• Users: 54,545,454",
                "• Bots: Barred from disclosure",
                "• Majority: the Indian Ocean",
                "• Bans Awarded: 5.4 (top reason excessive bribery and toaster harming)",
            ]
        },
        november: {
            pt1: [
                "NO SIGNIFICANT CHANGE",
                "• Direct Cash: £4,637,647,268",
                "• Physical Cash: £-54 (loss, we misplaced it)",
                "• Digital Cash: £0",
                "• Outgoing Cash: £5,636.53",
            ],
            pt2: [
                "• Users: 54,545,454",
                "• Bots: Barred from disclosure",
                "• Majority: the Indian Ocean",
                "• Bans Awarded: 5.4 (top reason excessive bribery and toaster harming)",
            ]
        },
        december: {
            pt1: [
                "• Direct Cash: (honest) £-54,002 (lie*) ",
                "• Physical Cash: (real! keep it in) £9",
                "• Digital Cash: £-0",
                "• Outgoing Cash: (honest) £-53,642,157.05 (lie) £12,325",
                "*It isn't a lie, it's simply a misdirection.**",
                "**Remember to remove it, can't have our users seeing.***",
                "***Our users are dumb, it's fine. They're all consumed with AI slop whilst we're out here making REAL money.****",
                "****Can you stop having a conversation here? I knew we should have bought more AI tokens.******",
                "******Management said shut up and write the draft",
                "8888888 I AM Managment? They can't tell me what to do! Oh they can."
            ],
            pt2: [
                "• Users: blah blah blah",
                "• Bots: Barred from disclosure(?)*",
                "• Majority: can't remember",
                "• Bans Awarded: 89 (forced a T&C update)",
                "*Someone confirm.**",
                "**NO, we are not doing this again."
            ]
        }
    }
</script>

<Background center={false}>
    <Stack>
        <PageHeader
            title="Q4 2026 Financial Report"
            description="Pebble (draft)"
            size="sm"
        />
        <Text
            text="Pebble has had an exceptionally strong year with the release of our most recent application, Pebble Now, in our service. We are proud to report a substantial improvement from Q3."
            align="center"
            size="sm"
        />
        <Container>
            <Expandable title="October">
                {#each monthItems.october.pt1 as item}
                    <Text
                        text={item}
                    />
                {/each}
                <Divider variant="purple"/>
                {#each monthItems.october.pt2 as item}
                    <Text
                        text={item}
                    />
                {/each}
            </Expandable>
            <Expandable title="November">
                {#each monthItems.november.pt1 as item}
                    <Text
                        text={item}
                    />
                {/each}
                <Divider variant="purple"/>
                {#each monthItems.november.pt2 as item}
                    <Text
                        text={item}
                    />
                {/each}
            </Expandable>
            <Expandable title="December">
                {#each monthItems.december.pt1 as item}
                    <Text
                        text={item}
                    />
                {/each}
                <Divider variant="purple"/>
                {#each monthItems.december.pt2 as item}
                    <Text
                        text={item}
                    />
                {/each}
            </Expandable>
        </Container>
        <Text
            text="We continue to operate Pebble independently of any shareholders. We are excited to release our roadmap soon for 2027, as well as our Q1 report for 2027."
            align="center"
            size="sm"
        />
        <Text
            text="Someone grab a template, I know there's other stuff we gotta include"
            align="center"
            size="sm"
        />
    </Stack>
</Background>