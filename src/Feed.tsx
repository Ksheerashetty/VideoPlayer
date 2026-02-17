import { useVideo } from './VideoContext';
import { DATA } from './data';

const Feed = () => {
  const { setActiveVideo, setIsMinimized } = useVideo();

  return (
    <div className="p-4 bg-[#0f0f0f] min-h-screen text-white pb-32">
      {DATA.categories.map((cat) => (
        <div key={cat.category.slug} className="mb-10">
          <h2 className="text-xl font-bold mb-4">{cat.category.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cat.contents.map((vid) => (
              <div key={vid.title} onClick={() => { setActiveVideo(vid); setIsMinimized(false); }} className="cursor-pointer">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-800">
                  <img src={vid.thumbnailUrl} className="w-full h-full object-cover" />
                  <span className="absolute bottom-2 right-2 bg-black/80 text-[10px] px-1.5 py-0.5 rounded">{vid.duration}</span>
                </div>
                <div className="mt-3">
                  <h3 className="font-semibold text-sm line-clamp-2">{vid.title}</h3>
                  <span className="mt-2 inline-block text-[10px] bg-gray-800 px-2 py-0.5 rounded-full text-gray-300">{cat.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Feed;