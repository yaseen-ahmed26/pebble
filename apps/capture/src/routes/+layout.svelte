<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { getCaptures } from '#lib/api.svelte.js';
	import { onMount } from 'svelte';
	import { Toaster } from 'pebble-ui';
	import { page } from '$app/state';

	let { children } = $props();

	const titles = {
    	"/": "Pebble Capture",
    };

    let pageTitle = $derived(titles[page.url.pathname]);

	onMount(() => {
		const hasInitialised = sessionStorage.getItem("app_initialized");

		if(!hasInitialised){
			getCaptures();
		};
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Toaster/>
{@render children()}
