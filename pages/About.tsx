import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';

const About: React.FC = () => {
  return (
    <>
      <SEO 
        title="About Dr. Mike & Our Team - AcuHealth Columbus"
        description="Meet Dr. Mike McGough and the caring staff at AcuHealth. We provide family-friendly, gentle chiropractic care to the Columbus community."
        keywords="About Dr. Mike McGough, Chiropractic Team Columbus, Family Chiropractic, Wellness Center Staff"
      />
      <div className="w-full">
        <div className="relative w-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBdAe_iSuxaxbblFqkJLdZyYfDIriuegXyIaGiotDYYr0Ej22cfY-7suiAX_Lw8Yj6nnf0fhaLPu3_cSn_bCNsXH5GMhF5f8Djsu4W9Vm1Gdf0FH-Ju60VfzEKHrR-kIx1B8SocYFOJUxSwrs1Qz09Fx6jhXiYLd3jfYE73X5ahHWBxR_SM-xeHtxU0vX154MdLUvZ5BSts1OM7FpHI5RYvxsIX2AiQAoV5owyhh6kakrILsRHc9h1iGwO3EMeYpyQhkaZh-nhvWbmK")' }}>
          <div className="absolute inset-0 bg-background-dark/70 backdrop-blur-[2px]"></div>
          <div className="relative max-w-7xl mx-auto px-4 lg:px-10 py-20 lg:py-32">
            <Reveal>
              <div className="flex flex-col items-center text-center gap-4 text-white">
                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl md:text-6xl">About AcuHealth Chiropractic & Wellness Center</h1>
                <p className="text-lg leading-normal max-w-3xl">Our mission is to provide gentle, conservative, and family-friendly chiropractic care to help our Columbus community live healthier, more active lives. We are dedicated to personalized wellness and building lasting patient relationships.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl px-4 lg:px-10 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          <div className="w-full md:w-1/2 lg:w-3/5 flex flex-col gap-4">
            <Reveal>
              <h2 className="text-[#111817] dark:text-white text-3xl font-bold">Our Story & Philosophy</h2>
              <div className="flex flex-col gap-4 text-gray-700 dark:text-gray-300">
                <p>AcuHealth Chiropractic & Wellness Center was founded on a simple yet powerful principle: to provide the Columbus community with a path to wellness through gentle, conservative care. We believe that the body has an incredible capacity to heal itself, and our role is to facilitate that process through personalized, non-invasive treatments.</p>
                <p>Our philosophy is rooted in a patient-first approach. We take the time to listen and understand your unique health concerns and goals. This allows us to create customized treatment plans that address the root cause of your discomfort, rather than just masking the symptoms. We are committed to fostering a warm, family-friendly environment where every patient feels heard, respected, and cared for. At AcuHealth, you're not just a patient; you're part of our wellness family.</p>
              </div>
            </Reveal>
          </div>
          <div className="w-full md:w-1/2 lg:w-2/5">
            <Reveal delay={200}>
              <div title="Chiropractic Care in Columbus" className="w-full aspect-square object-cover rounded-xl bg-center bg-no-repeat bg-cover shadow-xl" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDg-TmkRJQnG_96QlmugFBdS7V2XG785sQjq53RzYfbnVPsWqS6_w2imaeEGDeK_6foKjWiWW_c-Q7aVIqVDYyQvWmZki0edDln_7ZHgKJ85pIRl2TjGm4kIGfDzTa16kocHWAqhdrp-zQ_ypeYGo2JgJCEDy3dXTW1U9HsHpcQfAvdzllB0KyTM2mND5ZXjcmgfUrxFGGYVvxKSdbip_FPrhrjKOVL10Ec1x3u3pIYEqk1H4rnRLsf3HLGZ579Hc8Z6xsPeEywgPMc")' }}></div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="w-full bg-white dark:bg-gray-800/50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
          <Reveal className="h-full">
            <div className="flex flex-col gap-6 p-8 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark h-full hover:shadow-lg transition-shadow">
              <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                <img className="size-32 rounded-full object-cover object-top shrink-0" alt="Dr. Mike McGough, trusted Columbus Chiropractor" src="https://www.acuhealthchiro.com/wp-content/uploads/DrMikeCounterGREYbackground-200x300.png"/>
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-bold">Meet Dr. Mike</h3>
                  <p className="text-gray-600 dark:text-gray-400">With over 15 years of experience, Dr. Mike is passionate about helping patients achieve their wellness goals through gentle and effective chiropractic care.</p>
                </div>
              </div>
              <Link to="/dr-mike" className="mt-auto w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-colors">
                <span className="truncate">Learn More About Dr. Mike</span>
              </Link>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={200}>
            <div className="flex flex-col gap-6 p-8 rounded-xl border border-gray-200 dark:border-gray-700 bg-background-light dark:bg-background-dark h-full hover:shadow-lg transition-shadow">
              <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                <div className="flex -space-x-4 shrink-0">
                  <img className="size-20 rounded-full object-cover border-2 border-background-light dark:border-background-dark" alt="AcuHealth Staff Member" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwZoUOA9b7eJMhRfmWyi8AXJiy-UB0fumooDkKnn5hnh8N2FxpDDvjZwAfjRl62pYkbWw6PL1TVpH-u9yQUp0h-ArzspcyxWsH4eyPGhGikRg-x20hIIytbBwKZ8fPQAQBM-8RuVfvCKZ8nX1Y9uJli8BDKRo6UNgoGz2YVqzMUvnen7RH8oupHPYRFmbR815hH1LThYdzp6ISCDaV-Rj1_Yfg1BAFlzrI-u5RBj8_3GIPT41RK4VpXN-YVma3pLfrntNsk__Dxe5g"/>
                  <img className="size-20 rounded-full object-cover border-2 border-background-light dark:border-background-dark" alt="AcuHealth Staff Member" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwdBejUqXwbUmAcpUXQMF9AbzcT5dfCEo12Wz7MO97L247iXzlaksbdjSh5icDI_wn_-Wd8D3_mMJ_lRv_FKIzs0B277-aD8FI4usW6hZnyOmJjZdMy726Z8kdLT5QY1gdPKxCyuKkO-xOtC3pLZNtT6vY1oPkznvA449S2YYdOmsqnuIfdcVGeSqyhnsacGiBXDF4GU1LbizfEbdQBXyepWs3aSMDVwZyXzR73o-stMTiqidfvY659rGC0Hrps_91g1JwfOMagN04"/>
                  <div className="size-20 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-primary border-2 border-background-light dark:border-background-dark">
                    <Icon name="groups" className="text-4xl" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-2xl font-bold">Meet the Team</h3>
                  <p className="text-gray-600 dark:text-gray-400">Our dedicated team of professionals is here to support you on your journey to wellness with a friendly smile and expert care.</p>
                </div>
              </div>
              <button className="mt-auto w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-gray-200 dark:bg-gray-800 text-[#111817] dark:text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors">
                <span className="truncate">See Our Full Staff</span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
      
      {/* Reusing Patient Stories from Home */}
      <div className="w-full max-w-7xl px-4 lg:px-10 py-16 lg:py-24">
        <Reveal>
          <div className="flex flex-col gap-10 items-center">
              <div className="flex flex-col gap-4 text-center">
              <h2 className="text-[#111817] dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em]">Patient Stories</h2>
              <p className="max-w-2xl mx-auto">Hear from our patients who have found relief and improved their quality of life with our care.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
              <div className="flex flex-col gap-4 p-6 rounded-lg bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                  <img className="size-12 rounded-full object-cover" alt="Headshot of John D." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwZoUOA9b7eJMhRfmWyi8AXJiy-UB0fumooDkKnn5hnh8N2FxpDDvjZwAfjRl62pYkbWw6PL1TVpH-u9yQUp0h-ArzspcyxWsH4eyPGhGikRg-x20hIIytbBwKZ8fPQAQBM-8RuVfvCKZ8nX1Y9uJli8BDKRo6UNgoGz2YVqzMUvnen7RH8oupHPYRFmbR815hH1LThYdzp6ISCDaV-Rj1_Yfg1BAFlzrI-u5RBj8_3GIPT41RK4VpXN-YVma3pLfrntNsk__Dxe5g"/>
                  <div>
                      <h4 className="font-bold">John D.</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Long-time Patient</p>
                  </div>
                  </div>
                  <blockquote className="italic">"I've been going to AcuHealth for years. The personalized care I receive has kept me active and pain-free. The team truly cares about my well-being."</blockquote>
              </div>
              <div className="flex flex-col gap-4 p-6 rounded-lg bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                  <img className="size-12 rounded-full object-cover" alt="Headshot of Sarah P." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwdBejUqXwbUmAcpUXQMF9AbzcT5dfCEo12Wz7MO97L247iXzlaksbdjSh5icDI_wn_-Wd8D3_mMJ_lRv_FKIzs0B277-aD8FI4usW6hZnyOmJjZdMy726Z8kdLT5QY1gdPKxCyuKkO-xOtC3pLZNtT6vY1oPkznvA449S2YYdOmsqnuIfdcVGeSqyhnsacGiBXDF4GU1LbizfEbdQBXyepWs3aSMDVwZyXzR73o-stMTiqidfvY659rGC0Hrps_91g1JwfOMagN04"/>
                  <div>
                      <h4 className="font-bold">Sarah P.</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">New Mother</p>
                  </div>
                  </div>
                  <blockquote className="italic">"The pregnancy chiropractic care I received was a lifesaver. It made my pregnancy so much more comfortable. I can't thank them enough!"</blockquote>
              </div>
              </div>
              <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-gray-200 dark:bg-gray-800 text-[#111817] dark:text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors">
              <span className="truncate">See All Patient Stories</span>
              </button>
          </div>
        </Reveal>
      </div>
    </>
  );
};

export default About;