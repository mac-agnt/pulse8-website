import { getCourseDetail } from "@/lib/course-details";
import { onBlendedLearning, type Course, type Delivery } from "@/lib/data";
import { blendedLearningOnSite } from "@/lib/site-config";

/**
 * What the public site shows while blended learning is switched off
 * (lib/site-config.ts). Kept out of lib/data.ts, which client components
 * import, because it reads the course detail text.
 */

/** A course that is bought and taken on Pulse 8's Videotile e-learning portal. */
export function sellsOnVideotile(slug: string): boolean {
  const url = getCourseDetail(slug)?.buyOnlineUrl;
  return Boolean(url && url.startsWith("https://www.videotilehost.com/"));
}

/**
 * Whether a course may appear on the public site. While blended learning is
 * off, Pulse 8 Blended Learning's courses (the BL feed, and First Aid
 * Response (Blended)) are hidden, and so is any other course delivered
 * "Blended" unless it sells on Videotile.
 */
export function offeredOnSite(course: { slug: string; delivery: string; blendedCourseId?: string }): boolean {
  if (blendedLearningOnSite) return true;
  if (onBlendedLearning(course)) return false;
  return course.delivery !== "Blended" || sellsOnVideotile(course.slug);
}

/** The delivery label shown publicly for a course: "Blended" reads "Online" while blended learning is off. */
export function publicDelivery(delivery: Delivery): Delivery {
  return !blendedLearningOnSite && delivery === "Blended" ? "Online" : delivery;
}

/** The label for a dated session: a "Blended" course's date is an in-person day. */
export function publicSessionDelivery(delivery: Delivery): Delivery {
  return !blendedLearningOnSite && delivery === "Blended" ? "Classroom" : delivery;
}
