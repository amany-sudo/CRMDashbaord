import React from 'react';

interface KanbanCard {
  id: string | number;
  title: string;
  description?: string;
  tags?: string[];
}

interface KanbanColumn {
  id: string;
  title:string;
  cards: KanbanCard[];
}

interface KanbanViewProps {
  columns: KanbanColumn[];
}

const KanbanView: React.FC<KanbanViewProps> = ({ columns }) => {
  return (
    <div className="flex space-x-4 overflow-x-auto h-full p-1">
      {columns.map(column => (
        <div key={column.id} className="bg-slate-100 rounded-lg p-3 w-64 lg:w-80 flex-shrink-0 h-full flex flex-col">
          <h4 className="text-md font-semibold text-text-primary mb-3 px-1">{column.title} ({column.cards.length})</h4>
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {column.cards.length > 0 ? column.cards.map(card => (
              <div key={card.id} className="bg-white rounded-md shadow-sm p-3 border border-slate-200">
                <p className="font-semibold text-sm text-text-primary">{card.title}</p>
                {card.description && <p className="text-xs text-text-secondary mt-1">{card.description}</p>}
                {card.tags && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {card.tags.map(tag => (
                      <span key={tag} className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            )) : (
                <div className="flex items-center justify-center h-full text-sm text-slate-400">No customers</div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanView;
