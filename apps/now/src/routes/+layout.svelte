<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { onMount } from 'svelte';
	import { Background, Toaster, Title } from 'pebble-ui';
	import { page } from '$app/state';
	import { user, automaticLogin } from 'pebble-shared';
	import { getSessions } from '#lib/api.svelte.js';

	let { children } = $props();

	const titles = {
    	"/": "Pebble Now",
    };

    let pageTitle = $derived(titles[page.url.pathname]);

	onMount(async () => {
		if(import.meta.env.PROD){
			await automaticLogin();
			await getSessions();
		}else{
			await getSessions();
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
