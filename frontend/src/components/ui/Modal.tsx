import React from "react";
import { XIcon } from "./Icons";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
}

const Modal: React.FC<ModalProps> = ({ title, onClose, children, maxWidth = "max-w-sm" }) => (
  <div
    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
    onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
  >
    <div className={`bg-white rounded-2xl w-full ${maxWidth} shadow-2xl border border-slate-100 overflow-hidden`}>
      {/* Modal Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
        <h3 className="text-lg font-bold text-slate-800">{title}</h3>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close"
        >
          <XIcon className="w-4 h-4" />
        </button>
      </div>
      {/* Modal Body */}
      <div className="px-6 py-5">{children}</div>
    </div>
  </div>
);

export default Modal;
