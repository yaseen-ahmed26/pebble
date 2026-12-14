<script>
// @ts-nocheck

    import Icon from "./icon.svelte";

    let {
        icon = "",
        label = "",
        variant = "default",
        size = "md",
        color = "",
        brand = true,
        rounded = false,
        glow = false,
        disabled = false,
        href = "",
        external = false,
        class: className = "",
        ...rest
    } = $props();

    const variants = {
        default: "border-purple-500/30 bg-neutral-900/75 text-purple-300 hover:border-purple-400/60 hover:bg-purple-500/15",
        purple: "border-purple-500 bg-purple-600 text-white hover:bg-purple-500",
        ghost: "border-transparent bg-transparent text-neutral-400 hover:bg-white/5 hover:text-white",
        bordered: "border-neutral-700 bg-transparent text-neutral-300 hover:border-purple-400 hover:text-purple-300",
        glass: "border-white/10 bg-white/5 text-white backdrop-blur-xl hover:bg-white/10",
        danger: "border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20",
        success: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20",
    };

    const sizes = {
        xs: "size-11 sm:size-7",
        sm: "size-11 sm:size-9",
        md: "size-11",
        lg: "size-12",
        xl: "size-14"
    };

    const iconSizes = {
        xs: 14,
        sm: 18,
        md: 20,
        lg: 24,
        xl: 28
    };
</script>

<svelte:element
    this={href && !disabled ? "a" : "button"}
    href={href && !disabled ? href : undefined}
    type={!href || disabled ? "button" : undefined}
    target={href && external ? "_blank" : undefined}
    rel={href && external ? "noopener noreferrer" : undefined}
    disabled={!href || disabled ? disabled : undefined}
    aria-label={label}
    title={label || undefined}
    class="
        inline-flex shrink-0 items-center justify-center
        border transition-all duration-200
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-purple-400
        motion-reduce:transition-none
        {variants[variant] ?? variants.default}
        {sizes[size] ?? sizes.md}
        {rounded ? 'rounded-full' : 'rounded-xl'}
        {disabled
            ? 'cursor-not-allowed opacity-40'
            : 'cursor-pointer hover:-translate-y-0.5 active:scale-95'}
        {className}
    "
    {...rest}
>
    <Icon
        name={typeof icon === "string" ? icon : ""}
        logo={typeof icon === "object" ? icon : undefined}
        size={iconSizes[size] ?? iconSizes.md}
        {color}
        {brand}
        {glow}
    />
</svelte:element>