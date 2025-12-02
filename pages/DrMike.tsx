import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { useBooking } from '../context/BookingContext';

const DrMike: React.FC = () => {
  const { openBooking } = useBooking();

  return (
    <>
      <SEO 
        title="Dr. Mike McGough, DC - Experienced Columbus Chiropractor"
        description="Learn about Dr. Mike McGough's 20+ years of experience. Founder of AcuHealth, specializing in chiropractic, acupuncture, and spinal decompression in Columbus, OH."
        keywords="Dr. Mike McGough, Columbus Chiropractor, National University of Health Sciences, Acupuncture Columbus, ProAdjuster, Spinal Decompression"
      />
      <div className="w-full">
        <div className="relative w-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDg-TmkRJQnG_96QlmugFBdS7V2XG785sQjq53RzYfbnVPsWqS6_w2imaeEGDeK_6foKjWiWW_c-Q7aVIqVDYyQvWmZki0edDln_7ZHgKJ85pIRl2TjGm4kIGfDzTa16kocHWAqhdrp-zQ_ypeYGo2JgJCEDy3dXTW1U9HsHpcQfAvdzllB0KyTM2mND5ZXjcmgfUrxFGGYVvxKSdbip_FPrhrjKOVL10Ec1x3u3pIYEqk1H4rnRLsf3HLGZ579Hc8Z6xsPeEywgPMc")' }}>
          <div className="absolute inset-0 bg-background-dark/70 backdrop-blur-[2px]"></div>
          <div className="relative max-w-7xl mx-auto px-4 lg:px-10 py-20 lg:py-32">
            <Reveal>
              <div className="flex flex-col items-center text-center gap-4 text-white">
                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl md:text-6xl">Meet Dr. Mike McGough, DC</h1>
                <p className="text-lg leading-normal max-w-3xl">With over 20 years of experience, Dr. Mike combines chiropractic care, physiotherapy, and acupuncture to help patients heal naturally and achieve long-term wellness.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl px-4 lg:px-10 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row-reverse items-center gap-10 lg:gap-16">
          <div className="w-full md:w-1/2 lg:w-3/5 flex flex-col gap-4">
            <Reveal>
              <h2 className="text-[#111817] dark:text-white text-3xl font-bold">Education & Background</h2>
              <div className="flex flex-col gap-4 text-gray-700 dark:text-gray-300">
                <p>A native of eastern Ohio, Dr. Mike McGough began his journey in healthcare at Wheeling Jesuit University, where he obtained a Bachelor of Science Degree in Nuclear Medicine Technology. It was during his undergraduate studies, while working as an assistant at a chiropractic office in St. Clairsville, Ohio, that he witnessed the powerful ability of chiropractic care to heal the human body naturally.</p>
                <p>He went on to earn his Doctorate in Chiropractic and a Bachelor’s degree in Biology at The National University of Health Sciences in the Chicago area (2001-2004). During this time, Dr. McGough deepened his understanding of the musculoskeletal system by working as a teacher’s assistant in the university's gross anatomy lab and as a personal trainer at Bally Total Fitness in downtown Chicago, focusing on physical rehabilitation.</p>
              </div>
            </Reveal>
          </div>
          <div className="w-full md:w-1/2 lg:w-2/5">
            <Reveal delay={200}>
              <img className="w-full h-auto object-cover rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300" alt="Professional headshot of Dr. Mike McGough, Chiropractic Doctor" src="https://www.acuhealthchiro.com/wp-content/uploads/DrMikeCounterGREYbackground-200x300.png"/>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="w-full bg-white dark:bg-gray-800/50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal>
            <div className="flex flex-col gap-6">
              <h2 className="text-[#111817] dark:text-white text-3xl font-bold">Philosophy & Practice History</h2>
              <div className="flex flex-col gap-4 text-gray-700 dark:text-gray-300">
                <p>Dr. McGough began practicing at Capital City Chiropractic in Worthington, Ohio, in 2004. In December 2007, he founded Amerihealth Chiropractic in Columbus, which was later renamed AcuHealth Chiropractic & Wellness Center in 2012.</p>
                <p>His philosophy is rooted in the belief that true patient healing is best achieved by combining chiropractic methods with physiotherapy, massage therapy, and lifestyle changes. This integrated approach ensures that the root causes of pain are addressed, promoting lasting health rather than temporary relief.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="flex flex-col gap-6">
              <h2 className="text-[#111817] dark:text-white text-3xl font-bold">Techniques & Specialties</h2>
              <div className="flex flex-col gap-4 text-gray-700 dark:text-gray-300">
                <p>Dr. McGough utilizes a variety of gentle manual techniques, including Diversified, Thompson Drop, and Cox Techniques. For patients who prefer a non-manual approach, he employs the state-of-the-art computerized ProAdjuster, which uses gentle mechanical tapping to restore joint motion.</p>
                <p>In addition to chiropractic care, Dr. McGough is a certified acupuncturist (International Academy of Medical Acupuncture, 2008). He applies this expertise not only at AcuHealth but also serves as a pain management acupuncturist at the Veterans Hospital in Columbus, helping veterans manage chronic pain.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="w-full max-w-7xl px-4 lg:px-10 py-16 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-10 items-center text-center">
            <div className="flex flex-col gap-4">
              <h2 className="text-[#111817] dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em]">Ready to Work with Dr. Mike?</h2>
              <p className="max-w-2xl mx-auto text-gray-700 dark:text-gray-300">Take the first step towards better health and wellness. Dr. Mike is ready to listen to your concerns and develop a personalized care plan for you.</p>
            </div>
            <button 
              onClick={openBooking}
              className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform duration-200 hover:scale-105 shadow-md hover:shadow-lg"
            >
              <span className="truncate">Request an Appointment</span>
            </button>
          </div>
        </Reveal>
      </div>
    </>
  );
};

export default DrMike;