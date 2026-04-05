import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DiscountPipe } from '../discount.pipe';
import { DisableAfterClickDirective } from '../disable-after-click';
import { CoursesService, Course } from '../courses.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, DiscountPipe, DisableAfterClickDirective],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class CoursesComponent implements OnInit, OnDestroy {

  @Input() selectedCatId: number = 0;
  @Output() totalPrice = new EventEmitter<number>();

  courses: Course[] = [];
  totalOrderPrice: number = 0;
  isLoading: boolean = false;
  private subscription: Subscription = new Subscription();

  constructor(
    private coursesService: CoursesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.isLoading = true;
    const sub = this.coursesService.getAllCourses().subscribe({
      next: (data) => {
        this.courses = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.log('Error:', err);
        this.isLoading = false;
      }
    });
    this.subscription.add(sub);
  }

  get filteredCourses(): Course[] {
    if (Number(this.selectedCatId) === 0) return this.courses;
    return this.courses.filter(c => c.catId === Number(this.selectedCatId));
  }

  register(course: Course): void {
    if (course.seats > 0) {
      course.seats--;
      this.totalOrderPrice += course.price;
      this.totalPrice.emit(this.totalOrderPrice);
    }
  }

  goToDetails(id: string): void {
    this.router.navigate(['/course', id]);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}