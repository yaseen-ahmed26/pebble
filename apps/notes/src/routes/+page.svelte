<script>
    import { user, pickDescription, appDescriptions } from "pebble-shared";
    import { Background, Button, Title } from "pebble-ui";
</script>

<Background>
    <div class="mx-auto w-full max-w-xl text-center">
        <Title>Hello {user.account?.username ?? "there"}!</Title>

        <p class="mt-3 text-sm leading-relaxed text-neutral-400 sm:mt-4 sm:text-base">
            {pickDescription(appDescriptions.notes)}
        </p>

        <div class="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <Button variant="primary" href="/select" icon="document-text-outline" class="w-full sm:w-auto">
                View Notes
            </Button>

            <Button href="/add?mode=add" icon="add-outline" class="w-full sm:w-auto">
                Add Note
            </Button>
        </div>
    </div>
</Background>