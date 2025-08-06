import { Component, OnInit } from '@angular/core';
import { FunctionModel, FunctionService } from '../../Services/function.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-functions',
  imports: [HttpClientModule, CommonModule],
  templateUrl: './functions.component.html',
  styleUrl: './functions.component.css',
  providers: [FunctionService]
})
export class FunctionsComponent implements OnInit{
  errorMessage: string | undefined;
  isEditMode: boolean | undefined;
  editFunctionId: number | undefined;
  functionForm: any;
  successMessage: any;
  constructor(private functionService:FunctionService, private router: Router){}
functions: FunctionModel[] = [];

loadFunctions() {
  this.functionService.getAllFunctions().subscribe({
    next: (res) => {
      this.functions = res;
      console.log(this.functions)
    },
    error: (err) => {
      console.error('Error loading functions:', err);
    }
  });
}

ngOnInit(): void {
  this.loadFunctions();
}

editFunction(id:number): void {
  this.router.navigate(['/admin/functions/edit',id]);
}

  deleteFunction(id: number): void {
  if (confirm('Are you sure you want to delete this function?')) {
    this.functionService.deleteFunction(id).subscribe({
      next: (res) => {
        this.successMessage = res.message;
        this.errorMessage = '';
        this.loadFunctions(); // reload updated list
      },
      error: (err) => {
        this.successMessage = '';
        this.errorMessage = err?.error?.message || 'Failed to delete role';
      }
    });
  }
}
}
