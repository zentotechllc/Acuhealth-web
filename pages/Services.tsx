import React from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';
import { useBooking } from '../context/BookingContext';

const Services: React.FC = () => {
  const { openBooking } = useBooking();
  const services = [
    {
      title: "Chiropractic Care",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDg-TmkRJQnG_96QlmugFBdS7V2XG785sQjq53RzYfbnVPsWqS6_w2imaeEGDeK_6foKjWiWW_c-Q7aVIqVDYyQvWmZki0edDln_7ZHgKJ85pIRl2TjGm4kIGfDzTa16kocHWAqhdrp-zQ_ypeYGo2JgJCEDy3dXTW1U9HsHpcQfAvdzllB0KyTM2mND5ZXjcmgfUrxFGGYVvxKSdbip_FPrhrjKOVL10Ec1x3u3pIYEqk1H4rnRLsf3HLGZ579Hc8Z6xsPeEywgPMc"
    },
    {
      title: "Spinal Decompression",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDJLyjTUEOgc4bAtgetuGqwqwRpERSODX4mUI3myWHzm2sPINV0ChZX4ZuPVTMPfKhhF3h9Pd176QV5ch8p-2nbW0m7ZkvX7bIxBElxWyRHdvjALeUVYHCuyK30P9A1zU2pegiLuW_1lQL9JVaoRhd37mKTmmpNACFFq7DjlgTt4VBW1EjGOyeFEbQQ9EttOQnhzN3CoGVjhmM0tLZAc9SLdIJ0NVVyl7HhwWvX0x_MdWjBsVTbMoM0V1p5OH9vfFKDrJkbQsfsg4o"
    },
    {
      title: "Acupuncture",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAsNgzF7cbmXx0nqe_hXWNOr-xTGcdj1URdk4pLlqaE3RL_9yCbStVSN7v1toy0ck46o5nxzzRvtjsbnJZDcbqR-DTS6ottmrmvhummFeYvq45Vz5Lm_lqYfuEV1LPDheizJAqIzLYfWZaUWf695HD2ffkBZFxiEhi9wY-jXyyiYJEPvT4e46fT_DpLl0z0td7tp2SKzn7YUU1QVV4TQzOPFIBQa7BR-3WPRw4FVngd9oxi83SjFJoXPNwK2udDBLjy1pWiK4qlFtIL"
    },
    {
      title: "Dry Needling",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS9ZC30etArApkTS27b8NJqHroCzhFEnxUHTJpEQhqQ5lSgVd4VtHE2Lj_sBjFjhhQyefKCOGgzIuiueMB1m6RX3vPTvSZxHzorLNGQLSxpE15y9lwnhEUPg_mESAVOCuYiihSt5uyBdyGysQb6uhYfNrD5Pe7rDH87QZ9v1bmQJBaH8ZX5KgomGx0lRqRr4xRMAt0pG4yKHvK98SBotlfspLlZSiyxJLSfr-VwHCJmaBT-hTnSGFu6b9AKJABb_8pKH2Ovuh5TS2-"
    },
    {
      title: "Personal Injury",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhO_scVVWpCjLIS3DA9j1dllyWe5KiKvTb67KzNaa2r2y8QgS13p9XQecnFfq7ZuQ3-v_0ScXzqwN1ZzMFjQpaUMHriULOhda-eWGe8FunQuQJ1FE9cNxv7ZZPnkw5_DabZVAvw44ZEwUUCPkmB_iY6EV9ccMkxyqp2bbkzziWM6xPKk-EUA6TF7dzV27a3L7B-8ORkI3H3YzOWdp7Ukmn2oLC63sWg3yqWtwJ7caQL-KFz0aW4gg-73zTiBYu549ID2L2In-RU8hj"
    },
    {
      title: "Pregnancy Chiropractic",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQlRetwga1xhXI0LtGcOjCmou8BIXu9AHZhdh97Q790di2n3XsdYgK0AKKg28j7xOoThLW8w4MziF6owhPDWFALTfHvQWZSSB91l0cMQHgPvggL_d8uI7GhE_onW3CdTXBy7AgpXeDE9NnQPEOS_a05HapG8lxS6_fPS4P8JTjZmhymfjMAO5yxpDg-lIYptvtZJZhenCXUJtKSaTMHFX3cMdNFFy79-BvJ3ONgg42b5FfwwbXsVPSRRSWSjLmcWtq1VV0kVXOynpN"
    },
    {
      title: "Cupping Therapy",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuATrZDhL7wC2JwD4g1xPjs330ctVe6byx5g4p6Ds4EsC657dMBjM9NBvy641LHpTNAAozGeFHslRPia7HjB-zV_KTpIc7oJqextObt5a_CHQdhsbGUvvOoRtuC76RyQIpaf1o0TKK7JCcWzCL2-VOxDc-2PxBbiZOp6M9jTZhTPC5hyz7w63m858DC-96c2ShraPW63ctitfOxLa2Z6CW_H4z6169GwxHq5b1jelY-e3UcXTSmtrsQpr88i84wNwjFl1Bfy-8VVxnS9"
    },
    {
      title: "Massage Therapy",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhJImINRoUhQqRM65I9iRMrqZ-auP9jWYSBaEVSCCSkiB4MBH6jy_b2a5runsyH16WzUuqy8jmYPtpTGWSzOWs-9Q-8HrlHoBVZeXry29MjUVudDnOFWSVtxXmSb-vqZq86UGTdlY8cAmx4NF1q-6tluBaDjM9YKe9jfVD9rOhdXeyI7pStRJGz8GlCt2aDQvy0osPYw8aocbBiG3Uzpedt7ERsf8qcT7I0mjt7YoU7xL7GgASR1OGjVza8SIE2g6y_cb1WZCRxg6o"
    }
  ];

  return (
    <>
      <SEO 
        title="Chiropractic Services & Treatments Columbus, OH"
        description="Comprehensive wellness services including chiropractic adjustments, spinal decompression, acupuncture, dry needling, and massage therapy in Columbus, OH."
        keywords="Chiropractic Services Columbus, Spinal Decompression, Acupuncture, Massage Therapy, Dry Needling, Pregnancy Chiropractic"
      />
      <div className="w-full">
        <div className="relative w-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDg-TmkRJQnG_96QlmugFBdS7V2XG785sQjq53RzYfbnVPsWqS6_w2imaeEGDeK_6foKjWiWW_c-Q7aVIqVDYyQvWmZki0edDln_7ZHgKJ85pIRl2TjGm4kIGfDzTa16kocHWAqhdrp-zQ_ypeYGo2JgJCEDy3dXTW1U9HsHpcQfAvdzllB0KyTM2mND5ZXjcmgfUrxFGGYVvxKSdbip_FPrhrjKOVL10Ec1x3u3pIYEqk1H4rnRLsf3HLGZ579Hc8Z6xsPeEywgPMc")' }}>
          <div className="absolute inset-0 bg-background-dark/70 backdrop-blur-[2px]"></div>
          <div className="relative max-w-7xl mx-auto px-4 lg:px-10 py-20 lg:py-32">
            <Reveal>
              <div className="flex flex-col items-center text-center gap-4 text-white">
                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl md:text-6xl max-w-4xl">Gentle Chiropractic & Wellness Services in Columbus, OH</h1>
                <p className="text-lg leading-normal max-w-3xl">Explore our comprehensive range of treatments designed to alleviate pain, restore function, and improve your overall quality of life.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="w-full max-w-7xl px-4 lg:px-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Reveal key={index} delay={index * 50}>
              <Link to="#" className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl shadow-lg">
                  <img alt={`${service.title} in Columbus, OH`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={service.img}/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 p-4 lg:p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white text-xl font-bold group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-gray-200 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75 transform translate-y-4 group-hover:translate-y-0">Click to learn more</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="w-full bg-white dark:bg-gray-800/50 py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 lg:px-10">
          <Reveal>
            <div className="flex flex-col gap-10 items-center text-center">
              <div className="flex flex-col gap-4">
                <h2 className="text-[#111817] dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] sm:text-4xl">Which Service Is Right for You?</h2>
                <p className="max-w-2xl mx-auto text-gray-700 dark:text-gray-300">Not sure where to start? We're here to help. Our team will listen to your concerns and recommend a personalized treatment plan to help you achieve your health goals. Contact us for a consultation.</p>
              </div>
              <div className="flex flex-wrap gap-4 justify-center">
                <button 
                  onClick={openBooking}
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform duration-200 hover:scale-105 shadow-md hover:shadow-lg"
                >
                  <span className="truncate">Request an Appointment</span>
                </button>
                <Link to="/contact">
                  <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-gray-200 dark:bg-gray-700 text-[#111817] dark:text-white text-base font-bold leading-normal tracking-[0.015em] transition-transform duration-200 hover:scale-105 hover:bg-gray-300 dark:hover:bg-gray-600">
                    <span className="truncate">Contact Us</span>
                  </button>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
};

export default Services;