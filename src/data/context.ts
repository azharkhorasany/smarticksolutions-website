/**
 * "Why it matters" content for the product pages: the UK rules and the
 * business reasons behind each feature. One entry per page.
 *
 * Paragraph numbers are from the EYFS statutory framework for group and
 * school-based providers (England), in force from 1 September 2026.
 * Check them when a new version of the framework is published.
 */
export const SOURCES = {
  eyfs: {
    label: 'EYFS statutory framework for group and school-based providers (GOV.UK)',
    href: 'https://www.gov.uk/government/publications/early-years-foundation-stage-framework--2',
  },
  uc: {
    label: 'Universal Credit and childcare costs (GOV.UK)',
    href: 'https://www.gov.uk/guidance/universal-credit-childcare-costs',
  },
};

interface Context {
  label: string;
  title: string;
  intro?: string;
  items: { heading: string; text: string }[];
  source?: keyof typeof SOURCES;
}

const context = {
  overview: {
    label: 'Ofsted inspection readiness',
    title: 'Nursery safeguarding software for UK settings, built around the EYFS.',
    intro: 'For early years settings in England, the EYFS sets out what you must do at the door. SafeCareHub helps you do it, and keeps the record as you go.',
    items: [
      { heading: 'EYFS digital register', text: 'Paragraph 3.104 asks for a daily record of the children cared for, their hours of attendance and each child’s key person. Sign-ins at the door build the attendance record as the day happens.' },
      { heading: 'Verified child collection', text: 'Paragraph 3.89 says children are only released to people a parent or carer has named. Each child has a list of who may collect, and anyone unexpected is held for your staff to decide.' },
      { heading: 'Visitor identity and records', text: 'The same paragraph asks for an agreed procedure for checking the identity of visitors. Visitors sign in at the door, so your visitor book is complete and easy to find.' },
      { heading: 'Absence follow-up', text: 'Paragraph 3.11 asks you to follow up absences promptly. Parents report absences from their link, and children who have not arrived stand out.' },
      { heading: 'Fire evacuation logs', text: 'Paragraph 3.81 requires an emergency evacuation procedure. Run drills from any phone and keep a printable record of each one.' },
      { heading: 'Live ratios and rotas', text: 'See staff-to-child ratios for each room as people sign in, and check next week’s rota against bookings before there is a gap.' },
    ],
    source: 'eyfs',
  },
  features: {
    label: 'Why it matters',
    title: 'One childcare management system for the door, the register and the admin.',
    intro: 'Separate paper books and spreadsheets mean the same names are written many times, and gaps only show when someone asks.',
    items: [
      { heading: 'Less compliance admin', text: 'One sign-in feeds the register, the ratios, staff hours and the days attended on Universal Credit receipts. You do not copy it out again.' },
      { heading: 'Safer handover times', text: 'Drop-off and pick-up are when mistakes happen. The same checks run every time, including when the person on the door is new.' },
      { heading: 'Evidence when you need it', text: 'Registers, visitor records, collections and drills are dated and searchable, ready for an inspection or a parent’s question.' },
    ],
  },
  attendance: {
    label: 'EYFS and inspection readiness',
    title: 'An EYFS digital register that proves who was there, and when.',
    intro: 'A paper register is only as good as the last person who filled it in. A live one is made at the door.',
    items: [
      { heading: 'Daily record of attendance', text: 'The EYFS (paragraph 3.104) asks for a daily record of names, hours of attendance and key persons. Arrival and departure times are recorded as people sign in and out.' },
      { heading: 'Ratios you can show', text: 'Live ratios by room and age group, with an alert when a room is out of ratio, and a ratios report for afterwards.' },
      { heading: 'Hours saved at month end', text: 'Daily registers, attendance summaries and staff hours download as spreadsheets, so nobody retypes a paper book.' },
    ],
    source: 'eyfs',
  },
  children: {
    label: 'Why it matters',
    title: 'Safeguarding information your staff can find in seconds.',
    intro: 'Who may collect, who must not, and what staff need to know at handover should not live in a folder in the office.',
    items: [
      { heading: 'Named collectors', text: 'The EYFS (paragraph 3.89) says children are only released to people a parent or carer has named. The list sits on the child’s own record.' },
      { heading: 'Consent you can evidence', text: 'Face recognition consent is recorded with who gave or withdrew it, which supports your UK GDPR duties for biometric data.' },
      { heading: 'Cleaner records', text: 'Possible duplicates are flagged when families are added, so registers, collection lists and parent messages stay right.' },
    ],
    source: 'eyfs',
  },
  collection: {
    label: 'Safeguarding liability at pick-up',
    title: 'A verified child collection system that does not depend on memory.',
    intro: 'Home time is busy, staff change shift, and a wrong release cannot be undone. A written, repeatable check protects the child, the member of staff and you.',
    items: [
      { heading: 'EYFS release rule', text: 'Paragraph 3.89 says children are only released into the care of individuals the parent or carer has explicitly notified. SafeCareHub holds that list and checks it.' },
      { heading: 'A record of each decision', text: 'Every release, refusal and parent’s answer is recorded, so you can show what happened and who decided.' },
      { heading: 'Protection for new staff', text: 'Staff do not need to know every family. The system says when something is unexpected, and your team makes the final decision.' },
    ],
    source: 'eyfs',
  },
  fire: {
    label: 'Fire safety and inspections',
    title: 'Evacuation logs that replace the paper register at the assembly point.',
    intro: 'Manual registers fail drills when names are missing, the sheet is left indoors or two people hold different copies.',
    items: [
      { heading: 'EYFS emergency procedure', text: 'Paragraph 3.81 requires reasonable steps to keep children, staff and others safe in a fire or other emergency, including an emergency evacuation procedure.' },
      { heading: 'Everyone, not just children', text: 'Children, staff and visitors who are signed in are all listed, with missing people kept at the top.' },
      { heading: 'A drill record to show', text: 'Each drill keeps a printable record, so you can show when you practised and how it went.' },
    ],
    source: 'eyfs',
  },
  visitors: {
    label: 'Visitor records',
    title: 'A digital visitor book that supports your safeguarding policy.',
    intro: 'A paper book at reception can be skipped, misread or seen by the next visitor.',
    items: [
      { heading: 'Visitor identity', text: 'The EYFS (paragraph 3.89) asks for an agreed procedure for checking the identity of visitors. A sign-in record with name, organisation and who they are visiting sits alongside your staff’s checks.' },
      { heading: 'Privacy at the door', text: 'No list of names is shown on the kiosk, so one visitor cannot see who else is in the building.' },
      { heading: 'Ready to hand over', text: 'Search the visitor book by date and download it when an inspector, a parent or an insurer asks.' },
    ],
    source: 'eyfs',
  },
  staff: {
    label: 'Why it matters',
    title: 'Staff access that is controlled, and recorded.',
    intro: 'Children’s records are sensitive. Each person should see what their job needs, and you should know who changed what.',
    items: [
      { heading: 'Access by role and site', text: 'Logins have roles and see only their own sites, which helps you meet UK GDPR’s expectation that access is limited.' },
      { heading: 'Stronger sign-in', text: 'The team website asks for a password and a one-time code.' },
      { heading: 'Ratios from real sign-ins', text: 'Staff sign in at the door, so ratios and staff hours reflect who is actually in the building.' },
    ],
  },
  rotas: {
    label: 'Ratios and admin relief',
    title: 'Nursery staff rotas that check ratios before the day.',
    intro: 'Finding out at 8 am that a room is short is the expensive way. A rota checked against bookings shows it in advance.',
    items: [
      { heading: 'Plan for ratios', text: 'The EYFS sets staff-to-child ratios by age. The team rota shows the times when a room would have too few staff for the children booked.' },
      { heading: 'Fewer spreadsheets', text: 'Rotas, holidays, bank holidays and hours live together, with reports you can hand to payroll.' },
      { heading: 'Fewer questions', text: 'Staff see their own rota and ask for holiday from their phone.' },
    ],
    source: 'eyfs',
  },
  alerts: {
    label: 'Why it matters',
    title: 'Safeguarding alerts that reach a person, not just a screen.',
    intro: 'A held collection or an evacuation is only useful if someone acts on it quickly.',
    items: [
      { heading: 'The busiest minutes', text: 'At pick-up, staff are with children and not at a desk. Alerts reach their phones, and urgent ones also go by text.' },
      { heading: 'Discreet by design', text: 'A notification shows the kind of alert and the site, never a child’s name, so a locked screen gives nothing away.' },
      { heading: 'A clear history', text: 'Alerts and how they were closed are kept, so you can review an incident afterwards.' },
    ],
  },
  parents: {
    label: 'Why it matters',
    title: 'Fewer phone calls, and a written record of what parents told you.',
    intro: 'A verbal message passed between shifts is easy to lose. A parent’s own answer is recorded against the child.',
    items: [
      { heading: 'Less time on the phone', text: 'Absences, collection changes and consent arrive from the parent’s link.' },
      { heading: 'Stronger safeguarding', text: 'A new collector is named by the parent before they arrive, not guessed at on the doorstep.' },
      { heading: 'Data protection rights', text: 'Parents can see what you hold about their child and withdraw consent, which helps you respond under UK GDPR.' },
    ],
  },
  uc: {
    label: 'Universal Credit compliance',
    title: 'Universal Credit childcare receipts with the evidence parents are asked for.',
    intro: 'Parents claiming childcare costs must show who their provider is and what they paid. When your paperwork is late, their claim waits.',
    items: [
      { heading: 'Your provider details', text: 'GOV.UK asks for the provider’s name, address, phone number and registration number, the children’s names and the type of childcare. Set them up once.' },
      { heading: 'Proof of payment', text: 'Parents must show the dates of childcare paid for, how much was paid and when. Receipts are built from your bank statement and register.' },
      { heading: 'Hours back every month', text: 'Upload one statement instead of matching payments and typing receipts by hand.' },
    ],
    source: 'uc',
  },
  schoolRun: {
    label: 'Why it matters',
    title: 'Safeguarding does not start at your front door.',
    intro: 'On the walk from school, you are responsible for children who are not yet on your register.',
    items: [
      { heading: 'Know who is missing', text: 'A child marked “Not there” alerts the manager and tells the parent straight away.' },
      { heading: 'Right staff on each run', text: 'You are warned if a group has no DBS-checked adult or is out of your walking ratio.' },
      { heading: 'A record of the journey', text: 'Reports per day and per school show what happened on each run.' },
    ],
  },
  gettingStarted: {
    label: 'Support and data',
    title: 'A UK childcare software company you can talk to.',
    items: [
      { heading: 'Founder-led support', text: 'You deal with the people who build the product. Support is in UK office hours, 9 am to 5 pm, and we aim to reply to new enquiries within one working day.' },
      { heading: 'UK hosting', text: 'Your data is hosted in the UK, on Microsoft Azure in UK South.' },
      { heading: 'Help with data protection', text: 'A data protection pack helps you with your impact assessment, consent forms and privacy wording.' },
    ],
  },
  dataProtection: {
    label: 'UK GDPR and biometrics',
    title: 'Privacy-first face recognition, with consent before anything else.',
    intro: 'Biometric data used to recognise someone is special category data under UK GDPR. You are the data controller, and Smartick Solutions is your processor.',
    items: [
      { heading: 'Consent first', text: 'No child’s face is used without a parent’s consent, and withdrawing it erases the face data.' },
      { heading: 'A real alternative', text: 'A QR card, keyfob or member of staff is always available, so consent is a free choice.' },
      { heading: 'UK hosting', text: 'Data is hosted on Microsoft Azure in UK South. Face recognition is kept apart and holds no names.' },
    ],
  },
  gateStaff: {
    label: 'For product teams',
    title: 'Staff sign-in your platform does not have to build.',
    intro: 'A staff clock-in screen looks simple until you add devices, fallbacks, lost cards and biometric consent.',
    items: [
      { heading: 'Speed to market', text: 'The kiosk, enrolment, fallbacks and card handling already exist. Your team connects people in and events out.' },
      { heading: 'Attendance events by webhook', text: 'Each sign-in and sign-out reaches your system, with how it happened, ready for your timesheets or access logs.' },
      { heading: 'Less biometric risk to carry', text: 'Face data is kept apart, holds no names and is erased on request. You and your customers still have your own UK GDPR duties.' },
    ],
  },
  gateChildren: {
    label: 'For product teams',
    title: 'Child sign-in with safeguarding already designed in.',
    intro: 'Adding children to a platform raises the bar on consent, access and records.',
    items: [
      { heading: 'Built for early years rules', text: 'The gate is the one used by our nursery product, designed around the EYFS duties on attendance and collection.' },
      { heading: 'Consent-first biometrics', text: 'Face recognition for children is off by default and needs a parent’s consent, with a card or staff as the alternative.' },
      { heading: 'Your records stay in step', text: 'Sign-in and sign-out events flow to your platform, so your register matches the door.' },
    ],
  },
  gateCollection: {
    label: 'For product teams',
    title: 'Verified collection without building the safeguarding logic yourself.',
    intro: 'Collector lists, passwords, one-time codes, parent approval and do-not-release checks have many edge cases, and a mistake is serious.',
    items: [
      { heading: 'Rules already built', text: 'Holds, near-name matches, locked passwords and parent questions are part of the gate.' },
      { heading: 'A human decision, by design', text: 'Another system can never release a held child automatically. Your customers’ staff always decide.' },
      { heading: 'An audit trail for your customers', text: 'Releases, refusals and answers are recorded, which helps a setting show how it follows EYFS paragraph 3.89.' },
    ],
    source: 'eyfs',
  },
  gateVisitors: {
    label: 'For product teams',
    title: 'White-label visitor sign-in, connected to your platform by API.',
    intro: 'Visitor management is often the feature a school, office or gym asks for next.',
    items: [
      { heading: 'No front-desk hardware project', text: 'The kiosk runs on a tablet in your customer’s own logo and colours.' },
      { heading: 'Visitor records by API', text: 'Read the visitor book by site and date, and sign out a visitor who left.' },
      { heading: 'Privacy built in', text: 'No names are shown at the door, and a visitor can be erased from the book on request.' },
    ],
  },
  gatePass: {
    label: 'For product teams',
    title: 'Printed QR visitor passes, without writing the printing and scanning.',
    items: [
      { heading: 'Faster exits', text: 'A visitor scans the pass at the kiosk to leave, so your customer’s on-site list stays accurate.' },
      { heading: 'Standard hardware', text: 'Passes are bank-card size and printed on reception’s own printer.' },
      { heading: 'Status in your system', text: 'See through the API whether a pass was printed, by whom, and whether it still works.' },
    ],
  },
  gateThemes: {
    label: 'For product teams',
    title: 'Custom kiosk branding and flexible hardware.',
    intro: 'Your customers expect the screen at their door to look like it belongs there.',
    items: [
      { heading: 'White-label look, per customer', text: 'Each of your customers has its own logo, colours, theme, pictures and font.' },
      { heading: 'Tablets, cards and faces', text: 'An Android tablet, the customer’s own or supplied by us, with QR cards, keyfobs and optional face recognition.' },
      { heading: 'No kiosk code to maintain', text: 'The kiosk updates itself, so your team does not ship or patch a device app.' },
    ],
  },
} satisfies Record<string, Context>;

export const CONTEXT: Record<keyof typeof context, Context> = context;
