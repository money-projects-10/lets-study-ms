import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DemoBookingForm from '@/components/DemoBookingForm';

const DemoBooking = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="noise-bg min-h-screen bg-background text-foreground">
      <Helmet>
        <title>Book a Free Demo Class | Let's Study MS</title>
        <meta
          name="description"
          content="Book a free demo class at Let's Study MS, Kolkata. Choose your course, leave your details and our team will contact you shortly."
        />
        <link rel="canonical" href="https://letsstudyms.com/demo" />
        <meta property="og:title" content="Book a Free Demo Class | Let's Study MS" />
        <meta
          property="og:description"
          content="Book a free demo class for mathematics coaching at Let's Study MS, Kolkata."
        />
        <meta property="og:url" content="https://letsstudyms.com/demo" />
        <meta property="og:image" content="https://letsstudyms.com/images/logo-full.jpg" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="robots" content="index, follow" />
      </Helmet>

      <Header />

      <main className="relative px-4 pt-28 pb-16 md:pt-36">
        <div className="mx-auto max-w-md">
          <h1 className="text-center text-4xl font-black uppercase tracking-tight text-foreground sm:text-5xl">
            Book a free demo class
          </h1>
          <p className="mt-4 text-center text-muted-foreground">
            Pick the course you are interested in and leave your details. Our team will contact you shortly.
          </p>
          <div className="mt-10 rounded-[2rem] border border-border bg-card p-6 shadow-xl sm:p-8">
            <DemoBookingForm sourcePage="/demo" />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DemoBooking;
