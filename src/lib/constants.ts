export const BUSINESS = {
  name: "SR Commerce Classes",
  category: "Commerce Education / Coaching Institute",
  addressLines: [
    "3rd Floor, Mujawar Arcade",
    "Nehru Nagar",
    "Belagavi, Karnataka 590010",
  ],
  addressOneLine:
    "3rd Floor, Mujawar Arcade, Nehru Nagar, Belagavi, Karnataka 590010",
  phoneDisplay: "+91 96204 19273",
  phoneHref: "tel:+919620419273",
  whatsappNumber: "919620419273",
  whatsappMessage:
    "Hi, I'd like to enquire about admissions at SR Commerce Classes.",
  mapsQuery:
    "SR Commerce Classes, Mujawar Arcade, Nehru Nagar, Belagavi, Karnataka 590010",
  instagramUrl: "https://www.instagram.com/",
  facebookUrl: "https://www.facebook.com/",
  youtubeUrl: "https://www.youtube.com/",
};

export const WHATSAPP_HREF = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
  BUSINESS.whatsappMessage
)}`;

export const MAPS_HREF = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  BUSINESS.mapsQuery
)}`;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Courses", href: "#courses" },
  { label: "Why Us", href: "#why-us" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const TRUST_STRIP = [
  {
    title: "Commerce Focused",
    copy: "Dedicated academic guidance for commerce students.",
  },
  {
    title: "Personal Attention",
    copy: "A learning environment focused on student understanding.",
  },
  {
    title: "Structured Learning",
    copy: "Clear and organized academic preparation.",
  },
  {
    title: "Student Support",
    copy: "Guidance throughout the learning journey.",
  },
];

export const COURSES = [
  {
    title: "Accountancy",
    copy: "Concept-based grounding in financial and commerce accounting fundamentals.",
  },
  {
    title: "Economics",
    copy: "Structured guidance through micro and macroeconomic concepts.",
  },
  {
    title: "Business Studies",
    copy: "Clear frameworks for business principles and organizational concepts.",
  },
  {
    title: "Commerce Fundamentals",
    copy: "A strong foundation across core commerce subjects and concepts.",
  },
  {
    title: "Academic Coaching",
    copy: "Ongoing academic guidance tailored to individual learning needs.",
  },
  {
    title: "Exam Preparation",
    copy: "Focused preparation to help students approach exams with confidence.",
  },
];

export const WHY_POINTS = [
  {
    title: "Concept-First Learning",
    copy: "Focus on understanding concepts instead of memorization.",
  },
  {
    title: "Structured Preparation",
    copy: "Organized learning designed around academic goals.",
  },
  {
    title: "Doubt Support",
    copy: "Make it easy for students to ask questions and clarify concepts.",
  },
  {
    title: "Exam-Focused Approach",
    copy: "Help students prepare confidently for important examinations.",
  },
];

export const LEARNING_PROCESS = [
  {
    number: "01",
    title: "Understand",
    copy: "Build strong conceptual foundations.",
  },
  {
    number: "02",
    title: "Practice",
    copy: "Apply concepts through regular practice.",
  },
  {
    number: "03",
    title: "Improve",
    copy: "Identify weak areas and strengthen them.",
  },
  {
    number: "04",
    title: "Perform",
    copy: "Approach examinations with greater confidence.",
  },
];

export const RESULT_CARDS = [
  { label: "Student Result" },
  { label: "Academic Achievement" },
  { label: "Success Story" },
];

export const TESTIMONIALS = [
  {
    quote:
      "Demo student testimonial content goes here. Replace with verified student feedback.",
    name: "Demo Student",
  },
  {
    quote:
      "Demo student testimonial content goes here. Replace with verified student feedback.",
    name: "Demo Student",
  },
  {
    quote:
      "Demo student testimonial content goes here. Replace with verified student feedback.",
    name: "Demo Student",
  },
];

export const GALLERY_ITEMS = [
  {
    src: "https://images.pexels.com/photos/5538348/pexels-photo-5538348.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Student writing notes with a highlighter and open books",
  },
  {
    src: "https://images.pexels.com/photos/6207892/pexels-photo-6207892.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Students studying together with books in a college hallway",
  },
  {
    src: "https://images.pexels.com/photos/8457288/pexels-photo-8457288.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Students sitting together writing in notebooks",
  },
  {
    src: "https://images.pexels.com/photos/5676738/pexels-photo-5676738.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Students focused on studies in a classroom",
  },
  {
    src: "https://images.pexels.com/photos/7516535/pexels-photo-7516535.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Student writing notes at a table surrounded by books",
  },
  {
    src: "https://images.pexels.com/photos/9572568/pexels-photo-9572568.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Desk with stacked books, notes and study material",
  },
  {
    src: "https://images.pexels.com/photos/8199558/pexels-photo-8199558.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Group of students discussing and studying together at a table",
  },
  {
    src: "https://images.pexels.com/photos/7683700/pexels-photo-7683700.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Classmates studying together with notebooks",
  },
];

export const IMAGES = {
  hero: "https://images.pexels.com/photos/9572568/pexels-photo-9572568.jpeg?auto=compress&cs=tinysrgb&w=1920",
  about:
    "https://images.pexels.com/photos/5212331/pexels-photo-5212331.jpeg?auto=compress&cs=tinysrgb&w=1400",
  faculty:
    "https://images.pexels.com/photos/5427873/pexels-photo-5427873.jpeg?auto=compress&cs=tinysrgb&w=1400",
  learningProcess:
    "https://images.pexels.com/photos/8199558/pexels-photo-8199558.jpeg?auto=compress&cs=tinysrgb&w=1400",
  finalCta:
    "https://images.pexels.com/photos/8197503/pexels-photo-8197503.jpeg?auto=compress&cs=tinysrgb&w=1920",
};
