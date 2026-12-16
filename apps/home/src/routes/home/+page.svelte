<script>
    import { appDescriptions, logOut, pickDescription, user } from "pebble-shared";
    import { goto } from "$app/navigation";
    import { Background, Header, PageHeader } from "pebble-ui";

    const nav = [
        { label: "Options", href: "/", icon: "home-outline" },
        { label: "Account", href: "/account", icon: "person-outline" },
        { label: "Logout", onclick: logOut, icon: "log-out-outline" }
    ];
    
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

       <PageHeader
            title={`Hello, ${accountName}!`}
            description={pickDescription(appDescriptions.home)}
       />
    </Background>
{/if}