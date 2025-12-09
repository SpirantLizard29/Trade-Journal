import { useState } from 'react';
import { X, TrendingUp, TrendingDown } from 'lucide-react';
import { Trade } from '../lib/supabase';

const SYMBOLS = ['BTCUSDT.P', 'ETHUSDT.P', 'SOLUSDT.P'];

interface TradeFormProps {
  onClose: () => void;
  onSubmit: (trade: {
    date: string;
    symbol: string;
    type: 'long' | 'short';
    entry_price: number;
    exit_price: number;
    quantity: number;
    notes: string;
  }) => void;
  initialDate?: string;
  initialTrade?: Trade;
}

export default function TradeForm({ onClose, onSubmit, initialDate, initialTrade }: TradeFormProps) {
  const [formData, setFormData] = useState({
    date: initialTrade?.date || initialDate || new Date().toISOString().split('T')[0],
    symbol: initialTrade?.symbol || 'BTCUSDT.P',
    type: initialTrade?.type || ('long' as 'long' | 'short'),
    entry_price: initialTrade?.entry_price.toString() || '',
    exit_price: initialTrade?.exit_price.toString() || '',
    quantity: initialTrade?.quantity.toString() || '1',
    notes: initialTrade?.notes || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const entryPrice = parseFloat(formData.entry_price);
    const exitPrice = parseFloat(formData.exit_price);
    const quantity = parseFloat(formData.quantity);

    onSubmit({
      date: formData.date,
      symbol: formData.symbol,
      type: formData.type,
      entry_price: entryPrice,
      exit_price: exitPrice,
      quantity,
      notes: formData.notes,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {initialTrade ? 'Edytuj transakcję' : 'Dodaj nową transakcję'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Symbol
                </label>
                <select
                  value={formData.symbol}
                  onChange={e => setFormData({ ...formData, symbol: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  {SYMBOLS.map(symbol => (
                    <option key={symbol} value={symbol}>
                      {symbol}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Typ transakcji
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'long' })}
                  className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                    formData.type === 'long'
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-300 hover:border-green-300'
                  }`}
                >
                  <TrendingUp className="w-5 h-5" />
                  <span className="font-semibold">Long (Kupno)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, type: 'short' })}
                  className={`p-4 rounded-lg border-2 transition-all flex items-center justify-center gap-2 ${
                    formData.type === 'short'
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-300 hover:border-red-300'
                  }`}
                >
                  <TrendingDown className="w-5 h-5" />
                  <span className="font-semibold">Short (Sprzedaż)</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cena wejścia
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.entry_price}
                  onChange={e => setFormData({ ...formData, entry_price: e.target.value })}
                  placeholder="0.00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cena wyjścia
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.exit_price}
                  onChange={e => setFormData({ ...formData, exit_price: e.target.value })}
                  placeholder="0.00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ilość
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.quantity}
                  onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                  placeholder="1"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notatki
              </label>
              <textarea
                value={formData.notes}
                onChange={e => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Dodaj notatki o transakcji..."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Anuluj
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                {initialTrade ? 'Zaktualizuj transakcję' : 'Dodaj transakcję'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
