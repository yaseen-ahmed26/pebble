<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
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
			try{
				await automaticLogin();
				await getCaptures();
			}catch(error){
				window.location.replace(
					"https://home.snowstrix.com"
				);
			};
		};
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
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
