import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-slideshow',
  templateUrl: './slideshow.component.html',
  styleUrls: ['./slideshow.component.scss']
})
export class SlideshowComponent implements OnInit {
  images = [
    'assets/images/pizza-slide1.jpg',
    'assets/images/pizza-slide2.jpg',
    'assets/images/pizza-slide3.jpg'
  ];
  currentImage = 0;

  ngOnInit(): void {
    setInterval(() => {
      this.currentImage = (this.currentImage + 1) % this.images.length;
    }, 3000);
  }
}
