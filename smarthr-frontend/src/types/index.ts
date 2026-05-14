export type EmployeeResponse = {
  employeeId: number;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  gender?: string;
  birthDate?: string;
  address?: string;
  nationalId?: string;
  departmentId?: number;
  departmentName?: string;
  positionId?: number;
  positionName?: string;
  hireDate: string;
  baseSalary: number;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export type EmployeeRequest = {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  gender?: string;
  birthDate?: string;
  address?: string;
  nationalId?: string;
  departmentId?: number;
  positionId?: number;
  hireDate: string;
  baseSalary: number;
  status?: string;
};

export type DepartmentResponse = {
  departmentId: number;
  departmentCode: string;
  departmentName: string;
  status: string;
};

export type PositionResponse = {
  positionId: number;
  positionCode: string;
  positionName: string;
  departmentId?: number;
  departmentName?: string;
  grade?: string;
  minSalary?: number;
  maxSalary?: number;
  status: string;
};

export type DepartmentRequest = {
  departmentCode: string;
  departmentName: string;
  parentDepartmentId?: number;
  managerEmployeeId?: number;
  status?: string;
};

export type PositionRequest = {
  positionCode: string;
  positionName: string;
  departmentId?: number;
  grade?: string;
  minSalary?: number;
  maxSalary?: number;
  status?: string;
};

export type AuthTokenPayload = {
  token: string;
  username: string;
  fullName: string;
  roles: string[];
};
