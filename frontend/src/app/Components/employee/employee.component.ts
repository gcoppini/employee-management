import { Component, inject, OnInit, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { EmployeeService } from '../../Services/employee.service';
import { MatButtonModule } from '@angular/material/button';
import { Employee } from '../../Models/Employee';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [ReactiveFormsModule,MatButtonModule,MatTableModule,MatMenuModule,CommonModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class EmployeeComponent implements OnInit {

  displayedColumns: string[] = ['id','documentNumber','firstName','lastName','phoneNumber','role','edit','del'];
  employeeList: Employee[] = [];
  empService = inject(EmployeeService);

  constructor(
    private changeDetectorRefs: ChangeDetectorRef,
    private router: Router
  ) 
  {
  }

  ngOnInit(): void 
  {
    this.getEmployees();
  }

  getEmployees() {
    this.empService.getAllEmployees().subscribe((res) => {
      this.employeeList = res;
      this.changeDetectorRefs.detectChanges();
    })
  }

  edit(id:number) {
      this.router.navigate([`../employee/${id}`])
  }

  del(id:number) {
    if(confirm('Are you sure?'))
    {
      this.empService.deleteEmployee(id).subscribe((res) => {
        this.getEmployees();
        this.changeDetectorRefs.detectChanges();
      });
    }
  }
}
