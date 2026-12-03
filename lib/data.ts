/**
 * Content for the Pulse 8 landing page.
 *
 * Course names, durations, class sizes, delivery modes, certificates, client
 * list and testimonials are all taken from the live pulse8.ie pages so nothing
 * here is invented. Four durations on the live site look like copy-paste
 * duplicates of the 18-hour First Aid Response entry and are marked
 * `unverified` below. Confirm with Pulse 8 before this goes to production.
 *
 * Course prices are not in this file. Public pages do not show them, and this
 * module is imported by client components, so anything here ships to the
 * browser. Rates live server-side in lib/course-prices.server.ts and in the
 * dashboard's content file, and only the booking API reads them.
 */

import { blendedLearningOnSite } from "@/lib/site-config";

export type Delivery = "Classroom" | "Online" | "Blended";

/** Catalogue groupings. Separate from delivery format, which has its own filter. */
export type CourseCategory = "first-aid" | "workplace" | "fire" | "medication";

export const courseCategories: Record<CourseCategory, string> = {
  "first-aid": "First aid and resuscitation",
  workplace: "Workplace health and safety",
  fire: "Fire safety and evacuation",
  medication: "Medication",
};

export type Course = {
  slug: string;
  title: string;
  blurb: string;
  /** omitted until Pulse 8 confirms it, and then not shown */
  duration?: string;
  /**
   * Euro, per person. SERVER AND ADMIN ONLY: never pass this to a public
   * component. Public pages go through `toPublicCourse`.
   */
  price?: number;
  /** true when the live-site duration looks wrong and needs client confirmation */
  unverifiedDuration?: boolean;
  maxParticipants?: number;
  delivery: Delivery;
  certificate?: string;
  /** omitted when there is no approved or licensed photograph; a neutral panel stands in */
  image?: string;
  /** shown as the lead credential chip on the card */
  headline?: boolean;
  /** catalogue grouping, where one has been assigned */
  category?: CourseCategory;
  /** draft courses get no route, card, menu entry or enquiry option */
  status?: "published" | "draft";
  /**
   * Accreditation the client has described but which is not yet verified
   * against the awarding body. Recorded for staff, never rendered as a badge.
   */
  clientStatedAccreditation?: string;
  /** fields still waiting on Pulse 8, listed so the dashboard and handoff can show them */
  pendingConfirmation?: string[];
  /**
   * Pulse 8 Blended Learning course id. A website course carrying one keeps
   * its own page and gets BL's practical days and price. Courses that exist
   * only in BL are generated from its course list with this set too.
   */
  blendedCourseId?: string;
  /** page body for a course generated from Blended Learning, one string per paragraph */
  description?: string[];
  /** certificate validity for a generated course, e.g. "2 years" */
  validity?: string;
};

/** A course as public pages may see it: no rate. */
export type PublicCourse = Omit<Course, "price">;

export function toPublicCourse(course: Course): PublicCourse {
  // Destructured out rather than deleted, so the original stays intact.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { price, ...rest } = course;
  return rest;
}

export function isPublished(course: Pick<Course, "status">): boolean {
  return course.status !== "draft";
}

/**
 * Courses whose online part runs on Pulse 8 Blended Learning: every course
 * linked to or generated from it, and the blended First Aid Response, which
 * links to its BL course once BLENDED_LEARNING_COURSE_LINKS names it.
 */
export function onBlendedLearning(course: Pick<Course, "slug" | "blendedCourseId">): boolean {
  return Boolean(course.blendedCourseId) || course.slug === "first-aid-response-blended";
}

/**
 * Whether a course may appear on the public site. While blended learning is
 * switched off (lib/site-config.ts), courses delivered "Blended" and courses
 * on Pulse 8 Blended Learning are not shown, booked or listed anywhere.
 */
export function offeredOnSite(course: Pick<Course, "slug" | "delivery" | "blendedCourseId">): boolean {
  return blendedLearningOnSite || (course.delivery !== "Blended" && !onBlendedLearning(course));
}

