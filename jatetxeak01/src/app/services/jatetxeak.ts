import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Jatetxea } from '../interfaces/jatetxea';

@Injectable({
  providedIn: 'root'
})
export class Jatetxeak {

  private http = inject(HttpClient);

  private url = 'http://localhost:3000/locations';

  guztiak(): Observable<Jatetxea[]> {
    return this.http.get<Jatetxea[]>(this.url);
  }

  bat(id: string): Observable<Jatetxea> {
    return this.http.get<Jatetxea>(`${this.url}/${id}`);
  }

}