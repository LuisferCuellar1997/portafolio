import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './Components/navbar/navbar/navbar';
import { HomeUpperInfo } from './Components/home-upper-fino/home-upper-info/home-upper-info';
import { HomeMiddleInfo } from './Components/home-middle-info/home-middle-info';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar,HomeUpperInfo,HomeMiddleInfo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('personal-web-page');
}
