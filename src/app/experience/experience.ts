import { Component } from '@angular/core';
import { ExperienceModel } from '../models/experience';

@Component({
  selector: 'app-experience',
  standalone: false,
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  experiences: ExperienceModel[] = [ 
    {
      title: 'Front-End Developer Intern (Angular)',
      company: 'TechWave Solutions',
      duration: '6 months',
      responsibilities: [
        'Developed and maintained Angular web applications for internal tools',
        'Implemented reusable components and modules to improve scalability',
        'Worked with REST APIs to display and manage data',
        'Collaborated with backend developers and designers in agile sprints'
      ]
    },
    {
      title: 'Student Developer (Angular Projects)',
      company: 'University IT Lab',
      duration: 'Ongoing',
      responsibilities: [
        'Built multiple Angular projects as part of coursework and personal initiatives',
        'Created dynamic dashboards, form validation systems, and interactive UI components',
        'Used Git for version control and collaborated with classmates',
        'Applied best practices in code structure, performance, and security'
      ]
    }
  ]
}
