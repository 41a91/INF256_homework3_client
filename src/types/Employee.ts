import type { Title } from "./Title";

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  hireDate: string;
}

export interface EmployeeWithTitles extends Employee {
  titles: Title[];
}
