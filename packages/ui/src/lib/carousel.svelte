<script>
// @ts-nocheck

    import { onMount } from "svelte";

    let {
        items = [],
        index = $bindable(0),
        visible = 1,
        gap = "md",
        variant = "default",
        arrows = true,
        dots = true,
        autoplay = false,
        interval = 5000,
        loop = true,
        label = "Carousel",
        class: className = "",
        children = undefined,
        ...rest
    } = $props();

    let track;
    let hovered = $state(false);
    let focused = $state(false);
    let paused = $state(false);
    let reducedMotion = $state(false);
    let maxIndex = $state(0);
    let scrolling = false;
    let scrollTimer;
    let lastIndex = -1;

    const gaps = {
        none: "0px",
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px"
    };

    const buttonStyles = {
        default: "border-neutral-700 bg-neutral-900 text-neutral-300 hover:border-purple-500/50 hover:text-purple-300",
        glass: "border-white/10 bg-white/5 text-white backdrop-blur-xl hover:bg-white/10",
        primary: "border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20"
    };

    const dotStyles = {
        default: "bg-purple-400",
        glass: "bg-white",
        primary: "bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,0.5)]"
    };

    function measure() {
        if (!track || !track.children.length) {
            maxIndex = 0;
            return;
        }

        const slide = track.children[0];
        const gapSize = parseFloat(getComputedStyle(track).columnGap) || 0;
        const step = slide.getBoundingClientRect().width + gapSize;

        maxIndex = step > 0
            ? Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step))
            : 0;

        index = Math.max(0, Math.min(index, maxIndex));

        scrollToSlide(index, false);
    }

    function scrollToSlide(target, smooth = true) {
        if (!track) return;

        const slide = track.children[target];

        if (!slide) return;

        lastIndex = target;

        track.scrollTo({
            left: slide.offsetLeft - track.children[0].offsetLeft,
            behavior: smooth && !reducedMotion ? "smooth" : "instant"
        });
    }

    function goTo(target) {
        if (!items.length) return;

        if (loop) {
            if (target > maxIndex) target = 0;
            if (target < 0) target = maxIndex;
        }

        index = Math.max(0, Math.min(target, maxIndex));

        scrollToSlide(index);
    }

    function handleScroll() {
        scrolling = true;

        clearTimeout(scrollTimer);

        scrollTimer = setTimeout(() => {
            if (!track || !track.children.length) return;

            const slide = track.children[0];
            const gapSize = parseFloat(getComputedStyle(track).columnGap) || 0;
            const step = slide.getBoundingClientRect().width + gapSize;

            if (step > 0) {
                lastIndex = Math.max(
                    0,
                    Math.min(Math.round(track.scrollLeft / step), maxIndex)
                );

                index = lastIndex;
            }

            scrolling = false;
        }, 120);
    }

    function handleKeydown(event) {
        if (event.target !== track) return;

        if (event.key === "ArrowRight") {
            event.preventDefault();
            goTo(index + 1);
        }

        if (event.key === "ArrowLeft") {
            event.preventDefault();
            goTo(index - 1);
        }
    }

    onMount(() => {
        const media = window.matchMedia("(prefers-reduced-motion: reduce)");

        function updateMotion() {
            reducedMotion = media.matches;
        }

        updateMotion();

        media.addEventListener("change", updateMotion);

        const observer = new ResizeObserver(measure);

        observer.observe(track);

        measure();

        return () => {
            observer.disconnect();
            media.removeEventListener("change", updateMotion);
            clearTimeout(scrollTimer);
        };
    });

    $effect(() => {
        items.length;
        visible;
        gap;

        const frame = requestAnimationFrame(measure);

        return () => cancelAnimationFrame(frame);
    });

    $effect(() => {
        if (track && index !== lastIndex && !scrolling) {
            scrollToSlide(index);
        }
    });

    $effect(() => {
        if (
            !autoplay ||
            paused ||
            hovered ||
            focused ||
            reducedMotion ||
            maxIndex === 0
        ) return;

        const timer = setInterval(() => {
            if (!scrolling && !document.hidden) {
                goTo(index + 1);
            }
        }, Math.max(1000, interval));

        return () => clearInterval(timer);
    });
</script>

<section
    aria-label={label}
    aria-roledescription="carousel"
    class="w-full min-w-0 {className}"
    onmouseenter={() => hovered = true}
    onmouseleave={() => hovered = false}
    onfocusin={() => focused = true}
    onfocusout={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
            focused = false;
        }
    }}
    {...rest}
