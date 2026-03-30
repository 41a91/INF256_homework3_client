import type { Employee, EmployeeWithTitles } from "../types/Employee.js";
import api from "./Axios.js";

export const getEmployeeById = async (
  id: number,
): Promise<{ data: Employee }> => {
  const res = await api.get(`/employee/${id}`);
  return res.data;
};

export const getEmployees = async (): Promise<{ data: Employee[] }> => {
  const res = await api.get(`/employee`);
  return res.data;
};

export const getEmployeeWithTitles = async (
  id: number,
): Promise<{ data: EmployeeWithTitles }> => {
  const res = await api.get(`/employee/${id}/advanced/titles`);
  return res.data;
};

export const createNewEmployee = async (
  firstName: string,
  lastName: string,
): Promise<{ data: boolean }> => {
  const res = await api.post(`/employee`, { firstName, lastName });
  return res.data;
};

export const removeEmployee = async (
  id: number,
): Promise<{ data: boolean }> => {
  const res = await api.delete(`/employee/${id}`);
  return res.data;
};
