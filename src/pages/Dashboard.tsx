import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import DashboardHeader from '../components/DashboardHeader';
import KPICard from '../components/KPICard';
import RadialGauge from '../components/RadialGauge';
import ProgressCard from '../components/ProgressCard';
import SelectableCard from '../components/SelectableCard';
import ControlPanel from '../components/ControlPanel';
import EmptyStateBox from '../components/EmptyStateBox';
import AreaChart from '../components/AreaChart';
import RadarChart from '../components/RadarChart';
import ActivityTimeline from '../components/ActivityTimeline';
import DataTable from '../components/DataTable';
import ChatbotPage from './ChatBot'; // ← import your chatbot page
import Modules from './Modules';
import { useLanguage } from '../context/LanguageContext';
import { getLabel } from '../constants/localization';

export default function Dashboard() {
  const { selectedLanguage } = useLanguage();
  const [activeNav, setActiveNav] = useState('overview');
  const [selectedModel, setSelectedModel] = useState('gpt4');

  const chartData = [
    { label: 'Jan', value: 45 },
    { label: 'Feb', value: 52 },
    { label: 'Mar', value: 48 },
    { label: 'Apr', value: 61 },
    { label: 'May', value: 55 },
    { label: 'Jun', value: 67 },
  ];

  const radarData = [
    { label: getLabel('emp_radar_accuracy', selectedLanguage), value: 85 },
    { label: getLabel('emp_radar_speed', selectedLanguage), value: 72 },
    { label: getLabel('emp_radar_reliability', selectedLanguage), value: 88 },
    { label: getLabel('emp_radar_efficiency', selectedLanguage), value: 79 },
    { label: getLabel('emp_radar_quality', selectedLanguage), value: 92 },
  ];

  const timelineEvents = [
    {
      id: '1',
      timestamp: getLabel('emp_event_timestamp_1', selectedLanguage),
      title: getLabel('emp_event_title_1', selectedLanguage),
      description: getLabel('emp_event_desc_1', selectedLanguage),
      type: 'success' as const,
    },
    {
      id: '2',
      timestamp: getLabel('emp_event_timestamp_2', selectedLanguage),
      title: getLabel('emp_event_title_2', selectedLanguage),
      description: getLabel('emp_event_desc_2', selectedLanguage),
      type: 'action' as const,
    },
    {
      id: '3',
      timestamp: getLabel('emp_event_timestamp_3', selectedLanguage),
      title: getLabel('emp_event_title_3', selectedLanguage),
      description: getLabel('emp_event_desc_3', selectedLanguage),
      type: 'warning' as const,
    },
    {
      id: '4',
      timestamp: getLabel('emp_event_timestamp_4', selectedLanguage),
      title: getLabel('emp_event_title_4', selectedLanguage),
      description: getLabel('emp_event_desc_4', selectedLanguage),
      type: 'info' as const,
    },
  ];

  const tableData = [
    { id: '1', request: 'REQ-001', model: 'GPT-4', tokens: '1,250', status: 'completed' },
    { id: '2', request: 'REQ-002', model: 'Claude', tokens: '892', status: 'active' },
    { id: '3', request: 'REQ-003', model: 'GPT-3.5', tokens: '2,150', status: 'completed' },
    { id: '4', request: 'REQ-004', model: 'GPT-4', tokens: '567', status: 'pending' },
    { id: '5', request: 'REQ-005', model: 'Claude', tokens: '1,890', status: 'completed' },
  ];

  const tableColumns = [
    { key: 'request', label: getLabel('emp_table_req_id', selectedLanguage), sortable: true },
    { key: 'model', label: getLabel('emp_table_model', selectedLanguage), sortable: true },
    { key: 'tokens', label: getLabel('emp_table_tokens', selectedLanguage), sortable: true },
    { key: 'status', label: getLabel('emp_table_status', selectedLanguage), sortable: false },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeNav={activeNav} onNavChange={setActiveNav} />

      {/* ── Chatbot view: full height, no extra chrome ── */}
      {activeNav === 'chat' ? (
        <div className="flex-1 ml-64 h-screen overflow-hidden">
          <ChatbotPage />
        </div>
      ) : activeNav === 'modules' ? (
        <div className="flex-1 ml-64 h-screen overflow-hidden">
          <Modules />
        </div>
      ) : (
        /* ── All other views keep the normal header + scroll layout ── */
        <div className="flex-1 flex flex-col ml-64">
          <DashboardHeader />

          <div className="flex-1 overflow-y-auto">
            <div className="p-8">
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <KPICard label={getLabel('emp_kpi_total_requests', selectedLanguage)} value="12,450" delta={12} isPositive={true} />
                  <KPICard label={getLabel('emp_kpi_avg_response', selectedLanguage)} value="245ms" delta={8} isPositive={false} />
                  <RadialGauge percentage={85} label={getLabel('emp_gauge_resource', selectedLanguage)} unit="CPU" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ProgressCard label={getLabel('emp_prog_token', selectedLanguage)} current={850} total={1000} unit="K tokens" />
                  <ProgressCard label={getLabel('emp_prog_storage', selectedLanguage)} current={45} total={100} unit="GB" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <SelectableCard
                    id="gpt4"
                    title="GPT-4"
                    description="Advanced reasoning and code generation"
                    isSelected={selectedModel === 'gpt4'}
                    onClick={setSelectedModel}
                  />
                  <SelectableCard
                    id="claude"
                    title="Claude"
                    description="Fast and efficient for various tasks"
                    isSelected={selectedModel === 'claude'}
                    onClick={setSelectedModel}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-2">
                    <ControlPanel />
                  </div>
                  <EmptyStateBox
                    title={getLabel('emp_empty_title', selectedLanguage)}
                    description={getLabel('emp_empty_desc', selectedLanguage)}
                    onCreateNew={() => console.log('Create new workflow')}
                  />
                </div>

                <AreaChart data={chartData} title={getLabel('emp_chart_volume', selectedLanguage)} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <RadarChart data={radarData} title={getLabel('emp_chart_metrics', selectedLanguage)} />
                  <ActivityTimeline events={timelineEvents} />
                </div>

                <DataTable columns={tableColumns} rows={tableData} title={getLabel('emp_table_title', selectedLanguage)} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}