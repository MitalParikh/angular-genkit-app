import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-about',
    imports: [],
    templateUrl: './about.component.html',
    styleUrl: './about.component.scss'
})
export class AboutComponent implements OnInit {



  shouldLoadAgain = false;

  ngOnInit(): void {
    if(! this.shouldLoadAgain)
      console.log('About Component Loaded with prerendering!');
    else
      console.log('loaded again!');
  }

  ngOnDestroy(): void {
    this.shouldLoadAgain = true;
  }
}


