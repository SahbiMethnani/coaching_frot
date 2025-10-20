import React from 'react';
import { Utensils, Clock, Users, Target, CheckCircle, Download } from 'lucide-react';

const NutritionPrograms = () => {
  const programs = [
    {
      title: 'Programme Perte de Poids',
      duration: '8 semaines',
      difficulty: 'Débutant',
      image: 'perte_poid.jpg',
      description: 'Plan alimentaire hypocalorique équilibré pour une perte de poids saine et durable.',
      features: [
        'Menus détaillés pour 56 jours',
        'Listes de courses hebdomadaires',
        'Recettes simples et savoureuses',
        'Guide des portions',
        'Conseils hydratation'
      ],
      price: '67 DT'
    },
    {
      title: 'Programme Prise de Masse',
      duration: '12 semaines',
      difficulty: 'Intermédiaire',
      image: 'prise_masse.jpg',
      description: 'Nutrition optimisée pour le développement musculaire avec surplus calorique contrôlé.',
      features: [
        'Plan hypercalorique équilibré',
        'Focus sur les protéines',
        'Timing des nutriments',
        'Recettes post-entraînement',
        'Supplémentation conseillée'
      ],
      price: '89 DT'
    },
    {
      title: 'Programme Détox & Énergie',
      duration: '4 semaines',
      difficulty: 'Tous niveaux',
      image: 'detox.jpg',
      description: 'Reboot alimentaire pour purifier l\'organisme et retrouver vitalité et énergie.',
      features: [
        'Aliments détoxifiants',
        'Jus et smoothies énergisants',
        'Plan de réintroduction',
        'Conseils bien-être',
        'Journal alimentaire'
      ],
      price: '47 DT'
    },
    {
      title: 'Programme Végétarien Équilibré',
      duration: '10 semaines',
      difficulty: 'Tous niveaux',
      image: 'Végétarien.jpg',
      description: 'Nutrition végétarienne complète avec tous les nutriments essentiels.',
      features: [
        'Protéines végétales variées',
        'Équilibre vitamines/minéraux',
        'Recettes créatives',
        'Guide des associations',
        'Alternatives aux carences'
      ],
      price: '75 DT'
    },
    {
      title: 'Programme Performance Sportive',
      duration: '8 semaines',
      difficulty: 'Avancé',
      image: 'perfermance.jpg',
      description: 'Nutrition de haute performance pour optimiser vos résultats sportifs.',
      features: [
        'Périodisation nutritionnelle',
        'Nutrition pré/post effort',
        'Stratégies de récupération',
        'Hydratation optimale',
        'Compléments spécialisés'
      ],
      price: '95 DT'
    },
    {
      title: 'Programme Anti-Inflammatoire',
      duration: '6 semaines',
      difficulty: 'Tous niveaux',
      image: 'anti_inf.jpg',
      description: 'Alimentation ciblée pour réduire l\'inflammation et améliorer le bien-être.',
      features: [
        'Aliments anti-inflammatoires',
        'Éviction des pro-inflammatoires',
        'Recettes thérapeutiques',
        'Plan de transition douce',
        'Suivi des symptômes'
      ],
      price: '65 DT'
    }
  ];

  const benefits = [
    {
      icon: Target,
      title: 'Objectifs ciblés',
      description: 'Chaque programme est conçu pour un objectif spécifique et des résultats mesurables.'
    },
    {
      icon: Users,
      title: 'Approuvé par experts',
      description: 'Élaboré par nos nutritionnistes diplômés et testé par nos clients.'
    },
    {
      icon: Clock,
      title: 'Gain de temps',
      description: 'Menus prêts, listes de courses incluses, plus de prise de tête pour vos repas.'
    },
    {
      icon: Download,
      title: 'Accès immédiat',
      description: 'Téléchargement instantané après achat, disponible sur tous vos appareils.'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Débutant': return 'bg-green-100 text-green-800';
      case 'Intermédiaire': return 'bg-yellow-100 text-yellow-800';
      case 'Avancé': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Programmes Nutrition</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Transformez votre alimentation avec nos programmes conçus par des nutritionnistes experts. 
            Plans détaillés, recettes savoureuses et résultats garantis.
          </p>
        </div>

        {/* Benefits */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Pourquoi choisir nos programmes ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors">
                    <IconComponent className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {programs.map((program, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(program.difficulty)}`}>
                    {program.difficulty}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{program.title}</h3>
                  <div className="text-2xl font-bold text-emerald-600">{program.price}</div>
                </div>
                
                <div className="flex items-center text-gray-500 text-sm mb-3">
                  <Clock className="h-4 w-4 mr-1" />
                  <span>{program.duration}</span>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">{program.description}</p>
                
                <div className="space-y-2 mb-6">
                  {program.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-emerald-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Obtenir ce programme
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* What's Included */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Ce qui est inclus dans chaque programme</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Utensils,
                title: 'Menus détaillés',
                description: 'Plans de repas jour par jour avec alternatives et substitutions'
              },
              {
                icon: CheckCircle,
                title: 'Listes de courses',
                description: 'Tout organisé par semaine pour simplifier vos achats'
              },
              {
                icon: Download,
                title: 'Recettes illustrées',
                description: 'Instructions étape par étape avec photos et conseils'
              },
              {
                icon: Target,
                title: 'Guide nutritionnel',
                description: 'Explications scientifiques et conseils pratiques'
              },
              {
                icon: Users,
                title: 'Support communauté',
                description: 'Accès à notre groupe privé pour partager et s\'entraider'
              },
              {
                icon: Clock,
                title: 'Mises à jour gratuites',
                description: 'Améliorations et nouvelles recettes ajoutées régulièrement'
              }
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <IconComponent className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Transformez votre alimentation dès aujourd'hui</h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez les milliers de personnes qui ont déjà transformé leur santé grâce à nos programmes nutrition.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Voir tous les programmes
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-emerald-600 transition-all duration-300 transform hover:scale-105">
              Consultation gratuite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionPrograms;