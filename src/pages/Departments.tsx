import "../styles/MainStyle.css";
import "../styles/DepartmentsStyle.css";
import { NavLink, useNavigate } from "react-router";
import type { Department } from "../types/Department";
import { useEffect, useState } from "react";
import { getDepartments, removeDepartment } from "../api/Departments";

const Departments = () => {
  const [departments, setDepartments] = useState<Department[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    const getDepartmentData = async () => {
      const data = await getDepartments();

      setDepartments(data.data);
    };

    getDepartmentData();
  }, []);

  const deleteDepartment = async (id: number) => {
    const res = await removeDepartment(id);

    if (res.data) {
      setDepartments(departments.filter((d) => d.id != id));
    }
  };

  return (
    <>
      <div className="container">
        <NavLink to="/">Back</NavLink>
        <div className="header">
          <h1>Departments</h1>
          <button
            className="create-btn"
            onClick={() => navigate("/departments/create")}
          >
            + New Department
          </button>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((department) => {
              return (
                <tr key={department.id}>
                  <td>{department.id}</td>
                  <td>{department.name}</td>
                  <td>
                    <button onClick={() => deleteDepartment(department.id)}>
                      Delete
                    </button>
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

export default Departments;
