
import React from 'react';

interface HeatmapTableProps {
  title: string;
  data: { [key: string]: string | number }[];
  rowHeader: string;
  columnHeaders: string[];
}

const HeatmapTable: React.FC<HeatmapTableProps> = ({ title, data, rowHeader, columnHeaders }) => {
  // Find the max value in the dataset for color scaling
  const maxValue = data.reduce((max, row) => {
    const rowMax = columnHeaders.reduce((colMax, header) => {
      const value = row[header] as number;
      return value > colMax ? value : colMax;
    }, 0);
    return rowMax > max ? rowMax : max;
  }, 0);

  const getColor = (value: number) => {
    const intensity = maxValue > 0 ? value / maxValue : 0;
    // Using brand-primary color #244293 -> rgb(36, 66, 147)
    return `rgba(36, 66, 147, ${intensity.toFixed(2)})`;
  };

  return (
    <div className="bg-card p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
      <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>
      <div className="overflow-x-auto flex-grow">
        <table className="w-full text-sm text-center text-text-secondary border-collapse">
          <thead className="text-xs text-text-primary uppercase bg-slate-50">
            <tr>
              <th scope="col" className="px-4 py-3 text-left">{rowHeader}</th>
              {columnHeaders.map((header) => (
                <th key={header} scope="col" className="px-4 py-3">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="bg-white border-b hover:bg-slate-50">
                <td className="px-4 py-4 font-medium text-text-primary whitespace-nowrap text-left">{row[rowHeader]}</td>
                {columnHeaders.map((header) => (
                  <td key={header} className="px-4 py-4 font-semibold text-white" style={{ backgroundColor: getColor(row[header] as number) }}>{row[header]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HeatmapTable;
