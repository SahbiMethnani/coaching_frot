import React, { useState } from 'react';
import { Calculator, Target, TrendingUp, Info } from 'lucide-react';

interface FormData {
  age: string;
  gender: 'male' | 'female';
  height: string;
  weight: string;
  targetWeight: string;
  activityLevel: string;
  goal: 'lose' | 'maintain' | 'gain';
}

interface Results {
  bmr: number;
  tdee: number;
  targetCalories: number;
  weeklyChange: number;
  timeToGoal: number;
}

const CalorieCalculator = () => {
  const [formData, setFormData] = useState<FormData>({
    age: '',
    gender: 'male',
    height: '',
    weight: '',
    targetWeight: '',
    activityLevel: '1.2',
    goal: 'maintain'
  });

  const [results, setResults] = useState<Results | null>(null);
  const [showResults, setShowResults] = useState(false);

  const activityLevels = [
    { value: '1.2', label: 'Sédentaire (peu ou pas d\'exercice)' },
    { value: '1.375', label: 'Légèrement actif (exercice léger 1-3 jours/semaine)' },
    { value: '1.55', label: 'Modérément actif (exercice modéré 3-5 jours/semaine)' },
    { value: '1.725', label: 'Très actif (exercice intense 6-7 jours/semaine)' },
    { value: '1.9', label: 'Extrêmement actif (exercice très intense, travail physique)' }
  ];

  const calculateCalories = () => {
    const age = parseInt(formData.age);
    const height = parseFloat(formData.height);
    const weight = parseFloat(formData.weight);
    const targetWeight = parseFloat(formData.targetWeight);
    const activityLevel = parseFloat(formData.activityLevel);

    // Calcul du BMR (Métabolisme de base) - Formule de Harris-Benedict révisée
    let bmr: number;
    if (formData.gender === 'male') {
      bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
      bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }

    // Calcul du TDEE (Dépense énergétique totale quotidienne)
    const tdee = bmr * activityLevel;

    // Calcul des calories cibles selon l'objectif
    let targetCalories: number;
    let weeklyChange: number;
    
    const weightDifference = targetWeight - weight;
    
    if (formData.goal === 'lose') {
      // Pour perdre du poids : déficit de 500-750 calories/jour pour 0.5-0.75kg/semaine
      const deficit = Math.min(750, Math.abs(weightDifference) * 100);
      targetCalories = tdee - deficit;
      weeklyChange = -deficit / 1100; // 1100 calories ≈ 1kg de graisse
    } else if (formData.goal === 'gain') {
      // Pour prendre du poids : surplus de 300-500 calories/jour
      const surplus = Math.min(500, Math.abs(weightDifference) * 100);
      targetCalories = tdee + surplus;
      weeklyChange = surplus / 1100;
    } else {
      // Maintien du poids
      targetCalories = tdee;
      weeklyChange = 0;
    }

    // Calcul du temps pour atteindre l'objectif
    const timeToGoal = weeklyChange !== 0 ? Math.abs(weightDifference) / Math.abs(weeklyChange) : 0;

    const calculatedResults: Results = {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      targetCalories: Math.round(targetCalories),
      weeklyChange: Math.round(weeklyChange * 10) / 10,
      timeToGoal: Math.round(timeToGoal)
    };

    setResults(calculatedResults);
    setShowResults(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calculateCalories();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen py-12 bg-gradient-to-br from-blue-50 to-emerald-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="bg-emerald-100 rounded-full p-3">
              <Calculator className="h-8 w-8 text-emerald-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Calculatrice de Calories</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez vos besoins caloriques personnalisés selon vos objectifs et votre style de vie.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formulaire */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Vos Informations</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Âge (années)
                  </label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    required
                    min="15"
                    max="100"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="25"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sexe
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  >
                    <option value="male">Homme</option>
                    <option value="female">Femme</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Taille (cm)
                  </label>
                  <input
                    type="number"
                    name="height"
                    value={formData.height}
                    onChange={handleInputChange}
                    required
                    min="100"
                    max="250"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="175"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Poids actuel (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleInputChange}
                    required
                    min="30"
                    max="300"
                    step="0.1"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                    placeholder="70"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Poids objectif (kg)
                </label>
                <input
                  type="number"
                  name="targetWeight"
                  value={formData.targetWeight}
                  onChange={handleInputChange}
                  required
                  min="30"
                  max="300"
                  step="0.1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                  placeholder="65"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Niveau d'activité physique
                </label>
                <select
                  name="activityLevel"
                  value={formData.activityLevel}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
                >
                  {activityLevels.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Objectif
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: 'lose', label: 'Perdre', icon: TrendingUp, color: 'text-red-600 bg-red-50' },
                    { value: 'maintain', label: 'Maintenir', icon: Target, color: 'text-blue-600 bg-blue-50' },
                    { value: 'gain', label: 'Prendre', icon: TrendingUp, color: 'text-green-600 bg-green-50' }
                  ].map((goal) => {
                    const IconComponent = goal.icon;
                    return (
                      <label
                        key={goal.value}
                        className={`relative flex items-center justify-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          formData.goal === goal.value
                            ? 'border-emerald-500 bg-emerald-50'
                            : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        <input
                          type="radio"
                          name="goal"
                          value={goal.value}
                          checked={formData.goal === goal.value}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className="text-center">
                          <IconComponent className={`h-5 w-5 mx-auto mb-1 ${
                            formData.goal === goal.value ? 'text-emerald-600' : 'text-gray-400'
                          }`} />
                          <span className={`text-sm font-medium ${
                            formData.goal === goal.value ? 'text-emerald-600' : 'text-gray-600'
                          }`}>
                            {goal.label}
                          </span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold text-lg hover:from-emerald-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Calculer mes besoins
              </button>
            </form>
          </div>

          {/* Résultats */}
          <div className={`transition-all duration-500 ${showResults ? 'opacity-100' : 'opacity-50'}`}>
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Vos Résultats</h2>
              
              {results ? (
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-emerald-500 to-blue-500 rounded-xl p-6 text-white">
                    <h3 className="text-lg font-semibold mb-2">Calories recommandées par jour</h3>
                    <p className="text-3xl font-bold">{results.targetCalories} kcal</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 rounded-xl p-4">
                      <h4 className="font-semibold text-blue-900 mb-1">Métabolisme de base</h4>
                      <p className="text-2xl font-bold text-blue-600">{results.bmr} kcal</p>
                      <p className="text-sm text-blue-700 mt-1">Calories au repos</p>
                    </div>

                    <div className="bg-green-50 rounded-xl p-4">
                      <h4 className="font-semibold text-green-900 mb-1">Dépense totale</h4>
                      <p className="text-2xl font-bold text-green-600">{results.tdee} kcal</p>
                      <p className="text-sm text-green-700 mt-1">Avec activité physique</p>
                    </div>
                  </div>

                  {results.weeklyChange !== 0 && (
                    <div className="bg-amber-50 rounded-xl p-4">
                      <h4 className="font-semibold text-amber-900 mb-2">Prévisions</h4>
                      <div className="space-y-2">
                        <p className="text-amber-800">
                          <span className="font-medium">Évolution par semaine:</span> {Math.abs(results.weeklyChange)} kg
                        </p>
                        <p className="text-amber-800">
                          <span className="font-medium">Temps estimé:</span> {results.timeToGoal} semaines
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-500">
                    <div className="flex items-start">
                      <Info className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-blue-900 mb-1">Important</h4>
                        <p className="text-sm text-blue-800 leading-relaxed">
                          Ces calculs sont des estimations basées sur des formules standard. 
                          Pour un suivi personnalisé et des conseils adaptés, consultez nos coachs professionnels.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Calculator className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Remplissez le formulaire pour voir vos résultats personnalisés</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalorieCalculator;