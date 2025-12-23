import { X } from "lucide-react";

export default function ConfirmSendModal({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm"
}) {
  if (!open) return null;

  return (
    <>
      {/* Backdrop (light) */}
      <div
        className="fixed inset-0 bg-black bg-opacity-30 z-40"
        onClick={onClose}
      />

      {/* Popup */}
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div
          className="bg-white rounded-lg shadow-xl
                     w-full max-w-sm
                     animate-scaleIn"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b">
            <h3 className="text-base font-semibold text-gray-800">
              {title}
            </h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="px-4 py-4 text-sm text-gray-700 leading-relaxed">
            {message}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-3 py-1.5 text-sm rounded border
                         hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              onClick={onConfirm}
              className="px-3 py-1.5 text-sm rounded
                         bg-indigo-600 text-white
                         hover:bg-indigo-700 transition"
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
