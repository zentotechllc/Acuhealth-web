import React, { useEffect } from 'react';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';

const AppointmentBooking: React.FC = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://link.zento.tech/js/form_embed.js";
    script.type = "text/javascript";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <SEO 
        title="Book Online Appointment | AcuHealth Columbus Chiropractor"
        description="Schedule your chiropractic appointment online with AcuHealth. Easy and fast booking for new and existing patients in Columbus, OH."
        keywords="Book Chiropractor Online, Schedule Adjustment, Chiropractic Appointment Columbus"
      />
      <div className="w-full">
        <div className="relative w-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC0gVnGho5o0vfcShdJfgqKTzsuJqVcvZl72yAEACoMkE8Q-5xjmDXwIaPqnN6KquEP1rXF5jEhMNUXldBnb0EgNgi7UqVXOReIgQa43YsCbKXMJu4c6cgRG4lvSqMLFpyipidDwDJqHtABlL8VUVRCu1_o2imHTDZMSwdRoidooJIOGt1_5B9XoqNhg6N9iR867_Jw6pnQRYP2yyzOk2r14rbmDMhYHk4z6hiQPe2_nFbrx48iwcn2SWOjqsJMXXPgq7h_U2Tu5KcI")' }}>
          <div className="absolute inset-0 bg-background-dark/70 backdrop-blur-[2px]"></div>
          <div className="relative max-w-7xl mx-auto px-4 lg:px-10 py-20 lg:py-32">
            <Reveal>
              <div className="flex flex-col items-center text-center gap-4 text-white">
                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl md:text-6xl max-w-4xl">Schedule Your Appointment</h1>
                <p className="text-lg leading-normal max-w-3xl">Take the first step towards feeling better. Select a time that works for you using our online booking system below.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 lg:px-10 py-16 lg:py-24">
        <Reveal>
           <div className="bg-white dark:bg-gray-800/50 rounded-xl p-4 lg:p-8 shadow-lg border border-gray-100 dark:border-gray-700 min-h-[600px]">
             <iframe 
                src="https://link.zento.tech/widget/booking/WDUNJRHghwd5wQuYW3xX" 
                style={{ width: "100%", border: "none", overflow: "hidden", minHeight: "600px" }}
                scrolling="no" 
                id="WDUNJRHghwd5wQuYW3xX_1764585448904"
                title="Appointment Booking"
              ></iframe>
           </div>
        </Reveal>
      </div>
    </>
  );
};

export default AppointmentBooking;