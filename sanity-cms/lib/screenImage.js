/** The narrowest picture that still fills a screen sharply, in pixels. The website asks for the same (SCREEN_WIDTH in src/lib/articles.ts). */
export const SCREEN_WIDTH = 2000

/** What keeps a picture (a Sanity image value, with its crop) off the landing page, as a sentence; undefined when it fits. */
export function screenProblem(image) {
  const size = image?.asset?._ref?.match(/-(\d+)x(\d+)-/)
  if (!size) return 'has no picture yet'
  const {top = 0, right = 0, bottom = 0, left = 0} = image.crop || {}
  const width = Math.floor(Number(size[1]) * (1 - left - right))
  const height = Math.floor(Number(size[2]) * (1 - top - bottom))
  if (width <= height) return `is not landscape (${width} × ${height} pixels)`
  if (width < SCREEN_WIDTH) return `is too small (${width} × ${height} pixels, at least ${SCREEN_WIDTH} wide)`
  return undefined
}
