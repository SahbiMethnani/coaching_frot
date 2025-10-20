import React from 'react';
import { ShoppingBag, Star, Award, Shield, Leaf, Zap } from 'lucide-react';

const Products = () => {
  const categories = [
    {
      name: 'Protéines',
      icon: Zap,
      description: 'Whey, caséine et protéines végétales de haute qualité'
    },
    {
      name: 'Vitamines',
      icon: Shield,
      description: 'Compléments essentiels pour votre santé et vitalité'
    },
    {
      name: 'Bio & Naturel',
      icon: Leaf,
      description: 'Produits biologiques et ingrédients naturels certifiés'
    },
    {
      name: 'Performance',
      icon: Award,
      description: 'Suppléments pour optimiser vos performances sportives'
    }
  ];

  const products = [
    {
      name: 'Whey Isolate Premium',
      category: 'Protéines',
      price: '45 DT',
      originalPrice: '55 DT',
      rating: 4.8,
      reviews: 324,
      image:'Whey Isolate Premium.jpg',
      description: 'Protéine whey isolate 90% pure, sans lactose, absorption rapide.',
      features: ['25g de protéines par portion', 'Sans sucres ajoutés', '5 saveurs disponibles'],
      badge: 'Best Seller'
    },
    {
      name: 'Multivitamines Complexe',
      category: 'Vitamines',
      price: '32DT',
      originalPrice: null,
      rating: 4.7,
      reviews: 198,
      image: 'Multivitamines Complexe.jpg',
      description: 'Complexe de vitamines et minéraux essentiels pour une santé optimale.',
      features: ['12 vitamines essentielles', '8 minéraux', 'Origine naturelle'],
      badge: null
    },
    {
      name: 'Spiruline Bio Française',
      category: 'Bio & Naturel',
      price: '28DT',
      originalPrice: null,
      rating: 4.9,
      reviews: 156,
      image: 'spiruline-bio.jpg',
      description: 'Spiruline cultivée en France, source exceptionnelle de protéines et nutriments.',
      features: ['Certification bio', 'Riche en protéines', 'Culture française'],
      badge: 'Bio'
    },
    {
      name: 'Créatine Monohydrate',
      category: 'Performance',
      price: '19DT',
      originalPrice: '25DT',
      rating: 4.6,
      reviews: 289,
      image: 'creatine.jpg',
      description: 'Créatine pure micronisée pour améliorer force et endurance musculaire.',
      features: ['3g par portion', 'Poudre micronisée', '100% pure'],
      badge: 'Promo'
    },
    {
      name: 'Oméga-3 DHA-EPA',
      category: 'Vitamines',
      price: '35DT',
      originalPrice: null,
      rating: 4.8,
      reviews: 167,
      image: 'amega.jpg',
      description: 'Acides gras essentiels de haute qualité pour la santé cardiovasculaire.',
      features: ['1000mg par capsule', 'Pêche durable', 'Testé en laboratoire'],
      badge: null
    },
    {
      name: 'Protéine Végétale Mix',
      category: 'Protéines',
      price: '38€DT',
      originalPrice: null,
      rating: 4.5,
      reviews: 142,
      image: 'proteine_vegetale.jpg',
      description: 'Mélange de protéines végétales complètes : pois, riz, chanvre.',
      features: ['100% végétal', 'Profil complet', 'Sans allergènes'],
      badge: 'Vegan'
    }
  ];

  const getBadgeStyle = (badge: string | null) => {
    switch (badge) {
      case 'Best Seller': return 'bg-red-500 text-white';
      case 'Bio': return 'bg-green-500 text-white';
      case 'Promo': return 'bg-orange-500 text-white';
      case 'Vegan': return 'bg-purple-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Produits Alimentaires</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Une sélection rigoureuse de compléments alimentaires et produits naturels 
            pour optimiser votre nutrition et atteindre vos objectifs de santé.
          </p>
        </div>

        {/* Categories */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Nos Catégories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer group"
                >
                  <div className="text-center">
                    <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors">
                      <IconComponent className="h-8 w-8 text-emerald-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{category.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quality Promise */}
        <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-2xl p-12 mb-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre Promesse Qualité</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <Shield className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Certification Laboratoire</h3>
                <p className="text-gray-600">Tous nos produits sont testés en laboratoire indépendant</p>
              </div>
              <div className="text-center">
                <Leaf className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Ingrédients Naturels</h3>
                <p className="text-gray-600">Sélection rigoureuse d'ingrédients purs et naturels</p>
              </div>
              <div className="text-center">
                <Award className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Expertise Nutritionniste</h3>
                <p className="text-gray-600">Produits recommandés par nos nutritionnistes experts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Nos Produits Phares</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  {product.badge && (
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getBadgeStyle(product.badge)}`}>
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="mb-2">
                    <span className="text-sm text-emerald-600 font-medium">{product.category}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                  
                  <div className="flex items-center mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 ml-2">
                      {product.rating} ({product.reviews} avis)
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">{product.description}</p>
                  
                  <div className="space-y-1 mb-4">
                    {product.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-700">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-emerald-600">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-lg text-gray-400 line-through">{product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-emerald-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center">
                    <ShoppingBag className="h-5 w-5 mr-2" />
                    Ajouter au panier
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-gray-50 rounded-2xl p-12 mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Pourquoi Choisir Nos Produits ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-emerald-100 rounded-full w-12 h-12 flex items-center justify-center">
                      <Shield className="h-6 w-6 text-emerald-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Qualité Pharmaceutique</h3>
                    <p className="text-gray-600">Standards de production les plus élevés, traçabilité complète.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-emerald-100 rounded-full w-12 h-12 flex items-center justify-center">
                      <Leaf className="h-6 w-6 text-emerald-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Ingrédients Sélectionnés</h3>
                    <p className="text-gray-600">Sourcing éthique et responsable, priorité aux produits bio et locaux.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="bg-emerald-100 rounded-full w-12 h-12 flex items-center justify-center">
                      <Award className="h-6 w-6 text-emerald-600" />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Recommandation Experte</h3>
                    <p className="text-gray-600">Chaque produit validé par notre équipe de nutritionnistes.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <img
                src="nos_prod.jpg"
                alt="Qualité produits"
                className="rounded-xl shadow-lg w-full h-80 object-cover"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Une Question sur Nos Produits ?</h2>
          <p className="text-xl mb-8 opacity-90">
            Nos nutritionnistes sont là pour vous conseiller et vous aider à choisir 
            les produits les plus adaptés à vos besoins et objectifs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg">
              Consultation gratuite
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-emerald-600 transition-all duration-300 transform hover:scale-105">
              Voir le catalogue complet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;