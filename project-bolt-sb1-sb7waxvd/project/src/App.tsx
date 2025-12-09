import { useState, useEffect } from 'react';
import { Plus, BookOpen } from 'lucide-react';
import { supabase, Trade } from './lib/supabase';
import Calendar from './components/Calendar';
import TradeForm from './components/TradeForm';
import Statistics from './components/Statistics';
import TradeList from './components/TradeList';
import WeeklyStats from './components/WeeklyStats';

function App() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingTrade, setEditingTrade] = useState<Trade | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTrades();
  }, []);

  const loadTrades = async () => {
    try {
      const { data, error } = await supabase
        .from('trades')
        .select('*')
        .order('date', { ascending: false });

      if (error) throw error;
      setTrades(data || []);
    } catch (error) {
      console.error('Error loading trades:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTrade = async (tradeData: {
    date: string;
    symbol: string;
    type: 'long' | 'short';
    entry_price: number;
    exit_price: number;
    quantity: number;
    notes: string;
  }) => {
    try {
      const profitLoss =
        tradeData.type === 'long'
          ? (tradeData.exit_price - tradeData.entry_price) * tradeData.quantity
          : (tradeData.entry_price - tradeData.exit_price) * tradeData.quantity;

      if (editingTrade) {
        const { error } = await supabase
          .from('trades')
          .update({
            ...tradeData,
            profit_loss: profitLoss,
          })
          .eq('id', editingTrade.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('trades').insert([
          {
            ...tradeData,
            profit_loss: profitLoss,
          },
        ]);

        if (error) throw error;
      }

      setEditingTrade(null);
      await loadTrades();
    } catch (error) {
      console.error('Error saving trade:', error);
    }
  };

  const handleDeleteTrade = async (id: string) => {
    if (!confirm('Czy na pewno chcesz usunąć tę transakcję?')) return;

    try {
      const { error } = await supabase.from('trades').delete().eq('id', id);

      if (error) throw error;
      await loadTrades();
    } catch (error) {
      console.error('Error deleting trade:', error);
    }
  };

  const handleEditTrade = (trade: Trade) => {
    setEditingTrade(trade);
    setShowForm(true);
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const handleDateClick = (date: string) => {
    setSelectedDate(selectedDate === date ? null : date);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Ładowanie...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-3 rounded-lg">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Trading Journal</h1>
                <p className="text-gray-600">Śledź swoje transakcje i analizuj wyniki</p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5" />
              Dodaj transakcję
            </button>
          </div>
        </header>

        <div className="mb-8">
          <Statistics trades={trades} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Calendar
              currentDate={currentDate}
              trades={trades}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
              onDateClick={handleDateClick}
              selectedDate={selectedDate}
            />
            {selectedDate && <div className="mt-6"><WeeklyStats trades={trades} selectedDate={selectedDate} /></div>}
          </div>

          <div className="lg:col-span-1">
            <TradeList
              trades={trades}
              selectedDate={selectedDate}
              onDeleteTrade={handleDeleteTrade}
              onEditTrade={handleEditTrade}
            />
          </div>
        </div>

        {selectedDate && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setSelectedDate(null)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Pokaż wszystkie transakcje
            </button>
          </div>
        )}
      </div>

      {showForm && (
        <TradeForm
          onClose={() => {
            setShowForm(false);
            setEditingTrade(null);
          }}
          onSubmit={handleAddTrade}
          initialDate={selectedDate || undefined}
          initialTrade={editingTrade || undefined}
        />
      )}
    </div>
  );
}

export default App;
