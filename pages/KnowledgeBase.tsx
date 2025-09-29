import React, { useState, useMemo } from 'react';
import { Translation, Language, Crop, PriceTrend } from '../types';
import { farmingCalendarData, pestAlertData, marketData, cropTranslations } from '../constants';

const knowledgeData = [
  {
    id: 'crop_info',
    title: { en: 'Crop Information', ml: 'വിള വിവരങ്ങൾ' },
    topics: [
      { id: 'rice', title: { en: 'Paddy (Rice)', ml: 'നെല്ല്' }, icon: '🌾', content: { en: 'Paddy requires a hot and humid climate. It is best suited for regions which have high humidity, prolonged sunshine and an assured supply of water. The ideal temperature for cultivation is 20°C to 37°C.', ml: 'ചൂടും ഈർപ്പവുമുള്ള കാലാവസ്ഥയാണ് നെൽകൃഷിക്ക് ആവശ്യം. ഉയർന്ന ആർദ്രത, നീണ്ടുനിൽക്കുന്ന സൂര്യപ്രകാശം, ഉറപ്പായ ജലവിതരണം എന്നിവയുള്ള പ്രദേശങ്ങൾക്ക് ഇത് ഏറ്റവും അനുയോജ്യമാണ്. 20°C മുതൽ 37°C വരെയാണ് കൃഷിക്ക് അനുയോജ്യമായ താപനില.' } },
      { id: 'coconut', title: { en: 'Coconut', ml: 'തെങ്ങ്' }, icon: '🥥', content: { en: 'Coconut palms thrive in sandy soils, require high humidity (70-80%) and rainfall. They are sensitive to frost. Regular application of organic manure is essential for good yield.', ml: 'മണൽ മണ്ണിൽ തെങ്ങുകൾ തഴച്ചുവളരുന്നു, ഉയർന്ന ആർദ്രതയും (70-80%) മഴയും ആവശ്യമാണ്. മഞ്ഞുവീഴ്ചയെ അവയ്ക്ക് പ്രതിരോധിക്കാൻ കഴിയില്ല. നല്ല വിളവിന് ജൈവവളം പതിവായി പ്രയോഗിക്കേണ്ടത് അത്യാവശ്യമാണ്.' } },
    ],
  },
  {
    id: 'pest_disease',
    title: { en: 'Pest & Disease Control', ml: 'കീട-രോഗ നിയന്ത്രണം' },
    topics: [
      { id: 'rice_blast', title: { en: 'Rice Blast', ml: 'നെല്ലിലെ ബ്ലാസ്റ്റ് രോഗം' }, icon: '🍂', content: { en: 'Rice blast is a fungal disease that can affect all parts of the rice plant. Symptoms include diamond-shaped lesions on leaves. Control methods include using resistant varieties and applying fungicides.', ml: 'നെൽച്ചെടിയുടെ എല്ലാ ഭാഗങ്ങളെയും ബാധിക്കുന്ന ഒരു ഫംഗസ് രോഗമാണിത്. ഇലകളിൽ കാണുന്ന ഡയമണ്ട് ആകൃതിയിലുള്ള പാടുകളാണ് രോഗലക്ഷണം. പ്രതിരോധശേഷിയുള്ള ഇനങ്ങൾ ഉപയോഗിക്കുന്നതും കുമിൾനാശിനികൾ പ്രയോഗിക്കുന്നതും നിയന്ത്രണ മാർഗ്ഗങ്ങളിൽ ഉൾപ്പെടുന്നു.' } },
    ],
  },
];


