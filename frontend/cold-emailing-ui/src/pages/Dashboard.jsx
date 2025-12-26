import { useEffect, useState } from "react";
import {api} from "../api/axios";
import StatCard from "../components/StatCard";
import EmailTable from "../components/EmailTable";


export default function Dashboard() {
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    loadEmails();
  }, []);

  const loadEmails = async () => {
    const res = await api.get("/email/list");
    setEmails(res.data);
  };

  const total = emails.length;
  const pending = emails.filter(e => e.status === "Pending").length;
  const sent = emails.filter(e => e.status === "Sent").length;
  const failed = emails.filter(e => e.status === "Failed").length;

  return (
    <>

      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">

        <StatCard title="Total Emails" value={total} color="#4f46e5" />
        <StatCard title="Pending" value={pending} color="#f59e0b" />
        <StatCard title="Sent" value={sent} color="#16a34a" />
        <StatCard title="Failed" value={failed} color="#dc2626" />
      </div>

      {/* Email Table */}
      
      <EmailTable />
    </>
  );
}
