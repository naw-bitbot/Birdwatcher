import React, { useMemo } from 'react';
import { COMMON_BIRDS } from './data/birds';
import Navigation from './components/Navigation';
import HeroSlider from './components/HeroSlider';
import BirdGrid from './components/BirdGrid';
import SurveyForm from './components/SurveyForm';
import TopTenBirds from './components/TopTenBirds';

export default function App() {
  const randomBirds = useMemo(() => {
    return [...COMMON_BIRDS].sort(() => 0.5 - Math.random()).slice(0, 6);
  }, []);

  return (
    <div className="min-h-screen bg-sand-50 font-sans pb-24">
      <Navigation />
      
      <main className="px-4 md:px-8 space-y-24">
        <section>
          <HeroSlider />
        </section>

        <section className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-bold text-sage-600 tracking-tight">Meet Our Feathered Friends</h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-light">
            These are some of the most common birds you'll spot in UK gardens. 
            Hover over any bird to reveal pro-tips on how you can help them thrive right outside your window.
          </p>
        </section>

        <section>
          <BirdGrid birds={randomBirds} />
        </section>

        <section className="bg-sage-600 py-24 px-4 -mx-4 md:-mx-8 my-12" id="report">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 text-white max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Be a Citizen Scientist
              </h2>
              <p className="text-lg md:text-xl text-sage-50 font-light leading-relaxed">
                Have you seen any of these birds recently? Use our survey tool to report your sightings. 
                Your data helps build our Community Top 10 list!
              </p>
              <div className="flex gap-4 items-center">
                <div className="h-16 w-1 rounded-full bg-sage-400"></div>
                <p className="text-sage-100 italic">
                  Even a single Robin sighting adds to our understanding of bird activity!
                </p>
              </div>
            </div>
            
            <SurveyForm />
          </div>
        </section>

        <section className="max-w-7xl mx-auto space-y-8">
          <TopTenBirds />
        </section>

      </main>

      <section className="max-w-5xl mx-auto px-4 md:px-8 mt-24 mb-12">
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-sand-200 flex flex-col items-center space-y-8 text-center">
          <img 
            src="/merlin-banner.png" 
            alt="Identify the birds you see or hear with Merlin Bird ID" 
            className="w-full h-auto rounded-2xl object-contain max-w-4xl"
          />
          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-sand-100 w-full">
            <a 
              href="https://apps.apple.com/gb/app/merlin-bird-id-by-cornell-lab/id773457673" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="transition-transform hover:-translate-y-1"
            >
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                alt="Download on the App Store" 
                className="h-[60px] w-auto"
              />
            </a>
            <a 
              href="https://play.google.com/store/apps/details?id=com.labs.merlinbirdid.app&pcampaignid=web_share" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="transition-transform hover:-translate-y-1"
            >
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                alt="Get it on Google Play" 
                className="h-[60px] w-auto"
              />
            </a>
            <a 
              href="https://www.rspb.org.uk" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-3 bg-white hover:bg-sand-50 text-sage-800 px-6 h-[60px] rounded-[14px] font-semibold transition-all hover:-translate-y-1 shadow-sm border border-sand-200 ml-2 md:ml-4"
            >
              <img 
                src="https://upload.wikimedia.org/wikipedia/en/1/1a/RSPB_logo_2022.svg" 
                alt="RSPB Logo" 
                className="h-8 w-auto"
              />
              <span className="text-[15px]">Visit RSPB</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-sand-200 py-12 px-4 md:px-8 text-center text-gray-500">
        <p>© {new Date().getFullYear()} UK Bird Explorer. Data and inspiration from the RSPB.</p>
      </footer>
    </div>
  );
}
