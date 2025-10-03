import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="accueil"
      className="pt-16 min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden"
    >
      {/* Formes décoratives */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-yellow-300/20 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-cyan-300/20 to-transparent rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-cyan-600 p-8 lg:p-16">
            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div className="lg:w-2/3 text-white">
                <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                  Fondation Maison AGAPE
                </h1>
                <h2 className="text-2xl lg:text-3xl font-light mb-8 text-yellow-200">
                  Soutien global aux jeunes mères en situation de vulnérabilité
                </h2>
                <p className="text-lg lg:text-xl leading-relaxed mb-8 text-blue-50">
                  Une approche holistique pour transformer des vies
                  <br />
                  et bâtir un avenir meilleur pour les mères et leurs enfants
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-full font-semibold hover:bg-yellow-300 transition-all duration-300 flex items-center justify-center space-x-2 hover:scale-105">
                    <span>Découvrir nos programmes</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-700 transition-all duration-300">
                    Nous soutenir
                  </button>
                </div>
              </div>

              {/* Logo section */}
              <div className="lg:w-1/3 flex justify-center lg:justify-end mt-8 lg:mt-0">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                  <div className="text-center">
                    <div className="relative inline-block mb-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mb-4">
                        {/* <div className="w-12 h-12 bg-yellow-300 rounded-full flex items-center justify-center"> */}
                        {/* <div className="w-6 h-6 bg-blue-600 rounded-full"></div> */}

                        <img
                          src="../assets/logo-agape.png"
                          alt="Logo Agape"
                          className="w-42 h-42"
                        />
                        {/* </div> */}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      AGAPE HOUSE
                    </h3>
                    <p className="text-blue-200">FOUNDATION</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
