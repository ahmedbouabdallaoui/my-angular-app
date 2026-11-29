import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user',
  styleUrl: './user.scss',
  templateUrl: './user.html',
})
export class User {
  users = [
    { id: 1, name: 'Ahmed' },
    { id: 2, name: 'Sara' },
    { id: 3, name: 'Omar' },
  ];
}
