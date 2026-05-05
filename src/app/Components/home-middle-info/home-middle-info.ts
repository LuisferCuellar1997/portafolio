import { Component } from '@angular/core';

@Component({
  selector: 'app-home-middle-info',
  imports: [],
  templateUrl: './home-middle-info.html',
  styles: `
    .project-hover {
      position: relative;
      border: 1px solid rgb(55, 65, 81);
      border-radius: 0.375rem;
      transition:
        transform 0.25s ease,
        box-shadow 0.25s ease;
    }

    .project-hover::before {
      content: '';
      position: absolute;
      inset: 0;
      padding: 1px;
      border-radius: inherit;
      pointer-events: none;

      background: linear-gradient(90deg, #ec4899, #a855f7, #7c3aed, #ec4899);

      background-size: 300% 300%;
      opacity: 0;
      transition: opacity 0.3s ease;
      animation: projectBorderGlow 3s linear infinite;

      -webkit-mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;

      mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      mask-composite: exclude;
    }

    .project-hover:hover {
      border-color: transparent;
      box-shadow: 0 0 16px rgba(168, 85, 247, 0.35);
    }

    .project-hover:hover::before {
      opacity: 1;
    }

    @keyframes projectBorderGlow {
      0% {
        background-position: 0% 50%;
      }

      100% {
        background-position: 300% 50%;
      }
    }

    .plata:hover{
      background-color: rgb(55, 65, 81);
      border-color: rgb(55, 65, 81);
      box-shadow: 0 0 8px rgba(168, 85, 247, 0.35);
    }
  `,
})
export class HomeMiddleInfo {}
