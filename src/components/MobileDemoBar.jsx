import React from 'react';
import { useLocation } from 'react-router-dom';
import DemoCta from '@/components/DemoCta';

// Sticky bar at the bottom of phone screens only. Hidden on the /demo page itself.
const MobileDemoBar = () => {
  const { pathname } = useLocation();
  if (pathname === '/demo') return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <DemoCta className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3.5 text-sm font-bold uppercase text-primary-foreground shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
        Book a Free Demo Class
      </DemoCta>
    </div>
  );
};

export default MobileDemoBar;
