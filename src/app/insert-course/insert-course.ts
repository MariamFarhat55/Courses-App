import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CoursesService, Course } from '../courses.service';
import { CategoriesService, Category } from '../categories.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-insert-course',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './insert-course.html',
  styleUrl: './insert-course.css'
})
export class InsertCourse implements OnInit, OnDestroy {

  categories: Category[] = [];
  private subscription: Subscription = new Subscription();

  newCourse: Course = {
    id: '',
    title: '',
    instructor: '',
    price: 0,
    seats: 0,
    image: '',
    catId: 0,
    category: ''
  };

  constructor(
    private coursesService: CoursesService,
    private categoriesService: CategoriesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const sub = this.categoriesService.getAllCategories().subscribe(data => {
      this.categories = data;
    });
    this.subscription.add(sub);
  }

  onSubmit(): void {
    const selectedCat = this.categories.find(c => Number(c.id) === Number(this.newCourse.catId)); // ← حل مشكلة string vs number
    this.newCourse.category = selectedCat ? selectedCat.name : '';

    const sub = this.coursesService.addCourse(this.newCourse).subscribe({
      next: () => {
        this.router.navigate(['/courses']);
      },
      error: (err) => {
        console.log('Error:', err);
      }
    });
    this.subscription.add(sub);
  }

  ngOnDestroy(): void { // ← ضيفي الـ ngOnDestroy
    this.subscription.unsubscribe();
  }
}