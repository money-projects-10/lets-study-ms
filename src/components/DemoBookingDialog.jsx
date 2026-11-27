import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import DemoBookingForm from '@/components/DemoBookingForm';

// Popup version of the booking form. Radix handles focus trapping, Escape to close and focus return.
// Loaded lazily by DemoCta, so the form code is only downloaded when someone opens it.
const DemoBookingDialog = ({ open, onOpenChange, defaultCourse = '', sourcePage = '/' }) => (
  <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm" />
      <Dialog.Content className="fixed left-1/2 top-1/2 z-[101] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-[2rem] border border-border bg-card p-6 sm:p-8 text-foreground shadow-2xl focus:outline-none">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <Dialog.Title className="text-2xl font-black uppercase tracking-tight">Book a free demo class</Dialog.Title>
            <Dialog.Description className="mt-1 text-sm text-muted-foreground">
              Tell us who you are and which course you want. Our team will contact you shortly.
            </Dialog.Description>
          </div>
          <Dialog.Close
            aria-label="Close"
            className="shrink-0 rounded-full p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <X size={20} aria-hidden="true" />
          </Dialog.Close>
        </div>
        <DemoBookingForm defaultCourse={defaultCourse} sourcePage={sourcePage} onClose={() => onOpenChange(false)} />
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

export default DemoBookingDialog;
