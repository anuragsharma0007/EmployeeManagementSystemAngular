import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Employee } from '../../models/employee';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css']
})
export class EmployeeList implements OnInit {

  employees: Employee[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.loading = true;
    this.errorMessage = '';

    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;    
        this.loading = false;

        console.log('Employees received:', data);

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error fetching employees:', error);

        this.errorMessage = 'Unable to load employees.';
        this.loading = false;

        this.cdr.detectChanges();
      }
    });
  }
}
