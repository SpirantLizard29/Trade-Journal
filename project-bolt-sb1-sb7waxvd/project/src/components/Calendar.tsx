import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Trade } from '../lib/supabase';

interface CalendarProps {
  currentDate: Date;
  trades: Trade[];
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onDateClick: (date: string) => void;
  selectedDate: string | null;
}

export default function Calendar({
  currentDate,
  trades,
  onPrevMonth,
  onNextMonth,
  onDateClick,
  selectedDate,
}: CalendarProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  const monthNames = [
    'Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec',
    'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień'
  ];

  const dayNames = ['Ndz', 'Pon', 'Wt', 'Śr', 'Czw', 'Pt', 'Sob'];

  const days = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const getTradesForDate = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return trades.filter(trade => trade.date === dateStr);
  };

  const getTotalPL = (dayTrades: Trade[]) => {
    return dayTrades.reduce((sum, trade) => sum + Number(trade.profit_loss), 0);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          {monthNames[month]} {year}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={onPrevMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={onNextMonth}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {dayNames.map(day => (
          <div key={day} className="text-center text-sm font-semibold text-gray-600 py-2">
            {day}
          </div>
        ))}

        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="aspect-square" />;
          }

          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const dayTrades = getTradesForDate(day);
          const totalPL = getTotalPL(dayTrades);
          const isSelected = selectedDate === dateStr;
          const isToday = new Date().toISOString().split('T')[0] === dateStr;

          return (
            <button
              key={day}
              onClick={() => onDateClick(dateStr)}
              className={`aspect-square p-2 rounded-lg border-2 transition-all hover:border-blue-400 ${
                isSelected
                  ? 'border-blue-500 bg-blue-50'
                  : isToday
                  ? 'border-gray-300 bg-gray-50'
                  : 'border-gray-200'
              }`}
            >
              <div className="text-sm font-medium text-gray-700">{day}</div>
              {dayTrades.length > 0 && (
                <div className="mt-1">
                  <div className="text-xs text-gray-500">{dayTrades.length} trade{dayTrades.length > 1 ? 's' : ''}</div>
                  <div className={`text-xs font-semibold ${totalPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {totalPL >= 0 ? '+' : ''}{totalPL.toFixed(2)}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
