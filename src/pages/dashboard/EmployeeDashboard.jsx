import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { getEmployeeById } from '../../services/employeeService';
import useLiveData from '../../hooks/useLiveData';
import { StatCard, InfoCard, LiveIndicator, StatusBadge } from '../../components/dashboard/DashboardComponents';
import './DashboardDetail.css';

const EmployeeDashboard = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Helper function for images
    const getImageUrl = (imagePath) => {
        if (!imagePath) return "";

        if ((imagePath.startsWith("http://") || imagePath.startsWith("https://")) && !imagePath.includes("localhost:")) {
            return imagePath;
        }

        const baseUrl = (import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api")
            .replace(/\/api$/, "");

        let cleanPath = imagePath;
        if (imagePath.includes("localhost:")) {
            const parts = imagePath.split("uploads/");
            if (parts.length > 1) cleanPath = "uploads/" + parts[1];
        }

        if (cleanPath.startsWith("/")) cleanPath = cleanPath.substring(1);
        return `${baseUrl}/${cleanPath}`;
    };

    // Fetch basic employee info
    const { data: employee, loading: empLoading } = useLiveData(
        () => getEmployeeById(id),
        60000
    );

    // Fetch live jobs data
    const { data: activeRes, loading: jobsLoading, isUpdating } = useLiveData(
        () => api.get(`/app/customer/active/${id}`),
        10000
    );

    // Fetch completed jobs for today
    const { data: completedRes } = useLiveData(
        () => api.get(`/app/customer/completed/${id}`),
        30000
    );

    const activeJobs = activeRes?.data?.data || [];
    const completedJobs = completedRes?.data?.data || [];

    const stats = useMemo(() => {
        const processing = activeJobs.filter(j => j.isProcessing || j.status === 'processing').length;
        const completedCount = completedJobs.length;
        return {
            totalAssigned: activeJobs.length + completedCount,
            processing,
            completedToday: completedCount
        };
    }, [activeJobs, completedJobs]);

    const currentJob = useMemo(() => {
        return activeJobs.find(j => j.isProcessing || j.status === 'processing');
    }, [activeJobs]);

    if (empLoading || jobsLoading) return <div className="dashboard-detail-container"><p>Loading Dashboard...</p></div>;

    return (
        <div className="dashboard-detail-container">
            <div className="dashboard-header">
                <div className="dashboard-title-section">
                    <button className="btn-secondary" onClick={() => navigate('/employees')} style={{ marginBottom: '10px' }}>
                        Back
                    </button>
                    <h1>Employee Dashboard</h1>
                </div>
                <LiveIndicator isUpdating={isUpdating} />
            </div>

            <div className="stats-row">
                <StatCard label="Assigned Jobs Today" value={stats.totalAssigned} color="#2563eb" />
                <StatCard label="In Progress" value={stats.processing} color="#f59e0b" />
                <StatCard label="Completed Today" value={stats.completedToday} color="#16a34a" />
                <StatCard label="Role" value={employee?.role || 'Employee'} color="#8b5cf6" />
            </div>

            <div className="dashboard-grid-2" style={{ gridTemplateColumns: '1fr' }}>
                <div className="left-col">
                    <div className="info-card" style={{ marginBottom: '24px' }}>
                        <div className="profile-section">
                            <img
                                src={getImageUrl(employee?.profileimages)}
                                className="profile-img"
                                alt="Profile"
                                onError={(e) => {
                                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(employee?.name || 'User')}&background=3b82f6&color=fff`;
                                }}
                            />
                            <div className="profile-info">
                                <h3>{employee?.name || 'N/A'}</h3>
                                <p>{employee?.role || 'Staff member'}</p>
                            </div>
                        </div>
                        <InfoCard
                            title="Employee Info"
                            items={[
                                { label: 'Email', value: employee?.email || 'N/A' },
                                { label: 'Mobile', value: employee?.mobileNumber || 'N/A' },
                                { label: 'Gender', value: employee?.gender || 'N/A' },
                                { label: 'Joining Date', value: employee?.joiningDate ? employee.joiningDate.slice(0, 10) : 'N/A' },
                                { label: 'Talents', value: employee?.specialTalents?.join(', ') || 'None' },
                            ]}
                        />
                    </div>

                    {currentJob && (
                        <div className="info-card" style={{ border: '2px solid #f59e0b', background: '#fffbeb' }}>
                            <h3 className="info-title" style={{ color: '#854d0e' }}>🔥 Currently Running</h3>
                            <div className="info-grid">
                                <div className="info-item">
                                    <span className="info-label">Company</span>
                                    <span className="info-value">{currentJob.companyName || currentJob.company?.company_name}</span>
                                </div>
                                <div className="info-item">
                                    <span className="info-label">Area / Object</span>
                                    <span className="info-value">{currentJob.areaName} - {currentJob.objectName}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EmployeeDashboard;
