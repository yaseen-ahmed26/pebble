<script>
	import './layout.css';
	import { onMount } from 'svelte';
	import { toast, Toaster } from 'pebble-ui';
	import { page } from '$app/state';
	import { automaticLogin } from 'pebble-shared';

	let { children } = $props();

	const titles = {
    	"/": "Options • Pebble Home",
        "/login": "Login • Pebble Home",
        "/register": "Register • Pebble Home",
        "/home": "Pebble Home",
    };

    let pageTitle = $derived(titles[page.url.pathname]);

	onMount(() => {
		const loadUser = async () => {
			const hasInitialised = sessionStorage.getItem("app_initialized");

			if(!hasInitialised){
				try{
					await automaticLogin();

					toast.success("Automatically logged in!")
				}catch(error){
					toast.info("Welcome! Log in or create an account!")
				};
			};
		};

		loadUser();
	});
</script>

<Toaster/>
{@render children()}