export const courses: Course[] = [
  {
    slug: "first-aid-response-phecc",
    title: "First Aid Response",
    blurb:
      "The HSA-recognised standard for occupational first aid. Assessment on practical skills and a written paper.",
    duration: "18 hours",
    maxParticipants: 8,
    delivery: "Classroom",
    certificate: "PHECC",
    image: "/courses/first-aid-response.webp",
    headline: true,
  },
  {
    slug: "first-aid-response-blended",
    title: "First Aid Response (Blended)",
    blurb:
      "The same PHECC First Aid Response standard, with the theory done online at your own pace and the practical assessed in person.",
    duration: "18 hours",
    // New course. Duration is a placeholder until Pulse 8 confirms it.
    unverifiedDuration: true,
    maxParticipants: 8,
    delivery: "Blended",
    certificate: "PHECC",
    image: "/courses/first-aid-response.webp",
  },
  {
    slug: "first-aid-response-recertification",
    title: "First Aid Response Recertification",
    blurb:
      "Renews an existing FAR certificate through recognition of prior learning. Certificate valid two years.",
    duration: "12 hours",
    maxParticipants: 8,
    delivery: "Classroom",
    certificate: "PHECC",
    image: "/courses/basic-first-aid.webp",
  },
  {
    slug: "cardiac-first-response",
    title: "Cardiac First Response",
    blurb:
      "Half day CFR course covering chest compressions, rescue breaths and AED use on adults and children.",
    duration: "4 hours",
    maxParticipants: 6,
    delivery: "Classroom",
    certificate: "PHECC",
    image: "/courses/cardiac-first-response.jpg",
    headline: true,
  },
  {
    slug: "basic-first-aid",
    title: "Basic First Aid",
    blurb:
      "Patient assessment, CPR and choking for adults, children and infants, plus the recovery position.",
    duration: "4 hours",
    maxParticipants: 12,
    delivery: "Classroom",
    certificate: "Certificate of attendance",
    image: "/courses/basic-first-aid.webp",
  },
  {
    slug: "paediatric-first-aid",
    title: "Paediatric First Aid",
    blurb:
      "Child and infant CPR, choking and incident procedures. Built for creches, montessoris and childminders.",
    duration: "3 to 6 hours",
    maxParticipants: 12,
    delivery: "Blended",
    certificate: "Certificate of attendance",
    image: "/courses/paediatric-first-aid.webp",
    headline: true,
  },
  {
    slug: "school-first-aid-course",
    title: "School First Aid",
    blurb:
      "Written for the injuries that actually happen in schools, from yard falls to allergic reactions.",
    duration: "2 to 5 hours",
    maxParticipants: 12,
    delivery: "Classroom",
    certificate: "Pulse 8 certificate",
    image: "/courses/school-first-aid.jpg",
  },
  {
    slug: "sports-first-aid",
    title: "Sports First Aid",
    blurb:
      "Pitch-side response for clubs. EMS activation, patient assessment, adult and child CPR, AED and choking.",
    duration: "5 hours",
    maxParticipants: 12,
    delivery: "Classroom",
    certificate: "Pulse 8 certificate",
    image: "/courses/sports-first-aid.webp",
  },
  {
    slug: "cpr-for-family-friends",
    title: "CPR for Family and Friends",
    blurb:
      "A short evening session for people who want to be useful at home rather than certified for work.",
    duration: "2 hours",
    maxParticipants: 10,
    delivery: "Classroom",
    certificate: "PHECC",
    image: "/courses/cpr-family-friends.webp",
  },
  {
    slug: "emergency-first-aid-at-work-online",
    title: "Emergency First Aid at Work",
    blurb:
      "The most common workplace emergencies, covered online with an in-person practical option.",
    duration: "150 minutes",
    delivery: "Blended",
    image: "/courses/emergency-first-aid-online.jpg",
  },
  {
    slug: "fire-marshal",
    title: "Fire Marshal",
    blurb:
      "Everything a nominated fire marshal needs to carry out the role, including evacuation duties.",
    duration: "220 minutes",
    maxParticipants: 8,
    delivery: "Blended",
    certificate: "CPD, 5 units",
    image: "/courses/fire-marshal.jpg",
  },
  {
    slug: "fire-safety-awareness",
    title: "Fire Safety Awareness",
    blurb:
      "Two and a half hours on prevention, extinguisher selection and getting a building emptied calmly.",
    duration: "2.5 hours",
    maxParticipants: 12,
    delivery: "Blended",
    certificate: "Certificate of attendance",
    image: "/courses/fire-safety-awareness.webp",
  },
  {
    slug: "manual-handling-training",
    title: "Manual Handling",
    blurb:
      "Theory delivered through our online portal, with a practical assessment where the role requires it.",
    duration: "75 minutes",
    delivery: "Online",
    image: "/courses/manual-handling.webp",
  },
  {
    slug: "patient-moving-handling-course",
    title: "Patient Moving and Handling",
    blurb:
      "How to move patients safely, particularly elderly or incapacitated people, without injuring staff.",
    duration: "18 hours",
    unverifiedDuration: true,
    maxParticipants: 8,
    delivery: "Classroom",
    certificate: "PHECC",
    image: "/courses/patient-moving-handling.webp",
  },
  {
    slug: "workplace-health-and-safety",
    title: "Workplace Health and Safety",
    blurb:
      "Duties, risk assessment and reporting, so responsibility sits with people who understand it.",
    duration: "18 hours",
    unverifiedDuration: true,
    maxParticipants: 8,
    delivery: "Blended",
    certificate: "PHECC",
    image: "/courses/workplace-health-safety.jpg",
  },
  {
    slug: "vdu-training",
    title: "VDU Assessment",
    blurb:
      "For anyone responsible for display screen assessments. Covers the assessment itself and the paperwork.",
    duration: "24 hours",
    unverifiedDuration: true,
    maxParticipants: 14,
    delivery: "Classroom",
    certificate: "Pulse 8 certificate",
    image: "/courses/vdu-training.webp",
  },
  {
    slug: "safeguarding-children",
    title: "Safeguarding Children",
    blurb:
      "Recognising concerns and knowing the reporting route. Required across childcare, schools and clubs.",
    duration: "75 minutes",
    delivery: "Online",
    certificate: "CPD",
    image: "/courses/safeguarding-children.jpg",
  },
  {
    slug: "equality-diversity-and-discrimination",
    title: "Equality, Diversity and Discrimination",
    blurb:
      "What the words mean in practice, and where the legal line sits for an Irish employer.",
    duration: "70 minutes",
    delivery: "Online",
    certificate: "CPD",
    image: "/courses/equality-diversity.jpg",
  },
  {
    slug: "level-1-food-safety-manufacturing",
    title: "Level 1 Food Safety, Manufacturing",
    blurb:
      "Food handler basics for manufacturing settings. Approved by CPD, IIRSM, Gatehouse Awards and IOSH.",
    duration: "80 minutes",
    delivery: "Online",
    certificate: "Pulse 8 certificate",
    image: "/courses/food-safety-level-1.webp",
  },
  /*
   * Added from Tom O'Donoghue's feedback of 8 November 2026. Short
   * descriptions are original drafts, not copied from any other provider.
   * Format, duration, class size, certification and photography are all
   * waiting on Pulse 8, so those fields are left out rather than guessed and
   * every one of these is enquiry-only until dates are published.
   */
  {
    slug: "cfr-epinephrine",
    title: "CFR / Epinephrine",
    blurb:
      "A course that combines Cardiac First Response training with epinephrine training. Contact us for course requirements and upcoming dates.",
    delivery: "Classroom",
    category: "first-aid",
    // Tom described this as PHECC accredited. Not shown until the approved
    // course title, scope and badge wording are confirmed.
    clientStatedAccreditation: "PHECC (client-stated, pending verification)",
    pendingConfirmation: ["delivery", "duration", "class size", "certification", "image"],
  },
  {
    slug: "pmav-training",
    title: "PMAV Training",
    blurb:
      "Training for teams that need to prepare for and respond to aggression and violence at work. Ask us about options for your team.",
    delivery: "Classroom",
    category: "workplace",
    pendingConfirmation: ["delivery", "duration", "class size", "certification", "image"],
  },
  {
    slug: "evacuation-chair-training",
    title: "Evacuation Chair Training",
    blurb:
      "Training for staff responsible for using an evacuation chair as part of their workplace evacuation plan.",
    delivery: "Classroom",
    category: "fire",
    pendingConfirmation: ["delivery", "duration", "class size", "certification", "image"],
  },
  {
    slug: "buccal-midazolam",
    title: "Buccal Midazolam Training",
    blurb:
      "Familiarisation training for staff who may be asked to support someone with a prescribed seizure care plan. Contact us to check whether the course suits your team.",
    delivery: "Classroom",
    category: "medication",
    pendingConfirmation: ["delivery", "duration", "class size", "certification", "image"],
  },
  {
    slug: "epipen",
    title: "EpiPen Training",
    blurb:
      "Training for staff who may need to respond to a severe allergic reaction and are expected to be familiar with an EpiPen auto-injector.",
    delivery: "Classroom",
    category: "medication",
    pendingConfirmation: ["delivery", "duration", "class size", "certification", "image"],
  },
];

