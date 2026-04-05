import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface Course {
  id: string;
  title: string;
  instructor: string;
  price: number;
  seats: number;
  image: string;
  catId: number;
  category: string;
}

@Injectable({
  providedIn: 'root'
})
export class CoursesService {

  private baseUrl = `${environment.apiUrl}/courses`;

  constructor(private http: HttpClient) {}

  getAllCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.baseUrl);
  }

  getCourseByID(courseID: string): Observable<Course> {
    return this.http.get<Course>(`${this.baseUrl}/${courseID}`);
  }

  getCoursesByCatID(catID: number): Observable<Course[]> {
    return this.http.get<Course[]>(`${this.baseUrl}?catId=${catID}`);
  }

  addCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(this.baseUrl, course);
  }
}