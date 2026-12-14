<script lang="ts">
	import { page } from '$app/state';
	import { siteInfo } from '$lib/contactInfo';
	import ContactDrawer from '$lib/components/ContactDrawer.svelte';
	import { highlightMarkerReveal } from '$lib/actions/highlightMarkerReveal';

	let { border = false }: { border?: boolean } = $props();

	const navItems = ['Expertise', 'Projects', 'Approach', 'Company', 'Contact'];

	const year = new Date().getFullYear();

	// Contact details from Sanity → Site Settings (with fallbacks).
	const site = $derived(siteInfo(page.data.siteSeo));
</script>

{#snippet talkLink()}
	<!-- Opens the "Let's talk" drawer (same as "Start a project") rather than
	     sending people off to /contact. -->
	<ContactDrawer>
		{#snippet trigger(props)}
			<button type="button" {...props} class="fx-roll group flex cursor-pointer items-center gap-[14px] text-left">
				<span class="text-base leading-[22px] font-regular text-graphite">
					<span class="btn-fx-text"><span data-text="Let's talk about your project">Let's talk about your project</span></span>
				</span>
				<span class="fx-arrow">
					<span><svg width="22" height="14" viewBox="0 0 22 14" class="shrink-0"><path d="M0 7h20M14 1l6 6-6 6" fill="none" stroke="#AA0000" stroke-width="1.6" /></svg></span>
					<span aria-hidden="true"><svg width="22" height="14" viewBox="0 0 22 14" class="shrink-0"><path d="M0 7h20M14 1l6 6-6 6" fill="none" stroke="#AA0000" stroke-width="1.6" /></svg></span>
				</span>
			</button>
		{/snippet}
	</ContactDrawer>
{/snippet}


{#snippet shieldLogo(klass: string)}
	<svg viewBox="0 0 1086 642" class={klass}>
		<path d="M1085.68 320.985C1085.68 143.709 842.649 0 542.842 0C243.043 0 0 143.709 0 320.985C0 498.262 243.043 641.971 542.842 641.971C842.649 641.971 1085.68 498.262 1085.68 320.985Z" fill="#FFFFFF" />
		<path d="M1067.97 323.342C1067.97 153.887 832.331 16.516 541.646 16.516C250.968 16.516 15.328 153.887 15.328 323.342C15.328 492.797 250.968 630.168 541.646 630.168C832.331 630.168 1067.97 492.797 1067.97 323.342Z" fill="#231F20" />
		<path d="M1003.07 326.884C1003.07 170.466 797.549 43.659 544.021 43.659C290.492 43.659 84.961 170.466 84.961 326.884C84.961 483.302 290.492 610.109 544.021 610.109C797.549 610.109 1003.07 483.302 1003.07 326.884Z" fill="#B3995D" />
		<path d="M967.678 326.628C967.678 178.174 778.53 57.825 545.206 57.825C311.883 57.825 122.734 178.174 122.734 326.628C122.734 475.083 311.883 595.432 545.206 595.432C778.53 595.432 967.678 475.083 967.678 326.628Z" fill="#AA0000" />
		<path d="M722.302 336.703L727.751 326.565C728.738 326.565 657.048 326.672 595.346 326.707V367.515H655.819C673.885 367.515 691.54 362.997 706.544 352.248C711.738 348.532 718.735 342.301 722.302 336.703ZM782.491 332.583V485.377H724.113V467.084C724.113 439.227 676.159 428.485 656.138 428.485H595.346C595.424 442.353 599.111 456.853 607.324 467.929C612.19 474.479 619.863 481.079 628.232 481.079H657.09H674.603V499.373C674.603 507.501 674.567 515.635 674.567 523.763V542.057H422.992V481.022H440.498H461.946C470.087 481.022 482.968 473.073 489.042 467.858C499.407 458.963 506.668 447.092 506.668 432.727V265.744H873.626V380.814H815.732L815.263 363.025C815.057 355.146 813.011 349.896 807.107 344.617C800.955 339.119 792.202 335.268 782.491 332.583Z" fill-rule="evenodd" clip-rule="evenodd" fill="#231F20" />
		<path d="M655.818 385.808H577.84V308.419C628.139 308.419 678.445 308.277 728.752 308.277C829.713 308.561 832.441 349.76 832.775 362.527H856.12V284.03H524.18V432.726C524.18 475.331 480.871 499.315 461.945 499.315H440.504V523.762H657.054C657.054 515.641 657.097 507.542 657.097 499.379H628.231C602.769 499.379 577.84 469.164 577.84 428.037V410.197H656.138C686.8 410.197 741.625 426.218 741.625 467.083H759.393H764.977V346.577H759.393H741.625H737.05C737.05 346.577 713.357 385.808 655.818 385.808Z" fill="#FFFFFF" />
		<path d="M341.546 314.361C341.148 315.399 340.395 317.601 340.111 319.292C340.282 319.313 340.438 319.32 340.566 319.32H378.049H395.561V381.25L199.465 381.598V363.275V338.886V321.224L216.359 320.606C223.783 320.329 229.218 320.4 236.415 317.53C247.96 312.933 255.76 303.207 261.238 291.947C273.01 266.783 286.295 241.861 299.289 217.357C315.423 186.908 331.82 156.565 348.431 126.392L353.482 117.221H488.942L494.171 125.078C526.659 173.985 559.176 222.885 591.985 271.557C593.953 274.477 595.92 277.39 597.888 280.31C601.838 286.135 605.774 291.961 609.76 297.716C609.93 297.957 610.087 298.185 610.25 298.426L610.364 298.59C612.417 301.566 615.564 307.662 618.172 309.949C624.139 315.171 632.643 318.51 640.472 318.51H658.233H675.746V379.481H658.233H447.374H429.861V318.51H447.374H476.658C477.966 318.51 480.253 318.091 481.987 317.267C481.241 316.272 480.495 315.313 479.862 314.468C477.895 311.804 475.941 309.147 473.994 306.468H345.34C343.941 309.04 342.626 311.655 341.546 314.361ZM400.321 196.364L374.426 245.498H432.27L400.321 196.364Z" fill-rule="evenodd" clip-rule="evenodd" fill="#231F20" />
		<path d="M325.34 307.431C328.246 300.092 331.628 294.962 335.308 288.178H482.803C493.076 302.976 500.259 311.189 500.87 314.365C503.207 326.598 490.526 336.8 476.658 336.8H447.373V361.19H658.233V336.8H640.472C634.76 336.8 619.954 335.379 606.917 323.963C602.129 319.764 601.653 317.263 596.147 309.264C595.977 309.029 595.778 308.724 595.6 308.475C592.737 304.34 588.602 298.273 583.586 290.856C581.718 288.092 579.757 285.194 577.661 282.089C542.864 230.461 479.784 135.511 479.784 135.511H363.612C363.612 135.511 298.99 252.876 276.917 300.092C257.209 340.758 225.239 338.576 216.977 338.882V363.271L378.048 362.987V337.61H340.565C331.386 337.61 316.161 331.088 325.34 307.431ZM398.758 161.406L465.34 263.788H344.792L398.758 161.406Z" fill="#FFFFFF" />
	</svg>
{/snippet}

<!-- Below 1368px the logo and its dimension-line marks render as one combined
     SVG (one viewBox) instead of a logo + a separately-positioned ticks SVG,
     so a single size class scales both together and they can't drift apart
     or overflow at any breakpoint in between. The viewBox is cropped tight
     to the actual drawn content (372x248) rather than Paper's full padded
     460x460 "Dimension lines" canvas, so it renders at its natural aspect
     instead of being forced into a square. -->
{#snippet logoWithTicks(klass: string)}
	<svg viewBox="0 0 372 248" class={klass}>
		<path d="M40 238H372M46 228V248M366 228V248M10 0V199M0 6H20M0 193H20" fill="none" stroke="#8A8A84" />
		<path
			d="M40 244L52 232M360 244L372 232M4 12L16 0M4 199L16 187"
			fill="none"
			stroke="#1C1C1C"
			stroke-width="1.6"
		/>
		<g transform="translate(46, 22) scale(0.294659)">
			<path d="M1085.68 320.985C1085.68 143.709 842.649 0 542.842 0C243.043 0 0 143.709 0 320.985C0 498.262 243.043 641.971 542.842 641.971C842.649 641.971 1085.68 498.262 1085.68 320.985Z" fill="#FFFFFF" />
			<path d="M1067.97 323.342C1067.97 153.887 832.331 16.516 541.646 16.516C250.968 16.516 15.328 153.887 15.328 323.342C15.328 492.797 250.968 630.168 541.646 630.168C832.331 630.168 1067.97 492.797 1067.97 323.342Z" fill="#231F20" />
			<path d="M1003.07 326.884C1003.07 170.466 797.549 43.659 544.021 43.659C290.492 43.659 84.961 170.466 84.961 326.884C84.961 483.302 290.492 610.109 544.021 610.109C797.549 610.109 1003.07 483.302 1003.07 326.884Z" fill="#B3995D" />
			<path d="M967.678 326.628C967.678 178.174 778.53 57.825 545.206 57.825C311.883 57.825 122.734 178.174 122.734 326.628C122.734 475.083 311.883 595.432 545.206 595.432C778.53 595.432 967.678 475.083 967.678 326.628Z" fill="#AA0000" />
			<path d="M722.302 336.703L727.751 326.565C728.738 326.565 657.048 326.672 595.346 326.707V367.515H655.819C673.885 367.515 691.54 362.997 706.544 352.248C711.738 348.532 718.735 342.301 722.302 336.703ZM782.491 332.583V485.377H724.113V467.084C724.113 439.227 676.159 428.485 656.138 428.485H595.346C595.424 442.353 599.111 456.853 607.324 467.929C612.19 474.479 619.863 481.079 628.232 481.079H657.09H674.603V499.373C674.603 507.501 674.567 515.635 674.567 523.763V542.057H422.992V481.022H440.498H461.946C470.087 481.022 482.968 473.073 489.042 467.858C499.407 458.963 506.668 447.092 506.668 432.727V265.744H873.626V380.814H815.732L815.263 363.025C815.057 355.146 813.011 349.896 807.107 344.617C800.955 339.119 792.202 335.268 782.491 332.583Z" fill-rule="evenodd" clip-rule="evenodd" fill="#231F20" />
			<path d="M655.818 385.808H577.84V308.419C628.139 308.419 678.445 308.277 728.752 308.277C829.713 308.561 832.441 349.76 832.775 362.527H856.12V284.03H524.18V432.726C524.18 475.331 480.871 499.315 461.945 499.315H440.504V523.762H657.054C657.054 515.641 657.097 507.542 657.097 499.379H628.231C602.769 499.379 577.84 469.164 577.84 428.037V410.197H656.138C686.8 410.197 741.625 426.218 741.625 467.083H759.393H764.977V346.577H759.393H741.625H737.05C737.05 346.577 713.357 385.808 655.818 385.808Z" fill="#FFFFFF" />
			<path d="M341.546 314.361C341.148 315.399 340.395 317.601 340.111 319.292C340.282 319.313 340.438 319.32 340.566 319.32H378.049H395.561V381.25L199.465 381.598V363.275V338.886V321.224L216.359 320.606C223.783 320.329 229.218 320.4 236.415 317.53C247.96 312.933 255.76 303.207 261.238 291.947C273.01 266.783 286.295 241.861 299.289 217.357C315.423 186.908 331.82 156.565 348.431 126.392L353.482 117.221H488.942L494.171 125.078C526.659 173.985 559.176 222.885 591.985 271.557C593.953 274.477 595.92 277.39 597.888 280.31C601.838 286.135 605.774 291.961 609.76 297.716C609.93 297.957 610.087 298.185 610.25 298.426L610.364 298.59C612.417 301.566 615.564 307.662 618.172 309.949C624.139 315.171 632.643 318.51 640.472 318.51H658.233H675.746V379.481H658.233H447.374H429.861V318.51H447.374H476.658C477.966 318.51 480.253 318.091 481.987 317.267C481.241 316.272 480.495 315.313 479.862 314.468C477.895 311.804 475.941 309.147 473.994 306.468H345.34C343.941 309.04 342.626 311.655 341.546 314.361ZM400.321 196.364L374.426 245.498H432.27L400.321 196.364Z" fill-rule="evenodd" clip-rule="evenodd" fill="#231F20" />
			<path d="M325.34 307.431C328.246 300.092 331.628 294.962 335.308 288.178H482.803C493.076 302.976 500.259 311.189 500.87 314.365C503.207 326.598 490.526 336.8 476.658 336.8H447.373V361.19H658.233V336.8H640.472C634.76 336.8 619.954 335.379 606.917 323.963C602.129 319.764 601.653 317.263 596.147 309.264C595.977 309.029 595.778 308.724 595.6 308.475C592.737 304.34 588.602 298.273 583.586 290.856C581.718 288.092 579.757 285.194 577.661 282.089C542.864 230.461 479.784 135.511 479.784 135.511H363.612C363.612 135.511 298.99 252.876 276.917 300.092C257.209 340.758 225.239 338.576 216.977 338.882V363.271L378.048 362.987V337.61H340.565C331.386 337.61 316.161 331.088 325.34 307.431ZM398.758 161.406L465.34 263.788H344.792L398.758 161.406Z" fill="#FFFFFF" />
		</g>
	</svg>
{/snippet}

<footer
	class="flex flex-col text-xs leading-[16px] antialiased"
	class:border-t={border}
	class:border-line={border}
>
	<div class="flex h-[540px] shrink-0 max-[1009px]:h-auto max-[1009px]:flex-col">
		<div
			class="relative grow basis-0 overflow-clip border-r border-line max-[1009px]:grow-0 max-[1009px]:basis-auto max-[1009px]:border-r-0 max-[1009px]:border-b max-[1009px]:border-line"
		>
			<a href="/" aria-label="Adam Fisher Construction — Home" class="absolute top-[156px] left-[96px] block h-[189px] w-[320px] max-[1367px]:hidden">
				<svg viewBox="0 0 1086 642" class="h-full w-full" aria-hidden="true">
					<path d="M1085.68 320.985C1085.68 143.709 842.649 0 542.842 0C243.043 0 0 143.709 0 320.985C0 498.262 243.043 641.971 542.842 641.971C842.649 641.971 1085.68 498.262 1085.68 320.985Z" fill="#FFFFFF" />
					<path d="M1067.97 323.342C1067.97 153.887 832.331 16.516 541.646 16.516C250.968 16.516 15.328 153.887 15.328 323.342C15.328 492.797 250.968 630.168 541.646 630.168C832.331 630.168 1067.97 492.797 1067.97 323.342Z" fill="#231F20" />
					<path d="M1003.07 326.884C1003.07 170.466 797.549 43.659 544.021 43.659C290.492 43.659 84.961 170.466 84.961 326.884C84.961 483.302 290.492 610.109 544.021 610.109C797.549 610.109 1003.07 483.302 1003.07 326.884Z" fill="#B3995D" />
					<path d="M967.678 326.628C967.678 178.174 778.53 57.825 545.206 57.825C311.883 57.825 122.734 178.174 122.734 326.628C122.734 475.083 311.883 595.432 545.206 595.432C778.53 595.432 967.678 475.083 967.678 326.628Z" fill="#AA0000" />
					<path d="M722.302 336.703L727.751 326.565C728.738 326.565 657.048 326.672 595.346 326.707V367.515H655.819C673.885 367.515 691.54 362.997 706.544 352.248C711.738 348.532 718.735 342.301 722.302 336.703ZM782.491 332.583V485.377H724.113V467.084C724.113 439.227 676.159 428.485 656.138 428.485H595.346C595.424 442.353 599.111 456.853 607.324 467.929C612.19 474.479 619.863 481.079 628.232 481.079H657.09H674.603V499.373C674.603 507.501 674.567 515.635 674.567 523.763V542.057H422.992V481.022H440.498H461.946C470.087 481.022 482.968 473.073 489.042 467.858C499.407 458.963 506.668 447.092 506.668 432.727V265.744H873.626V380.814H815.732L815.263 363.025C815.057 355.146 813.011 349.896 807.107 344.617C800.955 339.119 792.202 335.268 782.491 332.583Z" fill-rule="evenodd" clip-rule="evenodd" fill="#231F20" />
					<path d="M655.818 385.808H577.84V308.419C628.139 308.419 678.445 308.277 728.752 308.277C829.713 308.561 832.441 349.76 832.775 362.527H856.12V284.03H524.18V432.726C524.18 475.331 480.871 499.315 461.945 499.315H440.504V523.762H657.054C657.054 515.641 657.097 507.542 657.097 499.379H628.231C602.769 499.379 577.84 469.164 577.84 428.037V410.197H656.138C686.8 410.197 741.625 426.218 741.625 467.083H759.393H764.977V346.577H759.393H741.625H737.05C737.05 346.577 713.357 385.808 655.818 385.808Z" fill="#FFFFFF" />
					<path d="M341.546 314.361C341.148 315.399 340.395 317.601 340.111 319.292C340.282 319.313 340.438 319.32 340.566 319.32H378.049H395.561V381.25L199.465 381.598V363.275V338.886V321.224L216.359 320.606C223.783 320.329 229.218 320.4 236.415 317.53C247.96 312.933 255.76 303.207 261.238 291.947C273.01 266.783 286.295 241.861 299.289 217.357C315.423 186.908 331.82 156.565 348.431 126.392L353.482 117.221H488.942L494.171 125.078C526.659 173.985 559.176 222.885 591.985 271.557C593.953 274.477 595.92 277.39 597.888 280.31C601.838 286.135 605.774 291.961 609.76 297.716C609.93 297.957 610.087 298.185 610.25 298.426L610.364 298.59C612.417 301.566 615.564 307.662 618.172 309.949C624.139 315.171 632.643 318.51 640.472 318.51H658.233H675.746V379.481H658.233H447.374H429.861V318.51H447.374H476.658C477.966 318.51 480.253 318.091 481.987 317.267C481.241 316.272 480.495 315.313 479.862 314.468C477.895 311.804 475.941 309.147 473.994 306.468H345.34C343.941 309.04 342.626 311.655 341.546 314.361ZM400.321 196.364L374.426 245.498H432.27L400.321 196.364Z" fill-rule="evenodd" clip-rule="evenodd" fill="#231F20" />
					<path d="M325.34 307.431C328.246 300.092 331.628 294.962 335.308 288.178H482.803C493.076 302.976 500.259 311.189 500.87 314.365C503.207 326.598 490.526 336.8 476.658 336.8H447.373V361.19H658.233V336.8H640.472C634.76 336.8 619.954 335.379 606.917 323.963C602.129 319.764 601.653 317.263 596.147 309.264C595.977 309.029 595.778 308.724 595.6 308.475C592.737 304.34 588.602 298.273 583.586 290.856C581.718 288.092 579.757 285.194 577.661 282.089C542.864 230.461 479.784 135.511 479.784 135.511H363.612C363.612 135.511 298.99 252.876 276.917 300.092C257.209 340.758 225.239 338.576 216.977 338.882V363.271L378.048 362.987V337.61H340.565C331.386 337.61 316.161 331.088 325.34 307.431ZM398.758 161.406L465.34 263.788H344.792L398.758 161.406Z" fill="#FFFFFF" />
				</svg>
			</a>
			<svg viewBox="0 0 460 460" aria-hidden="true" class="pointer-events-none absolute top-4 left-0 h-[460px] w-[460px] max-[1367px]:hidden">
				<path d="M90 372H422M96 362V382M416 362V382M60 134V333M50 140H70M50 327H70" fill="none" stroke="#8A8A84" />
				<path d="M90 378L102 366M410 378L422 366M54 146L66 134M54 333L66 321" fill="none" stroke="#1C1C1C" stroke-width="1.6" />
			</svg>
			<div class="absolute top-[148px] left-[520px] flex w-[360px] flex-col gap-9 max-[1367px]:hidden">
				<div use:highlightMarkerReveal class="text-6xl leading-[50px] font-semibold tracking-[-0.035em] text-graphite">
					Building quality, delivering excellence.
				</div>
				{@render talkLink()}
			</div>

			<!-- 1009-1367px only (Tailwind's max-[Npx] is exclusive, width < N, so the
			     lower bound here must be min-[1009px] to meet max-[1009px] below with
			     no 1px gap where neither block renders): the absolutely-positioned
			     version above is
			     hand-placed for the wide canvas and doesn't reflow, so this is a
			     plain stacked rebuild of the same logo + headline + CTA, still
			     sitting in this same left column beside the contact panel. -->
			<div class="hidden h-full flex-col justify-center gap-10 px-10 min-[1009px]:max-[1367px]:flex">
				<a href="/" aria-label="Adam Fisher Construction — Home" class="block w-fit shrink-0">{@render logoWithTicks('h-[230px] w-auto shrink-0')}</a>
				<div use:highlightMarkerReveal class="text-6xl leading-[50px] font-semibold tracking-[-0.035em] text-graphite">
					Building quality, delivering excellence.
				</div>
				{@render talkLink()}
			</div>

			<!-- 835-1009px: logo stays beside the headline (like desktop), just
			     narrower, with the contact panel moving below instead of beside it. -->
			<div class="hidden items-start gap-8 px-6 py-10 min-[835px]:max-[1009px]:flex">
				<a href="/" aria-label="Adam Fisher Construction — Home" class="block w-fit shrink-0">{@render logoWithTicks('h-[180px] w-auto shrink-0')}</a>
				<div class="flex flex-col gap-6 pt-2">
					<div use:highlightMarkerReveal class="text-6xl leading-[50px] font-semibold tracking-[-0.035em] text-graphite">
						Building quality, delivering excellence.
					</div>
					{@render talkLink()}
				</div>
			</div>

			<!-- 834px and below: logo moves above the headline, now centered over
			     the full column width instead of sitting beside it, with a divider
			     between the logo block and the text block. -->
			<div class="hidden flex-col max-[835px]:flex">
				<div class="flex items-center justify-center border-b border-line py-10">
					<a href="/" aria-label="Adam Fisher Construction — Home" class="block w-fit shrink-0">{@render logoWithTicks('h-[220px] w-auto shrink-0')}</a>
				</div>
				<div class="flex flex-col gap-6 px-6 py-10">
					<div use:highlightMarkerReveal class="text-6xl leading-[50px] font-semibold tracking-[-0.035em] text-graphite">
						Building quality, delivering excellence.
					</div>
					{@render talkLink()}
				</div>
			</div>
		</div>

		<div class="flex w-[440px] shrink-0 flex-col max-[1009px]:w-full">
			<div class="flex h-14 shrink-0 items-center justify-between border-b border-graphite px-6">
				<div class="text-2xs leading-[14px] font-medium tracking-widest text-graphite font-mono">
					ADAM FISHER CONSTRUCTION
				</div>
				<div class="text-2xs leading-[14px] font-medium tracking-widest text-body font-mono">
					CONTACT
				</div>
			</div>
			{#snippet contactRow(label: string, value: string, href?: string)}
				<div
					class="flex grow basis-0 items-center justify-between gap-4 border-b border-line px-6 max-[1009px]:grow-0 max-[1009px]:basis-auto max-[1009px]:py-4"
				>
					<div class="text-2xs leading-[14px] font-medium tracking-widest text-body font-mono">
						{label}
					</div>
					{#if href}
						<a {href} class="min-w-0 text-right text-md leading-[18px] font-regular wrap-anywhere text-graphite transition-colors duration-300 hover:text-signal">{value}</a>
					{:else}
						<div class="min-w-0 text-right text-md leading-[18px] font-regular text-graphite">{value}</div>
					{/if}
				</div>
			{/snippet}
			{@render contactRow('PHONE', site.phone, site.phoneHref)}
			{@render contactRow('EMAIL', site.email, `mailto:${site.email}`)}
			{@render contactRow('OFFICE', site.office)}
			{@render contactRow('HOURS', site.hours)}
			{#if site.socials.length}
				<div
					class="flex grow basis-0 items-center justify-between gap-4 border-b border-line px-6 max-[1009px]:grow-0 max-[1009px]:basis-auto max-[1009px]:py-4"
				>
					<div class="text-2xs leading-[14px] font-medium tracking-widest text-body font-mono">FOLLOW</div>
					<div class="text-md leading-[18px] font-regular text-graphite">
						{#each site.socials as social, i (social.url)}
							{#if i > 0}<span class="text-subtle"> · </span>{/if}<a href={social.url} target="_blank" rel="noopener noreferrer" class="transition-colors duration-300 hover:text-signal">{social.label}</a>
						{/each}
					</div>
				</div>
			{/if}
			<div class="flex grow basis-0 max-[1009px]:grow-0 max-[1009px]:basis-auto">
				<div
					class="flex basis-1/2 flex-col justify-center gap-1 border-r border-line px-6 max-[1009px]:py-4"
				>
					<div class="text-2xs leading-[14px] font-medium tracking-widest text-body font-mono">
						LICENSE
					</div>
					<div class="text-md leading-[18px] font-regular text-graphite">{site.license}</div>
				</div>
				<!-- Exact halves (not grow/basis-0, which split the space left after padding
				     and borders and made License 1px wider), so this divider lines up with
				     the nav dividers below on mobile. -->
				<div class="flex basis-1/2 flex-col justify-center gap-1 px-6 max-[1009px]:py-4">
					<div class="text-2xs leading-[14px] font-medium tracking-widest text-body font-mono">
						EST.
					</div>
					<div class="text-md leading-[18px] font-regular text-graphite">{site.founded}</div>
				</div>
			</div>
		</div>
	</div>

	<div class="flex shrink-0 border-t border-b border-line max-[1009px]:flex-col">
		<div
			class="flex grow-[5] basis-0 max-[1009px]:w-full max-[1009px]:grow-0 max-[1009px]:basis-auto max-[720px]:grid max-[720px]:grid-cols-2"
		>
			{#each navItems as item, i (item)}
				<a
					href="/{item.toLowerCase()}"
					class="fx-roll group flex h-16 grow basis-0 items-center justify-between gap-2.5 border-r border-line px-6 transition-colors duration-300 ease-in-out motion-reduce:transition-none hover:bg-surface-hover {i ===
					navItems.length - 1
						? 'max-[1009px]:border-r-0 max-[720px]:col-span-2'
						: ''} {i % 2 === 1 ? 'max-[720px]:border-r-0' : ''} {i !== navItems.length - 1
						? 'max-[720px]:border-b max-[720px]:border-line'
						: ''}"
				>
					<span class="text-base leading-5 font-regular text-graphite"><span class="btn-fx-text"><span data-text={item}>{item}</span></span></span>
					<span class="size-2 shrink-0 bg-graphite transition-colors duration-300 ease-in-out motion-reduce:transition-none group-hover:bg-signal"></span>
				</a>
			{/each}
		</div>
		<ContactDrawer>
			{#snippet trigger(props)}
				<!-- Uses the site button effect (.btn-fx): the arrow sits in its own
				     square cell, divided like the rest of this row. Red-filled below 720px. -->
				<button
					type="button"
					{...props}
					class="btn-fx group flex h-16 grow-[2] basis-0 cursor-pointer max-[1009px]:w-full max-[1009px]:grow-0 max-[1009px]:basis-auto max-[1009px]:border-t max-[1009px]:border-line max-[720px]:bg-signal"
				>
					<span class="btn-fx-label flex grow items-center px-6 text-left text-base leading-5 font-regular text-signal max-[720px]:text-on-signal">
						<span class="btn-fx-text"><span data-text="Start a project">Start a project</span></span>
					</span>
					<span class="btn-fx-arrow w-16 shrink-0 border-l border-line max-[720px]:border-on-signal/40">
						<span class="btn-fx-arrow-cur text-signal max-[720px]:text-on-signal"><svg width="22" height="14" viewBox="0 0 22 14" class="shrink-0"><path d="M0 7h20M14 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" /></svg></span>
						<span class="btn-fx-arrow-next" aria-hidden="true"><svg width="22" height="14" viewBox="0 0 22 14" class="shrink-0"><path d="M0 7h20M14 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" /></svg></span>
					</span>
				</button>
			{/snippet}
		</ContactDrawer>
	</div>

	<div
		class="flex h-12 shrink-0 items-center justify-between px-6 max-[450px]:h-auto max-[450px]:flex-col max-[450px]:items-start max-[450px]:gap-1 max-[450px]:py-3"
	>
		<div class="text-2xs leading-[14px] font-medium tracking-widest text-muted font-mono">
			© {year} ADAM FISHER CONSTRUCTION
		</div>
		<a
			href="https://www.nmbl.digital/"
			target="_blank"
			rel="noopener noreferrer"
			class="fx-roll text-2xs leading-[14px] font-medium tracking-widest text-muted font-mono transition-colors duration-300 ease-in-out hover:text-ink motion-reduce:transition-none"
		>
			<span class="btn-fx-text"><span data-text="WEBSITE BY">WEBSITE BY</span></span>
		</a>
	</div>
</footer>
