import { Bell, Calendar } from 'lucide-react';
import { useState } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';
import { getLabel } from '../constants/localization';

export default function DashboardHeader() {
  const { selectedLanguage } = useLanguage();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateRange, setDateRange] = useState(getLabel('emp_date_this_month', selectedLanguage));

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="flex items-center justify-between px-8 py-6">
        <h1 className="text-3xl font-bold text-gray-900">{getLabel('emp_dashboard_title', selectedLanguage)}</h1>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />

          <div className="relative">
            <button
              onClick={() => setShowDatePicker(!showDatePicker)}
              className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition-all duration-200 text-sm font-medium"
            >
              <Calendar className="w-4 h-4" />
              <span>{dateRange}</span>
            </button>

            {showDatePicker && (
              <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 min-w-max z-50">
                <div className="space-y-2">
                  {['emp_date_today', 'emp_date_this_week', 'emp_date_this_month', 'emp_date_last_3_months'].map((rangeKey) => (
                    <button
                      key={rangeKey}
                      onClick={() => {
                        setDateRange(getLabel(rangeKey, selectedLanguage));
                        setShowDatePicker(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-red-50 text-gray-700 rounded transition-all"
                    >
                      {getLabel(rangeKey, selectedLanguage)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-all duration-200">
              <Bell className="w-6 h-6 text-gray-700" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-400 rounded-full"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
