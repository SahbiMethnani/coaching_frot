import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import OnlineCoaching from './pages/OnlineCoaching';
import NutritionPrograms from './pages/NutritionPrograms';
import WorkoutPrograms from './pages/WorkoutPrograms';
import Products from './pages/Products';
import CalorieCalculator from './pages/CalorieCalculator';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/coaching-en-ligne" element={<OnlineCoaching />} />
          <Route path="/programmes-nutrition" element={<NutritionPrograms />} />
          <Route path="/programmes-entrainement" element={<WorkoutPrograms />} />
          <Route path="/produits" element={<Products />} />
          <Route path="/calculatrice-calories" element={<CalorieCalculator />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;