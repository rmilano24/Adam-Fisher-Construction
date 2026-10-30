<script lang="ts">
	import { gsap } from 'gsap';

	// Only the first quote is real (from the Paper file); the rest are
	// placeholders in the same voice until real client testimonials come in.
	const testimonials = [
		{
			quote:
				'Adam helped me build 4 homes in Soquel. He was very knowledgeable with all aspects of construction, did a great job helping me with the build-outs, and was there whenever I needed him.',
			name: 'Paul Delmonte',
			meta: 'SOQUEL, CA · FOUR NEW HOMES'
		},
		{
			quote:
				"Our kitchen remodel was finished on budget and ahead of schedule. Adam's crew treated our house like their own — clean, careful and quick to answer questions.",
			name: 'Maria Reyes',
			meta: 'CAPITOLA, CA · KITCHEN REMODEL'
		},
		{
			quote:
				'We needed an ADU for my parents and had no idea where to start. Adam walked us through permitting, design and build without a single surprise along the way.',
			name: 'Tom & Linda Hayes',
			meta: 'APTOS, CA · ADU ADDITION'
		},
		{
			quote:
				"Careful, honest, and genuinely good at the craft. Our whole-home remodel is exactly what we pictured, and Adam's updates kept us in the loop every week.",
			name: 'James Whitfield',
			meta: 'SANTA CRUZ, CA · WHOLE-HOME REMODEL'
		},
		{
			quote:
				'From the first walkthrough to the final nail, this was the smoothest build we\'ve been part of. Our new deck and addition get compliments constantly.',
			name: 'Carla Nguyen',
			meta: 'SCOTTS VALLEY, CA · DECK + ADDITION'
		}
	];

	let index = $state(0);
	let quoteEl: HTMLDivElement;
	let metaEl: HTMLDivElement;

	const current = $derived(testimonials[index]);
	const counter = $derived(String(index + 1).padStart(2, '0'));

	function animateIn() {
		gsap.fromTo(
			[quoteEl, metaEl],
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

<section class="flex border-b border-line text-xs leading-[16px] antialiased">
	<div class="flex w-col shrink-0 flex-col justify-between border-r border-line px-6 py-8">
		<div class="flex items-center gap-2.5">
			<div class="size-2 shrink-0 bg-graphite"></div>
			<div class="text-2xs leading-[14px] font-medium tracking-[0.2em] text-graphite font-mono">
				TRUSTED BY LOCAL HOMEOWNERS
			</div>
		</div>
		<div class="flex items-center gap-6">
			<div class="flex items-baseline">
				<div class="text-6xl leading-[48px] font-medium tracking-tighter text-ink">{counter}</div>
				<div class="text-6xl leading-[48px] font-medium tracking-tighter text-line">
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

	<div class="flex grow basis-0 flex-col gap-12 px-12 pt-[72px] pb-10">
		<div bind:this={quoteEl} class="text-4xl leading-[40px] font-regular tracking-[-0.025em] text-ink">
			“{current.quote}”
		</div>
		<div bind:this={metaEl} class="flex items-center justify-between border-t border-line pt-5">
			<div class="flex flex-col gap-1">
				<div class="text-base leading-5 font-medium text-ink">{current.name}</div>
				<div class="text-3xs leading-[12px] font-medium tracking-[0.15em] text-muted font-mono">
					{current.meta}
				</div>
			</div>
			<div class="text-3xs leading-[12px] font-medium tracking-[0.15em] text-muted font-mono">
				★★★★★
			</div>
		</div>
	</div>
</section>
