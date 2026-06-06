"use client";

import useOutsideClick from "@/hooks/useOutsideClick";
import React, { ReactNode } from "react";
import { createPortal } from "react-dom";
import { HiMiniXMark } from "react-icons/hi2";

interface ModalProps {
  onClose: () => void;
  children: ReactNode;
  open: boolean;
  title?: string;
  description?: string;
}

function Modal({ onClose, children, open, title, description }: ModalProps) {
  const ref = useOutsideClick<HTMLDivElement>(onClose);

  if (!open) return null;

  return createPortal(
    <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center z-50 bg-slate-900/40 backdrop-blur-xs transition-all duration-300">
      <div
        ref={ref}
        className=" shadow-lg min-w-xs max-h-[580px] p-4 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white dark:bg-slate-600 transition-all duration-300 overflow-y-auto sm:w-full max-w-screen-sm"
      >
        {title && (
          <div className="border-b border-b-gray-300 dark:border-b-slate-400 flex items-start justify-between py-2">
            <div>
              <p className="text-black dark:text-slate-300 font-bold text-base">
                {title}
              </p>
              {description && (
                <p className="text-slate-400 dark:text-slate-400 text-xs mt-1">
                  {description}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-slate-600 dark:text-slate-300 cursor-pointer"
              aria-label="Close"
            >
              <HiMiniXMark size={20} />
            </button>
          </div>
        )}
        <div className="py-4">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export default Modal;
