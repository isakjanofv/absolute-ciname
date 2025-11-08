import { Film, Sun, Moon, Upload, Menu, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

interface HeaderProps {
  theme: "dark" | "light";
  onThemeToggle: () => void;
  onUploadClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function Header({
  theme,
  onThemeToggle,
  onUploadClick,
  searchQuery,
  onSearchChange,
}: HeaderProps) {
  return (
    <header className="border-b border-white/10 bg-[#0f172a]/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-[#e11d48] to-[#be123c]">
              <Film className="w-6 h-6 text-white" />
            </div>
            <span className="text-white hidden sm:inline">FilmHub</span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search for movies, actors or genres…"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-400 rounded-xl"
            />
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onThemeToggle}
              className="text-gray-300 hover:text-white hover:bg-white/10 rounded-xl"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
            <Button
              onClick={onUploadClick}
              className="bg-[#e11d48] hover:bg-[#be123c] text-white rounded-xl"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Video
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden text-gray-300 hover:text-white hover:bg-white/10 rounded-xl"
              >
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-[#1e293b] border-white/10">
              <div className="flex flex-col gap-4 mt-8">
                {/* Mobile Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search for movies…"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-gray-400 rounded-xl"
                  />
                </div>
                <Button
                  variant="ghost"
                  onClick={onThemeToggle}
                  className="justify-start text-gray-300 hover:text-white hover:bg-white/10 rounded-xl"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="w-5 h-5 mr-2" />
                      Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="w-5 h-5 mr-2" />
                      Dark Mode
                    </>
                  )}
                </Button>
                <Button
                  onClick={onUploadClick}
                  className="bg-[#e11d48] hover:bg-[#be123c] text-white rounded-xl"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Video
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
