import { Component } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent {
  welcomeMessage = 'Welcome to Cotecna Angular Application';
  description = 'This is your landing page. Use the sidebar navigation to explore different sections of the application.';
  
  features = [
    {
      title: 'Modern Design',
      description: 'Clean and responsive user interface'
    },
    {
      title: 'Easy Navigation',
      description: 'Intuitive sidebar menu for seamless browsing'
    },
    {
      title: 'Scalable Structure',
      description: 'Built with Angular for enterprise-grade applications'
    }
  ];
}
