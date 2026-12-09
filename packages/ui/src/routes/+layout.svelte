<script>
	import './layout.css';
	import Toaster from '#lib/toaster.svelte';

	const { children } = $props();
</script>

<Toaster/>

{@render children()}
