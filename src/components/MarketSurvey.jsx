import React from 'react';
import '../App.css';

const MarketSurvey = () => {
  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h1 className="text-4xl font-bold text-center mb-8 text-blue-800">Market Survey Report</h1>
      <p className="text-lg text-center mb-8 text-gray-600">Grape Farming in Nigeria</p>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-blue-700">Introduction</h2>
        <div className="prose lg:prose-lg max-w-none">
          <p>
            This market survey report provides a comprehensive analysis of the grape farming sector in Nigeria, with a specific focus on its relevance to the establishment of Al-basid Farms in Kuntaru Baure, Katsina State. The report aims to assess the current market dynamics, including demand, supply, pricing, and competition, to identify key opportunities and challenges for new entrants into the grape cultivation industry.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-blue-700">Market Overview</h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-2xl font-medium mb-3 text-green-700">Demand Analysis</h3>
            <p className="mb-4">
              Nigeria exhibits a significant and growing demand for grapes, driven by an expanding population and evolving consumer preferences for fresh produce. The increasing popularity of grapes for direct consumption has created a robust market.
            </p>
            <p>
              The surge in food imports into Nigeria, which increased by 95% in 2024, underscores the existing gap between local production and consumer needs.
            </p>
          </div>

          <div className="bg-orange-50 p-6 rounded-lg">
            <h3 className="text-2xl font-medium mb-3 text-orange-700">Supply Analysis</h3>
            <p className="mb-4">
              The current supply of grapes in Nigeria is predominantly met through imports. Countries such as South Africa, Spain, and Egypt are key exporters, collectively supplying a large percentage of the grapes consumed in Nigeria.
            </p>
            <p>
              While there are emerging local grape farms, particularly in Kaduna State, their output is not yet sufficient to meet national demand.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-2xl font-medium mb-3 text-purple-700">Pricing Analysis</h3>
            <p className="mb-4">
              Retail prices for fresh grapes, such as seedless red varieties, are around ₦6,500.00 per 500g. The average import price for grapes in 2023 was $1,426 per ton.
            </p>
            <p>
              Prices tend to escalate during off-peak seasons when local supply is limited, offering potential premiums for consistent year-round production.
            </p>
          </div>

          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="text-2xl font-medium mb-3 text-red-700">Competitive Landscape</h3>
            <p className="mb-4">
              The competitive landscape is characterized by a mix of local and international players. Imported grapes constitute a significant portion of the market.
            </p>
            <p>
              The ongoing national drive to boost local agricultural output provides a strategic advantage for domestic producers.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-blue-700">Opportunities and Challenges</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-2xl font-medium mb-4 text-green-600">Opportunities</h3>
            <div className="bg-green-50 p-4 rounded-lg">
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>High Domestic Demand:</strong> Significant and growing demand that outstrips local supply</li>
                <li><strong>Import Substitution:</strong> Substantial opportunity to replace imported grapes</li>
                <li><strong>Export Potential:</strong> Access to international markets like the EU</li>
                <li><strong>Government Support:</strong> Active promotion of agricultural development</li>
                <li><strong>Value Addition:</strong> Opportunities for processing into juice, jams, or wine</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-medium mb-4 text-red-600">Challenges</h3>
            <div className="bg-red-50 p-4 rounded-lg">
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Climate Change:</strong> Unpredictable weather patterns affecting cultivation</li>
                <li><strong>Infrastructure:</strong> Challenges in post-harvest handling and transportation</li>
                <li><strong>Variety Access:</strong> Limited access to suitable grape varieties</li>
                <li><strong>Pest & Disease:</strong> High humidity increasing disease pressure</li>
                <li><strong>Knowledge Gaps:</strong> Lack of expertise in modern viticulture</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-blue-700">Conclusion and Recommendations</h2>
        <div className="prose lg:prose-lg max-w-none">
          <p className="mb-4">
            The market survey indicates a strong and growing demand for grapes in Nigeria, presenting a significant opportunity for local production to bridge the existing supply gap largely filled by imports. While challenges exist, these can be mitigated through strategic planning and adoption of best practices.
          </p>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Key Recommendations for Al-basid Farms:</h3>
            <ul className="list-decimal pl-6 space-y-2">
              <li>Focus on climate-adapted varieties like Isabella grape</li>
              <li>Invest in modern drip irrigation systems</li>
              <li>Conduct detailed soil analysis before planting</li>
              <li>Implement Integrated Pest Management (IPM)</li>
              <li>Establish relationships with reputable seedling suppliers</li>
              <li>Plan for adequate post-harvest infrastructure</li>
              <li>Invest in continuous training for farm personnel</li>
              <li>Establish strong market linkages</li>
              <li>Explore value addition opportunities</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MarketSurvey;

