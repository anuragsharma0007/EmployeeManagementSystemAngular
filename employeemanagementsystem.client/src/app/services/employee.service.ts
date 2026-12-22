import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, retry } from 'rxjs';
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = '/api/employees';

  constructor(private http: HttpClient) { }

  // Get all employees
  getEmployees(): Observable<Employee[]> {
  return this.http.get<Employee[]>(this.apiUrl).pipe(
    retry({
      count: 5,
      delay: 2000
    })
  );
}

  // Get employee by ID
  getEmployee(id: number): Observable<Employee> {
    return this.http.get<Employee>(
      `${this.apiUrl}/${id}`
    );
  }

  // Add employee
  addEmployee(employee: Omit<Employee, 'employeeId'>): Observable<Employee> {
    return this.http.post<Employee>(
      this.apiUrl, employee
    );
  }

  // Update employee
  updateEmployee(id: number, employee: Employee): Observable<void> {
    return this.http.put<void>(
      `${this.apiUrl}/${id}`, employee
    );
  }

  // Delete employee
  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }
}
