import { Component } from '@angular/core';
import { SquareComponent } from "./square/square.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SquareComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  squares = Array(9).fill(null);
}
