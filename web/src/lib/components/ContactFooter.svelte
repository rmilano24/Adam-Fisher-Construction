<script lang="ts">
	import { page } from '$app/state';
	import { siteInfo } from '$lib/contactInfo';

	// Contact details from Sanity → Site Settings (with fallbacks).
	const site = $derived(siteInfo(page.data.siteSeo));

	const navItems = ['Expertise', 'Projects', 'Approach', 'Company', 'Contact'];
	const year = new Date().getFullYear();

	// Ends of the two dimension lines in the 760×480 drawing. 'v' = vertical cap
	// (on the horizontal width line), 'h' = horizontal cap (on the height line).
	const endMarks = [
		{ x: 80, y: 446, cap: 'v' },
		{ x: 720, y: 446, cap: 'v' },
		{ x: 36, y: 24, cap: 'h' },
		{ x: 36, y: 402, cap: 'h' }
	] as const;
</script>

<footer class="flex flex-col border-t border-line text-xs leading-[16px] antialiased">
	<!-- The logo + dimension-line drawing is a 760×480 composition that scales as one
	     piece: the wrapper keeps the aspect ratio and both SVGs are sized in % of it
	     (logo at 80,24 / 640×378 in the original), with non-scaling strokes so the
	     dimension lines stay hairline-thin as it shrinks and fixed-size end marks. -->
	<div class="flex shrink-0 items-center justify-center border-b border-line py-[60px] max-[640px]:py-[68px]">
		<div class="relative aspect-[760/480] w-[760px] max-w-[calc(100%-96px)] max-[640px]:w-[56%]">
			<svg viewBox="0 0 760 480" preserveAspectRatio="none" aria-hidden="true" class="pointer-events-none absolute inset-0 size-full overflow-visible">
				<path d="M80 446H720M36 24V402" fill="none" stroke="#8A8A84" vector-effect="non-scaling-stroke" />
			</svg>
			<!-- End marks stay full size at every scale, centred on each line end. -->
			{#each endMarks as mark (mark.x + '-' + mark.y)}
				<svg
					width="20"
					height="20"
					viewBox="0 0 20 20"
					class="absolute -translate-1/2 overflow-visible"
					style="left: {(mark.x / 760) * 100}%; top: {(mark.y / 480) * 100}%"
				>
					<path d={mark.cap === 'v' ? 'M10 0V20' : 'M0 10H20'} fill="none" stroke="#8A8A84" />
					<path d="M4 16L16 4" fill="none" stroke="#1C1C1C" stroke-width="1.6" />
				</svg>
			{/each}
<a href="/" aria-label="Adam Fisher Construction — Home" class="absolute top-[5%] left-[10.526%] block h-[78.75%] w-[84.21%]">
				<svg viewBox="0 0 1086 642" class="size-full" aria-hidden="true">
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
		</div>
	</div>

	<!-- One row on desktop. At 767px and below it wraps into the mobile title block
	     from Paper: links two-up (Contact full width), then a full-width red call bar. -->
	<div class="flex h-16 shrink-0 border-b border-line max-[767px]:h-auto max-[767px]:flex-wrap max-[767px]:border-b-0">
		{#each navItems as item, i (item)}
			<a
				href="/{item.toLowerCase()}"
				class="fx-roll group flex min-w-0 grow basis-0 items-center justify-between gap-2.5 border-r border-line px-6 transition-colors duration-300 ease-in-out motion-reduce:transition-none hover:bg-surface-hover max-[1056px]:px-4 max-[767px]:h-[52px] max-[767px]:basis-1/2 max-[767px]:border-b {i % 2 === 1 || i === navItems.length - 1
					? 'max-[767px]:border-r-0'
					: ''} {i === navItems.length - 1 ? 'max-[767px]:basis-full' : ''}"
			>
				<span class="text-base leading-5 font-regular text-graphite max-[767px]:text-md max-[767px]:leading-18"><span class="btn-fx-text"><span data-text={item}>{item}</span></span></span>
				<span class="size-2 shrink-0 bg-graphite transition-colors duration-300 ease-in-out motion-reduce:transition-none group-hover:bg-signal max-[767px]:size-[7px]"></span>
			</a>
		{/each}
		<a
			href={site.phoneHref}
			class="fx-roll group flex w-[440px] shrink-0 items-center justify-between px-6 text-signal transition-colors duration-300 ease-in-out motion-reduce:transition-none hover:bg-signal hover:text-on-signal max-[1056px]:w-[280px] max-[1056px]:px-4 max-[767px]:h-nav-mobile max-[767px]:w-full max-[767px]:bg-signal max-[767px]:text-on-signal"
		>
			<span class="text-base leading-5 font-regular max-[767px]:font-medium"><span class="btn-fx-text"><span data-text={`Call ${site.phone}`}>Call {site.phone}</span></span></span>
			<span class="fx-arrow">
				<span><svg width="22" height="14" viewBox="0 0 22 14" class="shrink-0"><path d="M0 7h20M14 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" /></svg></span>
				<span aria-hidden="true"><svg width="22" height="14" viewBox="0 0 22 14" class="shrink-0"><path d="M0 7h20M14 1l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" /></svg></span>
			</span>
		</a>
	</div>

	<div class="flex h-12 shrink-0 items-center justify-between px-6 max-[767px]:h-auto max-[767px]:flex-col max-[767px]:items-start max-[767px]:gap-2 max-[767px]:p-4">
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
