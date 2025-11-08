import { Play } from "lucide-react";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Movie {
  id: string;
  title: string;
  genre: string;
  isHD: boolean;
  thumbnail: string;
  videoUrl: string;
}

interface MovieCardProps {
  movie: Movie;
  onClick: () => void;
}

export function MovieCard({ movie, onClick }: MovieCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:scale-105 hover:shadow-2xl hover:shadow-[#e11d48]/20 transition-all duration-300"
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
        <ImageWithFallback
          src={movie.thumbnail}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        {/* HD Badge */}
        {movie.isHD && (
          <Badge className="absolute top-3 right-3 bg-[#e11d48] hover:bg-[#be123c] border-0 rounded-lg">
            HD
          </Badge>
        )}
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-[#e11d48] flex items-center justify-center">
            <Play className="w-8 h-8 text-white ml-1" fill="white" />
          </div>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-white mb-1 truncate">{movie.title}</h3>
        <p className="text-gray-400 text-sm">{movie.genre}</p>
      </div>
    </div>
  );
}
