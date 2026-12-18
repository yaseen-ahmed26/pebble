<script>
	import './layout.css';
	import { Toaster } from 'pebble-ui';
	import { page } from '$app/state';

	let { children } = $props();

	const titles = {
    	"/": "Pebble Website",
    };

    let pageTitle = $derived(titles[page.url.pathname]);
</script>

<svelte:head>
	<title>{pageTitle}</title>
</svelte:head>

<Toaster/>

{@render children()}

