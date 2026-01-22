import React from 'react';

export const StatCard = ({ label, value, color = '#2563eb', icon }) => (
    <div className="stat-card" style={{ borderLeft: `4px solid ${color}` }}>
        <div className="stat-info">
            <p className="stat-label">{label}</p>
            <h2 className="stat-value">{value}</h2>
        </div>
        {icon && <div className="stat-icon">{icon}</div>}
    </div>
);

export const InfoCard = ({ title, items }) => (
    <div className="info-card">
        <h3 className="info-title">{title}</h3>
        <div className="info-grid">
            {items.map((item, index) => (
                <div key={index} className="info-item">
                    <span className="info-label">{item.label}:</span>
                    <span className="info-value">{item.value || 'N/A'}</span>
                </div>
            ))}
        </div>
    </div>
);

export const LiveIndicator = ({ isUpdating }) => (
    <div className="live-container">
        <span className={`live-dot ${isUpdating ? 'pulsing' : ''}`}></span>
        <span className="live-text">{isUpdating ? 'Updating...' : 'Live'}</span>
    </div>
);

export const StatusBadge = ({ status }) => {
    const colors = {
        processing: { bg: '#dcfce7', text: '#166534', label: 'In-Progress' },
        pending: { bg: '#fef9c3', text: '#854d0e', label: 'Pending' },
        completed: { bg: '#dbeafe', text: '#1e40af', label: 'Completed' },
        missed: { bg: '#fee2e2', text: '#991b1b', label: 'Missed' },
    };

    const style = colors[status?.toLowerCase()] || colors.pending;

    return (
        <span className="status-badge" style={{ backgroundColor: style.bg, color: style.text }}>
            {style.label}
        </span>
    );
};
