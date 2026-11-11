<script lang="ts">
	import { gsap } from 'gsap';
	import type { Testimonial } from '$lib/sanity/queries';

	let { testimonials: testimonialsProp }: { testimonials: Testimonial[] | null | undefined } =
		$props();

	const testimonials = $derived(testimonialsProp ?? []);

	let index = $state(0);
	let quoteEls: HTMLQuoteElement[] = [];
	let metaEl = $state<HTMLDivElement>();

	const current = $derived(testimonials[index]);
	const counter = $derived(String(index + 1).padStart(2, '0'));
	const metaLine = $derived(
		[current?.clientLocation, current?.projectSummary]
			.filter(Boolean)
			.join(' · ')
			.toUpperCase()
	);
	const stars = $derived('★'.repeat(current?.rating ?? 5));

	function animateIn() {
		gsap.fromTo(
			[quoteEls[index], metaEl],
			{ opacity: 0, y: 8 },
			{ opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.05 }
		);
	}

	function next() {
		index = (index + 1) % testimonials.length;
		animateIn();
	}

	function prev() {
		index = (index - 1 + testimonials.length) % testimonials.length;
		animateIn();
	}
</script>

{#if current}
	<section class="flex border-b border-line text-xs leading-[16px] antialiased max-[967px]:flex-col">
		<div
			class="flex w-col shrink-0 flex-col justify-between border-r border-line px-6 py-8 max-[967px]:w-full max-[967px]:flex-row max-[967px]:items-center max-[967px]:border-r-0 max-[967px]:border-b max-[967px]:border-line max-[967px]:px-6 max-[967px]:py-6"
		>
			<div class="flex items-center gap-2.5">
				<div class="size-2 shrink-0 bg-graphite"></div>
				<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
					TRUSTED BY LOCAL HOMEOWNERS
				</div>
			</div>
			<div class="flex items-center gap-6 max-[515px]:hidden">
				<div class="flex items-baseline tabular-nums">
					<div class="text-6xl leading-[48px] font-medium tracking-tighter text-ink max-[640px]:text-4xl max-[640px]:leading-[32px]">{counter}</div>
					<div class="text-6xl leading-[48px] font-medium tracking-tighter text-line max-[640px]:text-4xl max-[640px]:leading-[32px]">
						/{String(testimonials.length).padStart(2, '0')}
					</div>
				</div>
				<div class="flex border border-graphite">
					<button
						type="button"
						onclick={prev}
						aria-label="Previous testimonial"
						class="flex size-[52px] shrink-0 items-center justify-center"
					>
						<svg width="18" height="14" viewBox="0 0 20 14" class="shrink-0">
							<path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
						</svg>
					</button>
					<button
						type="button"
						onclick={next}
						aria-label="Next testimonial"
						class="flex size-[52px] shrink-0 items-center justify-center border-l border-graphite bg-graphite"
					>
						<svg width="18" height="14" viewBox="0 0 20 14" class="shrink-0">
							<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
						</svg>
					</button>
				</div>
			</div>
		</div>

		<div class="flex grow basis-0 flex-col gap-12 px-12 pt-[72px] pb-10 max-[967px]:px-6 max-[967px]:pt-10 max-[967px]:pb-8 max-[967px]:gap-8">
			<!-- Every quote stacks in the same grid cell so the grid sizes itself to
			     the tallest one -- only the active quote is shown (others are
			     visibility:hidden, which keeps them in the height calc without
			     painting them), so the section stops jumping in height as you
			     step through testimonials of different lengths. -->
			<div class="grid">
				{#each testimonials as t, i (t._id)}
					<blockquote
						bind:this={quoteEls[i]}
						class="col-start-1 row-start-1 m-0 text-4xl leading-[40px] font-regular tracking-[-0.025em] text-ink max-[640px]:text-2xl max-[640px]:leading-[31px]"
						class:invisible={i !== index}
						aria-hidden={i !== index}
					>
						&ldquo;{t.quote}&rdquo;
					</blockquote>
				{/each}
			</div>
			<div bind:this={metaEl} class="flex items-center justify-between border-t border-line pt-5">
				<div class="flex flex-col gap-1">
					<div class="text-base leading-5 font-medium text-ink max-[640px]:text-md max-[640px]:leading-[18px]">{current.clientName}</div>
					{#if metaLine}
						<div class="text-3xs leading-[12px] font-medium tracking-[0.15em] text-muted font-mono">
							{metaLine}
						</div>
					{/if}
				</div>
				<div class="text-3xs leading-[12px] font-medium tracking-[0.15em] text-muted font-mono">
					{stars}
				</div>
			</div>

			<!-- True mobile only: the counter + arrows move down here, below the
			     name/meta row, instead of sitting beside the eyebrow up top. -->
			<div class="hidden items-center gap-6 max-[515px]:flex">
				<div class="flex items-baseline tabular-nums">
					<div class="text-6xl leading-[48px] font-medium tracking-tighter text-ink max-[640px]:text-4xl max-[640px]:leading-[32px]">{counter}</div>
					<div class="text-6xl leading-[48px] font-medium tracking-tighter text-line max-[640px]:text-4xl max-[640px]:leading-[32px]">
						/{String(testimonials.length).padStart(2, '0')}
					</div>
				</div>
				<div class="flex border border-graphite">
					<button
						type="button"
						onclick={prev}
						aria-label="Previous testimonial"
						class="flex size-[52px] shrink-0 items-center justify-center"
					>
						<svg width="18" height="14" viewBox="0 0 20 14" class="shrink-0">
							<path d="M20 7H2M8 1L2 7l6 6" fill="none" stroke="#1C1C1C" stroke-width="1.8" />
						</svg>
					</button>
					<button
						type="button"
						onclick={next}
						aria-label="Next testimonial"
						class="flex size-[52px] shrink-0 items-center justify-center border-l border-graphite bg-graphite"
					>
						<svg width="18" height="14" viewBox="0 0 20 14" class="shrink-0">
							<path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="#FFFFFF" stroke-width="1.8" />
						</svg>
					</button>
				</div>
			</div>
		</div>
	</section>
{/if}
