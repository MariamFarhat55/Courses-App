import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CoursesComponent } from '../courses/courses';
import { CategoriesService, Category } from '../categories.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, CoursesComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {

  selectedCatId: number = 0;
  categories: Category[] = [];
  total: number = 0;
  private subscription: Subscription = new Subscription();

  constructor(private categoriesService: CategoriesService) {}

  ngOnInit(): void {
    const sub = this.categoriesService.getAllCategories().subscribe(data => {
      this.categories = data;
    });
    this.subscription.add(sub);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}