export const deliveryFilters: Array<"All" | Delivery> = (
  ["All", "Classroom", "Blended", "Online"] as const
).filter((option) => blendedLearningOnSite || option !== "Blended");

export type Sector = {
  name: string;
  description: string;
  image: string;
  courses: string[];
};

export const sectors: Sector[] = [
  {
    name: "Schools",
    description:
      "Whole-staff training on the injuries that happen in a yard, a lab or a PE hall.",
    image: "/courses/school-first-aid.jpg",
    courses: ["School First Aid", "Cardiac First Response", "Fire Marshal"],
  },
  {
    name: "Childcare",
    description:
      "Paediatric cover for creches, montessoris and childminders, plus safeguarding.",
    image: "/courses/paediatric-first-aid.webp",
    courses: ["Paediatric First Aid", "Safeguarding Children"],
  },
  {
    name: "Healthcare",
    description:
      "Patient handling and responder training for nursing homes and care providers.",
    image: "/courses/patient-moving-handling.webp",
    courses: ["Patient Moving and Handling", "First Aid Response"],
  },
  {
    name: "Sports clubs",
    description: "Pitch-side response for coaches, committee members and volunteers.",
    image: "/courses/sports-first-aid.webp",
    courses: ["Sports First Aid", "Cardiac First Response"],
  },
  {
    name: "Workplaces",
    description:
      "Occupational first aid, fire marshals and manual handling to meet HSA duties.",
    image: "/site/home-1.jpg",
    courses: ["First Aid Response", "Manual Handling", "Fire Marshal"],
  },
];

