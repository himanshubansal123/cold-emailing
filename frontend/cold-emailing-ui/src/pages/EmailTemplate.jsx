import { useEffect, useState } from "react";
import { api } from "../api/axios";
import toast from "react-hot-toast";

export default function EmailTemplates() {
  const [templates, setTemplates] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    templateName: "",
    subject: "",
    body: ""
  });

  // Load templates
  const loadTemplates = async () => {
    try {
      const res = await api.get("/templates/Get");
      setTemplates(res.data);
    } catch {
      toast.error("Failed to load templates");
    }
  };

  useEffect(() => {
    loadTemplates();
  }, []);

  // Save or Update template
  const saveTemplate = async () => {
    if (!form.templateName || !form.subject || !form.body) {
      toast.error("All fields are required");
      return;
    }

    try {
      if (editingId) {
        await api.put(`/templates/Update/${editingId}`, form);
        toast.success("Template updated successfully");
      } else {
        await api.post("/templates/Add", form);
        toast.success("Template created successfully");
      }

      resetForm();
      loadTemplates();
    } catch {
      toast.error("Operation failed");
    }
  };

  // Edit template
  const editTemplate = (template) => {
    setEditingId(template.id);
    setForm({
      templateName: template.templateName,
      subject: template.subject,
      body: template.body
    });
  };

  // Delete template (soft delete)
  const deleteTemplate = async (id) => {
    if (!window.confirm("Are you sure you want to delete this template?")) return;

    try {
      await api.delete(`/templates/Delete/${id}`);
      toast.success("Template deleted");
      loadTemplates();
    } catch {
      toast.error("Delete failed");
    }
  };

  // Reset form
  const resetForm = () => {
    setEditingId(null);
    setForm({ templateName: "", subject: "", body: "" });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Create / Update Template */}
      <div className="bg-gray dark:bg-gray-900 p-6 rounded shadow">
        <h3 className="text-lg font-semibold mb-4">
          {editingId ? "Edit Email Template" : "Create Email Template"}
        </h3>

        <input
          placeholder="Template Name"
          className="w-full mb-3 p-2 border rounded"
          value={form.templateName}
          onChange={e => setForm({ ...form, templateName: e.target.value })}
        />

        <input
          placeholder="Subject"
          className="w-full mb-3 p-2 border rounded"
          value={form.subject}
          onChange={e => setForm({ ...form, subject: e.target.value })}
        />

        <textarea
          placeholder="Email Body (use {Name}, {Company})"
          rows="6"
          className="w-full mb-3 p-2 border rounded"
          value={form.body}
          onChange={e => setForm({ ...form, body: e.target.value })}
        />

        <div className="flex gap-2">
          <button
            onClick={saveTemplate}
            className="bg-indigo-600 text-gray px-4 py-2 rounded hover:bg-indigo-700"
          >
            {editingId ? "Update Template" : "Save Template"}
          </button>

          {editingId && (
            <button
              onClick={resetForm}
              className="border px-4 py-2 rounded hover:bg-gray-100"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {/* Template List */}
      <div className="bg-gray dark:bg-gray-900 p-6 rounded shadow">
        <h3 className="text-lg font-semibold mb-4">Saved Templates</h3>

        <ul className="space-y-3">
          {templates.length === 0 && (
            <li className="text-sm text-gray-500">No templates found</li>
          )}

          {templates.map(t => (
            <li
              key={t.id}
              className="border p-3 rounded flex justify-between items-start hover:bg-gray-50 dark:hover:bg-gray-800 transition"
            >
              <div>
                <strong className="block">{t.templateName}</strong>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {t.subject}
                </p>
              </div>

              <div className="flex gap-3 text-sm">
                <button
                  onClick={() => editTemplate(t)}
                  className="text-blue-600 hover:underline"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTemplate(t.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
