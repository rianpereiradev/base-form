import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User implements OnInit {
  user: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const storagedUser = localStorage.getItem('user');
    this.user = storagedUser ? JSON.parse(storagedUser) : null;

    if (!this.user) {
      this.router.navigate([''], {});
    }
  }

  logOut() {
    localStorage.removeItem('user');
    this.user = null;

    this.router.navigate([''], {});
  }
}
