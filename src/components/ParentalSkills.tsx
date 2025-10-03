import React from 'react';

const ParentalSkills = () => {
  const programs = [
    {
      title: "Programmes d'éducation parentale",
      description:
        "Ateliers sur la parentalité positive et les besoins de l'enfant, adaptés aux réalités des jeunes mères.",
    },
    {
      title: 'Éducation préscolaire',
      description:
        "Accès à des structures éducatives de qualité pour favoriser le développement de l'enfant dès le plus jeune âge.",
    },
    {
      title: 'Dépistages développementaux',
      description:
        "Évaluations régulières du développement de l'enfant pour intervenir précocement si nécessaire.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-bold text-blue-700 mb-12">
          Renforcement des Compétences Parentales
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {programs.map((program, index) => (
              <div key={index} className="bg-blue-600 rounded-full px-8 py-6">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {program.title}
                </h3>
                <p className="text-white text-lg leading-relaxed">
                  {program.description}
                </p>
              </div>
            ))}
          </div>

          <div>
            <img
              src="https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Jeune fille tenant un ours en peluche avec des parents en arrière-plan"
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
            />
            <div className="mt-6 bg-gray-50 p-6 rounded-xl">
              <p className="text-xl text-gray-700">
                <span className="font-semibold text-yellow-600">
                  Objectif :
                </span>{' '}
                former les mères à la parentalité et promouvoir le développement
                précoce des enfants.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ParentalSkills;
