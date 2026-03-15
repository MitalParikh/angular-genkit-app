import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-error',
    imports: [],
    template: `<p>Sorry, You have reached to error page!</p>`,
    styleUrl: '../../styles.scss'
})
export class ErrorComponent implements OnInit {

  ngOnInit(): void {  
    console.log('Error Component Loaded with Prerendering!');
  }
}
