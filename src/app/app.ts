import { Component, signal } from '@angular/core';
import { faker } from  '@faker-js/faker';


@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',

})
export class App {
  randomLetter = faker.lorem.sentence();
  enteredText = '';
  
  onInputEnter(value: string) {
    this.enteredText = value;
  }
  
  compareLetter(enteredText: string, randomLetter: string){
    if (!enteredText) {
      return 'pending';
    };

    return randomLetter === enteredText ? 'correct' : 'incorrect';
  }
}
