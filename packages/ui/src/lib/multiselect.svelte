<script>
// @ts-nocheck

    let {
        options = [],
        value = $bindable([]),
        label = "",
        placeholder = "Select options...",
        searchPlaceholder = "Search options...",
        emptyText = "No options found.",
        variant = "default",
        size = "md",
        icon = "",
        searchable = true,
        clearable = true,
        selectAll = true,
        creatable = false,
        disabled = false,
        max = undefined,
        error = "",
        hint = "",
        onchange = undefined,
        oncreate = undefined,
        class: className = "",
        ...rest
    } = $props();

    const id = $props.id();

    let root;
    let trigger;
    // svelte-ignore non_reactive_update
    let searchInput = "";
    let optionButtons = [];

    let open = $state(false);
    let query = $state("");
    let created = $state([]);

    const variants = {
        default: "border-neutral-700 bg-neutral-900/80",
        bordered: "border-neutral-600 bg-transparent",
        filled: "border-transparent bg-neutral-800",
        glass: "border-white/10 bg-white/5 backdrop-blur-xl",
        primary: "border-purple-500/30 bg-purple-500/5",
    };

    const sizes = {
        sm: "min-h-11 px-3 py-2 text-sm",
        md: "min-h-12 px-3.5 py-2.5 text-sm",
        lg: "min-h-14 px-4 py-3 text-base"
    };

    const chipStyles = {
        default: "border-purple-500/20 bg-purple-500/15 text-purple-200",
        bordered: "border-neutral-600 bg-neutral-800 text-neutral-200",
        filled: "border-neutral-600 bg-neutral-700 text-white",
        glass: "border-white/10 bg-white/10 text-white",
        primary: "border-purple-500/30 bg-purple-500/20 text-purple-200",
    };

    let normalized = $derived(
        options.map(option =>
            typeof option === "string"
                ? { label: option, value: option }
                : option
        )
    );

    let allOptions = $derived([
        ...normalized,
        ...created.filter(item =>
            !normalized.some(option => option.value === item.value)
        )
    ]);

    let filtered = $derived(
        allOptions.filter(option => {
            const search = query.trim().toLowerCase();

            return (
                option.label.toLowerCase().includes(search) ||
                option.description?.toLowerCase().includes(search)
            );
        })
    );

    let selected = $derived(
        value.map(item =>
            allOptions.find(option => option.value === item)
                ?? { label: String(item), value: item }
        )
    );

    let limitReached = $derived(
        max !== undefined && value.length >= max
    );

    let selectable = $derived(
        filtered.filter(option => !option.disabled)
    );

    let allSelected = $derived(
        selectable.length > 0 &&
        selectable.every(option => value.includes(option.value))
    );

    let canCreate = $derived(
        creatable &&
        query.trim().length > 0 &&
        !allOptions.some(option =>
            option.label.toLowerCase() === query.trim().toLowerCase() ||
            option.value === query.trim()
        )
    );

    function update(next) {
        value = next;
        onchange?.(value);
    }

    function toggleOption(option) {
        if (disabled || option.disabled) return;

        if (value.includes(option.value)) {
            update(value.filter(item => item !== option.value));
        } else if (!limitReached) {
            update([...value, option.value]);
        }
    }

    function removeOption(option) {
        if (disabled || option.disabled) return;

        update(value.filter(item => item !== option.value));
    }

    function clearSelection() {
        if (disabled) return;

        update(
            value.filter(item =>
                allOptions.some(option =>
                    option.value === item && option.disabled
                )
            )
        );

        query = "";
    }

    function toggleAll() {
        if (disabled) return;

        if (allSelected) {
            update(
                value.filter(item =>
                    !selectable.some(option => option.value === item)
                )
            );

            return;
        }

        const additions = selectable
            .filter(option => !value.includes(option.value))
            .map(option => option.value);

        const available = max === undefined
            ? additions.length
            : Math.max(0, max - value.length);

        update([...value, ...additions.slice(0, available)]);
    }

    function createOption() {
        if (!canCreate || limitReached || disabled) return;

        const text = query.trim();

        const option = {
            label: text,
            value: text
        };

        created = [...created, option];

        update([...value, text]);

        oncreate?.(option);

        query = "";

        searchInput?.focus();
    }

    function close(focus = false) {
        open = false;
        query = "";

        if (focus) trigger?.focus();
    }

    function toggleDropdown() {
        if (disabled) return;

        if (open) {
            close();
            return;
        }

        open = true;

        requestAnimationFrame(() => {
            if (!open) return;

            if (searchable) {
                searchInput?.focus({ preventScroll: true });
            } else {
                focusOption(0);
            }
        });
    }

    function focusOption(position) {
        const available = optionButtons
            .slice(0, filtered.length)
            .filter(button => button && !button.disabled);

        if (!available.length) return;

        const index = (position + available.length) % available.length;

        available[index]?.focus();
    }

    function handleOptionKeydown(event) {
        const available = optionButtons
            .slice(0, filtered.length)
            .filter(button => button && !button.disabled);

        const current = available.indexOf(event.currentTarget);

        if (event.key === "ArrowDown") {
            event.preventDefault();
            focusOption(current + 1);
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();

            if (current === 0 && searchable) {
                searchInput?.focus();
            } else {
                focusOption(current - 1);
            }
        }

        if (event.key === "Home") {
            event.preventDefault();
            focusOption(0);
        }

        if (event.key === "End") {
            event.preventDefault();
            focusOption(-1);
        }
    }

    function handleSearchKeydown(event) {
        if (event.isComposing) return;

        if (event.key === "ArrowDown") {
            event.preventDefault();
            focusOption(0);
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            focusOption(-1);
        }

        if (event.key === "Enter") {
            event.preventDefault();

            if (canCreate && !limitReached) {
                createOption();
            } else {
                const first = filtered.find(option =>
                    !option.disabled &&
                    (!limitReached || value.includes(option.value))
                );

                if (first) toggleOption(first);
            }
        }

        if (
            event.key === "Backspace" &&
            query === "" &&
            selected.length
        ) {
            const last = selected.findLast(option => !option.disabled);

            if (last) removeOption(last);
        }
    }

    function handleOutside(event) {
        if (open && root && !root.contains(event.target)) {
            close();
        }
    }

    $effect(() => {
        if (disabled) {
            open = false;
            query = "";
        }
    });
