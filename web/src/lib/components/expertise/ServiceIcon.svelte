<script lang="ts">
	import type { ServiceKey } from '$lib/sanity/queries';

	let { serviceKey, class: className = '' }: { serviceKey: ServiceKey; class?: string } =
		$props();
</script>

<!--
	Service illustrations, drawn for the tan ground. Source: Paper → Approach page →
	"Approach · D — Illustrations on tan" → "B · Expertise services on tan" (#AA0000).
	Colour mapping: construction lines #A3A39D (subtle), solids #1C1C1C (graphite)
	filled #EFEFE4 (ground), callouts #AA0000 (signal).
-->
{#if serviceKey === 'new-construction'}
	<svg viewBox="0 0 760 600" class={className} aria-hidden="true">
		<path d="M350.1 174.8 L648.9 347.2 L409.9 485.2 L111.1 312.8Z" fill="none" stroke="#A3A39D" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M350.1 209.2 L589.1 347.2 L409.9 450.8 L170.9 312.8Z" fill="none" stroke="#AA0000" stroke-width="1.2" stroke-dasharray="6 5" />
		<path d="M302.2 360.1 L333.4 378.1 L324.7 383.1 L293.6 365.1Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.2" stroke-linejoin="round" />
		<path d="M219.8 312.5 L410.3 422.5 L410.3 344.5 L219.8 234.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M410.3 422.5 L540.2 347.5 L540.2 269.5 L475.3 257.0 L410.3 344.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M276.1 142.0 L483.9 262.0 L557.5 276.2 L349.7 156.2Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M332.4 168.8 L349.7 178.8 L349.7 141.5 L332.4 131.5ZM349.7 178.8 L367.0 182.2 L367.0 131.5 L349.7 141.5ZM332.4 131.5 L349.7 141.5 L367.0 131.5 L349.7 121.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.4" stroke-linejoin="round" />
		<path d="M202.5 241.2 L410.3 361.2 L483.9 262.0 L276.1 142.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M410.3 361.2 L483.9 262.0 L557.5 276.2" fill="none" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M206.2 236.2 L414.0 356.2" fill="none" stroke="#1C1C1C" />
		<path d="M307.4 363.1 L328.2 375.1 L328.2 321.1 L307.4 309.1Z" fill="none" stroke="#1C1C1C" stroke-width="1.2" />
		<circle cx="324" cy="351" r="1.2" fill="#1C1C1C" stroke="#1C1C1C" stroke-width="0.8" />
		<path d="M246.5 297.9 L275.9 314.9 L275.9 286.9 L246.5 269.9ZM353.2 359.5 L382.6 376.5 L382.6 348.5 L353.2 331.5Z" fill="none" stroke="#1C1C1C" stroke-width="1.2" />
		<path d="M465.7 304.5 L484.8 293.5 L484.8 273.5 L465.7 284.5ZM438.9 376.0 L464.9 361.0 L464.9 333.0 L438.9 348.0Z" fill="none" stroke="#1C1C1C" stroke-width="1.2" />
		<path d="M261.2 278.4V306.4M246.5 283.9L275.9 300.9M367.9 340.0V368.0M353.2 345.5L382.6 362.5M451.9 340.5V368.5M438.9 362.0L464.9 347.0M475.25 289.0V299.0" fill="none" stroke="#1C1C1C" stroke-width="0.9" />
		<path d="M402.9 150V190" fill="none" stroke="#AA0000" />
		<rect x="395.9" y="136" width="14" height="14" fill="#AA0000" />
	</svg>
{:else if serviceKey === 'additions-adus'}
	<svg viewBox="0 0 760 600" class={className} aria-hidden="true">
		<path d="M97.3 251.5 L482.6 474.0 L673.1 364.0 L287.8 141.5Z" fill="none" stroke="#A3A39D" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M149.2 241.5 L292.1 324.0 L413.4 254.0 L270.5 171.5Z" fill="none" stroke="#AA0000" stroke-width="1.2" stroke-dasharray="6 5" />
		<path d="M166.5 241.5 L300.8 319.0 L300.8 257.0 L166.5 179.5ZM166.5 241.5 L166.5 179.5 L218.5 109.5 L270.5 119.5 L270.5 181.5M218.5 109.5 L352.7 187.0M270.5 119.5 L404.7 197.0M270.5 181.5 L404.7 259.0" fill="none" stroke="#6B6B66" stroke-width="1.2" stroke-linejoin="round" stroke-dasharray="10 4 2 4" />
		<path d="M370.2 374.1 L401.4 392.1 L392.7 397.1 L361.6 379.1Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.2" stroke-linejoin="round" />
		<path d="M287.8 326.5 L478.3 436.5 L478.3 358.5 L287.8 248.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M478.3 436.5 L608.2 361.5 L608.2 283.5 L543.3 271.0 L478.3 358.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M344.1 156.0 L551.9 276.0 L625.5 290.2 L417.7 170.2Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M400.4 182.8 L417.7 192.8 L417.7 155.5 L400.4 145.5ZM417.7 192.8 L435.0 196.2 L435.0 145.5 L417.7 155.5ZM400.4 145.5 L417.7 155.5 L435.0 145.5 L417.7 135.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.4" stroke-linejoin="round" />
		<path d="M270.5 255.2 L478.3 375.2 L551.9 276.0 L344.1 156.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M478.3 375.2 L551.9 276.0 L625.5 290.2" fill="none" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M274.2 250.2 L482.0 370.2" fill="none" stroke="#1C1C1C" />
		<path d="M375.4 377.1 L396.2 389.1 L396.2 335.1 L375.4 323.1Z" fill="none" stroke="#1C1C1C" stroke-width="1.2" />
		<circle cx="392" cy="365" r="1.2" fill="#1C1C1C" stroke="#1C1C1C" stroke-width="0.8" />
		<path d="M314.5 311.9 L343.9 328.9 L343.9 300.9 L314.5 283.9ZM421.2 373.5 L450.6 390.5 L450.6 362.5 L421.2 345.5Z" fill="none" stroke="#1C1C1C" stroke-width="1.2" />
		<path d="M533.7 318.5 L552.8 307.5 L552.8 287.5 L533.7 298.5ZM506.9 390.0 L532.9 375.0 L532.9 347.0 L506.9 362.0Z" fill="none" stroke="#1C1C1C" stroke-width="1.2" />
		<path d="M329.2 292.4 V320.4M314.5 297.9 L343.9 314.9M435.9 354.0 V382.0M421.2 359.5 L450.6 376.5M519.9 354.5 V382.5M506.9 376.0 L532.9 361.0M543.2 303.0 V313.0" fill="none" stroke="#1C1C1C" stroke-width="0.9" />
		<path d="M285.6 136.2V96.2" fill="none" stroke="#AA0000" />
		<rect x="278.6" y="82.2" width="14" height="14" fill="#AA0000" />
	</svg>
{:else if serviceKey === 'renovations-remodels'}
	<svg viewBox="0 0 760 600" class={className} aria-hidden="true">
		<path d="M358.4 247.5 L574.9 372.5 L401.6 472.5 L185.2 347.5Z" fill="none" stroke="#A3A39D" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M358.4 97.5 L574.9 222.5 L401.6 322.5 L185.2 197.5Z" fill="none" stroke="#A3A39D" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M358.4 247.5L358.4 97.5M574.9 372.5L574.9 222.5M401.6 472.5L401.6 322.5M185.2 347.5L185.2 197.5" fill="none" stroke="#A3A39D" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M358.4 247.5L401.6 472.5M574.9 372.5L185.2 347.5" fill="none" stroke="#A3A39D" stroke-width="0.8" stroke-dasharray="10 4 2 4" />
		<path d="M423.3 285.0 L250.1 385.0 L250.1 235.0 L423.3 135.0Z" fill="none" stroke="#AA0000" stroke-width="1.4" stroke-dasharray="6 5" />
		<path d="M423.3 285.0L250.1 235.0M250.1 385.0L423.3 135.0" fill="none" stroke="#AA0000" stroke-width="0.8" stroke-dasharray="3 4" />
		<path d="M499.1 178.8 L507.7 183.8 L432.0 227.5 L423.3 222.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M507.7 333.8 L432.0 377.5 L432.0 227.5 L507.7 183.8Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M423.3 372.5 L432.0 377.5 L432.0 227.5 L423.3 222.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M380.0 247.5 L388.7 252.5 L334.5 283.8 L325.9 278.8Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M388.7 402.5 L334.5 433.8 L334.5 283.8 L388.7 252.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M325.9 428.8 L334.5 433.8 L334.5 283.8 L325.9 278.8Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M423.3 222.5 L432.0 227.5 L388.7 252.5 L380.0 247.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M432.0 271.2 L388.7 296.2 L388.7 252.5 L432.0 227.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M380.0 291.2 L388.7 296.2 L388.7 252.5 L380.0 247.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<rect x="458.5" y="158.6" width="14" height="14" fill="#AA0000" />
		<path d="M465.5 172.6V203.1" fill="none" stroke="#AA0000" />
	</svg>
{:else if serviceKey === 'windows-siding'}
	<svg viewBox="0 0 760 600" class={className} aria-hidden="true">
		<path d="M211.1 282.5 L548.9 477.5 L548.9 256.5 L211.1 61.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M211.1 266.9L357.5 351.4M211.1 251.3L357.5 335.8M211.1 235.7L357.5 320.2M211.1 220.1L357.5 304.6M211.1 204.5L357.5 289.0M211.1 188.9L357.5 273.4M211.1 173.3L357.5 257.8M211.1 157.7L357.5 242.2M211.1 142.1L357.5 226.6M211.1 126.5L357.5 211.0M211.1 110.9L357.5 195.4M211.1 95.3L357.5 179.8M211.1 79.7L357.5 164.2M211.1 64.1L357.5 148.6" fill="none" stroke="#A3A39D" stroke-width="0.8" stroke-dasharray="10 4 2 4" />
		<path d="M357.5 351.4L548.9 461.9M357.5 335.8L548.9 446.3M357.5 320.2L548.9 430.7M357.5 304.6L548.9 415.1M357.5 289.0L548.9 399.5M357.5 273.4L548.9 383.9M357.5 257.8L548.9 368.3M357.5 242.2L548.9 352.7M357.5 226.6L548.9 337.1M357.5 211.0L548.9 321.5M357.5 195.4L548.9 305.9M357.5 179.8L548.9 290.3M357.5 164.2L548.9 274.7M357.5 148.6L548.9 259.1" fill="none" stroke="#1C1C1C" stroke-width="0.6" />
		<path d="M357.5 367.0L357.5 146.0" fill="none" stroke="#AA0000" stroke-dasharray="3 4" />
		<path d="M244.9 224.0 L312.5 263.0 L312.5 172.0 L244.9 133.0Z" fill="none" stroke="#AA0000" stroke-width="1.4" stroke-dasharray="6 5" />
		<path d="M391.3 308.5 L447.5 341.0 L447.5 250.0 L391.3 217.5Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M396.9 305.2 L441.9 331.2 L441.9 253.2 L396.9 227.2ZM419.4 318.2L419.4 240.2" fill="none" stroke="#1C1C1C" />
		<path d="M475.7 357.2 L532.0 389.8 L532.0 298.8 L475.7 266.2Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M481.3 354.0 L526.4 380.0 L526.4 302.0 L481.3 276.0ZM503.8 367.0L503.8 289.0" fill="none" stroke="#1C1C1C" />
		<path d="M503.8 217.5V269.5" fill="none" stroke="#AA0000" />
		<rect x="496.8" y="203.5" width="14" height="14" fill="#AA0000" />
	</svg>
{:else if serviceKey === 'decks-outdoor-living'}
	<svg viewBox="0 -40 760 600" class={className} aria-hidden="true">
		<path d="M361.9 176.0 L495.3 253.0 L380.9 319.0 L247.6 242.0ZM361.9 66.0 L495.3 143.0 L380.9 209.0 L247.6 132.0ZM361.9 176.0L361.9 66.0M247.6 242.0L247.6 132.0M495.3 253.0L495.3 143.0M380.9 319.0L380.9 209.0" fill="none" stroke="#A3A39D" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M304.7 33.0L438.1 110.0M361.9 66.0L304.7 33.0M247.6 132.0L304.7 33.0M495.3 143.0L438.1 110.0M380.9 209.0L438.1 110.0" fill="none" stroke="#A3A39D" stroke-width="1.2" stroke-dasharray="10 4 2 4" />
		<path d="M609.6 330.0L609.6 297.0M504.8 390.5L504.8 357.5M557.2 360.2L557.2 327.2M419.1 341.0L419.1 308.0M461.9 365.8L461.9 332.8" fill="none" stroke="#1C1C1C" stroke-width="1.6" />
		<path d="M485.7 225.5 L609.6 297.0 L504.8 357.5 L380.9 286.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M609.6 303.6 L504.8 364.1 L504.8 357.5 L609.6 297.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M380.9 292.6 L504.8 364.1 L504.8 357.5 L380.9 286.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M495.3 231.0L390.5 291.5M504.8 236.5L400.0 297.0M514.3 242.0L409.5 302.5M523.8 247.5L419.1 308.0M533.4 253.0L428.6 313.5M542.9 258.5L438.1 319.0M552.4 264.0L447.6 324.5M561.9 269.5L457.2 330.0M571.5 275.0L466.7 335.5M581.0 280.5L476.2 341.0M590.5 286.0L485.7 346.5M600.0 291.5L495.3 352.0" fill="none" stroke="#1C1C1C" stroke-width="0.6" />
		<path d="M609.6 261.8L504.8 322.3M380.9 250.8L504.8 322.3M609.6 297.0L609.6 261.8M600.0 302.5L600.0 267.3M590.5 308.0L590.5 272.8M581.0 313.5L581.0 278.3M571.5 319.0L571.5 283.8M561.9 324.5L561.9 289.3M552.4 330.0L552.4 294.8M542.9 335.5L542.9 300.3M533.4 341.0L533.4 305.8M523.8 346.5L523.8 311.3M514.3 352.0L514.3 316.8M504.8 357.5L504.8 322.3M380.9 286.0L380.9 250.8M390.5 291.5L390.5 256.3M400.0 297.0L400.0 261.8M409.5 302.5L409.5 267.3M419.1 308.0L419.1 272.8M428.6 313.5L428.6 278.3M476.2 341.0L476.2 305.8M485.7 346.5L485.7 311.3M495.3 352.0L495.3 316.8" fill="none" stroke="#1C1C1C" />
		<path d="M438.1 325.6 L466.7 342.1 L457.2 347.6 L428.6 331.1ZM428.6 337.7 L457.2 354.2 L447.6 359.7 L419.1 343.2ZM419.1 349.8 L447.6 366.3 L438.1 371.8 L409.5 355.3ZM409.5 361.9 L438.1 378.4 L428.6 383.9 L400.0 367.4Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.2" stroke-linejoin="round" />
		<path d="M571.5 217.8V261.8" fill="none" stroke="#AA0000" />
		<rect x="564.5" y="203.8" width="14" height="14" fill="#AA0000" />
	</svg>
{:else}
	<!-- general-contracting -->
	<svg viewBox="0 0 760 600" class={className} aria-hidden="true">
		<path d="M362.7 360.0L362.7 145.0M518.6 450.0L518.6 235.0M397.3 520.0L397.3 305.0M241.4 430.0L241.4 215.0" fill="none" stroke="#A3A39D" stroke-width="0.9" stroke-dasharray="2 4" />
		<path d="M362.7 348.0 L518.6 438.0 L397.3 508.0 L241.4 418.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M518.6 450.0 L397.3 520.0 L397.3 508.0 L518.6 438.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M241.4 430.0 L397.3 520.0 L397.3 508.0 L241.4 418.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M362.7 290.0 L518.6 380.0 L397.3 450.0 L241.4 360.0ZM362.7 210.0 L518.6 300.0 L397.3 370.0 L241.4 280.0ZM362.7 290.0L362.7 210.0M241.4 360.0L241.4 280.0M518.6 380.0L518.6 300.0M397.3 450.0L397.3 370.0" fill="none" stroke="#1C1C1C" stroke-width="1.4" />
		<path d="M258.8 370.0L258.8 290.0M276.1 380.0L276.1 300.0M293.4 390.0L293.4 310.0M310.7 400.0L310.7 320.0M328.0 410.0L328.0 330.0M345.4 420.0L345.4 340.0M362.7 430.0L362.7 350.0M380.0 440.0L380.0 360.0M501.2 390.0L501.2 310.0M483.9 400.0L483.9 320.0M466.6 410.0L466.6 330.0M449.3 420.0L449.3 340.0M432.0 430.0L432.0 350.0M414.6 440.0L414.6 360.0" fill="none" stroke="#1C1C1C" stroke-width="0.8" />
		<path d="M518.6 235.0 L397.3 305.0 L457.9 200.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M241.4 215.0 L397.3 305.0 L457.9 200.0 L302.1 110.0Z" fill="#EFEFE4" stroke="#1C1C1C" stroke-width="1.6" stroke-linejoin="round" />
		<path d="M419.0 462.5L419.0 382.5M414.0 465.5L424.0 459.5M414.0 385.5L424.0 379.5" fill="none" stroke="#AA0000" stroke-width="1.4" />
		<rect x="427.0" y="415.5" width="14" height="14" fill="#AA0000" />
	</svg>
{/if}
