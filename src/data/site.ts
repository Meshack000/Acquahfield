export const school = {
  name: "Acquahfield Montessori School",
  short: "Acquahfield",
  tagline: "Where little minds grow big.",
  location: "Mampong Rd, Kumasi, Ghana",
  phone: "+233 53 938 8836",
  phoneHref: "+233539388836",
  email: "Email address not listed",
  hours: "Listed opening time: 6:30am Monday. Call to confirm current hours.",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Acquahfield%20Montessori%20School%2C%20Mampong%20Rd%2C%20Kumasi",
  socials: {
    youtube: "https://youtube.com/@acquahfieldmontessorischool",
    instagram: "https://www.instagram.com/acquahfield_montessori_school/",
  },
} as const;

export type NavItem = {
  label: string;
  to: string;
  children?: { label: string; to: string }[];
};

export const navLinks: NavItem[] = [
  { label: "Home", to: "/" },
  {
    label: "About",
    to: "/about",
    children: [
      { label: "About overview", to: "/about" },
      { label: "Mission & vision", to: "/about/mission" },
      { label: "Leadership", to: "/about/leadership" },
      { label: "Our history", to: "/about/history" },
      { label: "Our staff", to: "/staff" },
      { label: "Achievements", to: "/achievements" },
    ],
  },
  {
    label: "Academics",
    to: "/academics",
    children: [
      { label: "Academics overview", to: "/academics" },
      { label: "Crèche", to: "/academics/creche" },
      { label: "Kindergarten", to: "/academics/kg" },
      { label: "Primary School", to: "/academics/primary" },
      { label: "Junior High School", to: "/academics/jhs" },
      { label: "Programmes", to: "/programmes" },
    ],
  },
  {
    label: "Admissions",
    to: "/admissions",
    children: [
      { label: "Admissions overview", to: "/admissions" },
      { label: "Requirements", to: "/admissions/requirements" },
      { label: "Fees", to: "/admissions/fees" },
      { label: "Apply", to: "/admissions/apply" },
    ],
  },
  {
    label: "Campus Life",
    to: "/campus-life",
    children: [
      { label: "Campus Life overview", to: "/campus-life" },
      { label: "Sports", to: "/campus-life/sports" },
      { label: "Clubs", to: "/campus-life/clubs" },
      { label: "Gallery", to: "/campus-life/gallery" },
    ],
  },
  {
    label: "News & Events",
    to: "/news-events",
    children: [
      { label: "News & Events overview", to: "/news-events" },
      { label: "Latest news", to: "/news-events#news" },
      { label: "Upcoming events", to: "/news-events#events" },
    ],
  },
  { label: "Contact", to: "/contact" },
];