import React from 'react';
import { Award, BookOpen, Users, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'Nous sommes passionnés par votre bien-être et votre réussite.'
    },
    {
      icon: Users,
      title: 'Personnalisation',
      description: 'Chaque programme est adapté à vos besoins spécifiques.'
    },
    {
      icon: BookOpen,
      title: 'Expertise',
      description: 'Nos méthodes sont basées sur les dernières recherches scientifiques.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous nous engageons à vous offrir un service de qualité supérieure.'
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">À Propos De Coachini</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Votre partenaire de confiance pour une transformation durable et équilibrée.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Histoire</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Notre équipe est composée de coachs sportifs diplômés de l'INEPS Tunisie, 
                dotés d'une solide expérience en préparation physique.
                Nous accompagnons aussi bien les sportifs professionnels
                 dans l'optimisation de leurs performances que les particuliers souhaitant adopter un mode de vie sain 
                 et construire un corps équilibré et en bonne santé.
              </p>
              <p>
                Chaque membre de notre équipe apporte une expertise unique, alliant connaissances 
                théoriques approfondies et expérience pratique sur le terrain. Notre approche holistique 
                combine préparation physique, nutrition adaptée et suivi personnalisé pour garantir 
                des résultats optimaux et durables.
              </p>
              <p>
                Aujourd'hui, nous sommes fiers d'avoir accompagné plus de 500 personnes dans leur 
                transformation, avec des résultats durables et un bien-être retrouvé.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="/coach.png"
              alt="Coach en action"
              className="rounded-xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 to-transparent rounded-xl"></div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Nos Valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors">
                    <IconComponent className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gray-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Notre Équipe</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Zohra Lamboba',
                role: 'Coach Nutritionniste Certifiée',
                image: 'Zohra_Lambouba.jpg',
                description: '8 ans d\'expérience en nutrition sportive'
              },
              {
                name: 'Hamdi L3ou9',
                role: 'Coach Sportif Personnel',
                image: 'hamdi_l3ou9.jpg',
                description: 'Spécialiste en musculation et cardio'
              },
              {
                name: 'Samir Pessiron',
                role: 'Coach Bien-être',
                image: 'Samir_Pessiron.jpg',
                description: 'Expert en motivation et mental coaching'
              }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-emerald-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;