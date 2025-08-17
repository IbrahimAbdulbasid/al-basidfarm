import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import BusinessProposal from './components/BusinessProposal';
import MarketSurvey from './components/MarketSurvey';
import ImplementationGuide from './components/ImplementationGuide';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-green-700 p-4 shadow-md">
          <ul className="flex justify-center space-x-6">
            <li>
              <Link to="/business-proposal" className="text-white hover:text-green-200 text-lg font-medium">
                Business Proposal
              </Link>
            </li>
            <li>
              <Link to="/market-survey" className="text-white hover:text-green-200 text-lg font-medium">
                Market Survey
              </Link>
            </li>
            <li>
              <Link to="/implementation-guide" className="text-white hover:text-green-200 text-lg font-medium">
                Implementation Guide
              </Link>
            </li>
          </ul>
        </nav>

        <main className="py-8">
          <Routes>
            <Route path="/business-proposal" element={<BusinessProposal />} />
            <Route path="/market-survey" element={<MarketSurvey />} />
            <Route path="/implementation-guide" element={<ImplementationGuide />} />
            <Route path="/" element={
              <div className="container mx-auto p-4 text-center">
                <h1 className="text-5xl font-extrabold text-green-800 mb-6">Welcome to Al-basid Farms</h1>
                <p className="text-xl text-gray-700 mb-8">Your comprehensive resource for grape cultivation in Nigeria.</p>
                <p className="text-lg text-gray-600">Please select a document from the navigation bar above to get started.</p>
              </div>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