</script>

<svelte:window
    onpointerdown={handleOutside}
    onkeydown={(event) => {
        if (open && event.key === "Escape") {
            event.preventDefault();
            close(true);
        }
    }}
/>

<div
    bind:this={root}
    class="relative w-full min-w-0 {className}"
    onfocusout={(event) => {
        if (
            event.relatedTarget &&
            !root.contains(event.relatedTarget)
        ) {
            close();
        }
    }}
    {...rest}
>
    {#if label || max !== undefined}
        <div class="mb-2 flex items-center justify-between gap-3">
            {#if label}
                <label
                    for="{id}-trigger"
                    class="text-sm font-medium text-neutral-200"
                >
                    {label}
                </label>
            {/if}

            {#if max !== undefined}
                <span
                    class="
                        ml-auto shrink-0 text-xs tabular-nums
                        {limitReached ? 'text-purple-300' : 'text-neutral-500'}
                    "
                >
                    {value.length}/{max}
                </span>
            {/if}
        </div>
    {/if}

    <div
        class="
            flex w-full min-w-0 items-center gap-2
            rounded-xl border transition-all duration-200
            {variants[variant] ?? variants.default}
            {sizes[size] ?? sizes.md}
            {open
                ? 'ring-2 ring-purple-500/25'
                : ''}
            {error
                ? 'ring-1 ring-red-500/70'
                : ''}
            {disabled ? 'cursor-not-allowed opacity-50' : ''}
        "
    >
        {#if icon}
            <ion-icon
                name={icon}
                aria-hidden="true"
                class="shrink-0 text-lg text-neutral-400"
            ></ion-icon>
        {/if}

        <div class="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
            {#each selected as option (option.value)}
                <span
                    class="
                        inline-flex min-h-8 max-w-full items-center
                        gap-1 rounded-lg border pl-2.5 pr-1
                        text-xs font-medium
                        {chipStyles[variant] ?? chipStyles.default}
                        {option.disabled ? 'opacity-60' : ''}
                    "
                >
                    {#if option.icon}
                        <ion-icon
                            name={option.icon}
                            aria-hidden="true"
                            class="shrink-0 text-sm"
                        ></ion-icon>
                    {/if}

                    <span class="min-w-0 truncate">
                        {option.label}
                    </span>

                    <button
                        type="button"
                        aria-label="Remove {option.label}"
                        disabled={disabled || option.disabled}
                        onclick={() => removeOption(option)}
                        class="
                            flex size-8 shrink-0 cursor-pointer
                            items-center justify-center rounded-md
                            transition-colors hover:bg-white/10
                            disabled:cursor-not-allowed
                            focus-visible:outline-2
                            focus-visible:outline-purple-400
                        "
                    >
                        <ion-icon
                            name="close-outline"
                            aria-hidden="true"
                            class="text-base"
                        ></ion-icon>
                    </button>
                </span>
            {/each}

            <!-- svelte-ignore a11y_role_supports_aria_props_implicit -->
            <button
                bind:this={trigger}
                id="{id}-trigger"
                type="button"
                aria-label={label || placeholder}
                aria-expanded={open}
                aria-controls="{id}-options"
                aria-invalid={Boolean(error)}
                aria-describedby={error || hint ? `${id}-help` : undefined}
                {disabled}
                onclick={toggleDropdown}
                class="
                    min-h-8 min-w-10 flex-1 cursor-pointer
                    rounded-md text-left text-neutral-500
                    focus-visible:outline-2
                    focus-visible:outline-purple-400
                    disabled:cursor-not-allowed
                "
            >
                {#if !selected.length}
                    {placeholder}
                {:else}
                    <span class="text-xs">
                        {limitReached ? "" : "Add..."}
                    </span>
                {/if}
            </button>
        </div>

        {#if clearable && selected.some(option => !option.disabled)}
            <button
                type="button"
                aria-label="Clear selection"
                {disabled}
                onclick={clearSelection}
                class="
                    flex size-8 shrink-0 cursor-pointer
                    items-center justify-center rounded-lg
                    text-neutral-500 transition-colors
                    hover:bg-neutral-800 hover:text-white
                    focus-visible:outline-2
                    focus-visible:outline-purple-400
                "
            >
                <ion-icon
                    name="close-outline"
                    aria-hidden="true"
                    class="text-lg"
                ></ion-icon>
            </button>
        {/if}

        <button
            type="button"
            aria-label={open ? "Close options" : "Open options"}
            aria-expanded={open}
            aria-controls="{id}-options"
            {disabled}
            onclick={toggleDropdown}
            class="
                flex size-8 shrink-0 cursor-pointer items-center
                justify-center rounded-lg text-neutral-400
                transition-colors hover:text-white
                focus-visible:outline-2
                focus-visible:outline-purple-400
            "
        >
            <ion-icon
                name="chevron-down-outline"
                aria-hidden="true"
                class="
                    text-lg transition-transform duration-200
                    motion-reduce:transition-none
                    {open ? 'rotate-180 text-purple-300' : ''}
                "
            ></ion-icon>
        </button>
    </div>

    <div id="{id}-options" hidden={!open}>
        {#if open}
            <div
                class="
                    mt-2 flex max-h-[min(24rem,60dvh)] w-full
                    flex-col overflow-hidden rounded-xl
                    border border-neutral-700/80
                    bg-neutral-900 shadow-2xl
                    sm:absolute sm:z-50
                "
            >
                {#if searchable}
                    <div class="shrink-0 border-b border-neutral-800 p-2">
                        <div class="flex items-center gap-2 rounded-lg bg-neutral-950/60 px-3">
                            <ion-icon
                                name="search-outline"
                                aria-hidden="true"
                                class="shrink-0 text-neutral-500"
                            ></ion-icon>

                            <input
                                bind:this={searchInput}
                                bind:value={query}
                                onkeydown={handleSearchKeydown}
                                placeholder={searchPlaceholder}
                                aria-label={searchPlaceholder}
                                autocomplete="off"
                                class="
                                    min-h-11 w-full min-w-0 bg-transparent
                                    text-base text-white outline-none
                                    placeholder:text-neutral-500
                                    sm:text-sm
                                "
                            />

                            {#if query}
                                <button
                                    type="button"
                                    aria-label="Clear search"
                                    onclick={() => {
                                        query = "";
                                        searchInput?.focus();
                                    }}
                                    class="flex size-8 shrink-0 items-center justify-center text-neutral-400"
                                >
                                    <ion-icon
                                        name="close-outline"
                                        aria-hidden="true"
                                    ></ion-icon>
                                </button>
                            {/if}
                        </div>
                    </div>
                {/if}

                {#if selectAll && selectable.length > 0}
                    <div class="flex shrink-0 items-center justify-between gap-2 border-b border-neutral-800 px-3">
                        <button
                            type="button"
                            onclick={toggleAll}
                            disabled={limitReached && !allSelected}
                            class="
                                min-h-11 cursor-pointer text-xs
                                font-medium text-purple-300
                                hover:text-purple-200
                                disabled:cursor-not-allowed
                                disabled:opacity-40
                            "
                        >
                            {allSelected ? "Deselect all" : "Select all"}
                        </button>

                        <span class="text-xs text-neutral-500">
                            {value.length} selected
                        </span>
                    </div>
                {/if}

                <div
                    role="group"
                    aria-label={label || "Options"}
                    class="min-h-0 overflow-y-auto overscroll-contain p-1.5"
                >
                    {#each filtered as option, i (option.value)}
                        {@const checked = value.includes(option.value)}
                        {@const unavailable = option.disabled || (limitReached && !checked)}

                        <button
                            bind:this={optionButtons[i]}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            disabled={unavailable}
                            onclick={() => toggleOption(option)}
                            onkeydown={handleOptionKeydown}
                            class="
                                flex min-h-11 w-full cursor-pointer
                                items-center gap-3 rounded-lg
                                px-3 py-2.5 text-left
                                transition-colors duration-150
                                focus-visible:outline-2
                                focus-visible:-outline-offset-2
                                focus-visible:outline-purple-400
                                disabled:cursor-not-allowed
                                disabled:opacity-40
                                {checked
                                    ? 'bg-purple-500/10 text-purple-200'
                                    : 'text-neutral-300 hover:bg-neutral-800'}
                            "
                        >
                            <span
                                class="
                                    flex size-5 shrink-0 items-center
                                    justify-center rounded-md border
                                    transition-colors
                                    {checked
                                        ? 'border-purple-500 bg-purple-500 text-white'
                                        : 'border-neutral-600 bg-neutral-950/50'}
                                "
                            >
                                {#if checked}
                                    <ion-icon
                                        name="checkmark-outline"
                                        aria-hidden="true"
                                        class="text-sm"
                                    ></ion-icon>
                                {/if}
                            </span>

                            {#if option.icon}
                                <ion-icon
                                    name={option.icon}
                                    aria-hidden="true"
                                    class="shrink-0 text-lg"
                                ></ion-icon>
                            {/if}

                            <span class="flex min-w-0 flex-1 flex-col gap-0.5">
                                <span class="wrap-anywhere text-sm font-medium">
                                    {option.label}
                                </span>

                                {#if option.description}
                                    <span class="wrap-anywhere text-xs text-neutral-500">
                                        {option.description}
                                    </span>
                                {/if}
                            </span>
                        </button>
                    {:else}
                        {#if !canCreate}
                            <div class="px-4 py-8 text-center text-sm text-neutral-500">
                                {emptyText}
                            </div>
                        {/if}
                    {/each}

                    {#if canCreate}
                        <button
                            type="button"
                            disabled={limitReached}
                            onclick={createOption}
                            class="
                                flex min-h-11 w-full cursor-pointer
                                items-center gap-2 rounded-lg px-3 py-2
                                text-left text-sm text-purple-300
                                hover:bg-purple-500/10
                                disabled:opacity-40
                            "
                        >
                            <ion-icon
                                name="add-outline"
                                aria-hidden="true"
                                class="shrink-0 text-lg"
                            ></ion-icon>

                            <span class="wrap-anywhere">
                                Create "{query.trim()}"
                            </span>
                        </button>
                    {/if}
                </div>

                {#if limitReached}
                    <div class="shrink-0 border-t border-neutral-800 px-3 py-2 text-xs text-purple-300">
                        Maximum of {max} selections reached.
                    </div>
                {/if}

                <div class="shrink-0 border-t border-neutral-800 p-2 sm:hidden">
                    <button
                        type="button"
                        onclick={() => close(true)}
                        class="
                            min-h-11 w-full rounded-lg
                            bg-purple-500/15 text-sm
                            font-medium text-purple-300
                        "
                    >
                        Done
                    </button>
                </div>
            </div>
        {/if}
    </div>

    {#if error}
        <p
            id="{id}-help"
            role="alert"
            class="mt-1.5 text-xs text-red-400"
        >
            {error}
        </p>
    {:else if hint}
        <p id="{id}-help" class="mt-1.5 text-xs text-neutral-500">
            {hint}
        </p>
    {/if}
</div>