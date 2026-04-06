import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  imports: [],
  templateUrl: './footer.html'
})
export class Footer {
  footerLinks = [
    {
      title: 'Menu',
      links: ['Home', 'About us', 'Services', 'Testimonial', 'Contact']
    },
    {
      title: 'Services',
      links: ['Preventive', 'Cosmetic', 'Periodontal', 'Emergency']
    },
    {
      title: 'About Us',
      links: ['Our Doctors', 'Our Services', 'Blog']
    },
    {
      title: 'Info',
      links: ['About Us', 'FAQ', 'Contact Us']
    }
  ];

  socialLinks = [
    { label: 'Facebook', icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
    { label: 'Instagram', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z' },
    { label: 'LinkedIn', icon: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z' }
  ];
}
