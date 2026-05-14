import api from './api';
import { AuthTokenPayload, DepartmentRequest, DepartmentResponse, EmployeeRequest, EmployeeResponse, PositionRequest, PositionResponse } from '../types';

export const authService = {
  login: (username: string, password: string) => api.post<{ data: AuthTokenPayload }>('/auth/login', { username, password })
};

export const employeeService = {
  list: (departmentId?: number) => api.get<{ data: EmployeeResponse[] }>('/employees', { params: { departmentId } }),
  get: (id: number) => api.get<{ data: EmployeeResponse }>(`/employees/${id}`),
  create: (payload: EmployeeRequest) => api.post<{ data: EmployeeResponse }>('/employees', payload),
  update: (id: number, payload: EmployeeRequest) => api.put<{ data: EmployeeResponse }>(`/employees/${id}`, payload),
  remove: (id: number) => api.delete<{ data: null }>(`/employees/${id}`)
};

export const lookupService = {
  departments: () => api.get<{ data: DepartmentResponse[] }>('/lookups/departments'),
  positions: (departmentId?: number) => api.get<{ data: PositionResponse[] }>('/lookups/positions', { params: { departmentId } })
};

export const departmentService = {
  list: () => api.get<{ data: DepartmentResponse[] }>('/departments'),
  get: (id: number) => api.get<{ data: DepartmentResponse }>(`/departments/${id}`),
  create: (payload: DepartmentRequest) => api.post<{ data: DepartmentResponse }>('/departments', payload),
  update: (id: number, payload: DepartmentRequest) => api.put<{ data: DepartmentResponse }>(`/departments/${id}`, payload),
  remove: (id: number) => api.delete<{ data: null }>(`/departments/${id}`)
};

export const positionService = {
  list: (departmentId?: number) => api.get<{ data: PositionResponse[] }>('/positions', { params: { departmentId } }),
  get: (id: number) => api.get<{ data: PositionResponse }>(`/positions/${id}`),
  create: (payload: PositionRequest) => api.post<{ data: PositionResponse }>('/positions', payload),
  update: (id: number, payload: PositionRequest) => api.put<{ data: PositionResponse }>(`/positions/${id}`, payload),
  remove: (id: number) => api.delete<{ data: null }>(`/positions/${id}`)
};
