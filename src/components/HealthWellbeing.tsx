import React from 'react';
import { Square } from 'lucide-react';

const HealthWellbeing = () => {
  const healthServices = [
    {
      title: 'Accès aux soins facilité',
      description:
        'Accompagnement vers les soins prénatals, postnatals, pédiatriques et de santé mentale pour assurer un suivi médical complet.',
    },
    {
      title: 'Soutien nutritionnel',
      description:
        "Accès à une alimentation saine via des banques alimentaires, programmes d'aide et ateliers culinaires adaptés aux besoins des familles.",
    },
    {
      title: 'Services de santé mentale',
      description:
        "Thérapies pour traiter les traumatismes, la dépression, l'anxiété et les addictions dans un cadre ",
      highlight: 'bienveillant et sans jugement',
      hasHighlight: true,
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-blue-700 mb-12">
              Promotion de la Santé
              <br />
              et du Bien-être
            </h2>

            <div className="space-y-8">
              {healthServices.map((service, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <Square className="w-10 h-10 text-blue-600 fill-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-700 text-lg leading-relaxed">
                      {service.description}
                      {service.hasHighlight && (
                        <span className="font-semibold text-yellow-600">
                          {service.highlight}
                        </span>
                      )}
                      {service.hasHighlight && '.'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center lg:text-left">
              <p className="text-xl text-gray-700">
                Notre but : assurer un bon suivi médical et un soutien
                psychologique tant pour la mère que pour l'enfant.
              </p>
            </div>
          </div>

          <div>
            <img
              src="mother-child-cooking.png"
              alt="Mère et enfant cuisinant ensemble"
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthWellbeing;
