import { Component } from '@angular/core';

@Component({
  selector: 'app-square',
  standalone: true,
  templateUrl: './square.component.html',
  styleUrls: ['./square.component.scss']
})
export class SquareComponent {
  value: 'X' | 'O' = Math.random() > 0.5 ? 'X' : 'O';

  toggle() {
    if (this.value === 'X') {
      this.value = 'O';
    } else {
      this.value = 'X';
    }
  }
}
