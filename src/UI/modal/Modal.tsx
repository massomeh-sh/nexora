import * as React from "react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
  // Props here
  open?: boolean;
  close?: () => void;
  className?: string;
  children: React.ReactNode;
}

function Modal({ open, close, children, className }: ModalProps) {
  const modalRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = modalRef.current;
    if (!open || !modal) return;
    if (open) {
      modal.showModal();
    }
    return () => {
      modal.close();
    };
  }, [modalRef, open]);

  const closeModal = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (!modalRef.current) return;
    if (e.target === modalRef.current) {
      modalRef.current?.close();
      close?.();
    } else return;
  };

  if (!open) return null;

  const handleCancel = (e: React.MouseEvent<HTMLDialogElement>) => {
    e.preventDefault();
    close?.();
  };

  return createPortal(
    <dialog
      ref={modalRef}
      onClick={closeModal}
      onCancel={handleCancel}
      className={`overflow-y-auto scrollbar-none bg-white outline-none backdrop:h-screen backdrop:bg-black/40 ${className ?? ""}`}
    >
      {children}
    </dialog>,
    document.getElementById("modal")!,
  );
}

export default Modal;
