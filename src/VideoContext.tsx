import React, { createContext, useState, useContext } from 'react';

export interface Video {
  title: string;
  mediaUrl: string;
  thumbnailUrl: string;
  category: string;
  duration: string;
}

interface VideoContextType {
  activeVideo: Video | null;
  isMinimized: boolean;
  setActiveVideo: (v: Video | null) => void;
  setIsMinimized: (m: boolean) => void;
}

const VideoContext = createContext<VideoContextType | undefined>(undefined);

export const VideoProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const [isMinimized, setIsMinimized] = useState(false);

  return (
    <VideoContext.Provider value={{ activeVideo, isMinimized, setActiveVideo, setIsMinimized }}>
      {children}
    </VideoContext.Provider>
  );
};

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (!context) throw new Error('useVideo must be used within VideoProvider');
  return context;
};