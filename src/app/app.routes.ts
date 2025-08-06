import { Routes } from '@angular/router';
import { UserDashboardComponent } from './user-dashboard/user-dashboard.component';
import { LoginComponent } from './login/login.component';
import { AdminPanelComponent } from './admin/admin-panel/admin-panel.component';
import { RoleComponent } from './admin/role/role.component';
import { EmployeeComponent } from './admin/employee/employee.component';
import { ClientComponent } from './admin/client/client.component';
import { ProjectsComponent } from './admin/projects/projects.component';
import { FunctionsComponent } from './admin/functions/functions.component';
import { ModulesComponent } from './admin/modules/modules.component';
import { TimeslotComponent } from './admin/timeslot/timeslot.component';
import { TimesheetComponent } from './admin/timesheet/timesheet.component';
import { AddEmployeeComponent } from './admin/employee/add-employee/add-employee.component';
import { AddFunctionsComponent } from './admin/functions/add-functions/add-functions.component';
import { AddModulesComponent } from './admin/modules/add-modules/add-modules.component';
import { AddProjectComponent } from './admin/projects/add-project/add-project.component';
import { AddRoleComponent } from './admin/role/add-role/add-role.component';
import { AddClientComponent } from './admin/client/add-client/add-client.component';
import { AddTimesheetComponent } from './admin/timesheet/add-timesheet/add-timesheet.component';
import { AddTimeslotComponent } from './admin/timeslot/add-timeslot/add-timeslot.component';
import { EditProjectComponent } from './admin/projects/edit-project/edit-project.component';
import { EditRoleComponent } from './admin/role/edit-role/edit-role.component';
import { EditClientComponent } from './admin/client/edit-client/edit-client.component';
import { EditModulesComponent } from './admin/modules/edit-modules/edit-modules.component';
import { EditTimeslotComponent } from './admin/timeslot/edit-timeslot/edit-timeslot.component';
import { EditFunctionsComponent } from './admin/functions/edit-functions/edit-functions.component';
import { EditEmployeeComponent } from './admin/employee/edit-employee/edit-employee.component';
import { HolidayComponent } from './admin/holiday/holiday.component';
import { UserAllTimesheetsComponent } from './user-dashboard/user-all-timesheets/user-all-timesheets.component';
import { GetTodaysTimesheetComponent } from './user-dashboard/get-todays-timesheet/get-todays-timesheet.component';

export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'user-dashboard', component: UserDashboardComponent },
    { path: 'user-all-timesheets', component: UserAllTimesheetsComponent },
    { path: 'get-todays-timesheet', component: GetTodaysTimesheetComponent },
    { path: 'login', component: LoginComponent },
    {
        path: 'admin',
        component: AdminPanelComponent,
        children: [
            // Employees
            { path: 'employees', component: EmployeeComponent },
            { path: 'employees/add', component: AddEmployeeComponent },
            { path: 'employees/edit/:id', component: EditEmployeeComponent },

            // Projects
            { path: 'projects', component: ProjectsComponent },
            { path: 'projects/add', component: AddProjectComponent },
            { path: 'projects/edit/:id', component: EditProjectComponent },

            // Roles
            { path: 'roles', component: RoleComponent },
            { path: 'roles/add', component: AddRoleComponent },
            { path: 'roles/edit/:id', component: EditRoleComponent },

            // Clients
            { path: 'clients', component: ClientComponent },
            { path: 'clients/add', component: AddClientComponent },
            { path: 'clients/edit/:id', component: EditClientComponent },

            // functions
            { path: 'functions', component: FunctionsComponent },
            { path: 'functions/add', component: AddFunctionsComponent },
            { path: 'functions/edit/:id', component: EditFunctionsComponent },

            // Modules
            { path: 'modules', component: ModulesComponent },
            { path: 'modules/add', component: AddModulesComponent },
            { path: 'modules/edit/:id', component: EditModulesComponent },

            // Timeslots
            { path: 'timeslots', component: TimeslotComponent },
            { path: 'timeslots/add', component: AddTimeslotComponent },
            { path: 'timeslots/edit-timeslot/:id', component: EditTimeslotComponent },

            // Timesheets
            { path: 'timesheets', component: TimesheetComponent },
            { path: '', redirectTo: 'employees', pathMatch: 'full' },

            //holidays
            { path: 'holidays', component: HolidayComponent },
        ]
    }
]; 
