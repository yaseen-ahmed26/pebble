<script>
// @ts-nocheck

    let {
        items = [],
        value = $bindable(""),
        variant = "default",
        size = "md",
        full = false,
        onchange = undefined,
        label = "Tabs",
        class: className = "",
        ...rest
    } = $props();

    let buttons = [];

    const containers = {
        default: "rounded-xl border border-neutral-800 bg-neutral-900/70 p-1",
        pills: "gap-2",
        underline: "border-b border-neutral-800",
        ghost: "gap-1",
        glass: "rounded-xl border border-white/10 bg-white/5 p-1 backdrop-blur-xl",
    };

    const activeStyles = {
        default: "rounded-lg bg-neutral-700 text-white shadow-sm",
        pills: "rounded-full border border-purple-500/30 bg-purple-500/15 text-purple-300",
        underline: "border-b-2 border-purple-400 text-purple-300",
        ghost: "rounded-lg bg-purple-500/10 text-purple-300",
        glass: "rounded-lg bg-white/10 text-white shadow-sm",
    };

    const inactiveStyles = {
        default: "rounded-lg text-neutral-400 hover:bg-neutral-800 hover:text-white",
        pills: "rounded-full border border-transparent text-neutral-400 hover:bg-neutral-800 hover:text-white",
        underline: "border-b-2 border-transparent text-neutral-400 hover:border-neutral-600 hover:text-white",
        ghost: "rounded-lg text-neutral-400 hover:bg-neutral-800/70 hover:text-white",
        glass: "rounded-lg text-neutral-400 hover:bg-white/5 hover:text-white",
    };

    const sizes = {
        sm: "min-h-11 gap-1.5 px-3 py-1.5 text-xs sm:min-h-8",
        md: "min-h-11 gap-2 px-4 py-2 text-sm sm:min-h-10",
        lg: "min-h-12 gap-2.5 px-5 py-3 text-base"
    };

    let tabs = $derived(
        items.map((item) =>
            typeof item === "string"
                ? { label: item, value: item }
                : item
        )
    );

    let selected = $derived(
        tabs.find((tab) => tab.value === value && !tab.disabled)
            ?.value ?? tabs.find((tab) => !tab.disabled)?.value
    );

    $effect(() => {
        if (selected !== undefined && value !== selected) {
            value = selected;
        }
    });

    function selectTab(index, focus = false) {
        const tab = tabs[index];

        if (!tab || tab.disabled) return;

        if (value !== tab.value) {
            value = tab.value;
            onchange?.(value);
        }

        if (focus) {
            buttons[index]?.focus({ preventScroll: true });
        }

        buttons[index]?.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            block: "nearest",
            inline: "nearest"
        });
    }

    function handleKeydown(event, index) {
        const enabled = tabs
            .map((tab, i) => tab.disabled ? -1 : i)
            .filter((i) => i !== -1);

        if (!enabled.length) return;

        const current = enabled.indexOf(index);
        let next;

        switch (event.key) {
            case "ArrowRight":
                next = (current + 1) % enabled.length;
                break;

            case "ArrowLeft":
                next = (current - 1 + enabled.length) % enabled.length;
                break;

            case "Home":
                next = 0;
                break;

            case "End":
                next = enabled.length - 1;
                break;

            default:
                return;
        }

        event.preventDefault();
        selectTab(enabled[next], true);
    }
</script>

<div
    class="min-w-0 max-w-full overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden {className}"
    {...rest}
>
    <div
        role="tablist"
        aria-label={label}
        class="
            flex items-stretch
            {full ? 'w-full' : 'w-max'}
            {containers[variant] ?? containers.default}
        "
    >
        {#each tabs as tab, i (tab.value)}
            {@const active = selected === tab.value}

            <button
                bind:this={buttons[i]}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={tab.panelId}
                id={tab.id}
                tabindex={active ? 0 : -1}
                disabled={tab.disabled}
                onclick={() => selectTab(i)}
                onkeydown={(event) => handleKeydown(event, i)}
                class="
                    inline-flex shrink-0 cursor-pointer items-center
                    justify-center whitespace-nowrap font-medium
                    transition-all duration-200
                    motion-reduce:transition-none
                    focus-visible:outline-2 focus-visible:-outline-offset-2
                    focus-visible:outline-purple-400
                    disabled:cursor-not-allowed disabled:opacity-40
                    {full ? 'grow basis-auto' : ''}
                    {sizes[size] ?? sizes.md}
                    {active
                        ? activeStyles[variant] ?? activeStyles.default
                        : inactiveStyles[variant] ?? inactiveStyles.default}
                "
            >
                {#if tab.icon}
                    <ion-icon
                        name={tab.icon}
                        class="shrink-0 text-[1.2em]"
                        aria-hidden="true"
                    ></ion-icon>
                {/if}

                {tab.label}

                {#if tab.count !== undefined}
                    <span
                        class="
                            inline-flex min-w-5 items-center justify-center
                            rounded-full px-1.5 py-0.5 text-xs font-medium
                            {active
                                ? 'bg-white/15 text-inherit'
                                : 'bg-neutral-800 text-neutral-400'}
                        "
                    >
                        {tab.count}
                    </span>
                {/if}
            </button>
        {/each}
    </div>
</div>