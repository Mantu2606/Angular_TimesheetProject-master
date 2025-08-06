import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Module {
  moD_ID?: number;
  fuN_ID?: number;
  fuN_NAME: number;
  moD_CODE: string;
  moD_NAME: string;
  createD_BY: string;
  createD_DATE: string;
  updateD_BY?: string;
  updateD_DATE?: string;
  iS_ACTIVE: boolean;
}

// export interface EditModule {
//   moD_ID: number;
//   fuN_ID: number;
//   fuN_NAME?: string; // added for dropdown display
//   moD_CODE: string;
//   moD_NAME: string;
//   createD_BY?: string;
//   createD_DATE?: Date;
//   updateD_BY?: string;
//   updateD_DATE?: Date | null;
//   is_ACTIVE: boolean;
// }

export interface EditModule {
  modId: number;
  funId: number;
  modCode: string;
  modName: string;
  updatedBy: string;
  isActive: boolean;
}
export interface FunctionModel {
  funId: number;
  funName: string;
}
@Injectable({
  providedIn: 'root'
})
export class ModuleService {
  baseUrl = `https://localhost:7160/api/Module`
  constructor(private http: HttpClient) { }
  getAllModules(): Observable<Module[]> {
    return this.http.get<Module[]>(`${this.baseUrl}/getAllModules`);
  }

  // updateModule(id: number, module: Module): Observable<any> {
  //   return this.http.put(`${this.baseUrl}/updateModule/${id}`, module);
  // }

  // getModuleById(id: number): Observable<any> {
  //   return this.http.get<EditModule>(`${this.baseUrl}/getRoleById/${id}`);
  // }

  getModuleById(id: number): Observable<Module> {
    return this.http.get<Module>(`${this.baseUrl}/getModuleById/${id}`);
  }

  updateModule(id: number, moduleData: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/updateModule/${id}`, moduleData);
  }

  getAllFunctions(): Observable<FunctionModel[]> {
    return this.http.get<FunctionModel[]>(`https://localhost:7160/api/Function/getAllFunctions`);
  }

  deleteModule(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/deleteModule/${id}`);
  }

  insertModule(module: Module): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/insertModule`, module);
  }
}
