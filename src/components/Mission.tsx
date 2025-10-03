import React from 'react';
import { Heart, Users, Home, BookOpen } from 'lucide-react';

const Mission = () => {
  return (
    <section id="mission" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl shadow-xl border border-slate-200/50 overflow-hidden">
          <div className="p-8 lg:p-16">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Contenu texte */}
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-blue-800 mb-8">
                  Notre Mission
                </h2>

                <div className="space-y-6">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    La Fondation Agape House s'engage à fournir un{' '}
                    <span className="font-semibold text-blue-600">
                      soutien complet
                    </span>{' '}
                    aux{' '}
                    <span className="font-semibold text-blue-600">
                      jeunes mères en situation de vulnérabilité
                    </span>
                    .
                  </p>

                  <p className="text-lg text-gray-700 leading-relaxed">
                    Les jeunes mères avec enfants à risque font face à de
                    nombreux défis complexes, nécessitant des solutions{' '}
                    <span className="font-semibold text-yellow-600">
                      globales et bienveillantes
                    </span>
                    .
                  </p>

                  <p className="text-lg text-gray-700 leading-relaxed">
                    Notre approche reconnaît l'interconnexion des besoins
                    émotionnels, économiques, sociaux et parentaux de ces
                    familles.
                  </p>
                </div>

                {/* Points clés */}
                <div className="grid sm:grid-cols-2 gap-6 mt-12">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Heart className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Soutien émotionnel
                      </h4>
                      <p className="text-sm text-gray-600">
                        Accompagnement psychologique personnalisé
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-yellow-100 p-3 rounded-full">
                      <Users className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Intégration sociale
                      </h4>
                      <p className="text-sm text-gray-600">
                        Création de liens communautaires
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-cyan-100 p-3 rounded-full">
                      <Home className="w-6 h-6 text-cyan-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Aide économique
                      </h4>
                      <p className="text-sm text-gray-600">
                        Formation professionnelle et emploi
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-green-100 p-3 rounded-full">
                      <BookOpen className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Formation parentale
                      </h4>
                      <p className="text-sm text-gray-600">
                        Développement des compétences parentales
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src="../assets/mother-with-her-child.png"
                    alt="Mère avec son enfant"
                    className="w-full h-[500px] object-cover"
                  />
                </div>

                {/* Élément décoratif */}
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-yellow-300 to-yellow-400 rounded-full opacity-20"></div>
                <div className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-cyan-300 to-cyan-400 rounded-full opacity-20"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
