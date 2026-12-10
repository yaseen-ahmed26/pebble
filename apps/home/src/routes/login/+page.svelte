<script>
    import { makeHTTPrequest, getCurrentUser } from "pebble-shared";
    import { goto } from "$app/navigation";
    import { Background, Header, Card, Input, Button, toast } from "pebble-ui";

    const nav = [
        { label: "Options", href: "/", icon: "home-outline" }
    ];

    let email = $state("");
    let password = $state("");

    async function onsubmit(event){
        event.preventDefault();

        const params = new URLSearchParams();

        params.append("username", email);
        params.append("password", password);

        try{
            const data = await makeHTTPrequest({
                method: "POST",
                body: params,
                headers: {"Content-Type": "application/x-www-form-urlencoded"},
                url: "auth/login"
            });

            await getCurrentUser();

            goto("/home");
        }catch(error){
            console.log(error)
            toast.error(error);
        };
    };
</script>

<Background>
    <Header items={nav} />

    <Card title="Login" subtitle="Sign into your account." size="md">
        <form {onsubmit} class="flex flex-col gap-4 sm:gap-5">
            <Input
                label="Email"
                type="email"
                icon="mail-outline"
                placeholder="corporal@chicken.com"
                required
                bind:value={email}
            />

            <Input
                label="Password"
                type="password"
                icon="lock-closed-outline"
                placeholder="••••••••"
                required
                bind:value={password}
            />

            <Button
                type="submit"
                variant="primary"
                icon="enter-outline"
                full
                class="mt-2"
            >
                Log in
            </Button>
        </form>

        <p class="mt-2 text-center text-sm text-neutral-400">
            Don't have an account?
            <a href="/register" class="font-medium text-purple-300 transition-colors hover:text-white hover:underline">
                Register
            </a>
        </p>
    </Card>
</Background>