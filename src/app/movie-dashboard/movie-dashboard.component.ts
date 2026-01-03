import { Component, OnInit } from '@angular/core';
import { IMovie } from '../models/movie';
import { movies } from '../const/movieconst';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
  moviesArr : Array<IMovie> = movies
  constructor() { }
  trackByMovieId(index:number , movie:IMovie){
     return movie.id
  }
  ngOnInit(): void {
  }

}
