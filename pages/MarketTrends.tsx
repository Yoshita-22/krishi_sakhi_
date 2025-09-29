import React, { useState } from 'react';
import { Translation, Language, PriceTrend, Crop } from '../types';
import { marketData, cropTranslations } from '../constants';

const TrendIndicator: React.FC<{ trend: PriceTrend; t: Translation }> = ({ trend, t }) => {
    const trendInfo = {
        increasing: { icon: 'fa-arrow-up', color: 'text-green-500', label: t.increasing },
        decreasing: { icon: 'fa-arrow-down', color: 'text-red-500', label: t.decreasing },
        stable: { icon: 'fa-arrows-left-right', color: 'text-gray-500', label: t.stable },
    }[trend];
    
    return (
        <div className={`flex items-center space-x-1 text-xs font-semibold ${trendInfo.color}`}>
            <i className={`fa-solid ${trendInfo.icon}`}></i>
            <span>{trendInfo.label}</span>
        </div>
    );
};

const CropIcon: React.FC<{ crop: Crop }> = ({ crop }) => {
    const iconMap: Record<Crop, string> = {
        'Rice': '🌾',
        'Coconut': '🥥',
        'Pepper': '🌶️',
        'Cardamom': '🌱',
        'Ginger': '🍠',
    };
    return <span className="text-4xl">{iconMap[crop]}</span>;
}

const MarketTrends: React.FC<{ t: Translation, language: Language }> = ({ t, language }) => {
    const [selectedCrop, setSelectedCrop] = useState<Crop | 'All'>('All');

    const crops: Crop[] = [...new Set(marketData.map(d => d.crop))];

    const filteredData = selectedCrop === 'All' 
        ? marketData 
        : marketData.filter(d => d.crop === selectedCrop);

    return (
        <div className="space-y-6 animate-fadeIn">
            <h2 className="text-3xl font-bold text-green-800">{t.marketPrices}</h2>
            
            <div>
                <h3 className="text-sm font-semibold text-gray-500 mb-2">{t.filterByCrop}</h3>
                <div className="flex flex-wrap gap-2">
                    <button 
                        onClick={() => setSelectedCrop('All')} 
                        className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${selectedCrop === 'All' ? 'bg-green-600 text-white' : 'bg-white text-green-600 border border-green-600 hover:bg-green-50'}`}
                    >
                        {t.allCrops}
                    </button>
                    {crops.map(crop => (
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredData.map(item => (
                    <div key={item.id} className="bg-white rounded-xl shadow-md p-4 flex items-start space-x-4 transition-transform hover:scale-105 duration-300">
                        <div className="bg-green-100 rounded-full w-16 h-16 flex-shrink-0 flex items-center justify-center mt-1">
                            <CropIcon crop={item.crop} />
                        </div>
                        <div className="flex-grow space-y-2">
                            <div>
                                <h3 className="font-bold text-lg text-gray-800">{cropTranslations[item.crop][language]}</h3>
                                <p className="text-sm text-gray-500">{item.market}</p>
                            </div>
                            <div className="text-sm text-gray-600">
                                <p><i className="fa-solid fa-user mr-2 text-gray-400"></i>{item.sellerName}</p>
                            </div>
                        </div>
                        <div className="text-right flex-shrink-0 flex flex-col items-end space-y-1">
                            <div>
                                <p className="font-bold text-xl text-green-700">₹{item.price.toLocaleString('en-IN')}</p>
                                <p className="text-xs text-gray-500 -mt-1">{t.pricePerQuintal}</p>
                            </div>
                            <TrendIndicator trend={item.trend} t={t} />
                            <a href={`tel:${item.sellerContact}`} className="!mt-2 bg-green-500 text-white text-xs font-bold py-1.5 px-3 rounded-full hover:bg-green-600 transition-colors flex items-center space-x-1.5 shadow-sm">
                                <i className="fa-solid fa-phone text-xs"></i>
                                <span>{t.contact}</span>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MarketTrends;