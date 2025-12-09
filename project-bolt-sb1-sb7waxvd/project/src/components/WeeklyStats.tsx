import { TrendingUp, TrendingDown, Target, Calendar } from 'lucide-react';
import { Trade } from '../lib/supabase';

interface WeeklyStatsProps {
  trades: Trade[];
  selectedDate: string | null;
}

export default function WeeklyStats({ trades, selectedDate }: WeeklyStatsProps) {
  const getWeekStart = (dateStr: string) => {
    const date = new Date(dateStr + 'T12:00:00');
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(date.setDate(diff));
  };

  const getWeekEnd = (weekStart: Date) => {
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    return weekEnd;
  };

  const weekStart = selectedDate ? getWeekStart(selectedDate) : null;
  const weekEnd = weekStart ? getWeekEnd(new Date(weekStart)) : null;

  const weeklyTrades = weekStart && weekEnd
    ? trades.filter(trade => {
        const tradeDate = new Date(trade.date + 'T12:00:00');
        return tradeDate >= weekStart && tradeDate <= weekEnd;
      })
    : [];

  const totalPL = weeklyTrades.reduce((sum, t) => sum + Number(t.profit_loss), 0);
  const winningTrades = weeklyTrades.filter(t => Number(t.profit_loss) > 0).length;
  const losingTrades = weeklyTrades.filter(t => Number(t.profit_loss) < 0).length;
  const winRate = weeklyTrades.length > 0 ? (winningTrades / weeklyTrades.length) * 100 : 0;

  if (!selectedDate) {
    return null;
  }

  const weekStartFormatted = weekStart?.toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
  });

  const weekEndFormatted = weekEnd?.toLocaleDateString('pl-PL', {
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <Calendar className="w-5 h-5" />
        Statystyki tygodnia ({weekStartFormatted} - {weekEndFormatted})
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <div className={`p-4 rounded-lg ${totalPL >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
          <div className="text-sm text-gray-600 mb-1">Całkowity P/L</div>
          <div className={`text-2xl font-bold ${totalPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {totalPL >= 0 ? '+' : ''}{totalPL.toFixed(2)} zł
          </div>
        </div>

        <div className={`p-4 rounded-lg ${winRate >= 50 ? 'bg-green-50' : 'bg-orange-50'}`}>
          <div className="text-sm text-gray-600 mb-1">Win Rate</div>
          <div className={`text-2xl font-bold ${winRate >= 50 ? 'text-green-600' : 'text-orange-600'}`}>
            {winRate.toFixed(1)}%
          </div>
        </div>

        <div className="p-4 rounded-lg bg-blue-50">
          <div className="text-sm text-gray-600 mb-1">Wygrane / Przegrane</div>
          <div className="text-2xl font-bold text-blue-600">
            {winningTrades} / {losingTrades}
          </div>
        </div>

        <div className="p-4 rounded-lg bg-gray-50">
          <div className="text-sm text-gray-600 mb-1">Liczba transakcji</div>
          <div className="text-2xl font-bold text-gray-700">{weeklyTrades.length}</div>
        </div>
      </div>
    </div>
  );
}
