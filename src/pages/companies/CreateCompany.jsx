import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCompany } from "../../services/companyService";
import AreaSection from "./AreaSection";
import "./Company.css";

const CreateCompany = () => {
  const navigate = useNavigate();

  const [company, setCompany] = useState({
    company_name: "",
    mobile_number: "",
    email: "",
    address: "",
    contractStartDate: "",
    contractEndDate: "",
    latitude: "",
    longitude: "",
    shiftStart: "",
    shiftEnd: "",
  });

  const [areas, setAreas] = useState([]);
  const [propertyImage, setPropertyImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (areas.length === 0) {
      alert("Please add at least one Area & Object");
      return;
    }

    const formData = new FormData();

    formData.append("company_name", company.company_name);
    formData.append("mobile_number", company.mobile_number);
    formData.append("email", company.email);
    formData.append("address", company.address);
    formData.append("contractStartDate", company.contractStartDate);
    formData.append("contractEndDate", company.contractEndDate);

    formData.append(
      "location",
      JSON.stringify({
        latitude: Number(company.latitude),
        longitude: Number(company.longitude),
      })
    );

    formData.append(
      "shiftTiming",
      JSON.stringify({
        start: company.shiftStart,
        end: company.shiftEnd,
      })
    );

    formData.append("area", JSON.stringify(areas));

    if (propertyImage) {
      formData.append("property_images", propertyImage);
    }

    try {
      await createCompany(formData);
      alert("Company Created Successfully");
      navigate("/companies");
    } catch (err) {
      console.error(err);
      alert("Failed to create company");
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Create Company</h1>

      <form className="company-form" onSubmit={handleSubmit}>
        <input
          placeholder="Company Name"
          required
          onChange={(e) =>
            setCompany({ ...company, company_name: e.target.value })
          }
        />

        <input
          placeholder="Mobile Number"
          required
          onChange={(e) =>
            setCompany({ ...company, mobile_number: e.target.value })
          }
        />

        <input
          placeholder="Email"
          required
          onChange={(e) =>
            setCompany({ ...company, email: e.target.value })
          }
        />

        <input
          placeholder="Address"
          required
          onChange={(e) =>
            setCompany({ ...company, address: e.target.value })
          }
        />

        <div className="grid-2">
          <input
            type="date"
            onChange={(e) =>
              setCompany({ ...company, contractStartDate: e.target.value })
            }
          />
          <input
            type="date"
            onChange={(e) =>
              setCompany({ ...company, contractEndDate: e.target.value })
            }
          />
        </div>

        <div className="grid-2">
          <input
            placeholder="Latitude"
            required
            onChange={(e) =>
              setCompany({ ...company, latitude: e.target.value })
            }
          />
          <input
            placeholder="Longitude"
            required
            onChange={(e) =>
              setCompany({ ...company, longitude: e.target.value })
            }
          />
        </div>

        <div className="grid-2">
          <input
            placeholder="Shift Start (09:00)"
            required
            onChange={(e) =>
              setCompany({ ...company, shiftStart: e.target.value })
            }
          />
          <input
            placeholder="Shift End (18:00)"
            required
            onChange={(e) =>
              setCompany({ ...company, shiftEnd: e.target.value })
            }
          />
        </div>

        <input type="file" onChange={(e) => setPropertyImage(e.target.files[0])} />

        <AreaSection areas={areas} setAreas={setAreas} />

        <button type="submit" className="btn-primary">
          Create Company
        </button>
      </form>
    </div>
  );
};

export default CreateCompany;
