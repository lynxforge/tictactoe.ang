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
  squares : ('X' | 'O' | null)[] = Array(9).fill(null);
  currentPlayer : 'X' | 'O' = 'O';

  winningLines = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
  ];

  makeMove(i: number){
    if(this.squares[i] || this.winner) return;

    this.squares[i] = this.currentPlayer;
    this.currentPlayer = this.currentPlayer === 'O' ? 'X' : 'O';

    if(this.winner){
      setTimeout(() => {
        this.reset();
      }, 1000);
    }
  }

  get winner(): 'X' | 'O' | null{
    for(const [a, b, c] of this.winningLines){
      if(this.squares[a] && this.squares[a] === this.squares[b] && this.squares[a] === this.squares[c]){
        return this.squares[a];
      }
    }
    return null;
  }

  reset(){
    this.squares = Array(9).fill(null);
    this.currentPlayer = 'O';
  }
}