>
    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
    <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
    <div
        bind:this={track}
        role="group"
        aria-label="Slides"
        tabindex="0"
        onscroll={handleScroll}
        onkeydown={handleKeydown}
        style:--carousel-gap={gaps[gap] ?? gaps.md}
        style:--carousel-visible={Math.max(1, visible)}
        class="
            carousel-track relative flex w-full
            snap-x snap-mandatory overflow-x-auto
            overscroll-x-contain
            focus-visible:rounded-xl
            focus-visible:outline-2
            focus-visible:outline-purple-400
        "
    >
        {#each items as item, i}
            <div
                role="group"
                aria-roledescription="slide"
                aria-label="{i + 1} of {items.length}"
                class="carousel-slide min-w-0 shrink-0 snap-start"
            >
                {#if children}
                    {@render children(item, i)}
                {/if}
            </div>
        {/each}
    </div>

    {#if maxIndex > 0 && (arrows || dots || autoplay)}
        <div class="mt-4 flex items-center justify-center gap-3">
            {#if arrows}
                <button
                    type="button"
                    aria-label="Previous slide"
                    disabled={!loop && index === 0}
                    onclick={() => goTo(index - 1)}
                    class="
                        flex size-11 shrink-0 cursor-pointer items-center
                        justify-center rounded-full border text-lg
                        transition-all duration-200
                        active:scale-95
                        disabled:cursor-not-allowed disabled:opacity-30
                        focus-visible:outline-2 focus-visible:outline-purple-400
                        {buttonStyles[variant] ?? buttonStyles.default}
                    "
                >
                    <ion-icon
                        name="chevron-back-outline"
                        aria-hidden="true"
                    ></ion-icon>
                </button>
            {/if}

            {#if dots}
                <div class="flex min-w-0 flex-wrap items-center justify-center">
                    {#each Array(maxIndex + 1) as _, i}
                        <button
                            type="button"
                            aria-label="Go to slide {i + 1}"
                            aria-current={index === i ? "true" : undefined}
                            onclick={() => goTo(i)}
                            class="
                                flex min-h-10 min-w-7 cursor-pointer
                                items-center justify-center
                                rounded-full px-1
                                focus-visible:outline-2
                                focus-visible:outline-purple-400
                            "
                        >
                            <span
                                class="
                                    h-2 rounded-full transition-all
                                    duration-300 motion-reduce:transition-none
                                    {index === i
                                        ? `w-6 ${dotStyles[variant] ?? dotStyles.default}`
                                        : 'w-2 bg-neutral-700 hover:bg-neutral-500'}
                                "
                            ></span>
                        </button>
                    {/each}
                </div>
            {/if}

            {#if arrows}
                <button
                    type="button"
                    aria-label="Next slide"
                    disabled={!loop && index === maxIndex}
                    onclick={() => goTo(index + 1)}
                    class="
                        flex size-11 shrink-0 cursor-pointer items-center
                        justify-center rounded-full border text-lg
                        transition-all duration-200
                        active:scale-95
                        disabled:cursor-not-allowed disabled:opacity-30
                        focus-visible:outline-2 focus-visible:outline-purple-400
                        {buttonStyles[variant] ?? buttonStyles.default}
                    "
                >
                    <ion-icon
                        name="chevron-forward-outline"
                        aria-hidden="true"
                    ></ion-icon>
                </button>
            {/if}

            {#if autoplay && !reducedMotion}
                <button
                    type="button"
                    aria-label={paused ? "Resume autoplay" : "Pause autoplay"}
                    onclick={() => paused = !paused}
                    class="
                        flex size-11 shrink-0 cursor-pointer items-center
                        justify-center rounded-full border
                        transition-colors
                        {buttonStyles[variant] ?? buttonStyles.default}
                    "
                >
                    <ion-icon
                        name={paused ? "play-outline" : "pause-outline"}
                        aria-hidden="true"
                    ></ion-icon>
                </button>
            {/if}
        </div>
    {/if}
</section>

<style>
    .carousel-track {
        gap: var(--carousel-gap);
        scrollbar-width: none;
    }

    .carousel-track::-webkit-scrollbar {
        display: none;
    }

    .carousel-slide {
        flex-basis: 100%;
    }

    @media (min-width: 640px) {
        .carousel-slide {
            flex-basis: calc(
                (100% - (var(--carousel-visible) - 1) * var(--carousel-gap))
                / var(--carousel-visible)
            );
        }
    }
</style>