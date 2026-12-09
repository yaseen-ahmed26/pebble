<script>
    let {
        checked = $bindable(false),
        label = "",
        description = "",
        icon = "",
        activeIcon = "",
        disabled = false,
        class: className = "",
        ...rest
    } = $props();

    let displayIcon = $derived(checked && activeIcon ? activeIcon : icon);
</script>

<label
    class="flex min-h-12 w-full items-center justify-between gap-4 rounded-xl border border-purple-500/25 bg-neutral-950/60 px-4 py-3 transition-all {disabled
        ? 'cursor-not-allowed opacity-50'
        : 'cursor-pointer hover:border-purple-400/50'} {className}"
>
    <span class="flex items-center gap-3">
        {#if displayIcon}
            <ion-icon name={displayIcon} class="shrink-0 text-lg text-purple-400"></ion-icon>
        {/if}

        <span class="flex flex-col">
            {#if label}
                <span class="text-sm font-medium text-purple-200">{label}</span>
            {/if}
            {#if description}
                <span class="text-xs text-neutral-400">{description}</span>
            {/if}
        </span>
    </span>

    <span class="relative inline-flex shrink-0 items-center">
        <input
            type="checkbox"
            bind:checked
            {disabled}
            class="peer sr-only"
            {...rest}
        />
        <span class="h-6 w-11 rounded-full border border-purple-500/30 bg-neutral-800 transition-colors peer-checked:border-purple-400 peer-checked:bg-purple-600 peer-checked:shadow-[0_0_12px_rgba(168,85,247,0.6)] peer-focus-visible:ring-2 peer-focus-visible:ring-purple-400/60"></span>
        <span class="pointer-events-none absolute left-0.5 h-5 w-5 rounded-full bg-neutral-300 transition-all peer-checked:translate-x-5 peer-checked:bg-white"></span>
    </span>
</label>