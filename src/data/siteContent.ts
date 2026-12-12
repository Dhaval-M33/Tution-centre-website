export const SITE = {
  businessName: 'Batchline',
  founderName: 'Dhaval Mehta',
  founderFirstName: 'Dhaval',
  whoWeHelp: 'tuition and coaching centres',
  whoWeHelpTitle: 'Tuition and coaching centres',
  businessWord: 'centre',
  city: 'Mumbai',
  bookingUrl: 'https://cal.com/dhaval-mehta.3/30min',
  ctaLabel: 'Book a free audit call',
  topBarCtaLabel: 'Free audit call',
} as const;

export interface ExampleChatMessage {
  id: string;
  sender: 'centre' | 'parent';
  text: string;
  meta?: string;
}

export interface SetupModule {
  id: string;
  tabLabel: string;
  marqueeLabel: string;
  iconName: 'bell' | 'message' | 'check';
  changeHeading: string;
  changeBody: string;
  sampleTitle: string;
  whatYouGet: string;
  whatChanges: string;
  imageSrc: string;
  imageAlt: string;
  notificationTitle: string;
  notificationBody: string;
  notificationTag: string;
  chatHeader: string;
  chatMessages: ExampleChatMessage[];
}

export const SETUP_MODULES: SetupModule[] = [
  {
    id: 'before-due',
    tabLabel: 'Before due',
    marqueeLabel: 'Before-Due Fee Reminders',
    iconName: 'bell',
    changeHeading: 'You stop chasing parents for fees by hand',
    changeBody:
      'Every parent gets a polite WhatsApp reminder before the fee date arrives, without your desk staff scrolling through registers or typing messages one by one.',
    sampleTitle: 'Your before-due WhatsApp reminder',
    whatYouGet:
      'A scheduled WhatsApp reminder tailored to your batches that goes to each parent ahead of your fee date, written for you and checked by you before it goes live.',
    whatChanges:
      'Your front desk stays calm and focused on students and walk-ins instead of sending manual reminders every fee cycle.',
    imageSrc: '/work-1.jpg',
    imageAlt:
      'Front desk staff member at a Mumbai tuition centre smiling while checking WhatsApp on her phone',
    notificationTitle: 'Fee reminder sent',
    notificationBody:
      'Your monthly tuition reminder has been delivered to parents ahead of the due date.',
    notificationTag: 'WhatsApp',
    chatHeader: 'Parent WhatsApp',
    chatMessages: [
      {
        id: 'm1',
        sender: 'centre',
        text: 'Namaste. A gentle reminder that your child’s monthly tuition fee is coming up soon.',
      },
      {
        id: 'm2',
        sender: 'centre',
        text: 'We have included the fee amount for your batch and simple UPI payment steps right here so you do not have to visit the desk.',
      },
      {
        id: 'm3',
        sender: 'parent',
        text: 'Thank you for the timely reminder. I will transfer it today itself.',
      },
    ],
  },
  {
    id: 'payment-guide',
    tabLabel: 'Amount & pay',
    marqueeLabel: 'Clear Amount & Payment Details',
    iconName: 'message',
    changeHeading: 'Your parents know the exact amount and how to pay',
    changeBody:
      'We write every reminder message in your centre’s voice with the student’s fee amount and payment options laid out clearly, so parents never have to call back to ask.',
    sampleTitle: 'Your written message and payment guide',
    whatYouGet:
      'Clear, polite WhatsApp copy written for your centre that states the exact fee amount and how to pay via UPI, bank transfer, or at your counter. You review every word before launch.',
    whatChanges:
      'You get fewer back-and-forth calls asking how much is due or where to send the fee, and parents settle their dues cleanly.',
    imageSrc: '/work-2.jpg',
    imageAlt:
      'Coaching centre founder in Mumbai standing by his desk between batches while glancing at his phone',
    notificationTitle: 'Payment details opened',
    notificationBody:
      'Batch fee amount and UPI payment instructions shared clearly in one message.',
    notificationTag: 'Parent reply',
    chatHeader: 'Parent WhatsApp',
    chatMessages: [
      {
        id: 'p1',
        sender: 'centre',
        text: 'Hello! Here are the fee details for this term along with our verified UPI ID and bank transfer option.',
      },
      {
        id: 'p2',
        sender: 'centre',
        text: 'Once you complete the payment, simply share the confirmation screenshot on this chat.',
      },
      {
        id: 'p3',
        sender: 'parent',
        text: 'Done! Just paid via UPI and attached the confirmation here.',
      },
    ],
  },
  {
    id: 'gentle-followup',
    tabLabel: 'Done for you',
    marqueeLabel: 'Checked by You, Run for You',
    iconName: 'check',
    changeHeading: 'Your team answers once and we handle the rest',
    changeBody:
      'You answer a few simple questions once, review the messages before anything goes live, and we handle the setup so reminders keep running smoothly on your WhatsApp.',
    sampleTitle: 'Your calm follow-up without awkward calls',
    whatYouGet:
      'A done-for-you WhatsApp setup where you only confirm your batch rules and approve the wording before we switch it on for your centre.',
    whatChanges:
      'Parents feel respected instead of chased, and you spend your energy on teaching and growing your batches rather than following up on pending fees.',
    imageSrc: '/work-3.jpg',
    imageAlt:
      'Happy parent stepping out of a sunlit Mumbai coaching centre holding her smartphone',
    notificationTitle: 'Fee confirmed',
    notificationBody:
      'Thank you note sent automatically after the parent confirmed their fee payment.',
    notificationTag: 'Done for you',
    chatHeader: 'Parent WhatsApp',
    chatMessages: [
      {
        id: 'f1',
        sender: 'centre',
        text: 'Namaste. A friendly nudge in case the monthly fee reminder slipped past your busy week.',
      },
      {
        id: 'f2',
        sender: 'parent',
        text: 'Oh yes, thanks for reminding me! Just sent it now.',
      },
      {
        id: 'f3',
        sender: 'centre',
        text: 'Received with thanks. See you at the next parent update.',
      },
    ],
  },
];

