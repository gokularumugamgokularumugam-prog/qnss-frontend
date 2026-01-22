import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCompanyById, updateCompany } from "../../services/companyService";
import AreaSection from "./AreaSection";
import "./Company.css";

const EditCompany = () => {
    const navigate = useNavigate();
    const { id } = useParams();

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

    const [currentImage, setCurrentImage] = useState("");
    const [areas, setAreas] = useState([]);
    const [propertyImage, setPropertyImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const data = await getCompanyById(id);
                if (data) {
                    setCompany({
                        company_name: data.company_name || "",
                        mobile_number: data.mobile_number || "",
                        email: data.email || "",
                        address: data.address || "",
                        contractStartDate: data.contractStartDate ? data.contractStartDate.slice(0, 10) : "",
                        contractEndDate: data.contractEndDate ? data.contractEndDate.slice(0, 10) : "",
                        latitude: data.location?.latitude || "",
                        longitude: data.location?.longitude || "",
                        shiftStart: data.shiftTiming?.start || "",
                        shiftEnd: data.shiftTiming?.end || "",
                    });
                    setAreas(data.area || []);
                    setCurrentImage(data.property_images || "");
                }
            } catch (err) {
                alert("Failed to load company data");
            } finally {
                setLoading(false);
            }
        };
        fetchCompany();
    }, [id]);

    const handleChange = (field, value) => {
        setCompany({ ...company, [field]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setUpdating(true);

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
            await updateCompany(id, formData);
            alert("Company Updated Successfully");
            navigate("/companies");
        } catch (err) {
            alert("Failed to update company");
        } finally {
            setUpdating(false);
        }
    };

    if (loading) return <div className="container"><p>Loading company data...</p></div>;

    return (
        <div className="container">
            <h1 className="page-title">Edit Company</h1>

            <div className="form-container">
                <form onSubmit={handleSubmit}>
                    <div className="form-section">
                        <h3 className="form-section-title">General Information</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Company Name</label>
                                <input className="form-control" value={company.company_name} required onChange={(e) => handleChange("company_name", e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>Mobile Number</label>
                                <input className="form-control" value={company.mobile_number} required onChange={(e) => handleChange("mobile_number", e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <input className="form-control" value={company.email} required onChange={(e) => handleChange("email", e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>Physical Address</label>
                                <input className="form-control" value={company.address} required onChange={(e) => handleChange("address", e.target.value)} />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3 className="form-section-title">Contract Dates</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Contract Start</label>
                                <input className="form-control" type="date" value={company.contractStartDate} onChange={(e) => handleChange("contractStartDate", e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>Contract End</label>
                                <input className="form-control" type="date" value={company.contractEndDate} onChange={(e) => handleChange("contractEndDate", e.target.value)} />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3 className="form-section-title">Location & Schedule</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>Latitude</label>
                                <input className="form-control" value={company.latitude} required onChange={(e) => handleChange("latitude", e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>Longitude</label>
                                <input className="form-control" value={company.longitude} required onChange={(e) => handleChange("longitude", e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>Shift Start</label>
                                <input className="form-control" placeholder="09:00" value={company.shiftStart} required onChange={(e) => handleChange("shiftStart", e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>Shift End</label>
                                <input className="form-control" placeholder="18:00" value={company.shiftEnd} required onChange={(e) => handleChange("shiftEnd", e.target.value)} />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3 className="form-section-title">Property Image</h3>
                        <div className="image-preview-container" style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                            {currentImage && (
                                <div className="form-group">
                                    <label>Current Property Image</label>
                                    <img src={`http://localhost:3000${currentImage}`} className="current-img" alt="Property" />
                                </div>
                            )}
                            <div className="form-group">
                                <label>{currentImage ? 'Update Image' : 'Upload Image'}</label>
                                <input type="file" className="form-control" onChange={(e) => setPropertyImage(e.target.files[0])} />
                                <p style={{ fontSize: '11px', color: '#64748b' }}>Leave empty to keep current image</p>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <AreaSection areas={areas} setAreas={setAreas} />
                    </div>

                    <div className="btn-row" style={{ display: 'flex', gap: '12px', marginTop: '32px' }}>
                        <button type="submit" className="btn-primary" disabled={updating}>
                            {updating ? "Updating..." : "Update Company"}
                        </button>
                        <button type="button" className="btn-secondary" onClick={() => navigate("/companies")}>
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditCompany;
