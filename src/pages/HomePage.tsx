import "../styles/MainStyle.css";

const HomePage = () => {
  return (
    <>
      <div className="container">
        <h1>Company Dashboard</h1>
        <p>Select a section to manage your data</p>

        <div className="button-group">
          <a href="/employees" className="nav-button employees">
            Employees
          </a>
          <a href="/departments" className="nav-button departments">
            Departments
          </a>
        </div>
      </div>
    </>
  );
};

export default HomePage;
