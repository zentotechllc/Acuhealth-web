import React, { useEffect } from 'react';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';

const Contact: React.FC = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://link.zento.tech/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <SEO 
        title="Contact Us - Schedule Appointment | AcuHealth Columbus"
        description="Contact AcuHealth Chiropractic in Columbus, OH. Call (614) 475-2992 or book online. Conveniently located at 123 Wellness Way."
        keywords="Contact Chiropractor Columbus, Schedule Chiropractic Appointment, AcuHealth Phone Number, Massage Therapy Appointment"
      />
      <div className="w-full">
        <div className="relative w-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC0gVnGho5o0vfcShdJfgqKTzsuJqVcvZl72yAEACoMkE8Q-5xjmDXwIaPqnN6KquEP1rXF5jEhMNUXldBnb0EgNgi7UqVXOReIgQa43YsCbKXMJu4c6cgRG4lvSqMLFpyipidDwDJqHtABlL8VUVRCu1_o2imHTDZMSwdRoidooJIOGt1_5B9XoqNhg6N9iR867_Jw6pnQRYP2yyzOk2r14rbmDMhYHk4z6hiQPe2_nFbrx48iwcn2SWOjqsJMXXPgq7h_U2Tu5KcI")' }}>
          <div className="absolute inset-0 bg-background-dark/70 backdrop-blur-[2px]"></div>
          <div className="relative max-w-7xl mx-auto px-4 lg:px-10 py-20 lg:py-32">
            <Reveal>
              <div className="flex flex-col items-center text-center gap-4 text-white">
                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl md:text-6xl max-w-4xl">Contact AcuHealth Chiropractic & Wellness Center</h1>
                <p className="text-lg leading-normal max-w-3xl">We're here to help you on your path to wellness. Reach out to schedule an appointment or ask any questions you may have.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl px-4 lg:px-10 py-16 lg:py-24">
        <div className="flex flex-col gap-16 lg:gap-24">
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            <div className="flex flex-col gap-8">
              <Reveal>
                <div className="flex flex-col gap-4">
                  <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em] sm:text-4xl">Quick Contact Overview</h2>
                  <p className="text-gray-700 dark:text-gray-300">Find our location, hours, and contact information below. We look forward to hearing from you!</p>
                </div>
              </Reveal>
              <div className="space-y-6">
                <Reveal delay={0}>
                    <div className="flex items-start gap-4">
                        <Icon name="location_on" className="text-2xl text-primary mt-1" />
                        <div>
                            <h3 className="font-bold">Address</h3>
                            <p className="text-gray-700 dark:text-gray-300">123 Wellness Way, Columbus, OH 43215</p>
                        </div>
                    </div>
                </Reveal>
                <Reveal delay={100}>
                    <div className="flex items-start gap-4">
                        <Icon name="call" className="text-2xl text-primary mt-1" />
                        <div>
                            <h3 className="font-bold">Phone Number</h3>
                            <a href="tel:6144752992" className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">(614) 475-2992</a>
                        </div>
                    </div>
                </Reveal>
                <Reveal delay={200}>
                    <div className="flex items-start gap-4">
                        <Icon name="mail" className="text-2xl text-primary mt-1" />
                        <div>
                            <h3 className="font-bold">Email Address</h3>
                            <a href="mailto:contact@acuhealthcolumbus.com" className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">contact@acuhealthcolumbus.com</a>
                        </div>
                    </div>
                </Reveal>
              </div>
              <Reveal delay={300}>
                <div className="mt-4">
                    <iframe title="Map location of AcuHealth Chiropractic in Columbus OH" allowFullScreen className="w-full h-80 rounded-xl border-0 shadow-lg" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.7423585350993!2d-82.9987920846187!3d39.96117507942007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88388f28f731e51b%3A0x8fa3f443b5f2a1b1!2sColumbus%2C%20OH!5e0!3m2!1sen!2sus!4v1617292212345!5m2!1sen!2sus"></iframe>
                </div>
              </Reveal>
            </div>
            
            <Reveal delay={200}>
                <div className="bg-white dark:bg-gray-800/50 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden">
                    <div className="flex flex-col gap-6 p-8 lg:p-12 pb-0 lg:pb-0">
                        <div className="flex flex-col gap-2">
                        <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em]">Send Us a Message</h2>
                        <p className="text-gray-700 dark:text-gray-300">We'd love to hear from you! Whether you have a question about our services or need assistance, fill out the form below and our team will get back to you shortly.</p>
                        </div>
                    </div>
                    <iframe
                        src="https://link.zento.tech/widget/form/21epAozRTxLWN2c74VO0"
                        style={{ width: "100%", height: "100%", border: "none", borderRadius: "3px", minHeight: "507px" }}
                        id="inline-21epAozRTxLWN2c74VO0" 
                        data-layout="{'id':'INLINE'}"
                        data-trigger-type="alwaysShow"
                        data-trigger-value=""
                        data-activation-type="alwaysActivated"
                        data-activation-value=""
                        data-deactivation-type="neverDeactivate"
                        data-deactivation-value=""
                        data-form-name="Test Form"
                        data-height="507"
                        data-layout-iframe-id="inline-21epAozRTxLWN2c74VO0"
                        data-form-id="21epAozRTxLWN2c74VO0"
                        title="Contact Form"
                        className="w-full"
                    ></iframe>
                </div>
            </Reveal>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            <Reveal>
                <div className="bg-white dark:bg-gray-800/50 rounded-xl p-8 lg:p-12 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
                <div className="flex flex-col gap-6">
                    <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em]">Office Hours & Directions</h2>
                    <div className="space-y-4 text-gray-700 dark:text-gray-300">
                    <div className="flex justify-between border-b border-gray-200 dark:border-gray-700 pb-2"><span>Monday - Friday</span><span className="font-medium text-[#111817] dark:text-white">9:00 AM - 6:00 PM</span></div>
                    <div className="flex justify-between border-b border-gray-200 dark:border-gray-700 pb-2"><span>Saturday</span><span className="font-medium text-[#111817] dark:text-white">10:00 AM - 2:00 PM</span></div>
                    <div className="flex justify-between"><span>Sunday</span><span className="font-medium text-[#111817] dark:text-white">Closed</span></div>
                    </div>
                    <div className="pt-6">
                    <p className="text-gray-700 dark:text-gray-300">We are conveniently located in the heart of Columbus. Ample parking is available for all our patients.</p>
                    <a className="mt-4 inline-flex items-center gap-2 font-bold text-primary hover:underline" href="#">
                        <Icon name="directions" className="text-xl" /> Get Directions
                    </a>
                    </div>
                </div>
                </div>
            </Reveal>
            <Reveal delay={200}>
                <div className="bg-white dark:bg-gray-800/50 rounded-xl p-8 lg:p-12 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
                <div className="flex flex-col gap-6">
                    <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em]">Massage Therapy Contact</h2>
                    <p className="text-gray-700 dark:text-gray-300">For inquiries specifically related to our massage therapy services or to book a session directly with one of our licensed massage therapists, please use the contact information below.</p>
                    <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <Icon name="call" className="text-xl text-primary" />
                        <a href="tel:6144753001" className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">(614) 475-3001 (Massage Direct Line)</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <Icon name="mail" className="text-xl text-primary" />
                        <a href="mailto:massage@acuhealthcolumbus.com" className="text-gray-700 dark:text-gray-300 hover:text-primary transition-colors">massage@acuhealthcolumbus.com</a>
                    </div>
                    </div>
                </div>
                </div>
            </Reveal>
          </section>
        </div>
      </div>
    </>
  );
};

export default Contact;