import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Dumbbell className="h-8 w-8 text-emerald-500" />
              <span className="font-bold text-xl">Coachini</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre partenaire pour atteindre vos objectifs de fitness et de nutrition. 
              Coaching personnalisé et programmes adaptés à vos besoins.
            </p>
          </div>

          {/* Services */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4 text-emerald-500">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/coaching-en-ligne" className="text-gray-400 hover:text-white transition-colors">Coaching en ligne</Link></li>
              <li><Link to="/programmes-nutrition" className="text-gray-400 hover:text-white transition-colors">Programmes nutrition</Link></li>
              <li><Link to="/programmes-entrainement" className="text-gray-400 hover:text-white transition-colors">Programmes entraînement</Link></li>
              <li><Link to="/produits" className="text-gray-400 hover:text-white transition-colors">Produits alimentaires</Link></li>
            </ul>
          </div>

          {/* Outils */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4 text-emerald-500">Outils</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/calculatrice-calories" className="text-gray-400 hover:text-white transition-colors">Calculatrice calories</Link></li>
              <li><Link to="/a-propos" className="text-gray-400 hover:text-white transition-colors">À propos</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4 text-emerald-500">Contact</h3>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contact@Coachini.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>70 123 456</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Tunis, Tunisie</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Coachini. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;