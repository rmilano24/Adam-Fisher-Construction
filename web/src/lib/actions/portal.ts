// Moves an element to the end of <body> while `enabled`, leaving a placeholder
// comment so it can go back to the same spot. Needed for position:fixed UI that
// may be rendered inside a transformed ancestor (e.g. the Approach page's GSAP-
// pinned stage), where "fixed" resolves against that ancestor, not the viewport.
//
// Don't put this on the first or last node of an {#if}/{#each} block: Svelte
// tears those down by walking siblings between them, which breaks if one has
// been moved. Wrap it in a parent element instead.
export function portal(node: HTMLElement, enabled = true) {
	let placeholder: Comment | null = null;

	function update(on = true) {
		if (on && !placeholder) {
			placeholder = document.createComment('portal');
			node.before(placeholder);
			document.body.append(node);
		} else if (!on && placeholder) {
			placeholder.replaceWith(node);
			placeholder = null;
		}
	}

	update(enabled);

	return {
		update,
		destroy() {
			if (!placeholder) return;
			placeholder.remove();
			node.remove();
			placeholder = null;
		}
	};
}
