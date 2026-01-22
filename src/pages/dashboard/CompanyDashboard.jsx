import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCompanyById } from '../../services/companyService';
import useLiveData from '../../hooks/useLiveData';
import { StatCard, InfoCard, LiveIndicator, StatusBadge } from '../../components/dashboard/DashboardComponents';
import './DashboardDetail.css';

const CompanyDashboard = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data: company, loading, error, isUpdating } = useLiveData(
        () => getCompanyById(id),
        15000
    );

    const stats = useMemo(() => {
        if (!company) return { total: 0, active: 0, processing: 0, completed: 0 };

        let total = 0;
        let processing = 0;

        company.area?.forEach(area => {
            area.objects?.forEach(obj => {
                total++;
                // The backend doesn't explicitly flag processing here, but we can look for objects
                // However, the 'active' API is better for live state.
                // For now, we'll use what we have in getCompanyById
            });
        });

        return { total, active: 0, processing: 0, completed: 0 };
    }, [company]);

    if (loading) return <div className="dashboard-detail-container"><p>Loading Dashboard...</p></div>;
    if (error) return <div className="dashboard-detail-container"><h3>Error: {error}</h3></div>;

    return (
        <div className="dashboard-detail-container">
            <div className="dashboard-header">
                <div className="dashboard-title-section">
                    <button className="btn-secondary" onClick={() => navigate('/companies')} style={{ marginBottom: '10px' }}>
                        Back
                    </button>
                    <h1>{company.company_name} Dashboard</h1>
                </div>
                <LiveIndicator isUpdating={isUpdating} />
            </div>

            <div className="stats-row">
                <StatCard label="Total Assigned Objects" value={stats.total} color="#2563eb" />
                <StatCard label="Contract Status" value={company.isContractExpired ? 'Expired' : 'Active'} color={company.isContractExpired ? '#ef4444' : '#16a34a'} />
                <StatCard label="Areas" value={company.area?.length || 0} color="#f59e0b" />
                <StatCard label="Mobile" value={company.mobile_number} color="#8b5cf6" />
            </div>

            <div className="dashboard-grid-2">
                <div className="left-col">
                    <InfoCard
                        title="Company Details"
                        items={[
                            { label: 'Address', value: company.address },
                            { label: 'Email', value: company.email },
                            { label: 'Shift Timing', value: `${company.shiftTiming?.start} - ${company.shiftTiming?.end}` },
                            { label: 'Contract Start', value: company.contractStartDate?.slice(0, 10) },
                            { label: 'Contract End', value: company.contractEndDate?.slice(0, 10) },
                            { label: 'Latitude', value: company.location?.latitude },
                            { label: 'Longitude', value: company.location?.longitude },
                        ]}
                    />
                </div>

                <div className="right-col">
                    <div className="card-table-section">
                        <div className="section-header">
                            <h3 className="section-title">Object Assignments</h3>
                        </div>
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Area</th>
                                    <th>Object</th>
                                    <th>Employee</th>
                                    <th>Frequency</th>
                                </tr>
                            </thead>
                            <tbody>
                                {company.area?.map(area => (
                                    area.objects?.map(obj => (
                                        <tr key={obj._id}>
                                            <td>{area.areaName}</td>
                                            <td>{obj.objectName}</td>
                                            <td>{obj.employee?.name || 'Unassigned'}</td>
                                            <td>{obj.frequency?.frequency_type || 'N/A'}</td>
                                        </tr>
                                    ))
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CompanyDashboard;
