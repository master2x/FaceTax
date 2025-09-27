import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule,RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

}
