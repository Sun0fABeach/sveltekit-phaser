<script lang="ts">
	import '#src/routes/layout.css'
	import favicon from '#lib/assets/favicon.svg'
	import type { LayoutProps } from './$types'

	let { children }: LayoutProps = $props()
</script>

<svelte:head>
	<title>SvelteKit + Phaser</title>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
