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

// Empty hides the section. Publish only words the person has agreed to.
export const testimonials: Testimonial[] = [
  {
    quote:
      'SafeCareHub gives us a clear view of who is in our building. Sign-in, collection and our records are in one place, and the team behind it are professional and straightforward to deal with.',
    name: 'Amjad Khan',
    role: 'CEO',
    company: 'A2Z Learning Centre Ltd',
    initials: 'AK',
    colour: 'bg-navy',
  },
];
