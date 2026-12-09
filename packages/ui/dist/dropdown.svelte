<script>
    let {
        value = $bindable(""),
        label = "",
        options = [],
        placeholder = "",
        icon = "",
        error = "",
        disabled = false,
        class: className = "",
        ...rest
    } = $props();

    let normalizedOptions = $derived(
        options.map((opt) =>
            typeof opt === "object" && opt !== null
                ? opt
                : { label: String(opt), value: opt }
        )
    );
</script>

<div class="flex w-full flex-col gap-2">
    {#if label}
        <!-- svelte-ignore a11y_label_has_associated_control -->
        <label class="text-sm font-medium text-purple-200">{label}</label>
    {/if}

    <div class="relative flex items-center">
        {#if icon}
            <ion-icon
                name={icon}
                class="pointer-events-none absolute left-3.5 text-lg {error ? 'text-red-400/80' : 'text-purple-400/70'}"
            ></ion-icon>
        {/if}

        <select
            bind:value
            {disabled}
            class="min-h-12 w-full appearance-none rounded-xl border bg-neutral-950/80 py-3 pr-10 text-base text-white transition-all outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm {icon ? 'pl-10' : 'pl-4'} {error
                ? 'border-red-500/60 focus:border-red-400 focus:shadow-[0_0_15px_rgba(239,68,68,0.35)]'
                : 'border-purple-500/30 focus:border-purple-400 focus:shadow-[0_0_15px_rgba(168,85,247,0.35)]'} {className}"
            {...rest}
        >
            {#if placeholder}
                <option value="" disabled hidden>{placeholder}</option>
            {/if}

            {#each normalizedOptions as opt}
                <option value={opt.value} class="bg-neutral-950 text-white">
                    {opt.label}
                </option>
            {/each}
        </select>

        <ion-icon
            name="chevron-down-outline"
            class="pointer-events-none absolute right-3.5 text-lg text-purple-400/80"
        ></ion-icon>
    </div>

    {#if error}
        <p class="flex items-center gap-1.5 text-xs font-medium text-red-400">
            <ion-icon name="alert-circle-outline" class="text-sm"></ion-icon>
            <span>{error}</span>
        </p>
    {/if}
</div>