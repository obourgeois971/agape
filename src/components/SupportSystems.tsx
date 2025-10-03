import React from 'react';
import { Pill, Home, Plane } from 'lucide-react';

const SupportSystems = () => {
  const supportSystems = [
    {
      icon: <Pill className="w-12 h-12" />,
      title: 'Suivi de cas intensif',
      description:
        'Une travailleuse sociale dédiée accompagne la mère, coordonne les services, effectue des visites à domicile et construit une relation de confiance durable.',
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: 'Programmes de visites à domicile',
      description:
        "Aide régulière à domicile par des infirmières et éducateurs centrée sur le développement de l'enfant, la parentalité et la santé.",
    },
    {
      icon: <Plane className="w-12 h-12" />,
      title: 'Réseaux de soutien par les pairs',
      description:
        "Groupes d'entraide entre jeunes mères pour briser l'isolement et partager des conseils précieux dans un environnement bienveillant.",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-700 mb-6">
            Systèmes de Soutien Complets
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {supportSystems.map((system, index) => (
            <div key={index} className="flex flex-col items-start">
              <div className="text-blue-500 mb-6">{system.icon}</div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {system.title}
              </h3>

              <p className="text-gray-700 leading-relaxed text-lg">
                {system.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl text-gray-700">
            Notre objectif : offrir un{' '}
            <span className="font-semibold text-yellow-600">
              soutien personnalisé
            </span>
            , des visites à domicile et un réseau d'entraide pour une prise en
            charge globale.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SupportSystems;
