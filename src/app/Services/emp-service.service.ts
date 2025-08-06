import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
export interface Employee {
  empId: number;
  roleId: number;
  empCode: string;
  empName: string;
  empMobileNo: number;
  empEmailId: string;
  empPassword?: string;
  createdBy?: string;
  createdDate?: Date;
  updatedBy?: string;
  updatedDate?: Date;
  isActive: boolean;
  lineManagerId?: number;
  lineManagerEmailId?: string;
  empLastLogin?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class EmpServiceService {
  baseUrl = 'https://localhost:7160/api/Employee';

  constructor(private http: HttpClient) { }
 getEmployees(page: number, size: number): Observable<{ data: Employee[], totalCount: number }> {
  return this.http.get<{ data: Employee[], totalCount: number }>(
    `${this.baseUrl}/getAllEmployees?pageNumber=${page}&pageSize=${size}`
  );
}


updateEmployee(emp: Employee): Observable<any> {
  return this.http.put(`${this.baseUrl}/updateEmployee`, emp);
}

deleteEmployee(id: number): Observable<any> {
  return this.http.delete(`${this.baseUrl}/deleteEmployee/${id}`);
}

addEmployee(empData: any) {
  return this.http.post<any>(`${this.baseUrl}/addEmployee`, empData);
}

getEmployeeById(id: number): Observable<Employee> {
  return this.http.get<Employee>(`${this.baseUrl}/getEmployeeById/${id}`);  
}
}
