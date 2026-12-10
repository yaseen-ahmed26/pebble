<script>
    import { user } from "pebble-shared";
    import { Background, Card, Button } from "pebble-ui";
</script>

<Background>
    <Card
        title="Pebble"
        subtitle="You must be here for a reason! Try one of the actions below."
        center
    >
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button href="/login" icon="enter-outline">
                Login
            </Button>

            <Button href="/register" icon="person-outline">
                Register
            </Button>
        </div>

        {#if user.success}
            <div class="relative my-1 flex items-center justify-center">
                <div class="h-px w-full bg-purple-500/20"></div>
                <span class="shrink-0 bg-neutral-900 px-3 text-[11px] tracking-widest text-purple-400/70 uppercase sm:text-xs">
                    OR
                </span>
                <div class="h-px w-full bg-purple-500/20"></div>
            </div>

            <Button
                variant="primary"
                href="/home"
                icon="planet-outline"
                full
                class="group"
            >
                <span>Continue to Home</span>
                <ion-icon name="arrow-forward-outline" class="transition-transform duration-300 group-hover:translate-x-0.5"></ion-icon>
            </Button>
        {/if}
    </Card>
</Background>