import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/auth/Login";
import Dashboard from "../pages/dashboard/Dashboard";
import Employees from "../pages/employees/Employees";
import CreateEmployee from "../pages/employees/CreateEmployee";
import EditEmployee from "../pages/employees/EditEmployee";
import Companies from "../pages/companies/Companies";
import CreateCompany from "../pages/companies/CreateCompany";
import EditCompany from "../pages/companies/EditCompany";
import CompanyDashboard from "../pages/dashboard/CompanyDashboard";
import EmployeeDashboard from "../pages/dashboard/EmployeeDashboard";
import ToggleTabs from "../pages/jobs/ToggleTabs";
import ParamsManager from "../pages/params/ParamsManager";

import MainLayout from "../components/layout/MainLayout";
import ProtectedRoute from "../components/common/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="dashboard/company/:id" element={<CompanyDashboard />} />
        <Route path="dashboard/employee/:id" element={<EmployeeDashboard />} />
        <Route path="employees" element={<Employees />} />
        <Route path="employees/create" element={<CreateEmployee />} />
        <Route path="employees/edit/:id" element={<EditEmployee />} />
        <Route path="companies" element={<Companies />} />
        <Route path="companies/create" element={<CreateCompany />} />
        <Route path="companies/edit/:id" element={<EditCompany />} />
        <Route path="jobs" element={<ToggleTabs />} />
        <Route path="jobs/active" element={<ToggleTabs />} />
        <Route path="jobs/completed" element={<ToggleTabs />} />

        {/* ✅ PARAMS MANAGER */}
        <Route path="params" element={<ParamsManager />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
