import { useEffect, useState } from "react";
import "../styles/MainStyle.css";
import "../styles/EmployeesStyle.css";
import type { Employee } from "../types/Employee";
import { getEmployees, removeEmployee } from "../api/Employees";
import { NavLink, useNavigate } from "react-router";

const Employees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    const getEmployeeData = async () => {
      const data = await getEmployees();

      setEmployees(data.data);
    };

    getEmployeeData();
  }, []);

  const deleteEmployee = async (id: number) => {
    const res = await removeEmployee(id);

    if (res.data) {
      setEmployees(employees.filter((d) => d.id != id));
    }
  };

  return (
    <>
      <div className="container">
        <NavLink to="/">Back</NavLink>
        <div className="header">
          <h1>Employees</h1>
          <button
            className="create-btn"
            onClick={() => navigate("/employees/create")}
          >
            + New Employee
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Hire Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => {
              return (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.firstName}</td>
                  <td>{employee.lastName}</td>
                  <td>{new Date(employee.hireDate).toDateString()}</td>
                  <td>
                    <button>Delete</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Employees;
