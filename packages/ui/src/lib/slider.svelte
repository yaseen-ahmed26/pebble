<script>
// @ts-nocheck

    let {
        value = $bindable(50),
        min = 0,
        max = 100,
        step = 1,
        label = "",
        description = "",
        icon = "",
        endIcon = "",
        variant = "default",
        size = "md",
        prefix = "",
        suffix = "",
        showValue = true,
        showLimits = false,
        ticks = false,
        glow = false,
        disabled = false,
        class: className = "",
        ...rest
    } = $props();

    const id = $props.id();

    const variants = {
        default: {
            track: "#a855f7",
            thumb: "#c084fc",
            text: "text-purple-300"
        },
        neutral: {
            track: "#a3a3a3",
            thumb: "#e5e5e5",
            text: "text-neutral-200"
        },
        gradient: {
            track: "linear-gradient(90deg, #8b5cf6, #a855f7, #ec4899)",
            thumb: "#d8b4fe",
            text: "text-purple-200"
        }
    };

    const sizes = {
        sm: {
            track: 4,
            thumb: 14
        },
        md: {
            track: 6,
            thumb: 18
        },
        lg: {
            track: 10,
            thumb: 22
        }
    };

    let style = $derived(variants[variant] ?? variants.default);

    let dimensions = $derived(sizes[size] ?? sizes.md);

    let percentage = $derived(
        max > min
            ? Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100))
            : 0
    );

    let tickCount = $derived(
        step > 0 && max > min
            ? Math.floor((max - min) / step)
            : 0
    );
</script>

<div
    class="
        w-full min-w-0
        {disabled ? 'opacity-45' : ''}
        {className}
    "
>
    {#if label || showValue}
        <div class="mb-1 flex items-center justify-between gap-3">
            {#if label}
                <label
                    for={id}
                    class="min-w-0 wrap-anywhere text-sm font-medium text-neutral-200"
                >
                    {label}
                </label>
            {/if}

            {#if showValue}
                <output
                    for={id}
                    class="
                        ml-auto shrink-0 rounded-lg
                        bg-white/5 px-2.5 py-1
                        text-xs font-medium tabular-nums
                        {style.text}
                    "
                >
                    {prefix}{value}{suffix}
                </output>
            {/if}
        </div>
    {/if}

    {#if description}
        <p
            id="{id}-description"
            class="mb-1 text-xs text-neutral-500"
        >
            {description}
        </p>
    {/if}

    <div class="flex min-w-0 items-center gap-3">
        {#if icon}
            <ion-icon
                name={icon}
                aria-hidden="true"
                class="shrink-0 text-xl text-neutral-400"
            ></ion-icon>
        {/if}

        <div
            class="relative flex min-h-11 min-w-0 flex-1 items-center"
            style:--track-height="{dimensions.track}px"
            style:--thumb-size="{dimensions.thumb}px"
            style:--thumb-color={style.thumb}
            style:--thumb-glow={glow
                ? `0 0 14px ${style.thumb}80`
                : "0 2px 6px rgb(0 0 0 / 0.35)"}
        >
            <div
                aria-hidden="true"
                class="pointer-events-none absolute inset-x-0 overflow-hidden rounded-full bg-neutral-800"
                style:height="{dimensions.track}px"
            >
                <div
                    class="h-full rounded-full"
                    style:width="calc({percentage}% + {(0.5 - percentage / 100) * dimensions.thumb}px)"
                    style:background={style.track}
                ></div>

                {#if ticks && tickCount > 0 && tickCount <= 50}
                    <div
                        class="absolute inset-y-0"
                        style:left="{dimensions.thumb / 2}px"
                        style:right="{dimensions.thumb / 2}px"
                    >
                        {#each Array(tickCount + 1) as _, i}
                            <span
                                class="absolute top-1/2 size-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50"
                                style:left="{(i * step / (max - min)) * 100}%"
                            ></span>
                        {/each}
                    </div>
                {/if}
            </div>

            <input
                {id}
                type="range"
                bind:value
                {min}
                {max}
                {step}
                {disabled}
                aria-label={label || "Slider"}
                aria-valuetext="{prefix}{value}{suffix}"
                aria-describedby={description ? `${id}-description` : undefined}
                class="pebble-slider relative z-10 h-11 w-full min-w-0"
                {...rest}
            />
        </div>

        {#if endIcon}
            <ion-icon
                name={endIcon}
                aria-hidden="true"
                class="shrink-0 text-xl {style.text}"
            ></ion-icon>
        {/if}
    </div>

    {#if showLimits}
        <div class="flex items-center justify-between text-xs tabular-nums text-neutral-500">
            <span>{prefix}{min}{suffix}</span>
            <span>{prefix}{max}{suffix}</span>
        </div>
    {/if}
</div>

<style>
    .pebble-slider {
        appearance: none;
        -webkit-appearance: none;
        background: transparent;
        cursor: pointer;
        margin: 0;
        padding: 0;
        touch-action: pan-y;
    }

    .pebble-slider:disabled {
        cursor: not-allowed;
    }

    .pebble-slider:focus-visible {
        outline: 2px solid var(--thumb-color);
        outline-offset: 2px;
        border-radius: 12px;
    }

    .pebble-slider::-webkit-slider-runnable-track {
        height: var(--track-height);
        border-radius: 9999px;
        background: transparent;
    }

    .pebble-slider::-moz-range-track {
        height: var(--track-height);
        border-radius: 9999px;
        background: transparent;
    }

    .pebble-slider::-moz-range-progress {
        background: transparent;
    }

    .pebble-slider::-webkit-slider-thumb {
        appearance: none;
        -webkit-appearance: none;
        width: var(--thumb-size);
        height: var(--thumb-size);
        margin-top: calc(
            (var(--track-height) - var(--thumb-size)) / 2
        );
        border: 2px solid rgb(255 255 255 / 0.35);
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow: var(--thumb-glow);
        transition: transform 150ms ease;
    }

    .pebble-slider::-moz-range-thumb {
        box-sizing: border-box;
        width: var(--thumb-size);
        height: var(--thumb-size);
        border: 2px solid rgb(255 255 255 / 0.35);
        border-radius: 50%;
        background: var(--thumb-color);
        box-shadow: var(--thumb-glow);
        transition: transform 150ms ease;
    }

    .pebble-slider:not(:disabled):active::-webkit-slider-thumb {
        transform: scale(1.25);
    }

    .pebble-slider:not(:disabled):active::-moz-range-thumb {
        transform: scale(1.25);
    }

    @media (hover: hover) {
        .pebble-slider:not(:disabled):hover::-webkit-slider-thumb {
            transform: scale(1.15);
        }

        .pebble-slider:not(:disabled):hover::-moz-range-thumb {
            transform: scale(1.15);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .pebble-slider::-webkit-slider-thumb {
            transition: none;
        }

        .pebble-slider::-moz-range-thumb {
            transition: none;
        }
    }
</style>