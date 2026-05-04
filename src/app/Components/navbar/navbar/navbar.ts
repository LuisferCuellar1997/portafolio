import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styles: `
    .icon-dev {
      font-family: 'Courier New', Courier, monospace;
      color: purple;
    }
    .menu-link {
      position: relative;
    }
    .menu-link::after {
      content: '';
      position: absolute;
      width: 100%;
      height: 3px;
      background-color: rgb(129, 15, 172);
      left: 0;
      bottom: -4px;
      transform: scaleX(0);
      transition: transform 0.3s ease;

    }
    .menu-link:hover::after {
      transform: scaleX(1);
    }
  `
})
export class Navbar {
}
