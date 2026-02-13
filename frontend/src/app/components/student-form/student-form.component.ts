import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    ReactiveFormsModule,
    FormBuilder,
    FormGroup,
    Validators,
} from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
    selector: 'app-student-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterLink],
    templateUrl: './student-form.component.html',
    styleUrl: './student-form.component.scss',
})
export class StudentFormComponent implements OnInit {
    form!: FormGroup;
    isEditMode = false;
    studentId?: number;
    loading = false;
    submitting = false;
    error = '';

    constructor(
        private fb: FormBuilder,
        private studentService: StudentService,
        private router: Router,
        private route: ActivatedRoute
    ) { }

    ngOnInit(): void {
        this.form = this.fb.group({
            firstName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
            lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
            email: ['', [Validators.required, Validators.email]],
            program: ['', [Validators.maxLength(100)]],
        });

        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.studentId = +id;
            this.loadStudent(this.studentId);
        }
    }

    loadStudent(id: number): void {
        this.loading = true;
        this.studentService.getById(id).subscribe({
            next: (student) => {
                this.form.patchValue(student);
                this.loading = false;
            },
            error: (err) => {
                this.error = 'Failed to load student.';
                this.loading = false;
                console.error(err);
            },
        });
    }

    onSubmit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.submitting = true;
        this.error = '';
        const student = this.form.value;

        const request$ = this.isEditMode
            ? this.studentService.update(this.studentId!, student)
            : this.studentService.create(student);

        request$.subscribe({
            next: () => {
                this.router.navigate(['/students']);
            },
            error: (err) => {
                this.error = err.error?.message || 'An error occurred. Please try again.';
                this.submitting = false;
                console.error(err);
            },
        });
    }

    get f() {
        return this.form.controls;
    }
}
