import { TrendingUp, TrendingDown, Target, Calendar } from 'lucide-react';
import { Trade } from '../lib/supabase';

interface StatisticsProps {
  trades: Trade[];
}

export default function Statistics({ trades }: StatisticsProps) {
  const totalTrades = trades.length;
  const winningTrades = trades.filter(t => Number(t.profit_loss) > 0).length;
  const losingTrades = trades.filter(t => Number(t.profit_loss) < 0).length;
  const winRate = totalTrades > 0 ? (winningTrades / totalTrades) * 100 : 0;

  const totalPL = trades.reduce((sum, t) => sum + Number(t.profit_loss), 0);
  const avgWin = winningTrades > 0
    ? trades.filter(t => Number(t.profit_loss) > 0).reduce((sum, t) => sum + Number(t.profit_loss), 0) / winningTrades
    : 0;
  const avgLoss = losingTrades > 0
    ? trades.filter(t => Number(t.profit_loss) < 0).reduce((sum, t) => sum + Number(t.profit_loss), 0) / losingTrades
    : 0;

  const stats = [
    {
      label: 'Całkowity P/L',
      value: `${totalPL >= 0 ? '+' : ''}${totalPL.toFixed(2)} zł`,
      icon: totalPL >= 0 ? TrendingUp : TrendingDown,
      color: totalPL >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: totalPL >= 0 ? 'bg-green-50' : 'bg-red-50',
    },
    {
      label: 'Win Rate',
      value: `${winRate.toFixed(1)}%`,
      icon: Target,
      color: winRate >= 50 ? 'text-green-600' : 'text-orange-600',
      bgColor: winRate >= 50 ? 'bg-green-50' : 'bg-orange-50',
    },
    {
      label: 'Liczba transakcji',
      value: totalTrades.toString(),
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'Wygrane / Przegrane',
      value: `${winningTrades} / ${losingTrades}`,
      icon: TrendingUp,
      color: 'text-gray-700',
      bgColor: 'bg-gray-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`${stat.bgColor} rounded-lg p-6 border border-gray-200 transition-all hover:shadow-md`}
        >
          <div className="flex items-center justify-between mb-2">
            <stat.icon className={`w-8 h-8 ${stat.color}`} />
          </div>
          <div className={`text-3xl font-bold ${stat.color} mb-1`}>
            {stat.value}
          </div>
          <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
        </div>
      ))}

      {totalTrades > 0 && (
        <>
          <div className="bg-green-50 rounded-lg p-6 border border-gray-200">
            <div className="text-sm text-gray-600 font-medium mb-1">Średnia wygrana</div>
            <div className="text-2xl font-bold text-green-600">
              +{avgWin.toFixed(2)} zł
            </div>
          </div>
          <div className="bg-red-50 rounded-lg p-6 border border-gray-200">
            <div className="text-sm text-gray-600 font-medium mb-1">Średnia strata</div>
            <div className="text-2xl font-bold text-red-600">
              {avgLoss.toFixed(2)} zł
            </div>
          </div>
        </>
      )}
    </div>
  );
}
