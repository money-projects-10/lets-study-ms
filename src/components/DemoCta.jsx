import React, { lazy, Suspense, useState } from 'react';
import { useLocation } from 'react-router-dom';

const DemoBookingDialog = lazy(() => import('@/components/DemoBookingDialog'));

export const demoButtonClass =
  'inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 font-bold uppercase text-primary-foreground shadow-lg transition-all hover:scale-[1.03] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background';

// "Book a Free Demo Class" button. Opens the booking popup.
// course: pre-selects this course in the form. The current page is sent as source_page.
const DemoCta = ({ course = '', className = demoButtonClass, children = 'Book a Free Demo Class' }) => {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  // Changing the key on each open gives a fresh form every time.
  const [session, setSession] = useState(0);
  const { pathname } = useLocation();

  const handleOpen = () => {
    setSession((n) => n + 1);
    setLoaded(true);
    setOpen(true);
  };

  return (
    <>
      <button type="button" onClick={handleOpen} className={className}>
        {children}
      </button>
      {loaded && (
        <Suspense fallback={null}>
          <DemoBookingDialog
            key={session}
            open={open}
            onOpenChange={setOpen}
            defaultCourse={course}
            sourcePage={pathname}
          />
        </Suspense>
      )}
    </>
  );
};

export default DemoCta;
