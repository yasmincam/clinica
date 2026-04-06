import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
})
export class About {
  aboutStats = [
    { value: '35+', label: 'Certified Dentists' },
    { value: '15+', label: 'Health Section' },
    { value: '785+', label: 'Happy Patients' },
  ];
}
