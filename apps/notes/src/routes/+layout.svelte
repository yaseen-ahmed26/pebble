<script>
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { getNotes } from '#lib/api.svelte.js';
	import { onMount } from 'svelte';
	import { Title, Toaster, Background, toast } from 'pebble-ui';
	import { page } from '$app/state';
  	import { automaticLogin, user, setToasty } from 'pebble-shared';

	let { children } = $props();

	const titles = {
    	"/": "Pebble Notes",
		"/add": "Add • Notes"
    };

    let pageTitle = $derived(titles[page.url.pathname]);

	onMount(async () => {
		setToasty(toast);

		if(import.meta.env.PROD){
			try{
				await automaticLogin();
				await getNotes();
			}catch(error){
				window.location.replace(
					"https://home.snowstrix.com"
				);
			};
		}else{
			await getNotes();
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
