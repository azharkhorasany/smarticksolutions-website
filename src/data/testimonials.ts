/**
 * Customer quotes shown on the home and SafeCareHub pages. Add an entry
 * to show another; the layout adjusts by itself. Company names are not shown.
 */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  colour: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Smartick Solutions transformed how we run our operations. The custom system they built replaced three separate tools we were cobbling together — and the time saving has been extraordinary. They were professional, transparent, and delivered exactly what they promised. We will continue to work with them for the automation of our other processes.",
    name: "Amjad Khan",
    role: "CEO",
    company: "A2Z Learning Centre Ltd",
    initials: "AK",
    colour: "bg-navy",
  },
];
