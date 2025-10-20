import React from 'react';

interface FunnelChartProps {
  data: { stage: string; count: number }[];
}

const FunnelChart: React.FC<FunnelChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="flex items-center justify-center h-full text-text-secondary">No data available</div>;
  }

  const colors = ['#244293', '#2a52be', '#3b82f6', '#60a5fa', '#93c5fd'];
  const total = data[0].count;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-4">
      {data.map((item, index) => {
        const prevCount = index > 0 ? data[index - 1].count : total;
        const conversionRate = prevCount > 0 ? ((item.count / prevCount) * 100).toFixed(1) : '0.0';
        const overallConversion = total > 0 ? ((item.count / total) * 100).toFixed(1) : '0.0';
        
        const segmentWidth = 60 + (40 * (item.count / total)); // % of max width

        return (
          <div key={item.stage} className="relative w-full flex flex-col items-center">
            {/* Conversion rate arrow */}
            {index > 0 && (
              <div className="flex flex-col items-center my-2 text-text-secondary">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 16L12 4M12 16L8 12M12 16L16 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-xs font-semibold text-green-600">{conversionRate}%</span>
              </div>
            )}
            
            {/* Funnel Segment */}
            <div className="relative text-white font-bold flex items-center justify-center" style={{ width: `${segmentWidth}%` }}>
              <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="w-full h-12">
                <polygon points="0,0 100,0 90,20 10,20" style={{ fill: colors[index % colors.length] }} />
              </svg>
              <div className="absolute text-center">
                <p className="text-sm">{item.stage}</p>
                <p className="text-lg">{item.count.toLocaleString()}</p>
              </div>
            </div>
             <p className="text-xs text-text-secondary mt-1">Overall: {overallConversion}%</p>
          </div>
        );
      })}
    </div>
  );
};

export default FunnelChart;