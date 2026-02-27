import { useState, useEffect } from 'react';
import { Users, FileText, LayoutGrid, Settings, Upload, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { Toast } from '../components/Toast';
import { useLanguage } from '../context/LanguageContext';
import { Language, getLabel } from '../constants/localization';
import { SharedNavbar } from '../components/SharedNavbar';

// ═══════════════════════════════════════════════════════════════════════════
// DEPRECATED - LOCALIZATION NOW IN src/constants/localization.ts
// ═══════════════════════════════════════════════════════════════════════════



function HRSidebar({ active, lang }: { active: string; lang: Language }) {
  const items = [
    { id: 'dashboard', labelKey: 'sidebar_dashboard', icon: LayoutGrid },
    { id: 'employees', labelKey: 'sidebar_employees', icon: Users },
    { id: 'policies', labelKey: 'sidebar_policies', icon: FileText },
    { id: 'settings', labelKey: 'sidebar_settings', icon: Settings },
  ];

  return (
    <div className="w-20 bg-slate-900 text-gray-300 flex flex-col items-center justify-top fixed h-screen border-r border-slate-800 z-50">
      <div className="mb-12">
        {/* branding removed */}
      </div>
      {items.map((it) => {
        const Icon = it.icon;
        const isActive = active === it.id;
        return (
          <button
            key={it.id}
            className={`mb-6 p-3 rounded-xl transition-all duration-300 group relative ${isActive
              ? 'bg-red-700 text-white shadow-lg shadow-red-900/50'
              : 'text-gray-400 hover:text-white hover:bg-slate-800'
              }`}
          >
            <Icon className="w-6 h-6" strokeWidth={1.5} />
            <div className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-xl">
              {getLabel(it.labelKey, lang)}
            </div>
          </button>
        );
      })}
    </div>
  );
}

function KPICard({
  labelKey,
  value,
  delta,
  isPositive,
  index,
  lang
}: {
  labelKey: string;
  value: string;
  delta: number;
  isPositive: boolean;
  index: number;
  lang: Language;
}) {
  return (
    <div
      className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 min-h-[160px]"
      style={{
        animation: `slideUpFade 0.6s ease-out ${index * 0.1}s both`
      }}
    >
      <p className="text-sm font-medium text-gray-500 mb-2 uppercase tracking-wide">{getLabel(labelKey, lang)}</p>
      <h3 className="text-4xl font-bold text-gray-900 mb-3">{value}</h3>
      <div className="flex items-center gap-2">
        {isPositive ? (
          <TrendingUp className="w-4 h-4 text-green-600" strokeWidth={2.5} />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-600" strokeWidth={2.5} />
        )}
        <span className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}{delta}%
        </span>
        <span className="text-xs text-gray-400 ml-1">
          {getLabel('hr_vs_last_month', lang)}
        </span>
      </div>
    </div>
  );
}

