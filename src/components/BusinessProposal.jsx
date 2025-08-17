import React from 'react';
import '../App.css';

const BusinessProposal = () => {
  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h1 className="text-4xl font-bold text-center mb-8 text-green-800">Business Proposal: Al-basid Farms</h1>
      <p className="text-lg text-center mb-8 text-gray-600">Grape Cultivation in Kuntaru Baure, Katsina State, Nigeria</p>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-green-700">Executive Summary</h2>
        <div className="prose lg:prose-lg max-w-none">
          <p>
            Al-basid Farms is a new agricultural venture poised to establish a commercial grape farm in Kuntaru Baure Local Government Area, Katsina State, Nigeria. Leveraging the region's agricultural potential and addressing the significant demand-supply gap for grapes in Nigeria, Al-basid Farms aims to become a leading producer of high-quality grapes for both the local market and potential export.
          </p>
          <p>
            This proposal outlines the strategic plan for establishing a sustainable and profitable grape cultivation business, encompassing detailed market analysis, operational strategies, and financial projections. The venture will capitalize on the growing consumer demand for grapes in Nigeria, which is currently heavily reliant on imports, and contribute to the nation's food security and economic diversification efforts.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-green-700">Company Description</h2>
        <div className="prose lg:prose-lg max-w-none">
          <p>
            Al-basid Farms is a newly established agricultural enterprise dedicated to the cultivation and distribution of grapes in Nigeria. Located in Kuntaru Baure Local Government Area, Katsina State, the farm benefits from the region's agricultural focus and the state government's commitment to agricultural development.
          </p>
          <p>
            The company's mission is to cultivate premium quality grapes using sustainable and modern farming techniques, contributing to local food production, creating employment opportunities, and fostering economic growth within the community. Al-basid Farms is committed to environmental stewardship, aiming to implement efficient water management systems and responsible land use practices.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-green-700">Market Analysis</h2>
        
        <div className="mb-6">
          <h3 className="text-2xl font-medium mb-3 text-green-600">Demand for Grapes in Nigeria</h3>
          <p className="mb-4">
            Nigeria presents a robust and expanding market for grapes. The demand for grapes, both for fresh consumption and various processed products, has been steadily increasing across the country. This growing appetite is evident from the success of existing grape farms, particularly in Kaduna State, which has emerged as a significant grape-producing hub.
          </p>
          <p>
            Nigeria's current reliance on food imports, which saw a 95% surge in 2024, underscores the critical need and immense opportunity for increased local food production, including grapes.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="text-2xl font-medium mb-3 text-green-600">Supply and Competition</h3>
          <p className="mb-4">
            Despite the growing demand, Nigeria's domestic grape production currently falls short, leading to a heavy dependence on imports. Major grape suppliers to Nigeria include South Africa, Spain, and Egypt, collectively accounting for a significant share of the total imported grapes.
          </p>
          <p>
            This reliance on foreign supply highlights a substantial gap in the local market that Al-basid Farms aims to fill.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="text-2xl font-medium mb-3 text-green-600">Pricing and Market Value</h3>
          <p className="mb-4">
            The pricing of grapes in Nigeria reflects the current demand-supply dynamics, with retail prices for seedless red grapes ranging around ₦6,500.00 per 500g. The average import price for grapes in 2023 stood at $1,426 per ton, signifying a considerable market value for the commodity.
          </p>
          <p>
            A notable market characteristic is the seasonal fluctuation in prices, with grape prices typically increasing during off-season periods when local supply is scarce.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-green-700">Products and Services</h2>
        <div className="prose lg:prose-lg max-w-none">
          <p>
            Al-basid Farms will primarily focus on the cultivation and supply of fresh table grapes for direct consumption. The initial product offering will include varieties best suited for the Katsina State climate, emphasizing quality, freshness, and taste.
          </p>
          
          <h3 className="text-xl font-medium mt-6 mb-3">Fresh Table Grapes</h3>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Variety Selection:</strong> Isabella grape as the primary variety due to its resilience and suitability for warm climates</li>
            <li><strong>Quality Control:</strong> Rigorous quality control from cultivation to packaging</li>
            <li><strong>Packaging:</strong> Consumer-friendly formats with Al-basid Farms branding</li>
          </ul>

          <h3 className="text-xl font-medium mt-6 mb-3">Future Opportunities</h3>
          <ul className="list-disc pl-6">
            <li>Processed grape products (juice, jams)</li>
            <li>Grape seed oil production</li>
            <li>Agri-tourism development</li>
            <li>Consultancy and training services</li>
            <li>Seedling supply for other farmers</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-green-700">Operational Plan</h2>
        <div className="prose lg:prose-lg max-w-none">
          <h3 className="text-xl font-medium mb-3">Site Selection and Preparation</h3>
          <p className="mb-4">
            The ideal site will have gentle slopes for good drainage, ample sunlight exposure, easy accessibility, and proximity to a reliable water source. Site preparation will include land clearing, leveling, comprehensive soil analysis, and deep tillage.
          </p>

          <h3 className="text-xl font-medium mb-3">Vineyard Establishment</h3>
          <p className="mb-4">
            Focus on disease-resistant grape varieties suitable for tropical climates, with proper spacing, training systems, and irrigation infrastructure. The Isabella grape will be the primary variety for initial cultivation.
          </p>

          <h3 className="text-xl font-medium mb-3">Water Management</h3>
          <p>
            Implementation of efficient drip irrigation systems to ensure optimal water use and targeted nutrient delivery, crucial for success in Katsina State's climate.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-green-700">Financial Projections</h2>
        <div className="prose lg:prose-lg max-w-none">
          <p className="mb-4">
            Financial projections are based on assumptions regarding initial investment, operational costs, yield, and market prices over a five-year period. Grapevines typically start producing a small crop in Year 2, with significant production beginning in Year 3.
          </p>
          
          <div className="bg-green-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2">Key Investment Areas:</h4>
            <ul className="list-disc pl-6">
              <li>Land preparation and soil amendment</li>
              <li>Grape seedlings and planting</li>
              <li>Irrigation system installation</li>
              <li>Trellis and support structures</li>
              <li>Farm equipment and tools</li>
              <li>Initial operational costs</li>
            </ul>
          </div>

          <p>
            The venture is expected to achieve profitability by Year 3, with positive returns driven by the strong market demand and strategic positioning in the Nigerian grape market.
          </p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 text-green-700">Funding Request</h2>
        <div className="prose lg:prose-lg max-w-none">
          <p className="mb-4">
            Al-basid Farms is seeking funding to establish and operationalize the commercial grape farm. This funding will cover initial capital expenditures for land preparation, vineyard establishment, irrigation system installation, purchase of essential farm equipment, and initial operational costs.
          </p>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Investment Opportunity:</h4>
            <p>
              Investing in Al-basid Farms presents a compelling opportunity to participate in a high-growth agricultural sector in Nigeria, with potential for significant returns while contributing positively to the local economy through job creation and food security.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessProposal;

