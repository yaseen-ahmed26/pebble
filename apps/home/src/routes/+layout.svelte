<script>
	import './layout.css';
	import { onMount } from 'svelte';
	import { toast, Toaster } from 'pebble-ui';
	import { page } from '$app/state';
	import { automaticLogin } from 'pebble-shared';

	let { children } = $props();

	const titles = {
    	"/": "Options • Home",
        "/login": "Login • Home",
        "/register": "Register • Home",
        "/home": "Pebble Home",
		"/account": "Account • Home",
    };

    let pageTitle = $derived(titles[page.url.pathname]);

	onMount(async () => {
		try{
			await automaticLogin();

			toast.success("Automatically logged in!")
		}catch(error){
			toast.info("Welcome! Log in or create an account!")
		};
	});
</script>

<svelte:head>
	<title>{pageTitle}</title>
</svelte:head>

<Toaster/>
{@render children()}
