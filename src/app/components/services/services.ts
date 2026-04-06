import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html'
})
export class Services {
  stats = [
    { value: '12+', label: 'Years of reliable and deep work' },
    { value: '35', label: 'Certified specialists in various fields' },
    { value: '10+', label: 'Happy clients' }
  ];

  servicesList = [
    {
      title: 'Preventive Dentistry',
      description: 'Regular exams and cleanings are the foundation to maintain optimal oral health.',
      bgColor: '#e7f7f0',
      textColor: 'green-700',
      icon: 'M12 4v16m8-8H4'
    },
    {
      title: 'Emergency Dentistry',
      description: 'Prompt care for dental emergencies, including toothaches, broken teeth, and trauma.',
      bgColor: '#f7f0f7',
      textColor: 'purple-700',
      icon: 'M12 4v16m8-8H4'
    },
    {
      title: 'Cosmetic Dentistry',
      description: 'Enhance your smile with teeth whitening, veneers, and bonding along with treatments.',
      bgColor: '#fdf6ee',
      textColor: 'orange-700',
      icon: 'M12 4v16m8-8H4'
    },
    {
      title: 'Periodontal Care',
      description: 'Diagnosis and treatment of gum diseases including scaling, root planing, and surgery.',
      bgColor: '#edf1f9',
      textColor: 'blue-700',
      icon: 'M12 4v16m8-8H4'
    }
  ];
}
