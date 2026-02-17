import React from 'react';
import { motion } from 'framer-motion';
import { Play, MoreVertical } from 'lucide-react';

const VideoCard = ({ video, onClick }) => {
  return (
    <motion.div
      layoutId={`card-${video.slug}`}
      onClick={() => onClick(video)}
      className="group cursor-pointer mb-6"
    >
      <div className="relative aspect-video overflow-hidden sm:rounded-xl bg-gray-900 shadow-sm">
        <motion.img
          layoutId={`img-${video.slug}`}
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-black/60 rounded-full p-3 backdrop-blur-md">
            <Play size={24} fill="white" className="text-white ml-1" />
          </div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded font-bold backdrop-blur-md">
          {video.duration || 'HD'}
        </div>
      </div>
      <div className="mt-3 px-1 flex gap-3 items-start">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-[15px] font-semibold leading-snug text-gray-900 line-clamp-2 group-hover:text-black">
            {video.title}
          </h3>
          <div className="text-xs text-gray-500 mt-1 flex items-center gap-1">
            <span>{video.categoryName || 'General'}</span>
            <span className="w-0.5 h-0.5 bg-gray-500 rounded-full" />
            <span>2.4K views</span>
          </div>
        </div>
        <button className="text-gray-900 p-1">
          <MoreVertical size={16} />
        </button>
      </div>
    </motion.div>
  );
};

export default VideoCard;