const FarmingGuides: React.FC<{ t: Translation, language: Language }> = ({ t, language }) => {
    const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleToggle = (id: string) => {
        setExpandedTopic(expandedTopic === id ? null : id);
    };

    const filteredData = knowledgeData.map(category => ({
        ...category,
        topics: category.topics.filter(topic =>
            topic.title.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
            topic.title.ml.toLowerCase().includes(searchTerm.toLowerCase())
        )
    })).filter(category => category.topics.length > 0);

    return (
        <div className="space-y-4">
            <div className="relative">
                <input
                    type="text"
                    placeholder={t.searchTopics}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full p-3 pl-10 border rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
            </div>

            {filteredData.length > 0 ? filteredData.map(category => (
                <div key={category.id} className="bg-gray-50 rounded-lg p-4">
                    <h3 className="text-md font-bold text-green-700 mb-3">{category.title[language]}</h3>
                    <div className="space-y-2">
                        {category.topics.map(topic => (
                            <div key={topic.id} className="border rounded-lg overflow-hidden bg-white">
                                <button
                                    onClick={() => handleToggle(topic.id)}
                                    className="w-full text-left p-3 flex justify-between items-center hover:bg-gray-50 transition-colors"
                                    aria-expanded={expandedTopic === topic.id}
                                >
                                    <span className="font-semibold text-gray-800 flex items-center">
                                        <span className="text-2xl mr-3">{topic.icon}</span>
                                        {topic.title[language]}
                                    </span>
                                    <i className={`fa-solid fa-chevron-down transform transition-transform ${expandedTopic === topic.id ? 'rotate-180' : ''}`}></i>
                                </button>
                                {expandedTopic === topic.id && (
                                    <div className="p-4 border-t">
                                        <p className="text-gray-700">{topic.content[language]}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )) : (
                <div className="text-center py-10 text-gray-500">
                    <i className="fa-solid fa-box-open text-4xl mb-4"></i>
                    <p>{t.noResultsFound}</p>
                </div>
            )}
        </div>
    );
};


const KnowledgeBase: React.FC<{ t: Translation; language: Language }> = ({ t, language }) => {
  const [selectedCrop, setSelectedCrop] = useState<Crop>('Rice');
  const [showGuides, setShowGuides] = useState(false);
  const currentMonth = new Date().getMonth() + 1; // 1-12 for Jan-Dec

  const activePestAlerts = useMemo(() => {
    return pestAlertData.filter(alert => alert.activeMonths.includes(currentMonth));
  }, [currentMonth]);

  const marketSuggestions = useMemo(() => {
    const suggestions: { from: Crop, to: Crop }[] = [];
    const cropTrends: Record<Crop, { trends: PriceTrend[], count: number }> = {
        'Rice': { trends: [], count: 0 }, 'Coconut': { trends: [], count: 0 },
        'Pepper': { trends: [], count: 0 }, 'Cardamom': { trends: [], count: 0 },
        'Ginger': { trends: [], count: 0 },
    };

    marketData.forEach(item => {
        if (cropTrends[item.crop]) {
            cropTrends[item.crop].trends.push(item.trend);
            cropTrends[item.crop].count++;
        }
    });

    const decreasingCrops = (Object.keys(cropTrends) as Crop[]).filter(crop => {
        const data = cropTrends[crop];
        const decreasingCount = data.trends.filter(trend => trend === 'decreasing').length;
        return data.count > 0 && (decreasingCount / data.count) >= 0.5;
    });

    const increasingCrops = (Object.keys(cropTrends) as Crop[]).filter(crop => {
        const data = cropTrends[crop];
        const increasingCount = data.trends.filter(trend => trend === 'increasing').length;
        return data.count > 0 && (increasingCount / data.count) >= 0.5;
    });

    if (decreasingCrops.length > 0 && increasingCrops.length > 0) {
       suggestions.push({ from: decreasingCrops[0], to: increasingCrops[0] });
    }
    return suggestions;
  }, []);

  return (
    <div className="space-y-8 animate-fadeIn">
      <h2 className="text-3xl font-bold text-green-800">{t.knowledgeHub}</h2>

      {/* Market Insights */}
      {marketSuggestions.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-4 border-l-4 border-blue-500">
          <h3 className="text-lg font-bold text-blue-700 mb-2">{t.marketInsights}</h3>
          {marketSuggestions.map((s, i) => (
             <p key={i} className="text-gray-700">
                <i className="fa-solid fa-lightbulb mr-2 text-yellow-400"></i>
                <span className="font-semibold">{t.suggestion}:</span> {cropTranslations[s.from][language]} {t.marketPrices.toLocaleLowerCase()} {t.decreasing.toLocaleLowerCase()}. {cropTranslations[s.to][language]} {t.marketPrices.toLocaleLowerCase()} {t.increasing.toLocaleLowerCase()}.
             </p>
          ))}
        </div>
      )}

      {/* Seasonal Alerts */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <h3 className="text-lg font-bold text-red-700 mb-3">{t.seasonalAlerts}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activePestAlerts.length > 0 ? activePestAlerts.map(alert => (
                <div key={alert.name.en} className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start space-x-3">
                    <span className="text-3xl mt-1">{alert.icon}</span>
                    <div>
                        <h4 className="font-bold text-gray-800">{alert.name[language]}</h4>
                        <p className="text-sm text-gray-600">{alert.description[language]}</p>
                        <p className="text-xs text-red-600 font-semibold mt-1">{t.activeThisMonth}</p>
                    </div>
                </div>
            )) : <p className="text-gray-500 text-sm">{language === 'en' ? 'No major pest alerts for this month.' : 'ഈ മാസത്തേക്ക് പ്രധാന കീട മുന്നറിയിപ്പുകളൊന്നുമില്ല.'}</p>}
        </div>
      </div>

      {/* Farming Calendar */}
      <div className="bg-white rounded-xl shadow-md p-4">
        <h3 className="text-lg font-bold text-green-700 mb-3">{t.farmingCalendar}</h3>
        <div>
            <h4 className="text-sm font-semibold text-gray-500 mb-2">{t.selectCrop}</h4>
            <div className="flex flex-wrap gap-2 mb-4">
                {(Object.keys(farmingCalendarData) as Crop[]).map(crop => (
                    <button 
                        key={crop} 
                        onClick={() => setSelectedCrop(crop)} 
                        className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${selectedCrop === crop ? 'bg-green-600 text-white' : 'bg-white text-green-600 border border-green-600 hover:bg-green-50'}`}
                    >
                        {cropTranslations[crop][language]}
                    </button>
                ))}
            </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {farmingCalendarData[selectedCrop].map(entry => (
                <div key={entry.month.en} className="bg-green-50 border border-green-200 rounded-lg p-3">
                    <h5 className="font-bold text-green-800">{entry.month[language]}</h5>
                    <ul className="mt-1 list-disc list-inside text-sm text-gray-700 space-y-1">
                        {entry.activities[language].map((act, i) => <li key={i}>{act}</li>)}
                    </ul>
                </div>
            ))}
        </div>
      </div>
      
      {/* Farming Guides (Collapsible) */}
       <div className="bg-white rounded-xl shadow-md p-4">
            <button
                onClick={() => setShowGuides(!showGuides)}
                className="w-full text-left p-3 flex justify-between items-center bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                aria-expanded={showGuides}
            >
                <span className="text-lg font-bold text-green-700">{showGuides ? t.hideGuides : t.viewGuides}</span>
                <i className={`fa-solid fa-chevron-down transform transition-transform ${showGuides ? 'rotate-180' : ''}`}></i>
            </button>
            {showGuides && (
                <div className="mt-4">
                    <FarmingGuides t={t} language={language} />
                </div>
            )}
        </div>
    </div>
  );
};

export default KnowledgeBase;