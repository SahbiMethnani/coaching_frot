import React from 'react';
import { Video, MessageCircle, Calendar, BarChart3, CheckCircle, ArrowRight } from 'lucide-react';

const OnlineCoaching = () => {
  const features = [
    {
      icon: Video,
      title: 'Séances vidéo personnalisées',
      description: 'Coaching en temps réel avec correction des mouvements et motivation personnalisée.'
    },
    {
      icon: MessageCircle,
      title: 'Support 24/7',
      description: 'Chat direct avec votre coach pour toutes vos questions et préoccupations.'
    },
    {
      icon: Calendar,
      title: 'Planning flexible',
      description: 'Réservez vos séances selon votre emploi du temps, annulation jusqu\'à 24h avant.'
    },
    {
      icon: BarChart3,
      title: 'Suivi des progrès',
      description: 'Tableaux de bord détaillés pour visualiser votre évolution semaine après semaine.'
    }
  ];

  const programs = [
    {
      name: 'Starter',
      price: '49 DT/mois',
      features: [
        '2 séances vidéo par mois',
        'Plan d\'entraînement personnalisé',
        'Support par chat',
        'Suivi mensuel des progrès'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: '89DT/mois',
      features: [
        '4 séances vidéo par mois',
        'Plan nutrition + entraînement',
        'Support prioritaire 24/7',
        'Suivi hebdomadaire',
        'Accès aux masterclass exclusives'
      ],
      popular: true
    },
    {
      name: 'Elite',
      price: '149DT/mois',
      features: [
        'Séances illimitées',
        'Coach personnel dédié',
        'Plans ultra-personnalisés',
        'Support téléphonique',
        'Suivi quotidien',
        'Consultations nutritionniste'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Coaching en Ligne</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Bénéficiez d'un accompagnement professionnel personnalisé, où que vous soyez. 
            Nos coachs certifiés vous guident vers vos objectifs avec flexibilité et expertise.
          </p>
        </div>

        {/* Hero Image */}
        <div className="relative mb-20">
          <img
            src="coaching_en_ligne.jpg"
            alt="Coaching en ligne"
            className="w-full h-96 object-cover rounded-2xl shadow-xl"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/80 to-blue-600/80 rounded-2xl flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Votre coach personnel à domicile</h2>
              <p className="text-xl opacity-90">Des résultats professionnels depuis chez vous</p>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Comment ça marche ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors">
                    <IconComponent className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Programs */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos Formules</h2>
            <p className="text-xl text-gray-600">Choisissez l'accompagnement qui correspond à vos besoins</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 ${
                  program.popular ? 'ring-2 ring-emerald-500' : ''
                }`}
              >
                {program.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Le plus populaire
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{program.name}</h3>
                  <div className="text-4xl font-bold text-emerald-600">{program.price}</div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {program.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-emerald-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                    program.popular
                      ? 'bg-gradient-to-r from-emerald-600 to-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Choisir ce programme
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Votre parcours en 4 étapes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Évaluation initiale',
                description: 'Bilan complet de votre condition physique et de vos objectifs'
              },
              {
                step: '02',
                title: 'Plan personnalisé',
                description: 'Création de votre programme d\'entraînement et nutrition sur-mesure'
              },
              {
                step: '03',
                title: 'Suivi régulier',
                description: 'Séances de coaching et ajustements selon vos progrès'
              },
              {
                step: '04',
                title: 'Résultats durables',
                description: 'Atteinte de vos objectifs et maintien des bonnes habitudes'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-emerald-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Prêt à commencer votre transformation ?</h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez plus de 500 personnes qui ont déjà atteint leurs objectifs avec notre coaching en ligne.
          </p>
          <button className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center">
            Commencer maintenant
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnlineCoaching;