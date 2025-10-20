

import React from 'react';
import { TableRow } from '../types';

interface DataTableProps {
  title: string;
  headers: string[];
  data: TableRow[];
  // FIX: Added isEmbedded prop to allow rendering the table without the card wrapper.
  isEmbedded?: boolean;
}

const DataTable: React.FC<DataTableProps> = ({ title, headers, data, isEmbedded }) => {
  // FIX: Extracted table content to be reused.
  const tableContent = (
    <div className="overflow-x-auto flex-grow">
      <table className="w-full text-sm text-left text-text-secondary">
        <thead className="text-xs text-text-primary uppercase bg-slate-50">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="px-6 py-3">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="bg-white border-b hover:bg-slate-50">
              {headers.map((header) => (
                <td key={`${header}-${index}`} className="px-6 py-4 font-medium text-text-primary whitespace-nowrap">
                  {row[header.toLowerCase().replace(' ', '')]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // FIX: Conditionally render only the table if it's embedded in another component.
  if (isEmbedded) {
    return tableContent;
  }

  return (
    <div className="bg-card p-6 rounded-xl shadow-sm border border-slate-200 h-full flex flex-col">
      <h3 className="text-lg font-semibold text-text-primary mb-4">{title}</h3>
      {tableContent}
    </div>
  );
};

export default DataTable;
