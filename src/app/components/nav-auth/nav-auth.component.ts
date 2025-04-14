import { Component } from '@angular/core';
import { AppComponent } from "../../app.component";
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-nav-auth',
  standalone: true,
  imports: [AppComponent,NavAuthComponent,RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './nav-auth.component.html',
  styleUrl: './nav-auth.component.scss'
})
export class NavAuthComponent {

}
