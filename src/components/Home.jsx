import React from 'react';
import '../App.css';

const Home = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold text-center my-8">Al-basid Farms - Grape Cultivation Project</h1>

      <section className="my-8">
        <h2 className="text-3xl font-semibold mb-4">Business Proposal</h2>
        <div className="prose lg:prose-xl max-w-none">
          {/* Content from business_proposal.md will be inserted here */}
        </div>
      </section>

      <section className="my-8">
        <h2 className="text-3xl font-semibold mb-4">Market Survey Report</h2>
        <div className="prose lg:prose-xl max-w-none">
          {/* Content from market_survey_report.md will be inserted here */}
        </div>
      </section>

      <section className="my-8">
        <h2 className="text-3xl font-semibold mb-4">Implementation Guide and Recommendations</h2>
        <div className="prose lg:prose-xl max-w-none">
          {/* Content from implementation_guide.md will be inserted here */}
        </div>
      </section>
    </div>
  );
};

export default Home;


