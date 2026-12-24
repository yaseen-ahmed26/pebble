<script>
	import './layout.css';
	import { getCaptures } from '#lib/api.svelte.js';
	import { onMount } from 'svelte';
	import { Background, Toaster, Title, toast } from 'pebble-ui';
	import { page } from '$app/state';
	import { user, automaticLogin, setToasty } from 'pebble-shared';

	let { children } = $props();

	const titles = {
    	"/": "Pebble Capture",
    };

    let pageTitle = $derived(titles[page.url.pathname]);

	onMount(async () => {
		setToasty(toast);

		if(import.meta.env.PROD){
			await automaticLogin();
			await getCaptures();
		}else{
			await getCaptures();
		};
	});
</script>

<svelte:head>
	<title>{pageTitle}</title>
</svelte:head>

<Toaster/>

{#if import.meta.env.PROD}
	{#if user.loading}
    <Background>
		<Title text="Loading"/>
	</Background>
	{:else if user.success}
		{@render children()}
	{/if}
{:else}
	{@render children()}
{/if}
