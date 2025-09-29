import React, { useState } from 'react';
import { Translation, Language, ActivityLog, ActivityType } from '../types';

interface ActivityLogPageProps {
  t: Translation;
  language: Language;
  activityLog: ActivityLog[];
  onAddActivity: (activityData: Omit<ActivityLog, 'id'>) => void;
}

const getActivityIcon = (type: ActivityType): string => {
    const iconMap: Record<ActivityType, string> = {
        'Sowing': 'fa-seedling',
        'Irrigation': 'fa-tint',
        'Fertilizer': 'fa-leaf',
        'Pest Control': 'fa-bug-slash',
        'Harvest': 'fa-tractor',
        'AI Log': 'fa-robot',
        'Other': 'fa-clipboard-check',
    };
    return iconMap[type] || 'fa-clipboard-check';
};

const ActivityLogPage: React.FC<ActivityLogPageProps> = ({ t, language, activityLog, onAddActivity }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newActivity, setNewActivity] = useState({
      type: 'Sowing' as ActivityType,
      description: '',
      date: new Date().toISOString().split('T')[0],
  });

  const activityTypes: {key: ActivityType, icon: string, label: string}[] = [
      { key: 'Sowing', icon: 'fa-seedling', label: t.sowing },
      { key: 'Irrigation', icon: 'fa-tint', label: t.irrigation_nav },
      { key: 'Fertilizer', icon: 'fa-leaf', label: t.fertilizer },
      { key: 'Pest Control', icon: 'fa-bug-slash', label: t.pestControl },
      { key: 'Harvest', icon: 'fa-tractor', label: t.harvest },
      { key: 'Other', icon: 'fa-clipboard-check', label: t.other },
  ];
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewActivity(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newActivity.description.trim() === '') return;
    onAddActivity(newActivity);
    setIsModalOpen(false);
    setNewActivity({
      type: 'Sowing',
      description: '',
      date: new Date().toISOString().split('T')[0],
    });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-3xl font-bold text-green-800">{t.activityLog}</h2>
      
      <div className="space-y-4">
        {activityLog.map(log => (
            <div key={log.id} className="bg-white rounded-xl shadow-md p-4 flex items-start space-x-4">
                <div className="bg-green-100 rounded-full w-12 h-12 flex-shrink-0 flex items-center justify-center">
                    <i className={`fa-solid ${getActivityIcon(log.type)} text-green-600 text-xl`}></i>
                </div>
                <div>
                    <p className="font-bold text-gray-800">{log.description}</p>
                    <p className="text-sm text-gray-500">{new Date(log.date).toLocaleDateString(language === 'ml' ? 'ml-IN' : 'en-CA')}</p>
                </div>
            </div>
        ))}
      </div>

      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-24 right-6 bg-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:bg-green-700 transition-transform transform hover:scale-110"
        aria-label={t.addNewActivity}
      >
        <i className="fa-solid fa-plus text-2xl"></i>
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20 p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md animate-fadeInUp">
            <h3 className="text-xl font-bold text-green-800 mb-4">{t.addNewActivity}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.activityType}</label>
                <select name="type" value={newActivity.type} onChange={handleInputChange} className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500">
                    {activityTypes.map(type => <option key={type.key} value={type.key}>{type.label}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">{t.description}</label>
                <textarea
                    id="description"
                    name="description"
                    value={newActivity.description}
                    onChange={handleInputChange}
                    placeholder={t.activityDescriptionPlaceholder}
                    className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    rows={3}
                    required
                />
              </div>
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">{t.date}</label>
                <input
                    type="date"
                    id="date"
                    name="date"
                    value={newActivity.date}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
                  {t.cancel}
                </button>
                <button type="submit" className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                  {t.saveActivity}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActivityLogPage;
