<script>
    import { user, makeHTTPrequest } from "pebble-shared";
    import { passive } from "svelte/legacy";
    import { Background, Header, Card, Input, Button, toast } from "pebble-ui";
    import { goto } from "$app/navigation";

    const nav = [
        { label: "Home", href: "/", icon: "planet-outline" }
    ];

    let email = $state("");
    let username = $state("");
    let newPassword = $state("");
    let confirmPassword = $state("");

    async function onsubmit(event){
        event.preventDefault();

        try{
            let requestBody = {
                username: username || null,
                email: email || null,
                password: newPassword || null,
                current_password: confirmPassword
            };

            const data = await makeHTTPrequest({
                method: "PATCH", body: requestBody,
                headers: {"Content-Type": "application/json"}, url: "users"
            });

            user.account = data;

            toast.success("Updated your account!");

            email = "";
            username = "";
            newPassword = "";
            confirmPassword = "";
        }catch(error){
            toast.error(error.message);
        };
    };

    $effect(() => {
        if(user.account == {}) return;

        if(!user.success && !user.loading){
            goto("/");
        };
    });
</script>

<Background>
    <Header items={nav} />

    <Card
        title="Account"
        subtitle="Update account details. You must enter your current password."
        size="md"
    >
        <form {onsubmit} class="flex flex-col gap-4 sm:gap-5">
            <Input
                label={user.account.email}
                type="email"
                icon="mail-outline"
                placeholder="New email address"
                bind:value={email}
            />

            <Input
                label={user.account.username}
                icon="person-outline"
                placeholder="New username"
                bind:value={username}
            />

            <Input
                label="New Password"
                type="password"
                icon="lock-closed-outline"
                placeholder="New password"
                bind:value={newPassword}
            />

            <Input
                label="Current Password"
                type="password"
                icon="shield-checkmark-outline"
                placeholder="••••••••"
                required
                bind:value={confirmPassword}
            />

            <Button
                type="submit"
                variant="primary"
                icon="checkmark-circle-outline"
                full
                class="mt-2"
            >
                Update
            </Button>
        </form>
    </Card>
</Background>