export type Fact = { value: string; label: string; note: string };

export const facts: Fact[] = [
  { value: "2010", label: "Training since", note: "Sixteen years in the field" },
  { value: "PHECC", label: "Recognised Institution", note: "At First Aid Response level" },
  // The value is replaced with the published catalogue count wherever this renders.
  { value: "19", label: "Courses", note: "Classroom, blended and online" },
  { value: "5.0", label: "Google rating", note: "From verified reviews" },
];

export type Testimonial = { quote: string; name: string; role: string; avatar: string };

/**
 * The three reviews published on pulse8.ie, word for word, with the job titles
 * the old site gave them. A quote is someone else's words, so it is not edited
 * for house style.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Great course, clear instruction, and useful skills. I highly recommend Pulse 8 for first aid training!",
    name: "James Fitzpatrick",
    role: "Business Owner",
    avatar: "/people/james-fitzpatrick.png",
  },
  {
    quote:
      "The instructors were amazing! The mix of theory and hands-on practice made all the difference.",
    name: "Mary Kate Doyle",
    role: "Office Co-ordinator",
    avatar: "/people/mary-kate-doyle.png",
  },
  {
    quote:
      "Pulse 8's training was engaging and practical. I feel confident handling emergencies now!",
    name: "Shane Kelly",
    role: "HR Advisor",
    avatar: "/people/shane-kelly.png",
  },
];

/** Headline figures from the "Trusted nationwide" band on pulse8.ie. */
export const trustFigures = [
  { value: "4,000+", label: "Students trained" },
  { value: "200+", label: "Clients in Ireland" },
  { value: "100%", label: "Customer satisfaction" },
];

/**
 * Bodies named across the Pulse 8 course pages.
 *
 * To show one as a logo rather than a wordmark, drop the file in
 * /public/brand/accreditations/ and set `logo` here. Anything without a
 * `logo` renders as a plain wordmark.
 *
 * PHECC has no `logo` here on purpose: its policy only allows the mark with
 * its prescribed text and a link to phecc.ie, never in a row of other marks.
 * The hero carries it that way (components/ui/PhecMark.tsx).
 */
export type Accreditation = { name: string; note?: string; logo?: string };

export const accreditations: Accreditation[] = [
  // PHECC's register: "Pulse 8 Responder Ltd", Recognised Institution. The
  // year is pending Pulse 8's confirmation (see `phecc.year` in lib/brand.ts).
  { name: "PHECC", note: "Recognised Institution" },
  // The HSA recognises the PHECC FAR standard, it does not accredit Pulse 8, so
  // this one stays a wordmark on purpose. See the note in
  // public/brand/accreditations/README.md before giving it a badge.
  { name: "HSA recognised" },
  // Licensed marks, taken from each body's own site rather than a logo
  // aggregator. Swap for the provider-portal artwork when Pulse 8 supplies it,
  // and read public/brand/accreditations/README.md first.
  { name: "CPD Certified", logo: "/brand/accreditations/cpd.png" },
  { name: "IIRSM", logo: "/brand/accreditations/iirsm.png" },
  { name: "IOSH", logo: "/brand/accreditations/iosh.png" },
  { name: "Gatehouse Awards", logo: "/brand/accreditations/gatehouse-awards.png" },
];

