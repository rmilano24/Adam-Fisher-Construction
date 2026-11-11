<script lang="ts">
	export type ApproachStepIcon =
		| 'vision'
		| 'budget'
		| 'design'
		| 'permitting'
		| 'construction'
		| 'walkthrough';

	let { step, class: className = '' }: { step: ApproachStepIcon; class?: string } = $props();
</script>

{#if step === 'vision'}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M362.7 170.0 L657.1 340.0 L397.3 490.0 L102.9 320.0Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="10 4 2 4" />
		<path d="M488.3 337.5 L393.0 392.5 L393.0 312.5 L488.3 257.5Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="6 5" />
		<path d="M271.7 322.5 L393.0 392.5 L393.0 312.5 L271.7 242.5Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="6 5" />
		<path d="M488.3 257.5 L393.0 312.5 L440.6 230.0Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="6 5" />
		<path d="M271.7 242.5 L393.0 312.5 L440.6 230.0 L319.4 160.0Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="6 5" />
		<path d="M367.0 247.5 L522.9 337.5 L393.0 412.5 L237.1 322.5Z" fill="none" stroke="#E54646" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="6 5" />
		<path d="M587.8 340.0 L587.8 306.0" fill="none" stroke="#E8E8DE" stroke-width="1.2" />
		<circle cx="587.8" cy="292.0" r="16" fill="#141413" stroke="#E8E8DE" stroke-width="1.4" />
		<path d="M432.0 450.0 L432.0 416.0" fill="none" stroke="#E8E8DE" stroke-width="1.2" />
		<circle cx="432.0" cy="402.0" r="16" fill="#141413" stroke="#E8E8DE" stroke-width="1.4" />
		<path d="M163.5 315.0 L163.5 281.0" fill="none" stroke="#E8E8DE" stroke-width="1.2" />
		<circle cx="163.5" cy="267.0" r="16" fill="#141413" stroke="#E8E8DE" stroke-width="1.4" />
		<path d="M380.0 330.0 L380.0 180.0" fill="none" stroke="#E54646" />
		<rect x="373.0" y="166.0" width="14" height="14" fill="#E54646" />
	</svg>
{:else if step === 'budget'}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M362.7 170.0 L657.1 340.0 L397.3 490.0 L102.9 320.0Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="10 4 2 4" />
		<path d="M371.3 285.0 L319.4 315.0 L319.4 245.0 L371.3 215.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M267.4 285.0 L319.4 315.0 L319.4 245.0 L267.4 215.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M319.4 185.0 L371.3 215.0 L319.4 245.0 L267.4 215.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M440.6 325.0 L388.7 355.0 L388.7 235.0 L440.6 205.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M336.7 325.0 L388.7 355.0 L388.7 235.0 L336.7 205.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M388.7 175.0 L440.6 205.0 L388.7 235.0 L336.7 205.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M509.9 365.0 L457.9 395.0 L457.9 225.0 L509.9 195.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M406.0 365.0 L457.9 395.0 L457.9 225.0 L406.0 195.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M457.9 165.0 L509.9 195.0 L457.9 225.0 L406.0 195.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M319.4 85.0 L544.5 215.0 L457.9 265.0 L232.8 135.0Z" fill="none" stroke="#E54646" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="6 5" />
		<path d="M457.9 195.0 L457.9 155.0" fill="none" stroke="#E54646" />
		<rect x="450.9" y="141.0" width="14" height="14" fill="#E54646" />
	</svg>
{:else if step === 'design'}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M362.7 170.0 L657.1 340.0 L397.3 490.0 L102.9 320.0Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="10 4 2 4" />
		<path d="M354.0 225.0 L561.9 345.0 L406.0 435.0 L198.1 315.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M440.6 275.0 L284.7 365.0M267.4 275.0 L354.0 325.0M371.3 315.0 L492.6 385.0M432.0 350.0 L345.4 400.0" fill="none" stroke="#E8E8DE" stroke-width="1.2" />
		<path d="M371.3 315.0 L492.6 385.0 L406.0 435.0 L345.4 400.0 L432.0 350.0Z" fill="none" stroke="#E54646" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="6 5" />
		<path d="M172.2 330.0 L380.0 450.0M179.1 326.0 L165.2 334.0M386.9 446.0 L373.1 454.0M587.8 360.0 L432.0 450.0M580.9 356.0 L594.8 364.0M425.0 446.0 L438.9 454.0" fill="none" stroke="#E8E8DE" />
		<path d="M354.0 225.0 L354.0 135.0M561.9 345.0 L561.9 255.0M406.0 435.0 L406.0 345.0M198.1 315.0 L198.1 225.0" fill="none" stroke="#4A4A46" stroke-dasharray="4 4" />
		<path d="M354.0 135.0 L561.9 255.0 L406.0 345.0 L198.1 225.0Z" fill="none" stroke="#4A4A46" stroke-linejoin="round" stroke-dasharray="4 4" />
	</svg>
{:else if step === 'permitting'}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M362.7 170.0 L657.1 340.0 L397.3 490.0 L102.9 320.0Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="10 4 2 4" />
		<path d="M527.2 335.0 L397.3 410.0 L397.3 407.0 L527.2 332.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M224.1 310.0 L397.3 410.0 L397.3 407.0 L224.1 307.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M354.0 232.0 L527.2 332.0 L397.3 407.0 L224.1 307.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M527.2 323.0 L397.3 398.0 L397.3 395.0 L527.2 320.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M224.1 298.0 L397.3 398.0 L397.3 395.0 L224.1 295.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M354.0 220.0 L527.2 320.0 L397.3 395.0 L224.1 295.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M527.2 317.0 L397.3 392.0 L397.3 389.0 L527.2 314.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M224.1 292.0 L397.3 392.0 L397.3 389.0 L224.1 289.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M354.0 214.0 L527.2 314.0 L397.3 389.0 L224.1 289.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M414.6 285.0 L466.6 315.0 L414.6 345.0 L362.7 315.0Z" fill="none" stroke="#E54646" stroke-width="2" stroke-linejoin="round" />
		<path d="M397.3 307.0 L397.3 323.0 L449.3 317.0" fill="none" stroke="#E54646" stroke-width="2.4" />
		<path d="M354.0 220.0 L423.3 260.0M335.0 231.0 L404.2 271.0M315.9 242.0 L385.2 282.0M296.9 253.0 L366.1 293.0" fill="none" stroke="#4A4A46" stroke-width="1.2" />
		<path d="M276.1 285.0 L276.1 225.0" fill="none" stroke="#E54646" />
		<rect x="269.1" y="211.0" width="14" height="14" fill="#E54646" />
	</svg>
{:else if step === 'construction'}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M362.7 170.0 L657.1 340.0 L397.3 490.0 L102.9 320.0Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="10 4 2 4" />
		<path d="M553.2 350.0 L414.6 430.0 L414.6 420.0 L553.2 340.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M206.8 310.0 L414.6 430.0 L414.6 420.0 L206.8 300.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M345.4 220.0 L553.2 340.0 L414.6 420.0 L206.8 300.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M206.8 300.0 L206.8 200.0M232.8 315.0 L232.8 215.0M258.8 330.0 L258.8 230.0M284.7 345.0 L284.7 245.0M310.7 360.0 L310.7 260.0M336.7 375.0 L336.7 275.0M362.7 390.0 L362.7 290.0M388.7 405.0 L388.7 305.0M414.6 420.0 L414.6 320.0M553.2 340.0 L553.2 240.0M525.5 356.0 L525.5 256.0M497.8 372.0 L497.8 272.0M470.1 388.0 L470.1 288.0M442.4 404.0 L442.4 304.0" fill="none" stroke="#E8E8DE" stroke-width="1.4" />
		<path d="M206.8 200.0 L414.6 320.0 L553.2 240.0" fill="none" stroke="#E8E8DE" stroke-width="1.8" />
		<path d="M206.8 200.0 L276.1 90.0 L345.4 120.0M241.4 220.0 L310.7 110.0 L380.0 140.0M276.1 240.0 L345.4 130.0 L414.6 160.0M310.7 260.0 L380.0 150.0 L449.3 180.0M345.4 280.0 L414.6 170.0 L483.9 200.0M380.0 300.0 L449.3 190.0 L518.6 220.0M414.6 320.0 L483.9 210.0 L553.2 240.0" fill="none" stroke="#E8E8DE" stroke-width="1.3" />
		<path d="M276.1 90.0 L483.9 210.0" fill="none" stroke="#E8E8DE" stroke-width="1.6" />
		<path d="M206.8 200.0 L345.4 120.0" fill="none" stroke="#4A4A46" stroke-dasharray="4 4" />
		<path d="M380.0 150.0 L380.0 110.0" fill="none" stroke="#E54646" />
		<rect x="373.0" y="96.0" width="14" height="14" fill="#E54646" />
	</svg>
{:else}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M362.7 170.0 L657.1 340.0 L397.3 490.0 L102.9 320.0Z" fill="none" stroke="#4A4A46" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="10 4 2 4" />
		<path d="M509.9 335.0 L406.0 395.0 L406.0 305.0 L509.9 245.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M267.4 315.0 L406.0 395.0 L406.0 305.0 L267.4 225.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M509.9 245.0 L406.0 305.0 L457.9 215.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M267.4 225.0 L406.0 305.0 L457.9 215.0 L319.4 135.0Z" fill="#141413" stroke="#E8E8DE" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M328.0 350.0 L354.0 365.0 L354.0 310.0 L328.0 295.0ZM284.7 290.0 L310.7 305.0 L310.7 275.0 L284.7 260.0ZM371.3 340.0 L397.3 355.0 L397.3 325.0 L371.3 310.0Z" fill="none" stroke="#E8E8DE" stroke-width="1.2" stroke-linejoin="round" />
		<path d="M341.0 357.5 L306.4 377.5 L206.8 370.0 L180.8 385.0" fill="none" stroke="#E54646" stroke-width="1.4" stroke-dasharray="6 5" />
		<path d="M302.1 380.0 L302.1 340.0" fill="none" stroke="#E54646" />
		<rect x="295.1" y="326.0" width="14" height="14" fill="#E54646" />
	</svg>
{/if}
