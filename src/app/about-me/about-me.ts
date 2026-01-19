import { Component } from '@angular/core';

@Component({
  selector: 'app-about-me',
  standalone: false,
  templateUrl: './about-me.html',
  styleUrl: './about-me.css',
})
export class AboutMe {
  aboutMeText: string = "I am a dedicated IT student with a strong passion for web development and modern front-end technologies. I enjoy building intuitive and efficient user interfaces, and I’m especially focused on Angular development. I’m always learning and improving my skills through real-world projects and collaborative work. My goal is to contribute to innovative software solutions while growing as a professional in the IT industry.";
}
