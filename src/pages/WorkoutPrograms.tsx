import React from 'react';
import { Dumbbell, Clock, TrendingUp, Users, CheckCircle, Play } from 'lucide-react';

const WorkoutPrograms = () => {
  const programs = [
    {
      title: 'Remise en Forme Débutant',
      duration: '6 semaines',
      sessions: '3 séances/semaine',
      level: 'Débutant',
      image: 'Remise en Forme Débutant.jpg',
      description: 'Programme progressif pour reprendre le sport en douceur et créer de bonnes habitudes.',
      features: [
        'Exercices au poids du corps',
        'Progression adaptée',
        'Vidéos explicatives',
        'Échauffements inclus',
        'Suivi des progrès'
      ],
      price: '45DT'
    },
    {
      title: 'Force & Muscle',
      duration: '12 semaines',
      sessions: '4 séances/semaine',
      level: 'Intermédiaire',
      image: 'force.jpg',
      description: 'Développez votre force et votre masse musculaire avec ce programme complet.',
      features: [
        'Programme split avancé',
        'Techniques d\'intensification',
        'Planification des charges',
        'Variantes d\'exercices',
        'Récupération optimisée'
      ],
      price: '79DT'
    },
    {
      title: 'HIIT Cardio Intense',
      duration: '8 semaines',
      sessions: '5 séances/semaine',
      level: 'Intermédiaire',
      image: 'hit_cardio.jpg',
      description: 'Brûlez un maximum de calories avec ces entraînements haute intensité.',
      features: [
        'Séances courtes et efficaces',
        'Variété d\'exercices',
        'Pas d\'équipement nécessaire',
        'Effet afterburn maximisé',
        'Timer intégré'
      ],
      price: '55DT'
    },
    {
      title: 'Yoga & Mobilité',
      duration: '10 semaines',
      sessions: '4 séances/semaine',
      level: 'Tous niveaux',
      image: 'yoga.jpg',
      description: 'Améliorez votre souplesse, votre équilibre et votre bien-être mental.',
      features: [
        'Séquences yoga complètes',
        'Exercices de mobilité',
        'Méditation guidée',
        'Techniques de respiration',
        'Adaptations tous niveaux'
      ],
      price: '65DT'
    },
    {
      title: 'Entraînement Fonctionnel',
      duration: '10 semaines',
      sessions: '4 séances/semaine',
      level: 'Avancé',
      image:'entrainement.jpg',
      description: 'Développez force, agilité et coordination avec des mouvements naturels.',
      features: [
        'Mouvements multi-articulaires',
        'Travail en instabilité',
        'Exercices avec accessoires',
        'Coordination avancée',
        'Performance athlétique'
      ],
      price: '85DT'
    },
    {
      title: 'Spécial Femmes Enceintes',
      duration: '9 mois',
      sessions: '3 séances/semaine',
      level: 'Spécialisé',
      image:'encient.jpg',
      description: 'Restez active et en forme pendant votre grossesse en toute sécurité.',
      features: [
        'Adaptation par trimestre',
        'Exercices sécurisés',
        'Renforcement du périnée',
        'Préparation à l\'accouchement',
        'Récupération post-natale'
      ],
      price: '95DT'
    }
  ];

  const benefits = [
    {
      icon: Play,
      title: 'Vidéos HD',
      description: 'Chaque exercice expliqué en détail avec démonstrations video haute qualité.'
    },
    {
      icon: TrendingUp,
      title: 'Progression garantie',
      description: 'Programmes évolutifs adaptés à votre niveau avec augmentation progressive.'
    },
    {
      icon: Users,
      title: 'Support expert',
      description: 'Questions et conseils directement avec nos coachs certifiés.'
    },
    {
      icon: Clock,
      title: 'Flexible',
      description: 'Entraînez-vous quand vous voulez, où vous voulez, à votre rythme.'
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Débutant': return 'bg-green-100 text-green-800';
      case 'Intermédiaire': return 'bg-yellow-100 text-yellow-800';
      case 'Avancé': return 'bg-red-100 text-red-800';
      case 'Spécialisé': return 'bg-purple-100 text-purple-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Programmes d'Entraînement</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Des programmes d'entraînement professionnels pour tous les niveaux. 
            Atteignez vos objectifs fitness avec nos méthodes éprouvées et notre accompagnement expert.
          </p>
        </div>

        {/* Hero Video Section */}
        <div className="relative mb-20">
          <img
            src="/methods.jpg"
            alt="Entraînement"
            className="w-full h-96 object-cover rounded-2xl shadow-xl"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/80 to-blue-600/80 rounded-2xl flex items-center justify-center">
            <div className="text-center text-white">
              <Play className="h-20 w-20 mx-auto mb-4 bg-white/20 rounded-full p-4 cursor-pointer hover:bg-white/30 transition-colors" />
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Découvrez nos méthodes d'entraînement</h2>
              <p className="text-xl opacity-90">Des résultats visibles dès les premières semaines</p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Pourquoi nos programmes fonctionnent ?</h2>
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
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getLevelColor(program.level)}`}>
                    {program.level}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center bg-black/50 rounded-full px-3 py-1">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center bg-black/50 rounded-full px-3 py-1">
                      <Dumbbell className="h-4 w-4 mr-1" />
                      <span>{program.sessions}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{program.title}</h3>
                  <div className="text-2xl font-bold text-emerald-600">{program.price}</div>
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
                  Commencer ce programme
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Training Philosophy */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Notre Philosophie d'Entraînement</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Progression Intelligente',
                description: 'Chaque programme suit une progression logique adaptée à votre niveau, évitant les blessures tout en maximisant les résultats.',
                icon: TrendingUp
              },
              {
                title: 'Variété & Motivation',
                description: 'Des entraînements variés pour maintenir votre motivation et stimuler continuellement votre corps.',
                icon: Users
              },
              {
                title: 'Récupération Active',
                description: 'L\'importance du repos et de la récupération intégrée dans tous nos programmes pour des résultats durables.',
                icon: Clock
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
          <h2 className="text-3xl font-bold mb-4">Prêt à transformer votre physique ?</h2>
          <p className="text-xl mb-8 opacity-90">
            Rejoignez des milliers de personnes qui ont déjà atteint leurs objectifs avec nos programmes d'entraînement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Voir tous les programmes
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-emerald-600 transition-all duration-300 transform hover:scale-105">
              Évaluation gratuite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkoutPrograms;