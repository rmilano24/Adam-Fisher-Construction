<script lang="ts">
	import type { ServiceKey } from '$lib/sanity/queries';

	let { serviceKey, class: className = '' }: { serviceKey: ServiceKey; class?: string } =
		$props();
</script>

{#if serviceKey === 'new-construction'}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M350.1 174.8L648.9 347.2L409.9 485.2L111.1 312.8Z" fill="none" stroke="#B3B3AF" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M350.1 209.2L589.1 347.2L409.9 450.8L170.9 312.8Z" fill="none" stroke="#AA0000" stroke-width="1.4" stroke-dasharray="6 5" />
		<path d="M558.6 311.6L567.3 316.6L491.6 360.3L482.9 355.3Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M319.9 288.1L328.5 293.1L274.3 324.3L265.6 319.3Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M328.5 443.1L274.3 474.3L274.3 324.3L328.5 293.1Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M439.4 282.5L364.1 326.8L364.1 176.8L439.4 132.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<rect x="373" y="97.5" width="14" height="14" fill="#AA0000" />
		<path d="M380 111.5V157.5" fill="none" stroke="#AA0000" />
	</svg>
{:else if serviceKey === 'additions-adus'}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M325.4 220.0L455.3 295.0L360.0 350.0L230.1 275.0ZM325.4 125.0L455.3 200.0L360.0 255.0L230.1 180.0ZM325.4 220.0L325.4 125.0M230.1 275.0L230.1 180.0M455.3 295.0L455.3 200.0M360.0 350.0L360.0 255.0" fill="none" stroke="#B3B3AF" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M407.6 322.5L494.2 372.5M494.2 372.5L420.6 415.0" fill="none" stroke="#AA0000" stroke-width="1.4" stroke-dasharray="6 5" />
		<path d="M489.9 455.0L420.6 415.0L420.6 365.0L489.9 405.0Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M308.0 440.0L308.0 365.0L377.3 405.0L377.3 480.0Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<rect x="392" y="268.5" width="14" height="14" fill="#AA0000" />
		<path d="M399 282.5V322.5" fill="none" stroke="#AA0000" />
	</svg>
{:else if serviceKey === 'renovations-remodels'}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M358.4 247.5L574.9 372.5L401.6 472.5L185.2 347.5Z" fill="none" stroke="#B3B3AF" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M358.4 97.5L574.9 222.5L401.6 322.5L185.2 197.5Z" fill="none" stroke="#B3B3AF" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M358.4 247.5L358.4 97.5M574.9 372.5L574.9 222.5M401.6 472.5L401.6 322.5M185.2 347.5L185.2 197.5" fill="none" stroke="#B3B3AF" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M358.4 247.5L401.6 472.5M574.9 372.5L185.2 347.5" fill="none" stroke="#B3B3AF" stroke-width="0.8" stroke-dasharray="10 4 2 4" />
		<path d="M423.3 285.0L250.1 385.0L250.1 235.0L423.3 135.0Z" fill="none" stroke="#AA0000" stroke-width="1.4" stroke-dasharray="6 5" />
		<path d="M423.3 285.0L250.1 235.0M250.1 385.0L423.3 135.0" fill="none" stroke="#AA0000" stroke-width="0.8" stroke-dasharray="3 4" />
		<path d="M499.1 178.8L507.7 183.8L432.0 227.5L423.3 222.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M507.7 333.8L432.0 377.5L432.0 227.5L507.7 183.8Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M423.3 372.5L432.0 377.5L432.0 227.5L423.3 222.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M380.0 247.5L388.7 252.5L334.5 283.8L325.9 278.8Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M388.7 402.5L334.5 433.8L334.5 283.8L388.7 252.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M325.9 428.8L334.5 433.8L334.5 283.8L325.9 278.8Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M423.3 222.5L432.0 227.5L388.7 252.5L380.0 247.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M432.0 271.2L388.7 296.2L388.7 252.5L432.0 227.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M380.0 291.2L388.7 296.2L388.7 252.5L380.0 247.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<rect x="458.5" y="158.6" width="14" height="14" fill="#AA0000" />
		<path d="M465.5 172.6V203.1" fill="none" stroke="#AA0000" />
	</svg>
{:else if serviceKey === 'windows-siding'}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M211.1 282.5L357.5 367.0L357.5 490.0L211.1 405.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M357.5 367.0L548.9 266.9L548.9 389.9L357.5 490.0Z" fill="none" stroke="#1C1C1C" stroke-width="0.6" />
		<path d="M357.5 367.0L357.5 146.0" fill="none" stroke="#AA0000" stroke-width="1.4" stroke-dasharray="6 5" />
		<path d="M391.3 308.5L443.3 338.0L443.3 393.0L391.3 363.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.2" stroke-linejoin="round" />
		<path d="M475.7 262.2L527.7 291.7L527.7 346.7L475.7 317.2Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.2" stroke-linejoin="round" />
		<rect x="496.8" y="203.5" width="14" height="14" fill="#AA0000" />
		<path d="M503.8 217.5V269.5" fill="none" stroke="#AA0000" />
	</svg>
{:else if serviceKey === 'decks-outdoor-living'}
	<svg viewBox="0 -40 760 600" class={className}>
		<path d="M361.9 176.0L609.6 330.0L609.6 261.8L361.9 108.0Z" fill="none" stroke="#B3B3AF" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M304.7 33.0L380.9 80.0L380.9 292.6L304.7 245.6Z" fill="none" stroke="#B3B3AF" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M495.3 231.0L609.6 303.6L609.6 261.8L495.3 189.0Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.2" stroke-linejoin="round" />
		<path d="M380.9 292.6L504.8 367.5L504.8 322.3L380.9 247.4Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.2" stroke-linejoin="round" />
		<path d="M438.1 325.6L438.1 287.6L485.7 225.5L485.7 269.5Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.2" stroke-linejoin="round" />
		<rect x="564.5" y="203.8" width="14" height="14" fill="#AA0000" />
		<path d="M571.5 217.8V261.8" fill="none" stroke="#AA0000" />
	</svg>
{:else}
	<svg viewBox="0 0 760 600" class={className}>
		<path d="M362.7 360.0L362.7 145.0" fill="none" stroke="#B3B3AF" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M362.7 348.0L518.6 435.0L518.6 235.0L362.7 148.0Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.4" stroke-linejoin="round" />
		<path d="M241.4 215.0L362.7 148.0L362.7 348.0L241.4 430.0Z" fill="#F5F5EC" stroke="#1C1C1C" stroke-width="1.4" stroke-linejoin="round" />
		<path d="M258.8 370.0L362.7 290.0" fill="none" stroke="#1C1C1C" stroke-width="0.8" />
		<rect x="427" y="415.5" width="14" height="14" fill="#AA0000" />
		<path d="M434 429.5V462.5" fill="none" stroke="#AA0000" stroke-width="1.4" />
	</svg>
{/if}
