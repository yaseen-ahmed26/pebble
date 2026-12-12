<script>
// @ts-nocheck

    let {
        name = "",
        logo = undefined,
        path = "",
        viewBox = "0 0 24 24",
        size = "md",
        variant = "default",
        color = "",
        brand = true,
        rounded = false,
        glow = false,
        animation = "none",
        label = "",
        class: className = "",
        ...rest
    } = $props();

    const sizes = {
        xs: 12,
        sm: 16,
        md: 20,
        lg: 24,
        xl: 32,
        "2xl": 40,
        "3xl": 48,
        "4xl": 64
    };

    const variants = {
        default: "",
        filled: "bg-neutral-800",
        bordered: "border border-neutral-700",
        glass: "border border-white/10 bg-white/5 backdrop-blur-xl",
        primary: "border border-purple-500/20 bg-purple-500/10",
        gradient: "border border-purple-500/20 bg-linear-to-br from-purple-500/20 to-indigo-500/10",
        brand: "border border-transparent",
        solid: "border border-transparent"
    };

    const animations = {
        none: "",
        spin: "motion-safe:animate-spin",
        pulse: "motion-safe:animate-pulse",
        bounce: "motion-safe:animate-bounce",
        ping: "motion-safe:animate-ping"
    };

    let pixels = $derived(
        typeof size === "number"
            ? size
            : sizes[size] ?? sizes.md
    );

    let brandColor = $derived(
        logo?.hex ? `#${logo.hex}` : ""
    );

    let resolvedColor = $derived(
        color ||
        (variant === "solid"
            ? "#ffffff"
            : brand && brandColor
                ? brandColor
                : variant === "primary" || variant === "gradient"
                    ? "#d8b4fe"
                    : "currentColor")
    );

    let backgroundColor = $derived(
        variant === "brand" && brandColor
            ? `${brandColor}20`
            : variant === "solid"
                ? brandColor || "#9333ea"
                : undefined
    );

    let svgPath = $derived(logo?.path || path);

    let containerSize = $derived(
        variant === "default"
            ? pixels
            : Math.round(pixels * 1.85)
    );
</script>

<span
    role={label ? "img" : undefined}
    aria-label={label || undefined}
    aria-hidden={label ? undefined : "true"}
    style:width="{containerSize}px"
    style:height="{containerSize}px"
    style:color={resolvedColor}
    style:background-color={backgroundColor}
    style:border-radius={variant === "default"
        ? undefined
        : rounded
            ? "9999px"
            : `${Math.round(containerSize * 0.25)}px`}
    class="
        inline-flex shrink-0 items-center justify-center
        align-middle transition-colors duration-200
        {variants[variant] ?? variants.default}
        {className}
    "
    {...rest}
>
    <span
        style:width="{pixels}px"
        style:height="{pixels}px"
        style:font-size="{pixels}px"
        style:filter={glow
            ? `drop-shadow(0 0 ${Math.round(pixels * 0.3)}px currentColor)`
            : undefined}
        class="
            inline-flex shrink-0 items-center justify-center
            leading-none
            {animations[animation] ?? animations.none}
        "
    >
        {#if svgPath}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                {viewBox}
                width="100%"
                height="100%"
                fill="currentColor"
                aria-hidden="true"
                focusable="false"
            >
                <path d={svgPath}></path>
            </svg>
        {:else if name}
            <ion-icon
                {name}
                aria-hidden="true"
                class="size-full"
            ></ion-icon>
        {/if}
    </span>
</span>