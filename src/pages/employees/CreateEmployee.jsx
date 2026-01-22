import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEmployee } from "../../services/employeeService";
import "./Employee.css";

const CreateEmployee = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    mobileNumber: "",
    email: "",
    address: "",
    role: "",
    gender: "",
    joiningDate: "",
    specialTalents: [],
  });

  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTalents = (e) => {
    const values = Array.from(e.target.selectedOptions, (o) => o.value);
    setForm({ ...form, specialTalents: values });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      if (key === "specialTalents") {
        form.specialTalents.forEach((t) =>
          formData.append("specialTalents", t)
        );
      } else {
        formData.append(key, form[key]);
      }
    });

    formData.append("profileimages", profileImage);

    try {
      await createEmployee(formData);

      // ✅ SUCCESS → redirect to employees page
      navigate("/employees");
    } catch (err) {
      alert("Failed to create employee");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Create Employee</h1>

      <form className="employee-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input
          name="mobileNumber"
          placeholder="Mobile Number"
          onChange={handleChange}
          required
        />
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="address" placeholder="Address" onChange={handleChange} required />
        <input name="role" placeholder="Role" onChange={handleChange} required />
        <input name="gender" placeholder="Gender" onChange={handleChange} required />
        <input name="joiningDate" type="date" onChange={handleChange} required />

        <select multiple onChange={handleTalents}>
          <option value="Cleaning">Cleaning</option>
          <option value="Electrical">Electrical</option>
          <option value="Plumbing">Plumbing</option>
          <option value="Security">Security</option>
        </select>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setProfileImage(e.target.files[0])}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Employee"}
        </button>
      </form>
    </div>
  );
};

export default CreateEmployee;

