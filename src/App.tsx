import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./Componets/Sidebar";
import MainContent from "./Componets/MainContent";
import { ProductCard } from "./Componets/ProductCard";
import Topsellers from "./Componets/Topsellers";
import PopularBlock from "./Componets/PopularBlock";
import Hero from "./Componets/Hero";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        {/* OLD FLEX LAYOUT */}
        <div className="flex flex-col lg:flex-row">
          {/* Sidebar (OLD POSITION) */}
          <div className="lg:w-64 w-full ">
            <Sidebar />
          </div>

          {/* Main Content Area */}
          <div className="flex-1 p-5">
            {/* Hero stays on top (OLD BEHAVIOR) */}
            <Hero />

            {/* Content + Right Widgets (OLD STYLE) */}
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Main Content */}
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<MainContent />} />
                  <Route path="/product/:id" element={<ProductCard />} />
                </Routes>
              </div>

              {/* Right Side Widgets */}
              <div className="lg:w-[22rem] space-y-6">
                <Topsellers />
                <PopularBlock />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
