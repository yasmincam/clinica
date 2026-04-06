import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  imports: [],
  templateUrl: './testimonials.html'
})
export class Testimonials {
  currentIndex = 0;
  
  testimonialsList = [
    {
      text: "I've always been nervous about visiting the dentist, but this clinic changed everything for me. The staff is incredibly friendly, and the dentist explained every step of the process, making me feel comfortable and cared for. My teeth have never looked or felt better! I highly recommend them to anyone looking for top-notch dental care.",
      author: "Julian Cames",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150",
      rating: 5,
      source: "Google review"
    },
    {
      text: "The best dental experience I've ever had. The technology they use is state-of-the-art and the results speak for themselves. My smile has never been brighter!",
      author: "Sofia Rodriguez",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150",
      rating: 5,
      source: "Facebook review"
    },
    {
      text: "Professional, clean, and efficient. I was in and out for my cleaning in no time, and the staff was very thorough. Highly recommend for busy professionals.",
      author: "Marcus Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150",
      rating: 5,
      source: "Yelp review"
    }
  ];

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.testimonialsList.length;
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.testimonialsList.length) % this.testimonialsList.length;
  }
}
