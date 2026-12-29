import { getPermalink } from './utils/permalinks';
import { bookingLinks } from './utils/siteDetails';

export const headerData = {
  links: [
    { text: '1-to-1 Tuition', href: getPermalink('/maths-tuition') },
    { text: 'GCSE Classes', href: getPermalink('/gcse-classes') },
    { text: 'Online Courses', href: getPermalink('/online-tuition') },
    { text: 'About', href: getPermalink('/about') },
    { text: 'Contact', href: getPermalink('/contact') },
    { text: 'Computer Science', href: getPermalink('/computer-science') },
  ],
  actions: [
    {
      text: 'Book Free Consultation',
      href: bookingLinks.freeConsultation,
      variant: 'primary' as const,
      target: '_blank',
    },
  ],
  studentLogin: { text: 'Student login', href: bookingLinks.studentLogin },
};

export const footerData = {
  links: [
    {
      title: 'Tuition',
      links: [
        { text: 'Maths Tuition', href: getPermalink('/maths-tuition') },
        { text: 'Group Classes', href: getPermalink('/gcse-classes') },
        { text: 'Online Maths Courses', href: getPermalink('/online-tuition') },
        { text: 'Manchester Coding Club', href: getPermalink('/computer-science') },
        { text: 'Tuition Prices', href: getPermalink('/pricing') },
      ],
    },
    {
      title: 'About',
      links: [
        { text: 'About', href: getPermalink('/about') },
        { text: 'Gallery', href: getPermalink('/gallery') },
        { text: 'Maths Advice', href: getPermalink('/blog') },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
    {
      title: 'Legal',
      links: [
        { text: 'Safeguarding', href: getPermalink('/safeguarding') },
        { text: 'Privacy Policy', href: getPermalink('/privacy') },
        { text: 'Terms', href: getPermalink('/terms') },
      ],
    },
  ],
  socialLinks: [
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/mathstutorhelp' },
    { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/in/mathstutorhelp/' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/mathstutorhelp/' },
  ],
  footNote: `
    Copyright &copy; 2026 <a class="text-accent underline" href="${getPermalink('/')}">MathsTutorHelp</a>. All rights reserved.<br />Website by ZakTec Solutions.
  `,
  theme: 'dark',
};
