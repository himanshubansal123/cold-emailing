import { X } from "lucide-react";

export default function EmailPreviewModal({ preview, onClose }) {
  if (!preview) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-40 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="bg-white dark:bg-gray-900 rounded-lg shadow-xl
                     w-full max-w-2xl h-[70vh]
                     flex flex-col"
        >
          {/* Header */}
          <div className="flex justify-between items-center px-6 py-4 border-b dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              Email Preview
            </h3>

            <button
              onClick={onClose}
              className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <X size={18} />
            </button>
          </div>

          {/* Content (Scrollable) */}
          <div className="px-6 py-4 overflow-y-auto flex-1 text-sm">
            <div className="mb-3 text-gray-500">
              <strong>To:</strong> {preview.sampleEmail}
            </div>

            <div className="mb-4">
              <div className="text-xs font-semibold text-gray-500 mb-1">
                SUBJECT
              </div>
              <div className="border rounded p-2 bg-gray-50 dark:bg-gray-800">
                {preview.subject}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-gray-500 mb-1">
                BODY
              </div>
               <div
            className="border rounded p-4 bg-white max-h-[400px] overflow-y-auto"
            dangerouslySetInnerHTML={{ __html: preview.body }}
          />
        </div>
            
          </div>

          {/* Footer */}
          <div className="px-6 py-3 border-t dark:border-gray-700 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm rounded border
                         hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
