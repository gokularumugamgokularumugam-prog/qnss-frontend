import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

import api from "../../services/api";
import useLiveData from "../../hooks/useLiveData";
import { StatCard, LiveIndicator } from "../../components/dashboard/DashboardComponents";
import "./Dashboard.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const fetchAllStats = async () => {
    const [empRes, compRes, completedAllRes] = await Promise.all([
      api.get("/employee"),
      api.get("/customer"),
      api.get("/completedalljobs"),
    ]);

    const employees = empRes.data?.employees || empRes.data?.data || [];
    const companies = compRes.data?.companies || compRes.data?.data || [];
    const completedAll = completedAllRes.data || [];

    let totalObjects = 0;
    companies.forEach(c => {
      c.area?.forEach(a => {
        totalObjects += a.objects?.length || 0;
      });
    });

    return {
      employees: employees.length,
      companies: companies.length,
      totalObjects: totalObjects,
      completedJobs: completedAll.length,
    };
  };

  const { data: stats, loading, isUpdating } = useLiveData(fetchAllStats, 15000);

  const chartData = useMemo(() => ({
    labels: ["Employees", "Companies", "Service Objects", "Completed Jobs"],
    datasets: [
      {
        label: "System Overview",
        data: stats ? [
          stats.employees,
          stats.companies,
          stats.totalObjects,
          stats.completedJobs,
        ] : [0, 0, 0, 0],
        backgroundColor: [
          "#3b82f6", // Blue
          "#10b981", // Emerald
          "#f59e0b", // Amber
          "#ef4444", // Red
        ],
        borderRadius: 12,
        barThickness: 40,
      },
    ],
  }), [stats]);

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1e293b',
        padding: 12,
        titleFont: { size: 14 },
        bodyFont: { size: 13 },
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: '#f1f5f9' },
        ticks: { color: '#64748b' }
      },
      x: {
        grid: { display: false },
        ticks: { color: '#64748b' }
      }
    }
  };

  if (loading) return <div className="dashboard-container"><p>Gathering System Data...</p></div>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="dashboard-title-section">
          <h1 className="page-title">System Overview</h1>
          <p className="subtitle">Real-time statistics across all branches</p>
        </div>
        <LiveIndicator isUpdating={isUpdating} />
      </div>

      <div className="dashboard-grid">
        <StatCard label="Total Employees" value={stats?.employees} color="#3b82f6" />
        <StatCard label="Active Companies" value={stats?.companies} color="#10b981" />
        <StatCard label="Service Objects" value={stats?.totalObjects} color="#f59e0b" />
        <StatCard label="Total Completed" value={stats?.completedJobs} color="#ef4444" />
      </div>

      <div className="dashboard-content-grid">
        <div className="chart-card main-chart">
          <div className="chart-header">
            <h3 className="chart-title">System Statistics</h3>
            <span className="chart-subtitle">Distribution of resources and tasks</span>
          </div>
          <div className="chart-wrapper">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="summary-card">
          <h3 className="chart-title">Quick Actions</h3>
          <div className="actions-list">
            <button className="action-item" onClick={() => window.location.href = '/employees'}>
              <span>Manage Employees</span>
              <small>Add or update staff</small>
            </button>
            <button className="action-item" onClick={() => window.location.href = '/companies'}>
              <span>Manage Companies</span>
              <small>View contracts and sites</small>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
