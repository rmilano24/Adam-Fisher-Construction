import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-netlify';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	server: {
		// Hot module replacement (partial CSS/JS patching) can leave Tailwind's
		// @layer ordering in a broken state in some browsers. Disabled — changes
		// require a manual browser refresh, but every load is then guaranteed
		// to match a clean build.
		hmr: false
	},
	ssr: {
		// GSAP's ESM entry (index.js) uses `import` but the package lacks
		// "type": "module", so Node crashes loading it in the serverless
		// function. Bundling it into the SSR output sidesteps Node's resolver.
		noExternal: ['gsap']
	},
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			adapter: adapter()
		})
	]
});
