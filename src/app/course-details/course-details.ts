import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoursesService } from '../courses.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './course-details.html',
  styleUrl: './course-details.css'
})
export class CourseDetails implements OnInit, OnDestroy {

  course: any = null;
  private subscription: Subscription = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private coursesService: CoursesService,
    private cdr: ChangeDetectorRef // ← ضيفي ده
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    console.log('ID:', id);

    const sub = this.coursesService.getCourseByID(id).subscribe({
      next: (data) => {
        console.log('Course:', data);
        this.course = data;
        this.cdr.detectChanges(); // ← ضيفي ده
      },
      error: (err) => {
        console.log('Error:', err);
      }
    });
    this.subscription.add(sub);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}