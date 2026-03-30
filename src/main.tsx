import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./pages/HomePage.tsx";
import Employees from "./pages/Employees.tsx";
import Departments from "./pages/Departments.tsx";
import EmployeesCreate from "./pages/EmployeesCreatePage.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/employees",
    children: [
      { index: true, Component: Employees },
      { path: "create", Component: EmployeesCreate },
    ],
  },
  {
    path: "/departments",
    children: [
      { index: true, Component: Departments },
      { path: "create", Component: DepartmentsCreate },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
