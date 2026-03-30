import "../styles/MainStyle.css";
import "../styles/EmployeesStyle.css";
import { useNavigate } from "react-router";
import { useState } from "react";
import { createNewEmployee } from "../api/Employees";

const EmployeesCreate = () => {
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");

  const navigate = useNavigate();

  const createEmployee = async () => {
    if (firstName.trim().length > 0 && lastName.trim().length > 0) {
      const res = await createNewEmployee(firstName, lastName);
      if (res.data) {
        navigate("/employees");
      }
    }
  };

  return (
    <>
      <div className="container">
        <h1>Create Employee</h1>

        <div className="form-group">
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            placeholder="Enter first name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            placeholder="Enter last name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div className="actions">
          <button className="btn back-btn" onClick={() => navigate(-1)}>
            Back
          </button>
          <button className="btn create-btn" onClick={() => createEmployee()}>
            Create
          </button>
        </div>
      </div>
    </>
  );
};

export default EmployeesCreate;
