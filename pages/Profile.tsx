import React, { useState } from 'react';
import { Translation, FarmerProfile } from '../types';

interface ProfileProps {
  t: Translation;
  profile: FarmerProfile | null;
  onUpdateProfile: (profile: FarmerProfile) => void;
}

// Moved InputField outside of the Profile component to prevent re-rendering on every keystroke, which caused focus loss.
const InputField: React.FC<{ 
  label: string; 
  name: keyof FarmerProfile; 
  value: string | number | string[]; 
  isEditing: boolean; 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string; 
  type?: string;
  t: Translation;
}> = ({ label, name, value, isEditing, onChange, placeholder, type = 'text', t }) => (
  <div>
      <label className="block text-sm font-medium text-gray-500">{label}</label>
      {isEditing ? (
           <input
              type={type}
              name={name}
              id={name}
              value={Array.isArray(value) ? value.join(',') : value.toString()}
              onChange={onChange}
              placeholder={placeholder}
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm text-gray-900"
              step={name === 'landSize' ? '0.1' : undefined}
              required
          />
      ) : (
          <p className="mt-1 text-gray-800 font-semibold">{Array.isArray(value) ? value.join(', ') : value} {name === 'landSize' && value ? t.acres : ''}</p>
      )}
  </div>
);


const Profile: React.FC<ProfileProps> = ({ t, profile, onUpdateProfile }) => {
  const isCreating = profile === null;
  const [isEditing, setIsEditing] = useState(isCreating);
  const [formData, setFormData] = useState<FarmerProfile>(
    profile || {
      name: '',
      location: '',
      landSize: 0,
      crops: [],
      soilType: '',
      irrigation: '',
    }
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === 'crops') {
        setFormData(prev => ({ ...prev, [name]: value.split(',').map(s => s.trim()) }));
    } else if (name === 'landSize') {
        setFormData(prev => ({...prev, [name]: parseFloat(value) || 0}));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() === '' || formData.location.trim() === '') {
        alert('Please fill in your name and location.');
        return;
    }
    onUpdateProfile(formData);
    if(!isCreating) {
      setIsEditing(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-lg mx-auto">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-green-800">{isCreating ? t.createYourProfile : t.profile}</h2>
        {!isEditing && !isCreating && (
            <button onClick={() => setIsEditing(true)} className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
                <i className="fa-solid fa-pencil"></i>
                <span>{t.editProfile}</span>
            </button>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
            <InputField t={t} label={t.name} name="name" value={formData.name} isEditing={isEditing} onChange={handleInputChange} placeholder={t.namePlaceholder}/>
            <InputField t={t} label={t.location} name="location" value={formData.location} isEditing={isEditing} onChange={handleInputChange} placeholder={t.locationPlaceholder} />
            <InputField t={t} label={t.landSize} name="landSize" type="number" value={formData.landSize} isEditing={isEditing} onChange={handleInputChange} placeholder={t.landSizePlaceholder}/>
            <InputField t={t} label={t.crops} name="crops" value={formData.crops} isEditing={isEditing} onChange={handleInputChange} placeholder={t.cropsPlaceholder}/>
            <InputField t={t} label={t.soilType} name="soilType" value={formData.soilType} isEditing={isEditing} onChange={handleInputChange} placeholder={t.soilTypePlaceholder}/>
            <InputField t={t} label={t.irrigation} name="irrigation" value={formData.irrigation} isEditing={isEditing} onChange={handleInputChange} placeholder={t.irrigationPlaceholder}/>

            {isEditing && (
                <div className="flex justify-end space-x-3 pt-4">
                    {!isCreating && (
                        <button type="button" onClick={() => { setIsEditing(false); setFormData(profile!); }} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors">
                            {t.cancel}
                        </button>
                    )}
                    <button type="submit" className="bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                        {isCreating ? t.saveProfile : t.saveChanges}
                    </button>
                </div>
            )}
        </form>
      </div>
    </div>
  );
};

export default Profile;