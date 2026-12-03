/**
 * Public, client-safe site settings that are waiting on Pulse 8.
 *
 * Each one is read from a NEXT_PUBLIC_ variable, inlined at build time, so a
 * value can be supplied in Vercel without a code change. While a value is
 * unset the link it drives is simply not rendered.
 */

/**
 * WhatsApp business number, digits only with country code (e.g. 353871234567).
 * Not confirmed yet: the mobile in Tom's email signature is a candidate.
 */
const whatsappDigits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

const WHATSAPP_PREFILL = "Hi Pulse 8, I'd like to ask about a training course.";

export const whatsappUrl: string | null =
  whatsappDigits.length >= 8
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(WHATSAPP_PREFILL)}`
    : null;

/**
 * Where learners sign in. There are three, so the header's "Student login"
 * is a small menu (components/sections/navMenus.ts):
 *   Blended learning  /student-login/blended, which redirects to
 *                     BLENDED_LEARNING_URL + /login
 *   Online courses    the Videotile portal's "Candidate Login" page, where
 *                     courses bought online are taken
 *   Classroom course  p8courses.com, which takes the course ID from the
 *                     joining email
 */
export const blendedLoginPath = "/student-login/blended";

export const onlineCoursesLoginUrl = "https://www.videotilehost.com/pulse8/index.php";

/** The learner "Join a course" page that the old nav item pointed at. */
export const joinCourseUrl = "https://www.p8courses.com/";

/**
 * Blended learning on the public site: the one switch.
 *
 * Off (3 December 2026): Pulse 8 Blended Learning isn't approved to be sold
 * yet. While it is off, nothing public mentions blended learning: courses
 * delivered "Blended" and every course from the Blended Learning feed are not
 * listed, their pages 404, their dates are not on /book, the menu items and
 * filters are gone, /student-login/blended goes to /courses, and checkout
 * refuses Blended Learning days. The code, the feed and the env vars stay in
 * place: set this to true and redeploy to bring it all back.
 */
export const blendedLearningOnSite = false;

/**
 * Takes "blended" out of a list of formats while blended learning is off:
 * "in-person, blended and online" -> "in-person and online",
 * "blended, in-person and online" -> "in-person and online".
 * Used on copy staff can edit, so a saved headline follows the switch too.
 */
export function withoutBlended(text: string): string {
  if (blendedLearningOnSite) return text;
  return text
    .replace(/,\s*blended\s+and\s+/gi, " and ")
    .replace(/\bblended,\s*/gi, "")
    .replace(/\s+and\s+blended\b/gi, "");
}
