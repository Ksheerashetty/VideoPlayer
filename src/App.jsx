import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DATA } from './data';
import VideoCard from './VideoCard';
import PlayerView from './PlayerView';
import { Play, Search } from 'lucide-react';

export default function App() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const displayVideos = activeTab === 'all'
    ? DATA.categories.flatMap(cat => cat.contents.map(c => ({ ...c, categoryName: cat.category.name })))
    : DATA.categories.find(cat => cat.category.slug === activeTab)?.contents.map(c => ({ ...c, categoryName: activeTab })) || [];

  return (
    <div className="bg-white min-h-screen pb-24 font-sans">


      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="bg-red-600 p-1.5 rounded-lg shadow-sm">
            <Play size={16} fill="white" className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tighter text-gray-900">AI Player</h1>
        </div>
        <div className="flex gap-4 text-gray-700">
          <Search size={22} />
          <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs">K</div>
        </div>
      </header>

      <div className="sticky top-[60px] z-20 bg-white py-3 px-4 flex gap-2 overflow-x-auto no-scrollbar border-b border-gray-50">
        <button onClick={() => setActiveTab('all')} className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeTab === 'all' ? 'bg-gray-900 text-white shadow-md' : 'bg-gray-100 text-gray-600'}`}>All</button>
        {DATA.categories.map(cat => (
          <button key={cat.category.slug} onClick={() => setActiveTab(cat.category.slug)} className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${activeTab === cat.category.slug ? 'bg-gray-900 text-white shadow-md' : 'bg-gray-100 text-gray-600'}`}>{cat.category.name}</button>
        ))}
      </div>

      <main className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayVideos.map((video) => (
          <VideoCard
            key={video.slug}
            video={video}
            onClick={(v) => {
              setSelectedVideo(v);
              setIsMinimized(false);
            }}
          />
        ))}
      </main>

      <AnimatePresence mode="wait">
        {selectedVideo && (
          <PlayerView
            video={selectedVideo}
            isMinimized={isMinimized}
            setIsMinimized={setIsMinimized}
            onClose={() => setSelectedVideo(null)}
            onVideoSelect={(v) => {
              setSelectedVideo(v);
              setIsMinimized(false);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}