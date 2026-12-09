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

</Background>