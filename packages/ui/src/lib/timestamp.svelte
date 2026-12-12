<script>
// @ts-nocheck

    import { onMount } from "svelte";

    let {
        date = undefined,
        format = "relative",
        variant = "muted",
        size = "sm",
        icon = "",
        prefix = "",
        suffix = "",
        locale = "en-GB",
        timezone = undefined,
        tooltip = true,
        live = true,
        fallback = "Unknown date",
        class: className = "",
        ...rest
    } = $props();

    let now = $state(Date.now());
    let mounted = $state(false);

    const variants = {
        default: "text-neutral-200",
        muted: "text-neutral-400",
        subtle: "text-neutral-500",
        white: "text-white",
        primary: "text-purple-300",
        success: "text-emerald-400",
        warning: "text-amber-400",
        danger: "text-red-400",
        info: "text-sky-400"
    };

    const sizes = {
        xs: "text-xs",
        sm: "text-sm",
        md: "text-base",
        lg: "text-lg",
        xl: "text-xl"
    };

    const units = [
        { unit: "year", seconds: 31536000 },
        { unit: "month", seconds: 2592000 },
        { unit: "week", seconds: 604800 },
        { unit: "day", seconds: 86400 },
        { unit: "hour", seconds: 3600 },
        { unit: "minute", seconds: 60 },
        { unit: "second", seconds: 1 }
    ];

    let parsed = $derived(
        date === null || date === undefined || date === ""
            ? null
            : new Date(date)
    );

    let valid = $derived(
        parsed !== null && !Number.isNaN(parsed.getTime())
    );

    let relativeFormatter = $derived(
        new Intl.RelativeTimeFormat(locale, {
            numeric: "always"
        })
    );

    function absolute(options, value = parsed) {
        return new Intl.DateTimeFormat(locale, {
            ...options,
            timeZone: timezone
        }).format(value);
    }

    function relative() {
        const difference = (parsed.getTime() - now) / 1000;
        const distance = Math.abs(difference);

        if (distance < 10) {
            return new Intl.RelativeTimeFormat(locale, {
                numeric: "auto"
            }).format(0, "second");
        }

        const selected = units.find(item => distance >= item.seconds);

        const amount = Math.trunc(difference / selected.seconds);

        return relativeFormatter.format(amount, selected.unit);
    }

    function compact() {
        const difference = (parsed.getTime() - now) / 1000;
        const distance = Math.abs(difference);

        if (distance < 10) return "Now";

        const abbreviations = {
            year: "y",
            month: "mo",
            week: "w",
            day: "d",
            hour: "h",
            minute: "m",
            second: "s"
        };

        const selected = units.find(item => distance >= item.seconds);
        const amount = Math.floor(distance / selected.seconds);
        const result = `${amount}${abbreviations[selected.unit]}`;

        return difference > 0 ? `in ${result}` : result;
    }

    function calendarDay(value) {
        const parts = new Intl.DateTimeFormat("en-GB", {
            year: "numeric",
            month: "numeric",
            day: "numeric",
            timeZone: timezone
        }).formatToParts(value);

        const values = Object.fromEntries(
            parts.map(part => [part.type, part.value])
        );

        return Date.UTC(
            Number(values.year),
            Number(values.month) - 1,
            Number(values.day)
        );
    }

    function smart() {
        const difference = Math.abs(now - parsed.getTime());

        const dayDifference = (
            calendarDay(parsed) - calendarDay(new Date(now))
        ) / 86400000;

        if (difference < 3600000) {
            return relative();
        }

        if (Math.abs(dayDifference) <= 1) {
            const day = new Intl.RelativeTimeFormat(locale, {
                numeric: "auto"
            }).format(dayDifference, "day");

            const formattedDay = day.charAt(0).toUpperCase() + day.slice(1);

            return `${formattedDay}, ${absolute({ timeStyle: "short" })}`;
        }

        if (Math.abs(dayDifference) < 7) {
            return absolute({
                weekday: "long",
                hour: "2-digit",
                minute: "2-digit"
            });
        }

        return absolute({
            dateStyle: "medium",
            timeStyle: "short"
        });
    }

    let formatted = $derived.by(() => {
        if (!valid) return fallback;

        switch (format) {
            case "relative":
                return relative();

            case "compact":
                return compact();

            case "smart":
                return smart();

            case "date":
                return absolute({
                    dateStyle: "medium"
                });

            case "time":
                return absolute({
                    timeStyle: "short"
                });

            case "short":
                return absolute({
                    dateStyle: "short"
                });

            case "long":
                return absolute({
                    dateStyle: "long"
                });

            case "full":
                return absolute({
                    dateStyle: "full",
                    timeStyle: "short"
                });

            case "weekday":
                return absolute({
                    weekday: "long"
                });

            case "month":
                return absolute({
                    month: "long",
                    year: "numeric"
                });

            case "datetime":
            default:
                return absolute({
                    dateStyle: "medium",
                    timeStyle: "short"
                });
        }
    });

    let fullDate = $derived(
        valid
            ? absolute({
                dateStyle: "full",
                timeStyle: "medium"
            })
            : fallback
    );

    onMount(() => {
        mounted = true;
        now = Date.now();
    });

    $effect(() => {
        if (
            !mounted ||
            !live ||
            !valid ||
            !["relative", "compact", "smart"].includes(format)
        ) return;

        const distance = Math.abs(Date.now() - parsed.getTime());

        const interval = distance < 60000
            ? 1000
            : distance < 3600000
                ? 15000
                : 60000;

        const timer = setInterval(() => {
            now = Date.now();
        }, interval);

        return () => clearInterval(timer);
    });
</script>

<time
    datetime={valid ? parsed.toISOString() : undefined}
    title={tooltip ? fullDate : undefined}
    class="
        inline-flex min-w-0 max-w-full items-center gap-1.5
        font-normal tabular-nums
        {variants[variant] ?? variants.muted}
        {sizes[size] ?? sizes.sm}
        {className}
    "
    {...rest}
>
    {#if icon}
        <ion-icon
            name={icon}
            aria-hidden="true"
            class="shrink-0 text-[1.1em]"
        ></ion-icon>
    {/if}

    <span class="min-w-0 wrap-anywhere">
        {#if prefix}{prefix} {/if}{formatted}{#if suffix} {suffix}{/if}
    </span>
</time>