export const MARQUEE_ROW_ONE = [
  'The Fee Reminder Fix',
  'Before-Due Fee Reminders',
  'Clear Amount & Payment Details',
  'Written Messages Included',
  'Checked Before Going Live',
];

export const MARQUEE_ROW_TWO = [
  'For tuition and coaching centres',
  'Mumbai',
  'Runs on your WhatsApp',
];

export const HOW_IT_WORKS_STEPS = [
  {
    stepLabel: 'Step one',
    title: 'Book your free audit call',
    body: 'Pick a time that fits between your batches. We look at how your centre tracks and reminds parents about fees today.',
  },
  {
    stepLabel: 'Step two',
    title: 'Get your plan',
    body: 'You answer a few questions once. We map out your setup, write your reminder messages, and share everything for your check.',
  },
  {
    stepLabel: 'Step three',
    title: 'We set it up on your WhatsApp',
    body: 'Once you approve the messages, we put The Fee Reminder Fix live on your WhatsApp and handle the rest.',
  },
];

export const AUDIT_CALL_TAKEAWAYS = [
  {
    title: 'Where you lose fees and parent attention today',
    body: 'A clear look at where manual tracking and late follow-ups slow down collections across your batches.',
  },
  {
    title: 'What to automate first in your centre',
    body: 'The simplest starting point on your existing WhatsApp so your desk team feels relief right away.',
  },
  {
    title: 'A clear price for your business',
    body: 'A straightforward quote matched to your centre, with zero pressure and zero hidden fees.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is this built for your centre?',
    answer:
      'Yes, if you run a tuition or coaching centre in Mumbai and collect recurring fees from parents. Batchline is designed so you stop chasing dues by hand.',
  },
  {
    question: 'What does it cost for your centre?',
    answer:
      'It depends on your centre and how your batches are set up. You leave your free 1:1 audit call with a clear plan and an exact price for your business.',
  },
  {
    question: 'What do we set up for you?',
    answer:
      'We set up The Fee Reminder Fix on your WhatsApp. We write the reminder messages for you, you check them before they go live, and each parent gets their fee amount and payment steps before the due date.',
  },
  {
    question: 'How do you get started?',
    answer:
      'Book your free audit call using any button on this page. You answer a few questions once, approve your reminder wording before launch, and we handle the rest.',
  },
];

export const NAV_LINKS = [
  { label: 'What changes', href: '#what-changes' },
  { label: 'Sample builds', href: '#sample-builds' },
  { label: 'Your numbers', href: '#your-numbers' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Questions', href: '#questions' },
];
