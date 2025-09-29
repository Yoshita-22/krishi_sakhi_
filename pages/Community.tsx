import React, { useState, useRef } from 'react';
import { Translation, CommunityPost, FarmerProfile } from '../types';

interface CommunityProps {
  t: Translation;
  posts: CommunityPost[];
  onAddPost: (post: Omit<CommunityPost, 'id'>) => void;
  profile: FarmerProfile;
}

const Community: React.FC<CommunityProps> = ({ t, posts, onAddPost, profile }) => {
  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewPostImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPostText.trim() === '') return;

    let imageUrl: string | undefined = undefined;
    if (newPostImage) {
      // Use FileReader to convert image to base64 data URL
      imageUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(newPostImage);
      });
    }

    onAddPost({
      author: profile.name,
      location: profile.location,
      text: newPostText,
      image: imageUrl,
    });

    // Reset state and form
    setNewPostText('');
    setNewPostImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-3xl font-bold text-green-800">{t.communityCorner}</h2>
      
      <div className="bg-white rounded-xl shadow-md p-4">
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            placeholder={t.shareYourStory}
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            rows={3}
          />
          {/* Image preview */}
          {newPostImage && (
            <div className="my-2">
              <img src={URL.createObjectURL(newPostImage)} alt="Preview" className="rounded-lg max-h-48 w-auto" />
            </div>
          )}
          <div className="flex justify-between items-center">
             <label htmlFor="post-image-upload" className="cursor-pointer text-green-600 hover:text-green-700 p-2 rounded-md transition-colors duration-200 flex items-center space-x-2">
                <i className="fa-solid fa-camera"></i>
                <span>{t.addImage}</span>
            </label>
            <input 
                id="post-image-upload"
                type="file" 
                accept="image/*"
                onChange={handleImageChange}
                className="hidden" 
                ref={fileInputRef}
            />
            <button type="submit" className="bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors">
              {t.post}
            </button>
          </div>
        </form>
      </div>
      
      <div className="space-y-4">
        {posts.map(post => (
          <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden">
            {post.image && <img src={post.image} alt="Community post" className="w-full h-auto max-h-96 object-contain bg-gray-100" />}
            <div className="p-4">
              <p className="text-gray-800 mb-2 whitespace-pre-wrap">{post.text}</p>
              <div className="text-sm text-green-700 font-semibold">
                - {post.author}, {post.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;