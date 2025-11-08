import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { MovieCard, type Movie } from "./components/MovieCard";
import { UploadModal } from "./components/UploadModal";
import { PlayerModal } from "./components/PlayerModal";
import { Footer } from "./components/Footer";

// Mock movie data
const initialMovies: Movie[] = [
  {
    id: "1",
    title: "Urban Shadows",
    genre: "Action",
    isHD: true,
    thumbnail: "https://images.unsplash.com/photo-1762356121454-877acbd554bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NjI1OTEwMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "2",
    title: "The Last Stand",
    genre: "Drama",
    isHD: true,
    thumbnail: "https://images.unsplash.com/photo-1715322608224-a9efaeeffaf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGNpbmVtYXxlbnwxfHx8fDE3NjI1MjkwMjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "3",
    title: "Laughing Matters",
    genre: "Comedy",
    isHD: false,
    thumbnail: "https://images.unsplash.com/photo-1649446801521-61ea6333f4c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBmaWxtfGVufDF8fHx8MTc2MjYxNTI0MHww&ixlib=rb-4.1.0&q=80&w=1080",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "4",
    title: "Wild Earth",
    genre: "Documentary",
    isHD: true,
    thumbnail: "https://images.unsplash.com/photo-1603016129004-c7539f86b53f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMG5hdHVyZXxlbnwxfHx8fDE3NjI2MDgwMjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "5",
    title: "Night Hunter",
    genre: "Thriller",
    isHD: true,
    thumbnail: "https://images.unsplash.com/photo-1758525862250-5d1f64dc140b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aHJpbGxlciUyMG1vdmllfGVufDF8fHx8MTc2MjU5MTAyMnww&ixlib=rb-4.1.0&q=80&w=1080",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "6",
    title: "Nebula Quest",
    genre: "Sci-Fi",
    isHD: true,
    thumbnail: "https://images.unsplash.com/photo-1687985826611-80b714011d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2ktZmklMjBzcGFjZXxlbnwxfHx8fDE3NjI2MDgzNzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "7",
    title: "City Lights",
    genre: "Drama",
    isHD: false,
    thumbnail: "https://images.unsplash.com/photo-1715322608224-a9efaeeffaf7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmFtYSUyMGNpbmVtYXxlbnwxfHx8fDE3NjI1MjkwMjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "8",
    title: "Speed Force",
    genre: "Action",
    isHD: true,
    thumbnail: "https://images.unsplash.com/photo-1762356121454-877acbd554bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NjI1OTEwMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
];

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>(initialMovies);
  
  // Filter states
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [onlyHD, setOnlyHD] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Modal states
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [playerModalOpen, setPlayerModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // Apply theme to document
  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
      document.documentElement.classList.add("dark");
    }
  }, [theme]);

  // Apply filters
  const applyFilters = () => {
    let filtered = [...movies];

    // Filter by genre
    if (selectedGenre !== "All") {
      filtered = filtered.filter((movie) => movie.genre === selectedGenre);
    }

    // Filter by HD
    if (onlyHD) {
      filtered = filtered.filter((movie) => movie.isHD);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (movie) =>
          movie.title.toLowerCase().includes(query) ||
          movie.genre.toLowerCase().includes(query)
      );
    }

    setFilteredMovies(filtered);
  };

  // Auto-apply filters when search changes
  useEffect(() => {
    applyFilters();
  }, [searchQuery, movies]);

  const handleUploadSubmit = (newMovie: {
    title: string;
    videoUrl: string;
    genre: string;
    isHD: boolean;
  }) => {
    const movie: Movie = {
      id: Date.now().toString(),
      thumbnail: "https://images.unsplash.com/photo-1762356121454-877acbd554bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY3Rpb24lMjBtb3ZpZSUyMHBvc3RlcnxlbnwxfHx8fDE3NjI1OTEwMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      ...newMovie,
    };
    setMovies([movie, ...movies]);
  };

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setPlayerModalOpen(true);
  };

  const themeStyles = theme === "light" 
    ? "bg-gradient-to-br from-gray-50 to-gray-100" 
    : "bg-gradient-to-br from-[#0f172a] to-[#1e293b]";

  const textStyles = theme === "light" ? "text-gray-900" : "text-white";

  return (
    <div className={`min-h-screen ${themeStyles}`}>
      <Header
        theme={theme}
        onThemeToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
        onUploadClick={() => setUploadModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 shrink-0">
            <Sidebar
              selectedGenre={selectedGenre}
              onGenreChange={setSelectedGenre}
              onlyHD={onlyHD}
              onHDChange={setOnlyHD}
              onApplyFilters={applyFilters}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-8">
              <h1 className={`text-3xl mb-2 ${textStyles}`}>Latest Uploads</h1>
              <p className="text-gray-400">
                {filteredMovies.length} {filteredMovies.length === 1 ? "movie" : "movies"} found
              </p>
            </div>

            {/* Movie Grid */}
            {filteredMovies.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={() => handleMovieClick(movie)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-400 text-lg">
                  No movies found matching your filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />

      {/* Modals */}
      <UploadModal
        open={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        onSubmit={handleUploadSubmit}
      />
      <PlayerModal
        open={playerModalOpen}
        onClose={() => setPlayerModalOpen(false)}
        movie={selectedMovie}
      />
    </div>
  );
}
