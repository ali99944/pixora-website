'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, AlertTriangle, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { twMerge } from 'tailwind-merge';

// --- Base Dialog ------------------------------------------------ //

interface DialogProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    className?: string;
    title?: string;
    description?: string;
    showCloseButton?: boolean;
}

export const Dialog = ({
    isOpen,
    onClose,
    children,
    className,
    title,
    description,
    showCloseButton = true,
}: DialogProps) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md transition-opacity"
                    />

                    {/* Dialog Content */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className={twMerge(
                                "pointer-events-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/5",
                                className
                            )}
                        >
                            {/* {(title || showCloseButton) && (
                                <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5 bg-slate-50/50">
                                    <div>
                                        {title && <h2 className="text-xl font-bold text-slate-900 leading-none tracking-tight">{title}</h2>}
                                        {description && <p className="mt-1.5 text-sm text-slate-500">{description}</p>}
                                    </div>
                                    {showCloseButton && (
                                        <button
                                            onClick={onClose}
                                            className="rounded-full p-1 opacity-50 hover:bg-slate-100 hover:opacity-100 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                                        >
                                            <X className="h-5 w-5 text-slate-500" />
                                            <span className="sr-only">Close</span>
                                        </button>
                                    )}
                                </div>
                            )} */}

                            <div className={!title ? "p-4" : "p-4"}>
                                {children}
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>,
        document.body
    );
};

// --- Specialized Dialogs ---------------------------------------- //

interface SpecializedDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void | Promise<void>;
    title: string;
    description: string;
    confirmLabel?: string;
    cancelLabel?: string;
    isLoading?: boolean;
}

export const ConfirmationDialog = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    isLoading = false,
}: SpecializedDialogProps) => {
    return (
        <Dialog isOpen={isOpen} onClose={onClose}>
            <div className="flex flex-col items-start text-left flex-row sm:items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Info className="h-6 w-6 text-primary" aria-hidden="true" />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                    <p className="mt-2 text-sm text-slate-500 leading-relaxed font-light">
                        {description}
                    </p>
                </div>
            </div>
            <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                <Button variant="outline" onClick={onClose} disabled={isLoading}>
                    {cancelLabel}
                </Button>
                <Button variant="solid" color="primary" onClick={onConfirm} loading={isLoading}>
                    {confirmLabel}
                </Button>
            </div>
        </Dialog>
    );
};

export const DangerDialog = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmLabel = "Delete",
    cancelLabel = "Cancel",
    isLoading = false,
}: SpecializedDialogProps) => {
    return (
        <Dialog isOpen={isOpen} onClose={onClose}>
            <div className="flex flex-col items-center text-center sm:text-left sm:flex-row sm:items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-destructive/10">
                    <AlertTriangle className="h-6 w-6 text-destructive" aria-hidden="true" />
                </div>
                <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900">{title}</h3>
                    <p className="mt-2 text-sm text-slate-500 leading-relaxed font-light">
                        {description}
                    </p>
                </div>
            </div>
            <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                <Button variant="outline" onClick={onClose} disabled={isLoading}>
                    {cancelLabel}
                </Button>
                <Button variant="solid" color="destructive" onClick={onConfirm} loading={isLoading}>
                    {confirmLabel}
                </Button>
            </div>
        </Dialog>
    );
};
