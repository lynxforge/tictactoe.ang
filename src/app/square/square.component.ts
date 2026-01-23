import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-square',
  standalone: true,
  templateUrl: './square.component.html',
  styleUrls: ['./square.component.scss']
})
export class SquareComponent {
  @Input() value: 'X' | 'O' | null = null;

  toggle() {
    if (this.value === null) {
      this.value = 'X';
    } else if(this.value === 'X'){
      this.value = 'O';
    }else{
      this.value = 'X';
    }
  }
}
