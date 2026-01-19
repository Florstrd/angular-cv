import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  technicalSkills: string[] = ["Angular (Advanced) – Component-based architecture, RxJS, state management, Angular CLI", "TypeScript & JavaScript – ES6+, async programming, OOP principles", "HTML5 & CSS3 – Responsive design, Flexbox, Grid", "REST APIs – Integration, authentication, data handling", "Git & GitHub – Version control, branching, pull requests", "Testing – Jasmine, Karma, basic unit testing", "UI/UX Basics – Wireframing, user-centered design principles", "Agile Methodologies – Scrum, sprint planning, teamwork"];
  softSkills: string[] = ["Strong problem-solving and analytical thinking", "Good communication and teamwork", "Fast learner and adaptable", "Detail-oriented and organized"]
}
