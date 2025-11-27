import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Film } from '../models/film';
import { Filmservice } from '../services/filmservice';

@Component({
  selector: 'app-listfilm',
  imports: [NgFor, RouterLink],
  templateUrl: './listfilm.html',
})
export class Listfilm implements OnInit {
 tfilms!: Film[];
 constructor(private fs: Filmservice) {}
 ngOnInit(): void {
  this.getallFilms();
}
 getallFilms() {
    this.fs.getFilms().subscribe((data) => {
      this.tfilms = data;
    });
  }
  deleteFilm(id: number) {
    this.fs.deleteFilm(id).subscribe(() => {
      this.getallFilms(); 
    });
  }
}

