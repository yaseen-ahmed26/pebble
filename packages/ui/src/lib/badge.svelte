<script lang="ts">
    type Style = "purple" | "blue";

    interface Props {
        style?: Style;
        variant?: keyof typeof variants;
        icon?: string;
        size?: keyof typeof sizes;
        text?: string;
        weight?: keyof typeof weights;
        pill?: boolean;
    }

    let {
        style = "purple",
        variant = "default",
        icon = "",
        size = "md",
        text = "",
        weight = "medium",
        pill = false,
    }: Props = $props();

    const variants = {
        default: {
            purple: "border-purple-300/70 bg-purple-700/20 text-purple-300",
            blue: "border-blue-300/70 bg-blue-500/20 text-blue-300"
        },
        error: {
            purple: "border-red-300/70 bg-red-700/20 text-red-200",
            blue: "border-red-400/70 bg-red-600/20 text-red-300"
        },
        success: {
            purple: "border-emerald-400/70 bg-emerald-700/20 text-emerald-300",
            blue: "border-emerald-400/70 bg-emerald-600/20 text-emerald-300"
        },
        warning: {
            purple: "border-amber-400/70 bg-amber-600/20 text-amber-300",
            blue: "border-amber-400/70 bg-amber-700/20 text-amber-300"
        }
    };

    const sizes = {
        xs: "px-1 py-0.5 text-[10px]",
        sm: "px-2 py-1 text-xs",
        md: "px-3 py-1.5 text-sm",
        lg: "px-4 py-2 text-base"
    };

    const weights = {
        medium: "font-medium",
        bold: "font-bold"
    }
</script>

<span 
    class="
        inline-flex gap-2 items-center border whitespace-nowrap
        {weights[weight] ?? weights.medium} 
        {sizes[size] ?? sizes.md} 
        {(variants[variant] ?? variants.default)[style]}
        {pill? "rounded-full" : "rounded-md"}
">
    {#if icon}
        <ion-icon name={icon}></ion-icon>
    {/if}
    
    {text}
</span>