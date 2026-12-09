<script>
    let {
        value = $bindable(""),
        label = "",
        type = "text",
        icon = "",
        placeholder = "",
        variant = "default",
        multiline = false,
        rows = 5,
        clearable = false,
        error = "",
        class: className = "",
        ...rest
    } = $props();

    let showPassword = $state(false);

    let effectiveType = $derived(
        type === "password" ? (showPassword ? "text" : "password") : type
    );

    let hasRightAction = $derived(
        type === "password" || (clearable && String(value ?? "").length > 0)
    );

    const variants = {
        default:
            "rounded-xl border border-purple-500/30 bg-neutral-950/80 focus:border-purple-400 focus:shadow-[0_0_15px_rgba(168,85,247,0.35)]",
        glass:
            "rounded-xl border border-purple-500/30 bg-neutral-900/75 backdrop-blur-md focus:border-purple-400 focus:shadow-[0_0_20px_rgba(168,85,247,0.35)]",
        ghost:
            "rounded-none border-0 border-b border-purple-500/30 bg-transparent px-1 focus:border-purple-400"
    };

    const errorVariant =
        "rounded-xl border border-red-500/60 bg-neutral-950/80 focus:border-red-400 focus:shadow-[0_0_15px_rgba(239,68,68,0.35)]";

    let fieldClasses = $derived(
        `w-full text-base text-white placeholder-neutral-500 transition-all outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm ${
            // @ts-ignore
            error ? errorVariant : (variants[variant] ?? variants.default)
        } ${
            multiline
                ? "resize-y p-3.5 leading-relaxed"
                : `min-h-12 py-3 ${icon && variant !== "ghost" ? "pl-10" : variant === "ghost" ? "px-1" : "px-4"} ${hasRightAction ? "pr-11" : "pr-4"}`
        } ${className}`
    );
</script>

<div class="flex w-full flex-col gap-2">
    {#if label}
        <!-- svelte-ignore a11y_label_has_associated_control -->
        <label class="text-sm font-medium text-purple-200">
            {label}
        </label>
    {/if}

    {#if multiline}
        <textarea bind:value {rows} {placeholder} class={fieldClasses} {...rest}></textarea>
    {:else}
        <div class="relative flex items-center">
            {#if icon && variant !== "ghost"}
                <ion-icon
                    name={icon}
                    class="pointer-events-none absolute left-3.5 text-lg {error ? 'text-red-400/80' : 'text-purple-400/70'}"
                ></ion-icon>
            {/if}

            <input
                type={effectiveType}
                bind:value
                {placeholder}
                class={fieldClasses}
                {...rest}
            />

            {#if type === "password"}
                <button
                    type="button"
                    tabindex="-1"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onclick={() => (showPassword = !showPassword)}
                    class="absolute right-3 flex h-8 w-8 items-center justify-center rounded-lg text-purple-300/70 transition-colors hover:bg-purple-500/15 hover:text-white"
                >
                    <ion-icon name={showPassword ? "eye-off-outline" : "eye-outline"} class="text-lg"></ion-icon>
                </button>
            {:else if clearable && String(value ?? "").length > 0}
                <button
                    type="button"
                    tabindex="-1"
                    aria-label="Clear input"
                    onclick={() => (value = "")}
                    class="absolute right-3 flex h-8 w-8 items-center justify-center rounded-lg text-purple-300/70 transition-colors hover:bg-purple-500/15 hover:text-white"
                >
                    <ion-icon name="close-outline" class="text-lg"></ion-icon>
                </button>
            {/if}
        </div>
    {/if}

    {#if error}
        <p class="flex items-center gap-1.5 text-xs font-medium text-red-400">
            <ion-icon name="alert-circle-outline" class="text-sm"></ion-icon>
            <span>{error}</span>
        </p>
    {/if}
</div>