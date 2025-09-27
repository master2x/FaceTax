import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { AsideBar } from '../aside-bar/aside-bar';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  imports: [MatTabsModule, MatCardModule, MatButtonModule, FormsModule, MatFormFieldModule, MatInputModule, MatFormFieldModule, MatButtonModule, MatIconModule, AsideBar, MatButtonToggleModule, CommonModule]
})
export class Dashboard implements OnInit, OnDestroy {
  private timeoutId: any;
  private readonly timeout = 9999999999999999;
  likeCount1 = 0;
  likeCount2 = 0;
  likeCount3 = 0;
  panelOpenState: any;

  comments: { [key: number]: string[] } = {
    1: [], 
  };

  constructor(private router: Router) {}

  addComment(postId: number, inputElement: HTMLInputElement) {
    const comment = inputElement.value.trim();
    if (comment) {
      this.comments[postId].push(comment);
      inputElement.value = '';
    }
  }

  getComments(postId: number): string[] {
    return this.comments[postId] || [];
  }

  ngOnInit() {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      this.router.navigate(['']);
    } else {
      this.resetTimeout();
    }
  }

  ngOnDestroy() {
    this.clearTimeout();
  }

  @HostListener('window:mousemove')
  @HostListener('window:mousedown')
  @HostListener('window:keypress')
  @HostListener('window:scroll')
  @HostListener('window:touchstart')
  resetTimeout() {
    this.clearTimeout();
    this.timeoutId = setTimeout(() => {
      this.logout();
    }, this.timeout);
  }

  clearTimeout() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  logout() {
    localStorage.removeItem('auth_token');
    this.router.navigate(['/']);
    alert('Tu sesion ha expirado, por favor ingresa nuevamente');
  }
}