import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { NotFound } from './not-found/not-found';
import { CourseDetails } from './course-details/course-details';
import { InsertCourse } from './insert-course/insert-course';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'courses', component: Home },
  { path: 'course/:id', component: CourseDetails },
  { path: 'insertcourse', component: InsertCourse },
  { path: '**', component: NotFound },
];