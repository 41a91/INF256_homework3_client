import "../styles/MainStyle.css";
import "../styles/DepartmentsStyle.css";
import { useNavigate } from "react-router";
import { useState } from "react";
import { createNewDepartment } from "../api/Departments";

const DepartmentsCreate = () => {
  const [name, setName] = useState<string>("");

  const navigate = useNavigate();

  const createDepartment = async () => {
    if (name.trim().length > 0) {
      const res = await createNewDepartment(name);
      if (res.data) {
        navigate("/departments");
      }
    }
  };

  return (
    <>
      <div className="container">
        <h1>Create Department</h1>

        <div className="form-group">
          <label htmlFor="name">Department Name</label>
          <input
            type="text"
            id="name"
            placeholder="Enter department name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="actions">
          <button className="btn back-btn" onClick={() => navigate(-1)}>
            Back
          </button>
          <button className="btn create-btn" onClick={() => createDepartment()}>
            Create
          </button>
        </div>
      </div>
    </>
  );
};

export default DepartmentsCreate;
