import type { Department } from "../types/Department.js";
import api from "./Axios.js";

export const getDepartments = async (): Promise<{ data: Department[] }> => {
  const res = await api.get(`/department`);
  return res.data;
};

export const createNewDepartment = async (
  name: string,
): Promise<{ data: boolean }> => {
  const res = await api.post(`/department`, { name });
  return res.data;
};

export const removeDepartment = async (
  id: number,
): Promise<{ data: boolean }> => {
  const res = await api.delete(`/department/${id}`);
  return res.data;
};
