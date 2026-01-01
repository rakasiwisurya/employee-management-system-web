export type TEmployee = {
  key?: string;
  id: string;
  name: string;
  age: number;
  position: string;
  salary: number;
};

export type TEmployeeState = {
  employees: TEmployee[];
  isEmployeesLoading: boolean;
  employeesSuccess: any;
  employeesError: any;

  employee: TEmployee | null;
  isEmployeeLoading: boolean;
  employeeSuccess: any;
  employeeError: any;

  isEmployeeAddLoading: boolean;
  employeeAddSuccess: any;
  employeeAddError: any;

  isEmployeeUpdateLoading: boolean;
  employeeUpdateSuccess: any;
  employeeUpdateError: any;

  isEmployeeDeleteLoading: boolean;
  employeeDeleteSuccess: any;
  employeeDeleteError: any;
};

export type TEmployeeAdd = {
  name: string;
  age: number;
  position: string;
  salary: number;
};

export type TEmployeeEdit = {
  id: string;
  name?: string;
  age?: number;
  position?: string;
  salary?: number;
};
