import { Filter } from "lucide-react";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface SidebarProps {
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
  onlyHD: boolean;
  onHDChange: (checked: boolean) => void;
  onApplyFilters: () => void;
}

export function Sidebar({
  selectedGenre,
  onGenreChange,
  onlyHD,
  onHDChange,
  onApplyFilters,
}: SidebarProps) {
  return (
    <aside className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 h-fit sticky top-24">
      <div className="flex items-center gap-2 mb-6">
        <Filter className="w-5 h-5 text-[#e11d48]" />
        <h2 className="text-white">Filters</h2>
      </div>

      <div className="space-y-6">
        {/* Genre Filter */}
        <div className="space-y-2">
          <Label htmlFor="genre" className="text-gray-300">
            Genre
          </Label>
          <Select value={selectedGenre} onValueChange={onGenreChange}>
            <SelectTrigger
              id="genre"
              className="bg-white/5 border-white/10 text-white rounded-xl"
            >
              <SelectValue placeholder="Select genre" />
            </SelectTrigger>
            <SelectContent className="bg-[#1e293b] border-white/10">
              <SelectItem value="All">All Genres</SelectItem>
              <SelectItem value="Action">Action</SelectItem>
              <SelectItem value="Drama">Drama</SelectItem>
              <SelectItem value="Comedy">Comedy</SelectItem>
              <SelectItem value="Documentary">Documentary</SelectItem>
              <SelectItem value="Thriller">Thriller</SelectItem>
              <SelectItem value="Sci-Fi">Sci-Fi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* HD Filter */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="hd"
            checked={onlyHD}
            onCheckedChange={onHDChange}
            className="border-white/30 data-[state=checked]:bg-[#e11d48] data-[state=checked]:border-[#e11d48] rounded"
          />
          <Label
            htmlFor="hd"
            className="text-gray-300 cursor-pointer"
          >
            Only HD
          </Label>
        </div>

        {/* Apply Button */}
        <Button
          onClick={onApplyFilters}
          className="w-full bg-[#e11d48] hover:bg-[#be123c] text-white rounded-xl"
        >
          <Filter className="w-4 h-4 mr-2" />
          Apply Filters
        </Button>

        {/* Legal Text */}
        <div className="pt-6 border-t border-white/10">
          <p className="text-gray-400 text-xs leading-relaxed">
            This demo is for legal, self-owned, or licensed videos only. Piracy
            is not allowed.
          </p>
        </div>
      </div>
    </aside>
  );
}
