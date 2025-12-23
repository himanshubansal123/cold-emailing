import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from 'react'
import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import UploadExcel from "./pages/UploadExcel";
import UploadResume from "./pages/UploadResume";
import SendEmails from "./pages/SendEmails";
import EmailTemplates from "./pages/EmailTemplate";
import './App.css'

function App() {
  return (
  <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload-excel" element={<UploadExcel />} />
          <Route path="/upload-resume" element={<UploadResume />} />
          <Route path="/send-emails" element={<SendEmails />} />
          <Route path="/templates" element={<EmailTemplates />} />
        </Route>
      </Routes>
    </BrowserRouter>
    )
}

export default App
