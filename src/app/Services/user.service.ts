import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

// export interface Role {
//   roleId: number;
//   roleCode: string;
//   roleName: string;
//   createdBy: string;
//   createdDate: string;
//   updatedBy: string;
//   updatedDate: string;
//   isActive: boolean;
// }

// export interface FunctionDTO {
//   funId: number;
//   funCode: string;
//   funName: string;
//   roleId: number;
//   isActive: boolean;
// }

// export interface ProjectDTO {
//   projId: number;
//   projCode: string;
//   projName: string;
//   clientId: number;
//   clientCode: string;
//   clientName: string;
// }

// export interface TimesheetDTO {
//   emP_ID: number;
//   sloT_ID: number;
//   hours: number;
//   proJ_ID: number;
//   fuN_ID: number;
//   moD_ID: number;
//   timE_FROM: string;
//   timE_TO: string;
//   timesheeT_DATE: string;
//   timesheeT_DESC?: string;
//   createD_BY: string;
//   description?: string;
//   createD_DATE: string;
// }

// export interface TimesheetRowDTO {
//   availableMinutes: any;
//   timeTo: string;
//   timeFrom: string;
//   funId: number;
//   funName: string;
//   selectedProjectId: number;
//   selectedModuleId: number;
//   selectedSlotId: number;
//   selectedDuration: number;
//   timeType: 'full' | 'split';
//   timesheetDesc?: string;
//   description: string;
// }

// export interface TimesheetAdmin {
//   timesheetDate: string;
//   empName: string;
//   timeSlot: string;
//   hours: number;
//   projectName: string;
//   functionName: string;
//   moduleName: string;
//   timeFrom: string;
//   timeTo: string;
//   description?: string | null;
//   createdBy: string;
//   createdDate: string;
// }

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private moduleApi = 'https://localhost:7160/api/Module' ; 
   private projectApi = 'https://localhost:7160/api/Project' ; 
   private timeslotApi ='https://localhost:7160/api/Timeslot'; 
   private timeSheetApi = 'https://localhost:7160/api/Timesheet' ; 

   constructor(private http : HttpClient,private route : Router){}
   
   getModulesByFunctionId(funId : number){
    return this.http.get<any[]>(`${this.moduleApi}/ByFunction/${funId}`); 
   }
  
   getClientProject(){
     return this.http.get<any[]>(`${this.projectApi}/client-projects`)
   }


   getTimeSlot(){
     return this.http.get<any[]>(`${this.timeslotApi}/getAllTimeSlots`);
   }

   
   postTimeSheet(timesheet:timeSheetData){
       return this.http.post(`https://localhost:7160/api/Timesheet/TimeSheetPost`,timesheet);
   }
   getTimesheetsByEmployee(empId: number) {
  return this.http.get<any[]>(`${this.timeSheetApi}/byEmployee/${empId}`);
}

// sam bhai
//  getAdminTimesheets(): Observable<TimesheetAdmin[]> {
//     return this.http.get<TimesheetAdmin[]>(`https://localhost:7160/api/Timesheet/getAllTimesheetsAdmin`);
//   }

getAdminTimesheets(page: number, pageSize: number): Observable<{ data: any[], totalCount: number }> {
  return this.http.get<{ data: any[], totalCount: number }>(
    `https://localhost:7160/api/Timesheet/getAllTimesheetsAdmin?page=${page}&pageSize=${pageSize}`
  );
}

getUserTimesheets(empId: number,page: number = 1, pageSize: number = 10): Observable<{ data: any[], totalCount: number }> {
  return this.http.get<{ data: any[], totalCount: number }>(
    `https://localhost:7160/api/Timesheet/getUserAllTimesheets?empId=${empId}&page=${page}&pageSize=${pageSize}`
  );
}

getTodaysTimesheet(empId: number, pageNumber = 1, pageSize = 10): Observable<any> {
  const url = `${this.timeSheetApi}/GetTodaysTimesheet?empId=${empId}&pageNumber=${pageNumber}&pageSize=${pageSize}`;
  return this.http.get(url);
}

}
export interface ProjectList{
  clientId :number ; 
  projId : number ; 
  projName : string; 
  clientCode : string;
} 
export interface TimeSlotList{
   sloT_ID: number,
   timeslot: string,
}


export interface timeSheetData {
  emP_ID: number;
  sloT_ID: number;
  hours: number;
  proJ_ID: number;
  fuN_ID: number;
  moD_ID: number;
  timE_FROM: string;
  timE_TO: string;
  timesheeT_DESC?: string;
  createD_BY: string;
  timesheeT_DATE : string
}

  export interface TimesheetAdmin {
  timesheetDate: string;
  empName: string;
  timeSlot: string;
  hours: number;
  projectName: string;
  functionName: string;
  moduleName: string;
  timeFrom: string;
  timeTo: string;
  description?: string | null;
  createdBy: string;
  createdDate: string;
}

