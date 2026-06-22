import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginForm from "./components/LoginForm";
import ForgotPassword from "./components/ForgotPassword";
import OtpVerification from "./components/OtpVerification";
import ResetPassword from "./components/ResetPassword";
import PasswordUpdated from "./components/PasswordUpdated";

// NEW PAGE
import RegisterAsset from "./pages/RegisterAsset";
import AssetIdentification from "./pages/AssetIdentification";
import LinkAsset from "./pages/LinkAsset";
import AssetSuccess from "./pages/AssetSuccess";
import Compliance from "./pages/Compliance";
import AssetTracking from "./pages/AssetTracking";
import ComplianceReview from "./pages/ComplianceReview";
import Documents from "./pages/Documents";
import AiDataExtraction from "./pages/AiDataExtraction";
import DecisionScreen from "./pages/DecisionScreen";
import HumanReview from "./pages/HumanReview";
import WorkflowRouting from "./pages/WorkflowRouting";
import RiskAssessment from "./pages/RiskAssessment";
import AuditLog from "./pages/AuditLog";
import RegulatoryReports from "./pages/RegulatoryReports";
import DecisionScreenRed from "./pages/DecisionScreenRed";
import AdminLogin from "./pages/AdminLogin";
import AdminOtp from "./pages/AdminOtp";
import UserManagement from "./pages/UserManagement";
import RolePermissions from "./pages/RolePermissions";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";  


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="/otp" element={<OtpVerification />} />
        <Route path="/reset" element={<ResetPassword />} />
        <Route path="/success" element={<PasswordUpdated />} />

        {/* NEW SCREEN */}
        <Route path="/register-asset" element={<RegisterAsset />} />
        <Route path="/asset-identification" element={<AssetIdentification />} />
        <Route path="/link-asset" element={<LinkAsset />} />
        <Route path="/asset-success" element={<AssetSuccess />} />
        <Route path="/compliance" element={<Compliance />} />
        <Route path="/asset-tracking" element={<AssetTracking />} />
        <Route path="/compliance-review" element={<ComplianceReview />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/ai-extraction" element={<AiDataExtraction />} />
        <Route path="/decision" element={<DecisionScreen />} />
        <Route path="/hitl-review" element={<HumanReview />} />
        <Route path="/workflows" element={<WorkflowRouting />} />
        <Route path="/risk-assessment" element={<RiskAssessment />} />
        <Route path="/reports" element={<AuditLog />} />
        <Route path="/reports/regulatory" element={<RegulatoryReports />} />
        <Route path="/decision-red" element={<DecisionScreenRed />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-otp" element={<AdminOtp />} />
        <Route path="/user-management" element={<UserManagement />} />
        <Route path="/roles" element={<RolePermissions />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
