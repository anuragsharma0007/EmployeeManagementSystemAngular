import {
  Component,
  EventEmitter,
  Output,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { Employee } from '../../models/employee';
import { Department } from '../../models/department';
import { EmployeeService } from '../../services/employee.service';
import { DepartmentService } from '../../services/department.service';

@Component({
  selector: 'app-add-employee',
  standalone: false,
  templateUrl: './add-employee.html',
  styleUrl: './add-employee.css'
})
export class AddEmployee implements OnInit {

  @Output() employeeAdded = new EventEmitter<void>();

  departments: Department[] = [];

  employee: Omit<Employee, 'employeeId'> = {
    name: '',
    email: '',
    phone: '',
    salary: 0,
    joiningDate: '',
    isActive: true,
    departmentId: 0
  };

  message = '';
  errorMessage = '';

  constructor(
    private employeeService: EmployeeService,
    private departmentService: DepartmentService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments(): void {
    this.departmentService.getDepartments().subscribe({
      next: (data) => {
        this.departments = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        this.errorMessage = 'Unable to load departments.';
        console.error(error);
        this.cdr.detectChanges();
      }
    });
  }

  addEmployee(): void {

    this.message = '';
    this.errorMessage = '';

    if (!this.departments.some(
      d => d.departmentId === this.employee.departmentId
    )) {
      this.errorMessage = 'Please select a valid department.';
      return;
    }

    this.employeeService.addEmployee(this.employee).subscribe({

      next: () => {
        this.message = 'Employee added successfully!';
        this.resetForm();
        this.employeeAdded.emit();
        this.cdr.detectChanges();
      },

      error: (error) => {
        this.errorMessage = 'Unable to add employee.';
        console.error(error);
        this.cdr.detectChanges();
      }

    });
  }

  resetForm(): void {
    this.employee = {
      name: '',
      email: '',
      phone: '',
      salary: 0,
      joiningDate: '',
      isActive: true,
      departmentId: 0
    };
  }
}
