<script>
    import { makeHTTPrequest, getCurrentUser } from "pebble-shared"
    import { goto } from "$app/navigation";
    import { Background, Header, Card, Input, Button, toast } from "pebble-ui";

    const nav = [
        { label: "Options", href: "/", icon: "home-outline" }
    ];

    let username = $state("");
    let email = $state("");
    let password = $state("");
    let confirmPassword = $state("");
    
    async function onsubmit(event){
        event.preventDefault();

        if(password !== confirmPassword){
            toast.info("Passwords don't match")

            return;
        };

        try{
            const registerData = await makeHTTPrequest({
                method: "POST", body: {email, username, password},
                headers: {"Content-Type": "application/json"}, url: "users"
            });

            const params = new URLSearchParams();

            params.append("username", email);
            params.append("password", password);

            const loginData = await makeHTTPrequest({
                method: "POST", body: params,
                headers: {"Content-Type": "application/x-www-form-urlencoded"},
                url: "auth/login"
            });

            await getCurrentUser();

            toast.success("Successfully created your account!")

            goto("/home");
        }catch(error){
            console.log(error)
            toast.error(error.message);
        };
    };
</script>

<Background>
    <Header items={nav} />

    <Card title="Register" subtitle="Sign up to an account." size="md">
        <form {onsubmit} class="flex flex-col gap-4 sm:gap-5">
            <Input
                label="Username"
                icon="person-outline"
                placeholder="corporalchicken"
                required
                bind:value={username}
            />

            <Input
                label="Email"
                type="email"
                icon="mail-outline"
                placeholder="chicken@example.com"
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

            <Input
                label="Confirm Password"
                type="password"
                icon="shield-checkmark-outline"
                placeholder="••••••••"
                required
                bind:value={confirmPassword}
            />

            <Button
                type="submit"
                variant="primary"
                icon="person-outline"
                full
                class="mt-2"
            >
                Register
            </Button>
        </form>

        <p class="mt-2 text-center text-sm text-neutral-400">
            Already have an account?
            <a href="/login" class="font-medium text-purple-300 transition-colors hover:text-white hover:underline">
                Log in
            </a>
        </p>
    </Card>
</Background>