export type Client = { name: string; logo: string };

export const clients: Client[] = [
  { name: "Educate Together", logo: "/clients/educate-together.png" },
  { name: "Gymnastics Ireland", logo: "/clients/gymnastics-ireland.png" },
  { name: "Rehab Group", logo: "/clients/rehab-group.png" },
  { name: "Munster Technological University", logo: "/clients/mtu.png" },
  { name: "Four Seasons Hotel", logo: "/clients/four-seasons.png" },
  { name: "City of Dublin ETB", logo: "/clients/cdetb.png" },
  { name: "National Learning Network", logo: "/clients/national-learning-network.png" },
  { name: "Clontarf Hockey Club", logo: "/clients/clontarf-hockey.png" },
  { name: "Firhouse Community College", logo: "/clients/firhouse-college.png" },
  { name: "Henry J Lyons", logo: "/clients/henry-j-lyons.png" },
  { name: "The Goat", logo: "/clients/the-goat.png" },
  { name: "The Bank", logo: "/clients/the-bank.png" },
];

export const supplies = [
  {
    name: "Defibrillators",
    description: "Semi-automatic AEDs, cabinets, pads and batteries.",
    href: "/shop/defibrillators",
  },
  {
    name: "First aid supplies",
    description: "Workplace, school and montessori kits, restocked to spec.",
    href: "/shop/first-aid-supplies",
  },
  {
    name: "Signage and bags",
    description: "AED signage, response bags and wall-mounted cabinets.",
    href: "/shop/aed-bags-signs",
  },
];

export const contact = {
  email: "info@pulse8.ie",
  phone: "01 513 0073",
  phoneHref: "tel:+35315130073",
};

export const nav = [
  { label: "Courses", href: "/courses" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

/**
 * The FAQ from pulse8.ie/faqs. Answers are the old site's, with the
 * exclamation marks taken out to match the voice of the rest of the page.
 */
export const faqs: Array<{ question: string; answer: string }> = [
  {
    question: "What types of health and safety courses do you offer?",
    answer:
      "We provide a range of courses, including First Aid, CPR, Fire Safety, Manual Handling, and Workplace Health and Safety training. Whether you're an individual or a business, we have a course to suit your needs.",
  },
  {
    question: "Can I take first aid training online or in person?",
    answer:
      "Yes. We offer both online and in-person training, so you can choose what works best for you. Our online courses are flexible, while our in-person training gives you hands-on experience.",
  },
  {
    question: "How long does a typical first aid course take?",
    answer:
      "It depends on the course. Basic First Aid training usually takes a few hours, while more advanced courses, like Workplace First Aid, can take a full day or longer.",
  },
  {
    question: "Are your training courses accredited and certified?",
    answer:
      "Yes, all our courses are fully accredited and meet Irish health and safety regulations. You'll receive a recognised certificate upon successful completion.",
  },
  {
    question: "What is included in fire safety training?",
    answer:
      "Our fire safety training covers fire prevention, emergency procedures, evacuation plans, and proper use of fire extinguishers. It's essential for every workplace.",
  },
  {
    question: "Who should take a manual handling training course?",
    answer:
      "Anyone who lifts, moves, or handles objects as part of their job should take this course. It's essential for warehouse staff, healthcare workers, construction workers, and many more.",
  },
  {
    question: "Do I need to renew my first aid certification?",
    answer:
      "Yes, most first aid certifications are valid for two years. After that, you'll need to take a refresher course to stay up to date and maintain your certification.",
  },
  {
    question: "Do you offer workplace or group training sessions?",
    answer:
      "Absolutely. We provide on-site training for businesses, schools, and organisations. We can also tailor courses to fit your industry and specific requirements.",
  },
  {
    question: "How do I book a course with Pulse 8?",
    answer:
      "You can browse our courses online and book a date directly, or get in touch with us for group bookings and tailored training options.",
  },
];

/** Landing copy for the Medication view of the catalogue (/courses#medication). */
export const medicationIntro =
  "Explore our Buccal Midazolam and EpiPen training. Contact us to discuss which course is suitable for your team.";
