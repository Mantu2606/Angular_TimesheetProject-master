import { Component, OnInit } from '@angular/core';
import { Module, ModuleService } from '../../Services/module.service';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-modules',
  imports: [HttpClientModule, ReactiveFormsModule, CommonModule],
  templateUrl: './modules.component.html',
  styleUrl: './modules.component.css',
  providers: [ModuleService]
})
export class ModulesComponent implements OnInit{
modules: Module[] = [];
  errorMessage: string = '';
  successMessage: string = '';

  constructor(private moduleService: ModuleService,private router: Router ) {}

  ngOnInit(): void {
    this.getModules();
  }

  getModules(): void {
    this.moduleService.getAllModules().subscribe({
      next: (data) => {
        this.modules = data;
        // this.successMessage = 'Modules loaded successfully.';
      },
      error: (err) => {
        console.error('Error loading modules:', err);
        // this.errorMessage = 'Failed to load modules.';
      }
    });
  }

editModule(id: number): void {
  this.router.navigate(['/admin/modules/edit', id])
    .then(success => {
      if (!success) console.error('Navigation failed');
    });
}

deleteModule(id: number): void {
  if (confirm('Are you sure you want to delete this module?')) {
    this.moduleService.deleteModule(id).subscribe({
      next: (res) => {
        alert(res.message);
        this.getModules(); // Refresh list
      },
      error: (err) => {
        alert(err?.error?.message || 'Delete failed');
      }
    });
  }
}


}