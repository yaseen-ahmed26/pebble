<script>
    import { logOut, user } from "pebble-shared";
    import { goto } from "$app/navigation";
    import { Background, Header, Title, Button } from "pebble-ui";

    const nav = [
        { label: "Options", href: "/", icon: "home-outline" },
        { label: "Account", href: "/account", icon: "person-outline" },
        { label: "Logout", onclick: logOut, icon: "log-out-outline" }
    ];

    let descriptions = [
        "Hello, World!", "Project Pebble",
        "Some text here."
    ];
    
    let randomElement = descriptions[Math.floor(Math.random() * descriptions.length)];

    let description = $state(randomElement)
    let accountName = $derived(user.account?.username ?? "there")

    $effect(() => {
        if(user.account == {}) return;

        if(!user.success && !user.loading){
            goto("/");
        };
    });
</script>

{#if user.success}
    <Background>
        <Header items={nav} />

        <div class="mx-auto w-full max-w-xl text-center">
            <Title>Hello, {accountName}!</Title>

            <p class="mt-3 text-sm leading-relaxed text-neutral-400 sm:mt-4 sm:text-base">
                {description}
            </p>

            <div class="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                <Button
                    variant="primary"
                    href="/select"
                    icon="document-text-outline"
                    class="w-full sm:w-auto"
                >
                    Notes
                </Button>
            </div>
        </div>
    </Background>
{/if}