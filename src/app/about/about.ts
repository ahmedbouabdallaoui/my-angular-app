import { Component } from '@angular/core';
import { Home } from '../home/home';

@Component({
  imports: [Home],
  selector: 'app-about',
  styleUrl: './about.scss',
  templateUrl: './about.html',
})
export class About {}