export default function HRDashboard() {
  const { selectedLanguage } = useLanguage();
  const [dropState, setDropState] = useState<'idle' | 'extracting'>('idle');
  const [showToast, setShowToast] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Trigger visual transition when language changes
  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 400);

    // Placeholder for real API calls:
    // fetch(`/api/hr-data?lang=${selectedLanguage}`)
    //   .then(res => res.json())
    //   .then(data => {
    //     // Update dashboard data with translated content
    //   })
    //   .catch(err => console.error('API Error:', err));

    return () => clearTimeout(timer);
  }, [selectedLanguage]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDropState('extracting');
    setTimeout(() => setDropState('idle'), 3000);
  };

  const handleClarify = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-system">
      <style>{`
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Telugu', sans-serif;
        }
      `}</style>

      <SharedNavbar />

      <div className="flex flex-1">
        <HRSidebar active="dashboard" lang={selectedLanguage} />

        <div className="flex-1 ml-20">
          <header className={`bg-white border-b border-gray-100 px-8 py-6 sticky top-0 z-30 backdrop-blur-lg bg-white/100 transition-all duration-400 ${isTransitioning ? 'opacity-60' : 'opacity-100'
            }`}>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{getLabel('hr_dashboard_title', selectedLanguage)}</h1>
                <p className="text-gray-500 mt-1 text-sm">{getLabel('hr_dashboard_subtitle', selectedLanguage)}</p>
              </div>
              <div className="flex items-center gap-4">
                <button className="px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all duration-200">
                  {getLabel('hr_btn_export', selectedLanguage)}
                </button>
                <div className="text-gray-700 font-semibold">
                  {getLabel('hr_profile_label', selectedLanguage)}
                </div>
              </div>
            </div>
          </header>

          <div className={`p-8 transition-all duration-400 ${isTransitioning ? 'opacity-60 blur-sm' : 'opacity-100 blur-none'}`}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <KPICard labelKey="hr_kpi_total_employees" value="1,240" delta={12} isPositive={true} index={0} lang={selectedLanguage} />
              <KPICard labelKey="hr_kpi_active_policies" value="12" delta={0} isPositive={true} index={1} lang={selectedLanguage} />
              <KPICard labelKey="hr_kpi_avg_completion" value="84%" delta={5} isPositive={true} index={2} lang={selectedLanguage} />
              <KPICard labelKey="hr_kpi_critical_risks" value="3" delta={0} isPositive={false} index={3} lang={selectedLanguage} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div
                className="lg:col-span-5 bg-gradient-to-br from-red-50 to-white rounded-2xl border border-red-100 p-6 hover:shadow-2xl transition-all duration-300 min-h-max"
                style={{ animation: 'slideUpFade 0.6s ease-out 0.4s both' }}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-600/30">
                    <AlertCircle className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900">{getLabel('hr_section_risk_radar', selectedLanguage)}</h2>
                    <p className="text-sm text-gray-600 mt-1">{getLabel('hr_section_risk_subtitle', selectedLanguage)}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-red-200/50 hover:border-red-300 transition-all duration-200">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                          <p className="font-semibold text-red-700 text-sm">{getLabel('hr_risk_critical_alert', selectedLanguage)}</p>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {getLabel('hr_risk_critical_desc', selectedLanguage)}
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white text-xs font-semibold rounded-lg whitespace-nowrap transition-all duration-200 shadow-lg shadow-red-600/30 hover:shadow-xl hover:scale-105">
                        {getLabel('hr_btn_take_action', selectedLanguage)}
                      </button>
                    </div>
                  </div>

                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-yellow-200/50 hover:border-yellow-300 transition-all duration-200">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
                          <p className="font-semibold text-yellow-700 text-sm">{getLabel('hr_risk_warning_title', selectedLanguage)}</p>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {getLabel('hr_risk_warning_desc', selectedLanguage)}
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white text-xs font-semibold rounded-lg whitespace-nowrap transition-all duration-200 shadow-lg shadow-red-600/30 hover:scale-105">
                        {getLabel('hr_btn_take_action', selectedLanguage)}
                      </button>
                    </div>
                  </div>

                  <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-gray-200 hover:border-gray-300 transition-all duration-200">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <p className="font-semibold text-blue-700 text-sm">{getLabel('hr_risk_info_title', selectedLanguage)}</p>
                        </div>
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {getLabel('hr_risk_info_desc', selectedLanguage)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="lg:col-span-4 bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 min-h-max"
                style={{ animation: 'slideUpFade 0.6s ease-out 0.5s both' }}
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-900">{getLabel('hr_section_knowledge_gaps', selectedLanguage)}</h2>
                  <button
                    onClick={handleClarify}
                    className="px-3 py-1.5 bg-red-700 hover:bg-red-800 text-white text-xs font-semibold rounded-lg transition-all duration-200 shadow-lg shadow-red-600/30 hover:scale-105 flex items-center gap-1.5"
                  >
                    <span className="text-sm">✨</span>
                    {getLabel('hr_btn_ai_clarify', selectedLanguage)}
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-semibold text-gray-900">{getLabel('hr_gap_safety_protocols', selectedLanguage)}</span>
                      <span className="text-xs font-bold text-red-700 bg-red-50 px-2 py-1 rounded-full">{getLabel('hr_gap_safety_tag', selectedLanguage)}</span>
                    </div>
                    <div className="relative w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                          width: '85%',
                          background: 'linear-gradient(90deg, #fde68a, #dc2626)',
                        }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">{getLabel('hr_gap_safety_desc', selectedLanguage)}</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-semibold text-gray-900">{getLabel('hr_gap_payroll_leave', selectedLanguage)}</span>
                      <span className="text-xs font-bold text-yellow-700 bg-yellow-50 px-2 py-1 rounded-full">{getLabel('hr_gap_payroll_tag', selectedLanguage)}</span>
                    </div>
                    <div className="relative w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                          width: '55%',
                          background: 'linear-gradient(90deg, #fef3c7, #f59e0b)',
                        }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">{getLabel('hr_gap_payroll_desc', selectedLanguage)}</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-semibold text-gray-900">{getLabel('hr_gap_conduct', selectedLanguage)}</span>
                      <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded-full">{getLabel('hr_gap_conduct_tag', selectedLanguage)}</span>
                    </div>
                    <div className="relative w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div className="absolute inset-y-0 left-0 bg-green-500 rounded-full" style={{ width: '25%' }} />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">{getLabel('hr_gap_conduct_desc', selectedLanguage)}</p>
                  </div>
                </div>
              </div>

              <div
                className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 min-h-max"
                style={{ animation: 'slideUpFade 0.6s ease-out 0.6s both' }}
              >
                <h2 className="text-xl font-bold text-gray-900 mb-6">{getLabel('hr_section_upload_policy', selectedLanguage)}</h2>
                <div
                  className={`flex flex-col items-center justify-center h-56 border-2 border-dashed rounded-xl transition-all duration-300 ${dropState === 'extracting'
                    ? 'border-red-500 bg-red-50 shadow-xl'
                    : 'border-gray-300 hover:border-red-500 hover:bg-red-50/30'
                    }`}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                >
                  <Upload
                    className={`w-12 h-12 mb-3 transition-all duration-300 ${dropState === 'extracting' ? 'text-red-700 animate-bounce' : 'text-gray-400'
                      }`}
                    strokeWidth={1.5}
                  />
                  {dropState === 'idle' ? (
                    <>
                      <p className="text-sm text-gray-600 text-center font-medium">{getLabel('hr_upload_drag_drop', selectedLanguage)}</p>
                      <p className="text-xs text-gray-400 text-center mt-1">{getLabel('hr_upload_browse', selectedLanguage)}</p>
                    </>
                  ) : (
                    <p className="text-sm text-red-700 font-semibold text-center">{getLabel('hr_upload_extracting', selectedLanguage)}</p>
                  )}
                </div>
              </div>

              <div
                className="lg:col-span-5 bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 min-h-max"
                style={{ animation: 'slideUpFade 0.6s ease-out 0.7s both' }}
              >
                <h2 className="text-xl font-bold text-gray-900 mb-6">{getLabel('hr_section_workforce_completion', selectedLanguage)}</h2>
                <div className="flex items-center justify-center mb-4">
                  <svg viewBox="0 0 160 160" className="w-56 h-56">
                    <defs>
                      <linearGradient id="donut-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#dc2626" />
                        <stop offset="100%" stopColor="#991b1b" />
                      </linearGradient>
                    </defs>
                    <circle cx="80" cy="80" r="60" fill="none" stroke="#f3f4f6" strokeWidth="16" />
                    <circle
                      cx="80"
                      cy="80"
                      r="60"
                      fill="none"
                      stroke="url(#donut-gradient)"
                      strokeWidth="16"
                      strokeDasharray={`${(84 / 100) * 2 * Math.PI * 60} ${2 * Math.PI * 60}`}
                      strokeLinecap="round"
                      style={{
                        transformOrigin: '80px 80px',
                        transform: 'rotate(-90deg)',
                        transition: 'stroke-dasharray 1s ease-out',
                      }}
                    />
                    <text x="85" y="85" textAnchor="middle" className="text-4xl font-bold" fill="#111827">
                      84%
                    </text>
                    <text x="80" y="105" textAnchor="middle" className="text-xs" fill="#6b7280">
                      {getLabel('hr_completion_percent', selectedLanguage)}
                    </text>
                  </svg>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-6">
                  <div className="text-center p-4 bg-gray-50 rounded-xl min-h-[100px] flex flex-col items-center justify-center">
                    <p className="text-2xl font-bold text-gray-900">1,040</p>
                    <p className="text-xs text-gray-500 mt-1">{getLabel('hr_completion_completed', selectedLanguage)}</p>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-xl min-h-[100px] flex flex-col items-center justify-center">
                    <p className="text-2xl font-bold text-red-700">200</p>
                    <p className="text-xs text-gray-500 mt-1">{getLabel('hr_completion_pending', selectedLanguage)}</p>
                  </div>
                </div>
              </div>

              <div
                className="lg:col-span-7 bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 min-h-max"
                style={{ animation: 'slideUpFade 0.6s ease-out 0.8s both' }}
              >
                <h2 className="text-xl font-bold text-gray-900 mb-6">{getLabel('hr_section_learning_modality', selectedLanguage)}</h2>
                <div className="space-y-8">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-red-700 shadow-lg shadow-red-700/50"></div>
                        <span className="font-semibold text-gray-900">{getLabel('hr_modality_voice', selectedLanguage)}</span>
                      </div>
                      <span className="text-lg font-bold text-red-700">75%</span>
                    </div>
                    <div className="relative w-full h-5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-700 to-red-600 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: '75%' }}
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">{getLabel('hr_modality_voice_desc', selectedLanguage)}</p>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded-full bg-gray-400"></div>
                        <span className="font-semibold text-gray-900">{getLabel('hr_modality_text', selectedLanguage)}</span>
                      </div>
                      <span className="text-lg font-bold text-gray-600">25%</span>
                    </div>
                    <div className="relative w-full h-5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-gray-500 to-gray-400 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: '25%' }}
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-2">{getLabel('hr_modality_text_desc', selectedLanguage)}</p>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-500 italic">
                      {getLabel('hr_insight_note', selectedLanguage)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {showToast && <Toast message={getLabel('hr_toast_clarification', selectedLanguage)} />}
      </div>
    </div>
  );
}
