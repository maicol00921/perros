import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs';
import { imagenesperros } from '../interfaces/imagenesperros.interface';

@Injectable({
  providedIn: 'root',
})
export class perrosService {
  url: string;

  constructor(private http: HttpClient) {
    this.url = 'https://dog.ceo/api/breeds/image/random';
  }

  getPerros(): Observable<string[]> {
    return this.http.get<imagenesperros>(this.url).pipe(map(resp=>resp.message)
  )
  }
}
