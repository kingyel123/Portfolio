import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar,  } from "./navbar/navbar";
import { Hero } from "./hero/hero";
import { About } from "./about/about";
import { Skills } from "./skills/skills";
import { Projects } from "./projects/projects";
import { Footer } from "./footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Hero, About, Skills, Projects, Footer, ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'portfolio';
}
