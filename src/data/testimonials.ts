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

// Empty hides the section. Amjad Khan (CEO) comes back with a new quote once
// their centre has moved to SafeCareHub.
export const testimonials: Testimonial[] = [];
