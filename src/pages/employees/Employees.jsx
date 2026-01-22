import { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../../services/employeeService";
import { useNavigate } from "react-router-dom";
import "./Employee.css";

const Employees = () => {
  const [employees, setEmployees] = useState([]); // ALWAYS array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const employeesList = await getEmployees(); // 👈 already array
      setEmployees(employeesList);
    } catch (err) {
      setError("Failed to load employees");
      setEmployees([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await deleteEmployee(id);
        loadEmployees(); // Reload list
      } catch (err) {
        alert("Failed to delete employee");
      }
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  if (loading) return <p>Loading employees...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container">
      <div className="employee-header">
        <h1 className="page-title">Employees</h1>

        <button
          className="btn-primary"
          onClick={() => navigate("/employees/create")}
        >
          + Create Employee
        </button>
      </div>

      {employees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Role</th>
              <th>Talents</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id}>
                <td>
                  <span
                    className="clickable-name"
                    onClick={() => navigate(`/dashboard/employee/${emp._id}`)}
                  >
                    {emp.name}
                  </span>
                </td>
                <td>{emp.mobileNumber}</td>
                <td>{emp.email}</td>
                <td>{emp.role}</td>
                <td>{emp.specialTalents?.join(", ")}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn-edit"
                      onClick={() => navigate(`/employees/edit/${emp._id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(emp._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Employees;

