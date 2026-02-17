import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import { motion, AnimatePresence } from 'framer-motion';
import { DATA } from './data';
import { ChevronDown, X, Play, Pause, Maximize2, RotateCcw, RotateCw } from 'lucide-react';

const PlayerView = ({ video, onClose, onVideoSelect, isMinimized, setIsMinimized }) => {
  const [playing, setPlaying] = useState(true);
  const [played, setPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);

  const playerRef = useRef(null);
  const controlsTimeoutRef = useRef(null);

  const formatTime = (seconds) => {
    const date = new Date(seconds * 1000);
    const mm = date.getUTCMinutes();
    const ss = String(date.getUTCSeconds()).padStart(2, '0');
    return `${mm}:${ss}`;
  };

  const handleSeek = (e) => {
    const newFraction = parseFloat(e.target.value);
    setPlayed(newFraction);
    playerRef.current?.seekTo(newFraction);
  };

  const skip = (seconds) => {
    const currentTime = playerRef.current?.getCurrentTime() || 0;
    playerRef.current?.seekTo(currentTime + seconds);
  };

  const resetControls = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = window.setTimeout(() => setShowControls(false), 3000);
  };

  useEffect(() => { resetControls(); }, [playing]);

  const relatedVideos = DATA.categories
    .find(cat => cat.category.name === video.categoryName)
    ?.contents.filter(v => v.slug !== video.slug).map(v => ({ ...v, categoryName: video.categoryName })) || [];

  useEffect(() => {
    setPlaying(true);
    setPlayed(0);
  }, [video.slug]);

  const handleDragEnd = (_, info) => {
    if (info.offset.y > 100 && !isMinimized) setIsMinimized(true);
    else if (info.offset.y < -50 && isMinimized) setIsMinimized(false);
  };

  return (
    <motion.div
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      initial={{ y: '100%' }}
      animate={isMinimized
        ? { y: 0, height: '80px', width: '95%', left: '2.5%', bottom: '16px', borderRadius: '12px' }
        : { y: 0, height: '100%', width: '100%', left: 0, bottom: 0, borderRadius: 0 }
      }
      exit={{ y: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className={`fixed z-50 bg-white shadow-2xl overflow-hidden flex flex-col ${isMinimized ? 'cursor-pointer border border-gray-200' : ''}`}
      onClick={() => isMinimized && setIsMinimized(false)}
    >
      <div className={`flex ${isMinimized ? 'flex-row items-center h-full pr-4 bg-white' : 'flex-col h-full'}`}>

        <motion.div layout className={`relative bg-black flex-shrink-0 ${isMinimized ? 'w-32 h-full' : 'w-full aspect-video'}`}
          onMouseMove={resetControls}
          onClick={resetControls}
        >
          {!isMinimized && (
            <div className="absolute top-4 left-4 z-10 p-2 bg-black/20 rounded-full text-white backdrop-blur-md cursor-pointer" onClick={(e) => { e.stopPropagation(); setIsMinimized(true); }}>
              <ChevronDown size={24} />
            </div>
          )}

          <ReactPlayer
            ref={playerRef}
            url={video.mediaUrl}
            width="100%"
            height="100%"
            playing={playing}
            controls={false}
            muted={true}
            onReady={(player) => {
              const d = player.getDuration();
              if (d) setDuration(d);
              setPlaying(true);
            }}
            onProgress={({ played }) => setPlayed(played)}
            onEnded={() => {
              if (relatedVideos.length > 0) {
                onVideoSelect(relatedVideos[0]);
              }
            }}
            config={{
              youtube: {
                playerVars: {
                  autoplay: 1,
                  modestbranding: 1,
                  rel: 0,
                  showinfo: 0,
                  origin: window.location.origin
                }
              }
            }}
            style={{ pointerEvents: 'auto' }}
          />

          {!isMinimized && (
            <AnimatePresence>
              {showControls && (
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-black/40 flex flex-col justify-between p-4 z-20"
                >
                  <div className="flex justify-between">
                    <div />
                    <button className="p-2 text-white"><Maximize2 size={20} /></button>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center gap-8 pointer-events-none">
                    <button onClick={(e) => { e.stopPropagation(); skip(-10); }} className="p-3 bg-black/20 rounded-full text-white pointer-events-auto hover:bg-black/40"><RotateCcw size={24} /></button>
                    <button onClick={(e) => { e.stopPropagation(); setPlaying(!playing); }} className="p-4 bg-white/20 rounded-full text-white pointer-events-auto backdrop-blur-md hover:bg-white/30">
                      {playing ? <Pause size={32} fill="white" /> : <Play size={32} fill="white" />}
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); skip(10); }} className="p-3 bg-black/20 rounded-full text-white pointer-events-auto hover:bg-black/40"><RotateCw size={24} /></button>
                  </div>

                  <div className="mt-auto pointer-events-auto" onClick={(e) => e.stopPropagation()}>
                    <div className="flex justify-between text-xs text-gray-200 font-medium mb-2">
                      <span>{formatTime(played * duration)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                    <input type="range" min={0} max={0.999999} step="any" value={played} onChange={handleSeek} className="w-full h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-red-600 hover:h-1.5 transition-all" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </motion.div>

        {isMinimized && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex items-center justify-between pl-3 overflow-hidden">
            <div className="flex flex-col gap-0.5 overflow-hidden">
              <span className="text-xs font-semibold text-gray-900 line-clamp-1">{video.title}</span>
              <span className="text-[10px] text-gray-500">{video.categoryName}</span>
            </div>
            <div className="flex items-center gap-3 pl-2" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setPlaying(!playing)}>{playing ? <Pause size={20} /> : <Play size={20} />}</button>
              <button onClick={onClose}><X size={20} /></button>
            </div>
          </motion.div>
        )}

        {!isMinimized && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex-1 overflow-y-auto p-4">
            <h1 className="text-lg font-bold leading-snug text-gray-900">{video.title}</h1>
            <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
              <span>1.2M views</span> • <span>{video.categoryName}</span>
            </div>
            <div className="mt-8 pb-20">
              <h3 className="font-bold text-base mb-4 text-gray-900">Up Next</h3>
              <div className="flex flex-col gap-4">
                {relatedVideos.map((vid) => (
                  <div key={vid.slug} onClick={(e) => { e.stopPropagation(); onVideoSelect(vid); }} className="flex gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                    <div className="relative w-36 h-20 bg-gray-900 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={vid.thumbnailUrl} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <h4 className="text-sm font-semibold text-gray-900 line-clamp-2">{vid.title}</h4>
                      <p className="text-xs text-gray-500">Samaj Saathi AI</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default PlayerView;