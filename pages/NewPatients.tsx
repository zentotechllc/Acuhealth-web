import React from 'react';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';

const NewPatients: React.FC = () => {
  return (
    <>
      <SEO 
        title="New Patient Information | AcuHealth Chiropractic Columbus"
        description="Everything you need for your first visit to AcuHealth. Patient forms, insurance info, and what to expect during your initial chiropractic consultation."
        keywords="New Chiropractic Patient, Patient Forms, Chiropractic Insurance Columbus, First Visit Chiropractor"
      />
      <div className="w-full">
        <div className="relative w-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBhO_scVVWpCjLIS3DA9j1dllyWe5KiKvTb67KzNaa2r2y8QgS13p9XQecnFfq7ZuQ3-v_0ScXzqwN1ZzMFjQpaUMHriULOhda-eWGe8FunQuQJ1FE9cNxv7ZZPnkw5_DabZVAvw44ZEwUUCPkmB_iY6EV9ccMkxyqp2bbkzziWM6xPKk-EUA6TF7dzV27a3L7B-8ORkI3H3YzOWdp7Ukmn2oLC63sWg3yqWtwJ7caQL-KFz0aW4gg-73zTiBYu549ID2L2In-RU8hj")' }}>
          <div className="absolute inset-0 bg-background-dark/70 backdrop-blur-[2px]"></div>
          <div className="relative max-w-7xl mx-auto px-4 lg:px-10 py-20 lg:py-32">
            <Reveal>
              <div className="flex flex-col items-center text-center gap-4 text-white">
                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl md:text-6xl max-w-4xl">New Patients – Start Here</h1>
                <p className="text-lg leading-normal max-w-3xl">Welcome to AcuHealth! We're excited to partner with you on your journey to wellness. This page has everything you need for your first visit.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl px-4 lg:px-10 py-16 lg:py-24">
        <div className="flex flex-col gap-16 lg:gap-24">
          
          <section className="flex flex-col items-center gap-8 lg:gap-12 text-center">
            <Reveal>
              <div className="flex flex-col items-center gap-4">
                <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em] sm:text-4xl">What to Expect on Your First Visit</h2>
                <p className="max-w-3xl text-gray-700 dark:text-gray-300">We strive to make your first visit as comfortable and efficient as possible. Here's a step-by-step guide to what you can expect.</p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              {[
                { icon: "phone_in_talk", title: "1. First Call", text: "Our friendly staff will answer your questions and schedule your initial consultation at a time that works for you." },
                { icon: "assignment", title: "2. Consultation", text: "You'll meet with the doctor to discuss your health concerns, history, and wellness goals in detail." },
                { icon: "biotech", title: "3. Examination", text: "We'll perform a thorough chiropractic, orthopedic, and neurological exam to identify the root cause of your issue." },
                { icon: "healing", title: "4. First Treatment", text: "Based on your exam, we'll provide your first gentle adjustment and outline your personalized care plan." },
              ].map((step, idx) => (
                <Reveal key={idx} delay={idx * 100} className="h-full">
                  <div className="flex flex-col items-center text-center gap-4 p-6 bg-white dark:bg-gray-800/50 rounded-xl shadow-sm h-full hover:shadow-md transition-all hover:-translate-y-1 duration-300">
                    <div className="flex items-center justify-center size-12 rounded-full bg-primary/20 text-primary">
                      <Icon name={step.icon} className="text-3xl" />
                    </div>
                    <h3 className="text-xl font-bold">{step.title}</h3>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{step.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            <Reveal className="h-full">
              <div className="bg-white dark:bg-gray-800/50 rounded-xl p-8 lg:p-12 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
                <div className="flex flex-col gap-6">
                  <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em]">Patient Forms</h2>
                  <p className="text-gray-700 dark:text-gray-300">Save time on your first visit by completing our new patient forms in advance. You can fill them out securely online or download a PDF to print and bring with you.</p>
                  <div className="flex flex-col sm:flex-row gap-4 mt-2">
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] w-full sm:w-auto transition-transform duration-200 hover:scale-105 shadow-md">
                      <Icon name="edit_document" className="mr-2" />
                      <span className="truncate">Fill Out Online</span>
                    </button>
                    <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-gray-200 dark:bg-gray-700 text-[#111817] dark:text-white text-base font-bold leading-normal tracking-[0.015em] w-full sm:w-auto transition-transform duration-200 hover:scale-105 hover:bg-gray-300 dark:hover:bg-gray-600">
                      <Icon name="download" className="mr-2" />
                      <span className="truncate">Download PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal className="h-full" delay={200}>
              <div className="bg-white dark:bg-gray-800/50 rounded-xl p-8 lg:p-12 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
                <div className="flex flex-col gap-6">
                  <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em]">Payment & Insurance</h2>
                  <p className="text-gray-700 dark:text-gray-300">We believe quality care should be accessible. We accept a variety of payment options and are in-network with most major insurance providers. Please call our office if you have any questions about your coverage.</p>
                  <div className="mt-2">
                    <p className="font-bold">We accept:</p>
                    <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mt-2 space-y-1">
                      <li>Most major PPO insurance plans</li>
                      <li>Medicare</li>
                      <li>Personal Injury & Auto Accident cases</li>
                      <li>Cash, Check, and Credit Cards</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <section className="flex flex-col items-center gap-8 lg:gap-12 text-center">
            <Reveal>
              <div className="flex flex-col items-center gap-4">
                <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em] sm:text-4xl">Frequently Asked Questions</h2>
                <p className="max-w-3xl text-gray-700 dark:text-gray-300">Here are some common questions from our new patients. If you don't find your answer here, feel free to contact us!</p>
              </div>
            </Reveal>
            <div className="w-full max-w-4xl text-left">
              <div className="space-y-4">
                {[
                  { q: "Do I need a referral to see a chiropractor?", a: "No, you do not need a referral to see a chiropractor in Ohio. You can schedule an appointment directly with our office at your convenience." },
                  { q: "Is chiropractic care safe?", a: "Yes, chiropractic care is widely recognized as one of the safest, drug-free, non-invasive therapies available for the treatment of neuromusculoskeletal complaints. Our doctors are highly trained professionals who use gentle and precise techniques." },
                  { q: "What should I wear to my appointment?", a: "It's best to wear comfortable, non-restrictive clothing to your appointment. This allows for ease of movement during the examination and any treatment you may receive." },
                  { q: "How long will my first visit take?", a: "Your first visit typically takes about 45 to 60 minutes. This allows us enough time for a comprehensive consultation, examination, and your first treatment if applicable." }
                ].map((faq, idx) => (
                  <Reveal key={idx} delay={idx * 50}>
                    <details className="group p-6 bg-white dark:bg-gray-800/50 rounded-xl shadow-sm cursor-pointer border border-transparent hover:border-gray-200 dark:hover:border-gray-700 transition-all open:bg-white dark:open:bg-gray-800 open:shadow-md">
                      <summary className="flex items-center justify-between font-bold list-none">
                        <span>{faq.q}</span>
                        <Icon name="expand_more" className="transition-transform duration-300 group-open:rotate-180 text-primary" />
                      </summary>
                      <p className="mt-4 text-gray-700 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700 pt-4 animate-[fadeIn_0.3s_ease-out]">{faq.a}</p>
                    </details>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
};

export default NewPatients;