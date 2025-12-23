import { useState, useRef } from "react";
import { UploadCloud, FileSpreadsheet } from "lucide-react";
import toast from "react-hot-toast";
import { api } from "../api/axios";

export default function ExcelUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select an Excel file (.xlsx)");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const res = await api.post("/upload/excel", formData);

      toast.success(
        `Uploaded ${res.data.inserted} emails (Skipped ${res.data.skipped})`
      );

      // ✅ Clear file state & input
      setFile(null);
      fileInputRef.current.value = "";
    } catch (err) {
      toast.error(err.response?.data || "Excel upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-yellow dark:bg-gray-900 rounded-lg shadow p-6 max-w-xl">
      <div className="flex items-center gap-3 mb-4">
        <FileSpreadsheet className="text-green-600" />
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
          Upload HR Emails (Excel)
        </h3>
      </div>

      <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 
                      rounded-lg p-6 text-center">
        <UploadCloud className="mx-auto text-gray-400 mb-3" size={32} />
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          Upload an Excel file (.xlsx)
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx"
          onChange={(e) => setFile(e.target.files[0])}
          className="block mx-auto text-sm"
        />
      </div>

      <button
        onClick={handleUpload}
        disabled={loading}
        className="mt-4 w-full bg-indigo-600 text-gray py-2 rounded 
                   hover:bg-indigo-700 transition disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload Excel"}
      </button>
    </div>
  );
}
