import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./layout/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PrivateRoute from "./auth/PrivateRoute";
import Dashboard from "./pages/Dashboard";
import UploadExcel from "./pages/UploadExcel";
import UploadResume from "./pages/UploadResume";
import SendEmails from "./pages/SendEmails";
import EmailTemplates from "./pages/EmailTemplate";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload-excel" element={<UploadExcel />} />
          <Route path="/upload-resume" element={<UploadResume />} />
          <Route path="/send-emails" element={<SendEmails />} />
          <Route path="/templates" element={<EmailTemplates />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
