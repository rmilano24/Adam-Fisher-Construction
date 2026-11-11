import {defineField} from 'sanity'

type ImageFieldOptions = {
  required?: boolean
  /** Recommended source width/height in px, shown as a hint and checked on publish. */
  recommendedWidth?: number
  recommendedHeight?: number
  /** Max upload size in MB before publishing is blocked. Defaults to 5MB. */
  maxSizeMb?: number
}

const DEFAULT_MAX_SIZE_MB = 1

/**
 * Shared image field with hotspot cropping and required alt text.
 * Use for any photo field across the schema so cropping and accessibility
 * stay consistent.
 *
 * Pass `recommendedWidth`/`recommendedHeight` to show editors a sizing hint
 * — undersized images only get a non-blocking warning, since it's a quality
 * suggestion, not a hard requirement. `maxSizeMb` DOES block publishing,
 * since an oversized file actually slows the site down for visitors.
 */
export function imageField(
  name: string,
  title: string,
  {required = true, recommendedWidth, recommendedHeight, maxSizeMb = DEFAULT_MAX_SIZE_MB}: ImageFieldOptions = {},
) {
  const dimensionHint =
    recommendedWidth && recommendedHeight
      ? `Recommended size: ${recommendedWidth}×${recommendedHeight}px or larger. `
      : ''

  return defineField({
    name,
    title,
    type: 'image',
    description: `${dimensionHint}Keep the file under ${maxSizeMb}MB — large files slow down the site.`,
    options: {hotspot: true},
    fields: [
      defineField({
        name: 'alt',
        title: 'Alternative text',
        type: 'string',
        description: 'Describe the image for screen readers and SEO.',
        validation: (rule) => rule.required(),
      }),
    ],
    validation: (rule) => {
      const sizeCheck = rule.custom(async (value, context) => {
        const assetRef = (value as {asset?: {_ref?: string}} | undefined)?.asset?._ref
        if (!assetRef) return true

        const client = context.getClient({apiVersion: '2026-05-15'})
        const asset = await client.fetch<{size?: number}>(`*[_id == $id][0]{size}`, {id: assetRef})

        const maxBytes = maxSizeMb * 1024 * 1024
        if (asset?.size && asset.size > maxBytes) {
          const actualMb = (asset.size / (1024 * 1024)).toFixed(1)
          return `Image is ${actualMb}MB — please compress it to under ${maxSizeMb}MB before publishing.`
        }

        return true
      })

      const dimensionCheck = rule
        .custom(async (value, context) => {
          if (!recommendedWidth) return true

          const assetRef = (value as {asset?: {_ref?: string}} | undefined)?.asset?._ref
          if (!assetRef) return true

          const client = context.getClient({apiVersion: '2026-05-15'})
          const asset = await client.fetch<{metadata?: {dimensions?: {width: number}}}>(
            `*[_id == $id][0]{metadata{dimensions{width}}}`,
            {id: assetRef},
          )

          const width = asset?.metadata?.dimensions?.width
          if (width && width < recommendedWidth) {
            return `Image is only ${width}px wide — recommended minimum is ${recommendedWidth}px, or it may look blurry at full size.`
          }

          return true
        })
        .warning()

      return required ? [rule.required(), sizeCheck, dimensionCheck] : [sizeCheck, dimensionCheck]
    },
  })
}
