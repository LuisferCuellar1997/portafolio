import { Component } from '@angular/core';

@Component({
  selector: 'app-home-upper-info',
  imports: [],
  templateUrl: './home-upper-info.html',
  styles: `
      .view-projects{
        background: linear-gradient(90deg, rgba(129,15,172,1) 0%, rgba(255,255,255,1) 100%);
        color: transparent;
        background-clip: text;
        -webkit-background-clip: text;
      }

        .view-projects:hover{
          background: linear-gradient(90deg, rgba(129,15,172,1) 0%, rgba(255,255,255,1) 100%);
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
          animation: shine 1.5s linear infinite;
        }

        @keyframes shine {
          0% {
            background-position: -200px;
          }
          100% {
            background-position: 200px;
          }
        }

    `
})
export class HomeUpperInfo { }
