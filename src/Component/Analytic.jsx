import React from 'react';

const Analytic = () => {
  // Sample data for demonstration
  const metrics = [
    { label: 'Total Posts', value: 125, change: '+10% from last month' },
    { label: 'Engagement Rate', value: '3.5%', change: '+0.5% from last month' },
    { label: 'Followers Gained', value: 450, change: '+15% from last month' },
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Analytics Dashboard</h1>

        {/* Metrics Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-gray-800 p-6 rounded-lg shadow-md">
              <h2 className="text-lg font-semibold mb-2">{metric.label}</h2>
              <p className="text-2xl font-bold text-blue-400">{metric.value}</p>
              <p className="text-sm text-gray-300">{metric.change}</p>
            </div>
          ))}
        </section>

        {/* Placeholder Chart Section */}
        <section className="bg-gray-800 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Engagement Over Time</h2>
          <div className="h-64 flex items-center justify-center bg-gray-700 rounded">
            <p className="text-gray-300">
              [Placeholder for Chart - Integrate with Chart.js or similar for real data]
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Analytic;