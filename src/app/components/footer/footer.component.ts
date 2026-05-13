import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: '<footer><p>Copyright {{ year }} AI Code Review Demo</p></footer>'
})
export class FooterComponent {
  year = new Date().getFullYear();
}
