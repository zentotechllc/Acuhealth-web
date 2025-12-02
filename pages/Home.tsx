import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { useBooking } from '../context/BookingContext';

const Home: React.FC = () => {
  const { openBooking } = useBooking();

  return (
    <>
      <SEO 
        title="Best Chiropractor in Columbus, OH - Pain Relief & Wellness"
        description="Experience personalized relief with Dr. Mike McGough at AcuHealth. We offer gentle chiropractic care, spinal decompression, acupuncture, and massage in Columbus, OH."
        keywords="Chiropractor Columbus OH, Dr. Mike McGough, Back Pain Relief Columbus, Spinal Decompression, Acupuncture Columbus, Gentle Chiropractic"
      />
      
      {/* Hero Section */}
      <div className="w-full max-w-7xl px-4 lg:px-10 py-10 lg:py-20">
        <div className="@container">
          <div className="flex flex-col gap-10 lg:gap-16 @[864px]:flex-row">
            <div className="flex flex-col gap-6 @[480px]:gap-8 @[864px]:justify-center @[864px]:w-1/2">
              <Reveal>
                <div className="flex flex-col gap-4 text-left">
                  <h1 className="text-[#111817] dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:leading-tight">
                    Gentle Chiropractic Care So You Can Live a Longer, More Active Life
                  </h1>
                  <h2 className="text-base font-normal leading-normal @[480px]:text-lg">
                    Experience personalized wellness plans in a caring, family-friendly environment. Let us help you get back to doing what you love.
                  </h2>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={openBooking}
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform duration-200 hover:scale-105 shadow-lg shadow-primary/20"
                  >
                    <span className="truncate">Request an Appointment</span>
                  </button>
                  <a 
                    href="tel:6144752992" 
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-gray-200 dark:bg-gray-800 text-[#111817] dark:text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform duration-200 hover:scale-105 hover:bg-gray-300 dark:hover:bg-gray-700"
                  >
                    <span className="truncate">Call (614) 475-2992</span>
                  </a>
                </div>
              </Reveal>
            </div>
            <div className="w-full @[864px]:w-1/2">
              <Reveal delay={300}>
                <div className="w-full aspect-square rounded-xl shadow-2xl overflow-hidden relative bg-gray-100 dark:bg-gray-800">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk7R-xdAuZgjM1RhQrVTHgGj8JiQ4Q9xuhMP06CAlfJIUABul1juVy5mszGIY8fC263BOjh72VIVDxndHsBg1H14Ly8Bu_maiH_2QCFV--q5BywvPlsN6ZwtAhlX5IpSIaJwHbiV9maKwJUbdYpaxZ1Tz_ISfss6aV-pKXkOCERMyYwBdyjCI7C_skaoa5tRz_C-wq8m3hZ0g-ALWqNLRDXS0uohRCmZHksQxza0sA6YomjL0SfZE47hJdcBJ4eUt6Np7PKnoBtIUy" 
                    alt="Dr. Mike McGough providing gentle chiropractic adjustment to a patient in Columbus OH" 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="w-full max-w-7xl px-4 lg:px-10 py-10 lg:py-20">
        <div className="flex flex-col gap-10">
          <Reveal>
            <div className="flex flex-col gap-4 text-center">
              <h2 className="text-[#111817] dark:text-white tracking-tight text-3xl font-bold leading-tight @[480px]:text-4xl">
                Why Choose AcuHealth?
              </h2>
              <p className="text-base font-normal leading-normal max-w-3xl mx-auto">
                We are dedicated to providing the highest quality of gentle and conservative care to help you achieve your wellness goals.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "spa", title: "Gentle, Conservative Care", text: "Our methods are designed for comfort and effectiveness, avoiding harsh adjustments." },
              { icon: "person", title: "Personalized Treatment", text: "We listen to your needs to create a unique care plan just for you." },
              { icon: "family_restroom", title: "Family-Friendly Environment", text: "A welcoming atmosphere where patients of all ages feel comfortable and cared for." },
              { icon: "grade", title: "Glowing Reviews", text: "We are proud of our many long-term patient relationships and positive feedback." }
            ].map((item, index) => (
              <Reveal key={index} delay={index * 100} className="h-full">
                <div className="flex h-full gap-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 p-6 flex-col items-start transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <Icon name={item.icon} className="text-3xl text-primary" />
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-bold leading-tight">{item.title}</h3>
                    <p className="text-sm font-normal leading-normal">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Services Preview */}
      <div className="w-full max-w-7xl px-4 lg:px-10 py-10 lg:py-20">
        <Reveal>
          <h2 className="text-[#111817] dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] pb-8 text-center">Our Services</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Chiropractic Care",
              desc: "Align your body's musculoskeletal structure to enable self-healing.",
              img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDg-TmkRJQnG_96QlmugFBdS7V2XG785sQjq53RzYfbnVPsWqS6_w2imaeEGDeK_6foKjWiWW_c-Q7aVIqVDYyQvWmZki0edDln_7ZHgKJ85pIRl2TjGm4kIGfDzTa16kocHWAqhdrp-zQ_ypeYGo2JgJCEDy3dXTW1U9HsHpcQfAvdzllB0KyTM2mND5ZXjcmgfUrxFGGYVvxKSdbip_FPrhrjKOVL10Ec1x3u3pIYEqk1H4rnRLsf3HLGZ579Hc8Z6xsPeEywgPMc"
            },
            {
              title: "Spinal Decompression",
              desc: "Gently stretches the spine to relieve back and or leg pain.",
              img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDJLyjTUEOgc4bAtgetuGqwqwRpERSODX4mUI3myWHzm2sPINV0ChZX4ZuPVTMPfKhhF3h9Pd176QV5ch8p-2nbW0m7ZkvX7bIxBElxWyRHdvjALeUVYHCuyK30P9A1zU2pegiLuW_1lQL9JVaoRhd37mKTmmpNACFFq7DjlgTt4VBW1EjGOyeFEbQQ9EttOQnhzN3CoGVjhmM0tLZAc9SLdIJ0NVVyl7HhwWvX0x_MdWjBsVTbMoM0V1p5OH9vfFKDrJkbQsfsg4o"
            },
            {
              title: "Acupuncture",
              desc: "Traditional technique for balancing the flow of energy or life force.",
              img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsNgzF7cbmXx0nqe_hXWNOr-xTGcdj1URdk4pLlqaE3RL_9yCbStVSN7v1toy0ck46o5nxzzRvtjsbnJZDcbqR-DTS6ottmrmvhummFeYvq45Vz5Lm_lqYfuEV1LPDheizJAqIzLYfWZaUWf695HD2ffkBZFxiEhi9wY-jXyyiYJEPvT4e46fT_DpLl0z0td7tp2SKzn7YUU1QVV4TQzOPFIBQa7BR-3WPRw4FVngd9oxi83SjFJoXPNwK2udDBLjy1pWiK4qlFtIL"
            },
            {
              title: "Dry Needling",
              desc: "A modern treatment designed to ease muscular pain.",
              img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS9ZC30etArApkTS27b8NJqHroCzhFEnxUHTJpEQhqQ5lSgVd4VtHE2Lj_sBjFjhhQyefKCOGgzIuiueMB1m6RX3vPTvSZxHzorLNGQLSxpE15y9lwnhEUPg_mESAVOCuYiihSt5uyBdyGysQb6uhYfNrD5Pe7rDH87QZ9v1bmQJBaH8ZX5KgomGx0lRqRr4xRMAt0pG4yKHvK98SBotlfspLlZSiyxJLSfr-VwHCJmaBT-hTnSGFu6b9AKJABb_8pKH2Ovuh5TS2-"
            },
            {
              title: "Personal Injury",
              desc: "Specialized care to help you recover from auto accidents or other injuries.",
              img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhO_scVVWpCjLIS3DA9j1dllyWe5KiKvTb67KzNaa2r2y8QgS13p9XQecnFfq7ZuQ3-v_0ScXzqwN1ZzMFjQpaUMHriULOhda-eWGe8FunQuQJ1FE9cNxv7ZZPnkw5_DabZVAvw44ZEwUUCPkmB_iY6EV9ccMkxyqp2bbkzziWM6xPKk-EUA6TF7dzV27a3L7B-8ORkI3H3YzOWdp7Ukmn2oLC63sWg3yqWtwJ7caQL-KFz0aW4gg-73zTiBYu549ID2L2In-RU8hj"
            },
            {
              title: "Pregnancy Chiropractic",
              desc: "Safe and effective care to support a healthier, more comfortable pregnancy.",
              img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQlRetwga1xhXI0LtGcOjCmou8BIXu9AHZhdh97Q790di2n3XsdYgK0AKKg28j7xOoThLW8w4MziF6owhPDWFALTfHvQWZSSB91l0cMQHgPvggL_d8uI7GhE_onW3CdTXBy7AgpXeDE9NnQPEOS_a05HapG8lxS6_fPS4P8JTjZmhymfjMAO5yxpDg-lIYptvtZJZhenCXUJtKSaTMHFX3cMdNFFy79-BvJ3ONgg42b5FfwwbXsVPSRRSWSjLmcWtq1VV0kVXOynpN"
            },
            {
              title: "Cupping Therapy",
              desc: "An ancient form of alternative medicine to help with pain and inflammation.",
              img: "https://lh3.googleusercontent.com/aida-public/AB6AXuATrZDhL7wC2JwD4g1xPjs330ctVe6byx5g4p6Ds4EsC657dMBjM9NBvy641LHpTNAAozGeFHslRPia7HjB-zV_KTpIc7oJqextObt5a_CHQdhsbGUvvOoRtuC76RyQIpaf1o0TKK7JCcWzCL2-VOxDc-2PxBbiZOp6M9jTZhTPC5hyz7w63m858DC-96c2ShraPW63ctitfOxLa2Z6CW_H4z6169GwxHq5b1jelY-e3UcXTSmtrsQpr88i84wNwjFl1Bfy-8VVxnS9"
            },
            {
              title: "Massage Therapy",
              desc: "Therapeutic massage to relieve tension and promote relaxation.",
              img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhJImINRoUhQqRM65I9iRMrqZ-auP9jWYSBaEVSCCSkiB4MBH6jy_b2a5runsyH16WzUuqy8jmYPtpTGWSzOWs-9Q-8HrlHoBVZeXry29MjUVudDnOFWSVtxXmSb-vqZq86UGTdlY8cAmx4NF1q-6tluBaDjM9YKe9jfVD9rOhdXeyI7pStRJGz8GlCt2aDQvy0osPYw8aocbBiG3Uzpedt7ERsf8qcT7I0mjt7YoU7xL7GgASR1OGjVza8SIE2g6y_cb1WZCRxg6o"
            }
          ].map((service, index) => (
            <Reveal key={index} delay={index * 50}>
              <div className="flex flex-col gap-3 group cursor-pointer">
                <div className="w-full aspect-video rounded-xl overflow-hidden shadow-sm group-hover:shadow-xl transition-all duration-300 bg-gray-100 dark:bg-gray-800 relative">
                  <img 
                    src={service.img} 
                    alt={`${service.title} in Columbus, OH`} 
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div>
                  <h3 className="text-base font-medium leading-normal group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-sm font-normal leading-normal">{service.desc}</p>
                  <Link to="/services" className="text-primary text-sm font-medium leading-normal hover:underline">Learn More</Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Patient Stories */}
      <div className="w-full max-w-7xl px-4 lg:px-10 py-10 lg:py-20">
        <Reveal>
          <div className="w-full bg-white dark:bg-gray-800/50 p-8 lg:p-12 rounded-xl border border-gray-200 dark:border-gray-700 shadow-md">
            <div className="flex flex-col gap-10 items-center">
              <div className="flex flex-col gap-4 text-center">
                <h2 className="text-[#111817] dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em]">Patient Stories</h2>
                <p className="max-w-2xl mx-auto">Hear from our patients who have found relief and improved their quality of life with our care.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                <div className="flex flex-col gap-4 p-6 rounded-lg bg-background-light dark:bg-background-dark shadow-sm">
                  <div className="flex items-center gap-4">
                    <img className="size-12 rounded-full object-cover" alt="Headshot of John D." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwZoUOA9b7eJMhRfmWyi8AXJiy-UB0fumooDkKnn5hnh8N2FxpDDvjZwAfjRl62pYkbWw6PL1TVpH-u9yQUp0h-ArzspcyxWsH4eyPGhGikRg-x20hIIytbBwKZ8fPQAQBM-8RuVfvCKZ8nX1Y9uJli8BDKRo6UNgoGz2YVqzMUvnen7RH8oupHPYRFmbR815hH1LThYdzp6ISCDaV-Rj1_Yfg1BAFlzrI-u5RBj8_3GIPT41RK4VpXN-YVma3pLfrntNsk__Dxe5g"/>
                    <div>
                      <h4 className="font-bold">John D.</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Long-time Patient</p>
                    </div>
                  </div>
                  <blockquote className="italic">"I've been going to AcuHealth for years. The personalized care I receive has kept me active and pain-free. The team truly cares about my well-being."</blockquote>
                </div>
                <div className="flex flex-col gap-4 p-6 rounded-lg bg-background-light dark:bg-background-dark shadow-sm">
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
            </div>
          </div>
        </Reveal>
      </div>

      {/* About Dr. Mike Teaser */}
      <div className="w-full max-w-7xl px-4 lg:px-10 py-10 lg:py-20">
        <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          <div className="w-full md:w-1/2 lg:w-2/5">
            <Reveal>
              <img className="w-full aspect-square object-cover object-top rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300" alt="Professional headshot of Dr. Mike McGough, Columbus Chiropractor" src="https://www.acuhealthchiro.com/wp-content/uploads/DrMikeCounterGREYbackground-200x300.png"/>
            </Reveal>
          </div>
          <div className="w-full md:w-1/2 lg:w-3/5 flex flex-col gap-4">
            <Reveal delay={200}>
              <h2 className="text-[#111817] dark:text-white text-3xl font-bold">About Dr. Mike & the Team</h2>
              <p>Dr. Mike founded AcuHealth with a passion for helping people live healthier, more active lives through gentle, effective chiropractic care. With over 15 years of experience, he and his dedicated team are committed to providing personalized treatment in a warm, welcoming environment. We believe in building long-lasting relationships with our patients and supporting them on their journey to wellness.</p>
              <div className="mt-4">
                <Link to="/about" className="inline-flex items-center justify-center rounded-xl h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform duration-200 hover:scale-105 shadow-md">
                  Meet the Staff
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;