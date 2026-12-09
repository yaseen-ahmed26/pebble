<script>
    import { user } from "pebble-shared";
    import { Background, Button, Title } from "pebble-ui";

    let descriptions = [
        "View existing notes or create a new one.",
        "Project Pebble",
        "Make a note or something."
    ];

    let randomElement = descriptions[Math.floor(Math.random() * descriptions.length)];
    let description = $state(randomElement)
</script>

<Background>
    <div class="mx-auto w-full max-w-xl text-center">
        <Title>Hello {user.account?.username ?? "there"}!</Title>

        <p class="mt-3 text-sm leading-relaxed text-neutral-400 sm:mt-4 sm:text-base">
            {description}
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