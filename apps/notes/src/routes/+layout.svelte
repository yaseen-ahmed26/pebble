<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { getNotes } from '#lib/api.svelte.js';
	import { onMount } from 'svelte';
	import { Title, Toaster, Background } from 'pebble-ui';
	import { page } from '$app/state';
  	import { automaticLogin, user } from 'pebble-shared';

	let { children } = $props();

	const titles = {
    	"/": "Notes • Pebble",
    };

    let pageTitle = $derived(titles[page.url.pathname]);

	onMount(async () => {
		try{
			const hasInitialised = sessionStorage.getItem("app_initialized");

			if(!hasInitialised){
				await automaticLogin();

				await getNotes();
			};
		}catch(error){
			window.location.replace(
				"https://home.snowstrix.com"
			)
		};
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Toaster/>

{#if user.loading}
    <Background>
		<Title text="Loading"/>
	</Background>
{:else if user.success}
    {@render children()}
{/if}
