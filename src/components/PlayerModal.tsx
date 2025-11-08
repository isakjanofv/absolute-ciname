import { X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import type { Movie } from "./MovieCard";

interface PlayerModalProps {
  open: boolean;
  onClose: () => void;
  movie: Movie | null;
}

export function PlayerModal({ open, onClose, movie }: PlayerModalProps) {
  if (!movie) return null;

  // Check if it's a YouTube URL and convert to embed format
  const getEmbedUrl = (url: string) => {
    // YouTube URL patterns
    const youtubeRegex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
    const match = url.match(youtubeRegex);
    if (match) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
    return url;
  };

  const videoUrl = getEmbedUrl(movie.videoUrl);
  const isYouTube = videoUrl.includes("youtube.com/embed");

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0f172a] border-white/10 text-white max-w-4xl rounded-xl p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-4">
          <DialogTitle className="text-white text-xl">{movie.title}</DialogTitle>
        </DialogHeader>
        <div className="aspect-video bg-black">
          {isYouTube ? (
            <iframe
              src={videoUrl}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={videoUrl}
              controls
              className="w-full h-full"
              autoPlay
            >
              Your browser does not support the video tag.
            </video>
          )}
        </div>
        <div className="p-6 pt-4">
          <div className="flex items-center gap-3 text-gray-400">
            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm">
              {movie.genre}
            </span>
            {movie.isHD && (
              <span className="px-3 py-1 bg-[#e11d48] text-white rounded-lg text-sm">
                HD
              </span>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
