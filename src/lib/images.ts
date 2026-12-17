// Fixed query sent to Unsplash so next/image optimizes a bounded original
// instead of the full-resolution upload. next.config.ts allows only this query.
export const UNSPLASH_PARAMS = "w=2400&q=80&fm=jpg";

export function unsplash(photoId: string): string {
  return `https://images.unsplash.com/photo-${photoId}?${UNSPLASH_PARAMS}`;
}
