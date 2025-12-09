import { Trash2, TrendingUp, TrendingDown, Edit } from 'lucide-react';
import { Trade } from '../lib/supabase';

interface TradeListProps {
  trades: Trade[];
  selectedDate: string | null;
  onDeleteTrade: (id: string) => void;
  onEditTrade: (trade: Trade) => void;
}

export default function TradeList({ trades, selectedDate, onDeleteTrade, onEditTrade }: TradeListProps) {
  const filteredTrades = selectedDate
    ? trades.filter(t => t.date === selectedDate)
    : trades;

  const sortedTrades = [...filteredTrades].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (sortedTrades.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="text-gray-400 mb-2">
          <TrendingUp className="w-16 h-16 mx-auto" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          {selectedDate ? 'Brak transakcji w tym dniu' : 'Brak transakcji'}
        </h3>
        <p className="text-gray-500">
          {selectedDate
            ? 'Nie dodałeś jeszcze żadnych transakcji w tym dniu.'
            : 'Zacznij dodawać transakcje aby śledzić swoje wyniki.'}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800">
          {selectedDate
            ? `Transakcje z ${new Date(selectedDate + 'T12:00:00').toLocaleDateString('pl-PL', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}`
            : 'Wszystkie transakcje'}
        </h3>
        <p className="text-sm text-gray-500 mt-1">{sortedTrades.length} transakcji</p>
      </div>

      <div className="divide-y divide-gray-200">
        {sortedTrades.map(trade => (
          <div
            key={trade.id}
            className="p-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-lg font-bold text-gray-800">{trade.symbol}</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                      trade.type === 'long'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {trade.type === 'long' ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {trade.type === 'long' ? 'Long' : 'Short'}
                  </span>
                  <span
                    className={`text-lg font-bold ${
                      Number(trade.profit_loss) >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {Number(trade.profit_loss) >= 0 ? '+' : ''}
                    {Number(trade.profit_loss).toFixed(2)} zł
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm mb-2">
                  <div>
                    <span className="text-gray-500">Wejście:</span>{' '}
                    <span className="font-medium text-gray-700">
                      {Number(trade.entry_price).toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Wyjście:</span>{' '}
                    <span className="font-medium text-gray-700">
                      {Number(trade.exit_price).toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Ilość:</span>{' '}
                    <span className="font-medium text-gray-700">{Number(trade.quantity)}</span>
                  </div>
                </div>

                {trade.notes && (
                  <p className="text-sm text-gray-600 mb-2">{trade.notes}</p>
                )}

                <div className="text-xs text-gray-400 mt-2">
                  {new Date(trade.date + 'T12:00:00').toLocaleDateString('pl-PL', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </div>
              </div>

              <div className="ml-4 flex items-center gap-2">
                <button
                  onClick={() => onEditTrade(trade)}
                  className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Edytuj transakcję"
                >
                  <Edit className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onDeleteTrade(trade.id)}
                  className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Usuń transakcję"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
