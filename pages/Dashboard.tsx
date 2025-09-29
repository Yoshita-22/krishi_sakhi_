import React from 'react';
import { Translation, FarmerProfile, ActivityLog, ActivityType, Page } from '../types';

interface DashboardProps {
  t: Translation;
  profile: FarmerProfile;
  activityLog: ActivityLog[];
  setCurrentPage: (page: Page) => void;
}

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`bg-white rounded-xl shadow-md p-4 transition-transform hover:scale-105 duration-300 ${className}`}>
        {children}
    </div>
);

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

const Dashboard: React.FC<DashboardProps> = ({ t, profile, activityLog, setCurrentPage }) => {
  const advisories = [
    { title: t.advisory1Title, text: t.advisory1Text, icon: "fa-cloud-showers-heavy", color: "blue" },
    { title: t.advisory2Title, text: t.advisory2Text, icon: "fa-bug", color: "red" },
    { title: t.advisory3Title, text: t.advisory3Text, icon: "fa-arrow-trend-up", color: "green" },
  ];

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-3xl font-bold text-green-800">{t.welcome}, {profile.name}!</h2>

      <Card>
        <h3 className="text-lg font-bold text-green-700 mb-3">{t.farmOverview}</h3>
        <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
            <div className="flex items-start space-x-2"><i className="fa-solid fa-map-marker-alt mt-1 text-green-600"></i><span><strong>{t.location}:</strong> {profile.location}</span></div>
            <div className="flex items-start space-x-2"><i className="fa-solid fa-ruler-combined mt-1 text-green-600"></i><span><strong>{t.landSize}:</strong> {profile.landSize} {t.acres}</span></div>
            <div className="flex items-start space-x-2"><i className="fa-solid fa-seedling mt-1 text-green-600"></i><span><strong>{t.crops}:</strong> {profile.crops.join(', ')}</span></div>
            <div className="flex items-start space-x-2"><i className="fa-solid fa-layer-group mt-1 text-green-600"></i><span><strong>{t.soilType}:</strong> {profile.soilType}</span></div>
        </div>
      </Card>
      
      <div>
        <h3 className="text-xl font-bold text-green-700 mb-3">{t.personalizedAdvisory}</h3>
        <div className="space-y-4">
            {advisories.map((ad, index) => (
                <Card key={index} className={`border-l-4 border-${ad.color}-500`}>
                    <div className="flex items-start space-x-4">
                        <i className={`fa-solid ${ad.icon} text-3xl text-${ad.color}-500 w-8 text-center`}></i>
                        <div>
                            <h4 className="font-bold text-gray-800">{ad.title}</h4>
                            <p className="text-gray-600 text-sm">{ad.text}</p>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
      </div>

      <Card>
        <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-bold text-green-700">{t.recentActivities}</h3>
            <button onClick={() => setCurrentPage('activity')} className="text-sm text-green-600 font-semibold hover:underline">
                {t.viewAllAndAdd} <i className="fa-solid fa-arrow-right-long ml-1"></i>
            </button>
        </div>
        <ul className="space-y-3">
          {activityLog.slice(0, 3).map((log) => (
            <li key={log.id} className="flex items-center space-x-3 text-gray-700">
              <i className={`fa-solid ${getActivityIcon(log.type)} text-green-600 w-5 text-center`}></i>
              <span className="text-sm">{log.date}: {log.description}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

export default Dashboard;
