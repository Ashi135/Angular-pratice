import { Component, VERSION } from '@angular/core';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  count = 0;
  title = 'Hello learning';
  ageCount = '10';
  imageUrl = 'C:UsersashitDownloadsGanesh Housewarming Invitatio Design.png';
  description: 'Angular Logo';
  sayHello() {
    alert('Hello from Angular !');
  }
  increment() {
    this.count++;
  }
  decrement() {
    if (this.count > 0) {
      this.count--;
    }
  }
  reset() {
    this.count = 0;
  }
}
