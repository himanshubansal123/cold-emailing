import { useState, useRef, useEffect } from "react";
import { UploadCloud, FileText, Download } from "lucide-react";
import toast from "react-hot-toast";
import { api } from "../api/axios";

export default function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [resumeName, setResumeName] = useState(null);

  const fileInputRef = useRef(null);

  // Load resume info (for download)
  


  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select a resume file");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);

      await api.post("/upload/attachments", formData);

      toast.success("Resume uploaded successfully");

      setFile(null);
      fileInputRef.current.value = "";

      // Refresh resume info
      
    } catch (err) {
      toast.error(err.response?.data || "Resume upload failed");
    } finally {
      setLoading(false);
    }
  };

  const downloadResume = async () => {
  try {
    const response = await api.get("/upload/resume/download", {
      responseType: "blob",
    });

    // 🔥 Extract filename from headers
    const contentDisposition = response.headers["content-disposition"];
    let fileName = "Resume.pdf";

    if (contentDisposition) {
      const match = contentDisposition.match(/filename="?(.+)"?/);
      if (match?.[1]) {
        fileName = match[1];
      }
    }

    // 🔥 Preserve MIME type
    const blob = new Blob([response.data], {
      type: response.headers["content-type"],
    });

    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();

    a.remove();
    window.URL.revokeObjectURL(url);
  } catch (err) {
    console.error(err);
    toast.error("Failed to download resume");
  }
};


  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-6 max-w-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <FileText className="text-indigo-600" />
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            Upload Resume
          </h3>
        </div>

        {/* Download Button – Always Visible */}
        <button
          onClick={downloadResume}
          disabled={downloading}
          className="flex items-center gap-2 text-sm px-3 py-2 rounded
                     border border-gray-300 dark:border-gray-600
                     hover:bg-gray-100 dark:hover:bg-gray-700 transition
                     disabled:opacity-50"
        >
          <Download size={16} />
          {downloading ? "Downloading..." : "Download"}
        </button>
      </div>

      <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 
                      rounded-lg p-6 text-center">
        <UploadCloud className="mx-auto text-gray-400 mb-3" size={32} />
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          Upload PDF / DOC / DOCX
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
          className="block mx-auto text-sm"
        />
      </div>

      <button
        onClick={handleUpload}
        disabled={loading}
        className="mt-4 w-full bg-indigo-600 text-white py-2 rounded 
                   hover:bg-indigo-700 transition disabled:opacity-50"
      >
        {loading ? "Uploading..." : "Upload Resume"}
      </button>

      {/* Current Resume Info */}
      {resumeName && (
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 text-center">
          Current resume: <span className="font-medium">{resumeName}</span>
        </p>
      )}
    </div>
  );
}
