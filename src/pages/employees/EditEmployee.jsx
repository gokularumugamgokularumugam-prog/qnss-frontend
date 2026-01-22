import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEmployeeById, updateEmployee } from "../../services/employeeService";
import "./Employee.css";

const EditEmployee = () => {
    const navigate = useNavigate();
    const { id } = useParams();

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

    const [currentImage, setCurrentImage] = useState("");
    const [profileImage, setProfileImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const data = await getEmployeeById(id);
                if (data) {
                    setForm({
                        name: data.name || "",
                        mobileNumber: data.mobileNumber || "",
                        email: data.email || "",
                        address: data.address || "",
                        role: data.role || "",
                        gender: data.gender || "",
                        joiningDate: data.joiningDate ? data.joiningDate.slice(0, 10) : "",
                        specialTalents: data.specialTalents || [],
                    });
                    setCurrentImage(data.profileimages || "");
                }
            } catch (err) {
                alert("Failed to load employee data");
            } finally {
                setLoading(false);
            }
        };
        fetchEmployee();
    }, [id]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleTalents = (e) => {
        const values = Array.from(e.target.selectedOptions, (o) => o.value);
        setForm({ ...form, specialTalents: values });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUpdating(true);

        const formData = new FormData();
        Object.keys(form).forEach((key) => {
            if (key === "specialTalents") {
                form.specialTalents.forEach((t) => formData.append("specialTalents", t));
            } else {
                formData.append(key, form[key]);
            }
        });

        if (profileImage) {
            formData.append("image", profileImage);
        }

        try {
            await updateEmployee(id, formData);
            alert("Employee updated successfully");
            navigate("/employees");
        } catch (err) {
            alert("Failed to update employee");
        } finally {
            setUpdating(false);
        }
    };

    if (loading) return <div className="container"><p>Loading employee data...</p></div>;

    return (
        <div className="container">
            <h1 className="page-title">Edit Employee</h1>

            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <div className="form-section">
                        <h3 className="form-section-title">Personal Information</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Mobile Number</label>
                                <input className="form-control" name="mobileNumber" value={form.mobileNumber} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input className="form-control" name="email" value={form.email} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Gender</label>
                                <select className="form-control" name="gender" value={form.gender} onChange={handleChange} required>
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3 className="form-section-title">Role & Talents</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Job Role</label>
                                <input className="form-control" name="role" value={form.role} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>Joining Date</label>
                                <input className="form-control" name="joiningDate" value={form.joiningDate} type="date" onChange={handleChange} required />
                            </div>
                            <div className="form-group" style={{ gridColumn: 'span 2' }}>
                                <label>Special Talents (Hold Ctrl to select multiple)</label>
                                <select className="form-control" multiple value={form.specialTalents} onChange={handleTalents} style={{ height: '100px' }}>
                                    <option value="Cleaning">Cleaning</option>
                                    <option value="Electrical">Electrical</option>
                                    <option value="Plumbing">Plumbing</option>
                                    <option value="Security">Security</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3 className="form-section-title">Profile Image</h3>
                        <div className="image-preview-container">
                            {currentImage && (
                                <div className="form-group">
                                    <label>Current Image</label>
                                    <img src={`http://localhost:3000${currentImage}`} className="current-img" alt="Current" />
                                </div>
                            )}
                            <div className="form-group">
                                <label>{currentImage ? 'Update Image' : 'Upload Image'}</label>
                                <input
                                    type="file"
                                    className="form-control"
                                    accept="image/*"
                                    onChange={(e) => setProfileImage(e.target.files[0])}
                                />
                                <p className="subtitle" style={{ fontSize: '11px' }}>Leave empty to keep current image</p>
                            </div>
                        </div>
                    </div>

                    <div className="btn-row">
                        <button type="submit" className="btn-primary" disabled={updating}>
                            {updating ? "Updating..." : "Update Employee"}
                        </button>
                        <button type="button" className="btn-secondary" onClick={() => navigate("/employees")}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditEmployee;
