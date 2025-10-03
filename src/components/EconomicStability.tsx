import React from 'react';

const EconomicStability = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-blue-700 mb-12">
          Lutter Contre l'Instabilité Économique
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="lutter-contre-linstabilite-economique.png"
              alt="Jeune mère avec son enfant travaillant sur un ordinateur"
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <div className="border-4 border-blue-600 rounded-2xl p-8 bg-white">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Formation et emploi
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                Accès à l'éducation, formation professionnelle et aide à
                l'emploi (incluant garde d'enfants et transport).
              </p>
            </div>

            <div className="border-4 border-blue-600 rounded-2xl p-8 bg-white">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Soutien à la garde d'enfants
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                Crèches abordables ou partenariats locaux pour libérer du temps
                d'études ou de travail pour les parents.
              </p>
            </div>

            <div className="mt-8">
              <p className="text-xl text-gray-700">
                Objectif : fournir un{' '}
                <span className="font-semibold text-yellow-600">
                  soutien matériel et professionnel
                </span>{' '}
                pour stabiliser la situation économique des familles et créer un
                chemin vers l'autonomie.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EconomicStability;
