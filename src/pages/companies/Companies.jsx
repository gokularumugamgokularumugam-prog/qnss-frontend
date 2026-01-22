import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCompanies, deleteCompany } from "../../services/companyService";
import "./Company.css";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCompanies();
  }, []);

  const loadCompanies = async () => {
    const data = await getCompanies();
    setCompanies(data);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this company?")) {
      try {
        await deleteCompany(id);
        loadCompanies();
      } catch (err) {
        alert("Failed to delete company");
      }
    }
  };

  return (
    <div className="container">
      <div className="company-header">
        <h1 className="page-title">Companies</h1>
        <button className="btn-primary" onClick={() => navigate("/companies/create")}>
          + Create Company
        </button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Contract</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((c) => (
            <tr key={c._id}>
              <td>
                <span
                  className="clickable-name"
                  onClick={() => navigate(`/dashboard/company/${c._id}`)}
                >
                  {c.company_name}
                </span>
              </td>
              <td>{c.mobile_number}</td>
              <td>{c.email}</td>
              <td>
                {c.contractStartDate?.slice(0, 10)} →{" "}
                {c.contractEndDate?.slice(0, 10)}
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    className="btn-edit"
                    onClick={() => navigate(`/companies/edit/${c._id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => handleDelete(c._id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Companies;




