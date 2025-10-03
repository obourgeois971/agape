import React from 'react';
import { GraduationCap, Baby, Briefcase, HandHeart } from 'lucide-react';

const Programs = () => {
  const programs = [
    {
      icon: <Baby className="w-8 h-8" />,
      title: 'Accompagnement Maternel',
      description:
        "Soutien personnalisé pendant la grossesse et les premiers mois de vie de l'enfant.",
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-pink-50',
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: 'Formation & Éducation',
      description:
        'Programmes éducatifs adaptés pour permettre la poursuite des études.',
      color: 'from-blue-500 to-indigo-500',
      bgColor: 'bg-blue-50',
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: 'Insertion Professionnelle',
      description:
        "Formation professionnelle et aide à la recherche d'emploi stable.",
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
    },
    {
      icon: <HandHeart className="w-8 h-8" />,
      title: "Aide d'Urgence",
      description:
        'Support immédiat pour les situations de crise et les besoins essentiels.',
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50',
    },
  ];

  return (
    <section
      id="programmes"
      className="py-20 bg-gradient-to-br from-slate-50 to-blue-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-blue-800 mb-6">
            Nos Programmes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions complètes et adaptées pour accompagner chaque jeune
            mère vers l'autonomie et l'épanouissement personnel
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`${program.bgColor} rounded-2xl p-8 hover:scale-105 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-xl border border-white/50`}
            >
              <div
                className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${program.color} text-white mb-6 shadow-lg`}
              >
                {program.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {program.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {program.description}
              </p>

              <div className="mt-6">
                <span
                  className={`inline-flex items-center text-sm font-medium bg-gradient-to-r ${program.color} bg-clip-text text-transparent hover:underline`}
                >
                  En savoir plus →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
