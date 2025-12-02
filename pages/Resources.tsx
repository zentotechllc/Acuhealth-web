import React from 'react';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import SEO from '../components/SEO';

const Resources: React.FC = () => {
  return (
    <>
      <SEO 
        title="Chiropractic Wellness Resources & Articles | AcuHealth"
        description="Read articles on back pain, neck pain, nutrition, and wellness tips from AcuHealth Chiropractic. Educating Columbus patients for better health."
        keywords="Chiropractic Articles, Wellness Tips, Nutrition Advice, Tech Neck Treatment, Juice Plus+"
      />
      <div className="w-full">
        <div className="relative w-full bg-center bg-no-repeat bg-cover" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBhO_scVVWpCjLIS3DA9j1dllyWe5KiKvTb67KzNaa2r2y8QgS13p9XQecnFfq7ZuQ3-v_0ScXzqwN1ZzMFjQpaUMHriULOhda-eWGe8FunQuQJ1FE9cNxv7ZZPnkw5_DabZVAvw44ZEwUUCPkmB_iY6EV9ccMkxyqp2bbkzziWM6xPKk-EUA6TF7dzV27a3L7B-8ORkI3H3YzOWdp7Ukmn2oLC63sWg3yqWtwJ7caQL-KFz0aW4gg-73zTiBYu549ID2L2In-RU8hj")' }}>
          <div className="absolute inset-0 bg-background-dark/70 backdrop-blur-[2px]"></div>
          <div className="relative max-w-7xl mx-auto px-4 lg:px-10 py-20 lg:py-32">
            <Reveal>
              <div className="flex flex-col items-center text-center gap-4 text-white">
                <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl md:text-6xl max-w-4xl">Chiropractic & Wellness Resources</h1>
                <p className="text-lg leading-normal max-w-3xl">Explore our collection of articles and information to support your health journey and learn more about our holistic approach to wellness.</p>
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
                <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em] sm:text-4xl">Chiropractic & Wellness Articles</h2>
                <p className="max-w-3xl text-gray-700 dark:text-gray-300">Dive into a wealth of knowledge from our experts. Find tips, research, and insights on chiropractic care, nutrition, and overall well-being.</p>
              </div>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
              {[
                {
                  cat: "Wellness",
                  title: "5 Benefits of Regular Chiropractic Adjustments",
                  desc: "Discover how consistent chiropractic care can improve more than just back pain, from boosting your immune system to enhancing athletic performance.",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuFBRi_jFdDtDJbCTVRZz_Fdhmt84wQJa0gGZl2SoBJO3O0dLB1R72VOnhqOgWnER3Gy9TS4lgtEZ04yM_6AINjFM7fygeZubQQtTILUV-G8DU5ps4VGfPmPKtASTzvqm1-KsDnq3uzXdiAIkje23nNClSvKfBuf9nHIA2z38XJ-WNWGXaqQT-n3J9fEbfGYHeGU4tjm7ChFXkmZR-cv8wH1ueuMswQcp7LTGYFglfsXtIZC_C-AuKuzKz3c6cIwkOhC1X8ZLlHX48"
                },
                {
                  cat: "Pain Relief",
                  title: "Understanding and Treating \"Tech Neck\"",
                  desc: "Are you spending hours on your phone or computer? Learn about the causes of \"tech neck\" and how we can help alleviate the strain.",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsjPsCY9sQE8BrS8gjRvwtSirjRJgyCyRC9BUxGyCqgIm9EVwBEHzSkbgGguzcDvXG18nRGiy05qusLBSGhymVpMvf6DVeV8LheZQZtxGbpoUNe6HZ3M-MLPpt2F_gHQWrHCN2owVmnVMjqY4jaSxI6Sm3CpOLNO-rBE69BwqEpRwTZpL0uSW6q4npQP5TJ2cH5CTxCD-6WgnSWi19vqMQpnMpmIp9p77TgUAi6OpFGoRTV8X71bjlN6z7_dwP28-uaepgySJ366jM"
                },
                {
                  cat: "Nutrition",
                  title: "Nutrition Tips to Complement Your Care",
                  desc: "Proper nutrition is key to healing and wellness. Explore our top dietary recommendations to support your chiropractic treatment plan.",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBKoeOQg2no5aHA2Ca5wUPTyHkKY-Rx-Mefq20OFBeTTaIcGbbhjHRbMy2SR5QoRaPDpqlc_7ukMm2bQMUkyxqBW48rMqvxj-Ct3o_1muzfdr7ClYaFf_LZJQzh7oA-g9peHhL1a60Pc_OfFyDB-yVIi-O8Aw-lVEjGL3eAkXQgdswvo_-87wZxcTCt8B72qyOBCgJ8Si-n9QCwRPRAL6i6OrNPfCMHC_ojlzQBABKsZ29FhKU1c6_yTvb6EAJgd49OxvDLllSVnbtM"
                }
              ].map((article, idx) => (
                <Reveal key={idx} delay={idx * 100} className="h-full">
                  <article className="flex flex-col bg-white dark:bg-gray-800/50 rounded-xl shadow-sm overflow-hidden text-left h-full hover:shadow-xl transition-shadow duration-300">
                    <div className="overflow-hidden h-48">
                      <img alt={`${article.title} - Wellness Article`} className="h-full w-full object-cover transition-transform duration-500 hover:scale-110" src={article.img} />
                    </div>
                    <div className="p-6 flex flex-col gap-3 flex-grow">
                      <span className="text-sm text-primary font-bold tracking-wide uppercase">{article.cat}</span>
                      <h3 className="text-xl font-bold leading-tight">{article.title}</h3>
                      <p className="text-sm text-gray-700 dark:text-gray-300 flex-grow">{article.desc}</p>
                      <a className="mt-2 text-sm font-bold text-primary hover:underline flex items-center gap-1 group" href="#">
                        Read More 
                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <Reveal>
                <div className="bg-white dark:bg-gray-800/50 rounded-xl p-8 lg:p-12 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className="flex flex-col gap-6">
                    <h2 className="text-3xl font-bold leading-tight tracking-[-0.015em]">Whole Food Nutrition with Juice Plus+</h2>
                    <p className="text-gray-700 dark:text-gray-300">At AcuHealth, we believe that true wellness comes from within. That's why we partner with Juice Plus+, a leader in plant-based nutrition. Bridging the gap between what you should eat and what you do eat every day, Juice Plus+ provides added nutrition from fruits and vegetables to help you look better and feel better.</p>
                    <p className="text-gray-700 dark:text-gray-300">It's a simple, convenient way to ensure your body gets the powerful antioxidants and phytonutrients it needs to support your chiropractic care and overall health goals.</p>
                    <div className="flex flex-col sm:flex-row gap-4 mt-2">
                      <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] w-full sm:w-auto transition-transform duration-200 hover:scale-105 shadow-md">
                        <Icon name="storefront" className="mr-2" />
                        <span className="truncate">Shop Juice Plus+</span>
                      </button>
                      <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 bg-gray-200 dark:bg-gray-700 text-[#111817] dark:text-white text-base font-bold leading-normal tracking-[0.015em] w-full sm:w-auto transition-transform duration-200 hover:scale-105 hover:bg-gray-300 dark:hover:bg-gray-600">
                        <Icon name="help_center" className="mr-2" />
                        <span className="truncate">Learn More</span>
                      </button>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            <div className="order-1 lg:order-2">
              <Reveal delay={200}>
                <img alt="Juice Plus+ whole food nutrition products" className="rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-300 w-full h-auto object-cover aspect-video lg:aspect-square" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnwd49HCvJz5-tERRufYwN3EFVRZLKkocEq9Mu9k64FncdzfMGHCyBvSAgwA5u-hCbO-riab5kfd4lDhuSuHpzTYN3B1bYgn8waVBsSDD0SEqvr5EoMspnzPXbl7ZfIqHj4eyRRl3JmI37QRn3lf2UhDlgWxzrp2gOQJ2vsw6_9UM-8AManD52SBcZ77tgp3Tj3tin_ZkzmFUCOdoboll38Wqopr4VxweGZFc7PjWDWUYAY4OTdVT4BVNufR2qGilJhTSPihlrleNv"/>
              </Reveal>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Resources;