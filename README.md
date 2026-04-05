# 🎓 CoursesApp — Angular Project

## Project Description
CoursesApp is a web application built with Angular that allows users to 
browse, filter, and enroll in online courses across different categories 
such as Programming, Design, Marketing, Business, and Data Science.

---

## 🚀 Features
- Browse all available courses
- Filter courses by category
- View course details
- Register/Enroll in a course
- Add a new course
- Total order price tracker
- Responsive design using Bootstrap

---

## 🛠️ Technologies Used
- Angular 17
- TypeScript
- Bootstrap 5
- MockAPI (REST API)
- RxJS (Observables & Subscriptions)

---

## 📁 Project Structure
- **CoursesComponent** — Displays courses (Child Component)
- **HomeComponent** — Order page, contains category filter and total price (Parent Component)
- **CourseDetailsComponent** — Displays details of a single course
- **InsertCourseComponent** — Form to add a new course
- **CoursesService** — Handles all course API calls
- **CategoriesService** — Handles all category API calls
- **DiscountPipe** — Custom pipe to calculate discounted price
- **DisableAfterClickDirective** — Custom directive to disable button after click

---

## 📡 API Endpoints
GET    /courses          → Get all courses
GET    /courses/:id      → Get course by ID
POST   /courses          → Add new course
GET    /categories       → Get all categories
---

## ▶️ How to Run
```bash
# Install dependencies
npm install

# Run the project
ng serve
```
Open your browser at: **http://localhost:4200**

---

## 👩‍💻 Angular Concepts Used
- Components, Services, Routing
- @Input() / @Output() (Parent-Child Communication)
- Two-Way Binding (ngModel)
- Event Binding / Property Binding
- Interpolation
- *ngFor / @for / @if
- ngClass / ngStyle
- Custom Pipe
- Custom Directive
- HttpClient & Observables
- ngOnInit / ngOnDestroy / ngOnChanges
- Wildcard Route / Default Route