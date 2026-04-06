import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html'
})
export class Navbar {
  navLinks = [
    { label: 'Home', path: '#home', active: true },
    { label: 'About Us', path: '#about', active: false },
    { label: 'Services', path: '#services', active: false },
    { label: 'Blog', path: '#blog', active: false },
    { label: 'Contact', path: '#contact', active: false }
  ];
}
