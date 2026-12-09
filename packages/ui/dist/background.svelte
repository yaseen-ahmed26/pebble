<script>
    let {
        center = true,
        class: className = "",
        children = undefined
    } = $props();
</script>

<section
    class="relative flex min-h-dvh flex-col overflow-hidden bg-neutral-950 px-4 py-6 text-white selection:bg-purple-500 selection:text-white sm:px-6 {center
        ? 'items-center justify-center sm:py-12'
        : 'justify-start sm:pt-24 sm:pb-12'} {className}"
>
    <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#a855f712_1px,transparent_1px),linear-gradient(to_bottom,#a855f712_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_65%,transparent_100%)] sm:bg-[size:36px_36px]"></div>
    <div class="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/25 blur-[110px] sm:h-80 sm:w-80 sm:blur-[130px]"></div>

    <div class="relative z-10 w-full {center ? 'my-auto' : 'flex-1'}">
        {#if children}
            {@render children()}
        {/if}
    </div>
</section>