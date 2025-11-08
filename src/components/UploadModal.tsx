import { useState } from "react";
import { X, Upload } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Checkbox } from "./ui/checkbox";

interface UploadModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (movie: {
    title: string;
    videoUrl: string;
    genre: string;
    isHD: boolean;
  }) => void;
}

export function UploadModal({ open, onClose, onSubmit }: UploadModalProps) {
  const [title, setTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [genre, setGenre] = useState("");
  const [isHD, setIsHD] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && videoUrl && genre) {
      onSubmit({ title, videoUrl, genre, isHD });
      // Reset form
      setTitle("");
      setVideoUrl("");
      setGenre("");
      setIsHD(false);
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#1e293b] border-white/10 text-white sm:max-w-md rounded-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white">
            <Upload className="w-5 h-5 text-[#e11d48]" />
            Upload Video
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-gray-300">
              Title
            </Label>
            <Input
              id="title"
              type="text"
              placeholder="Enter movie title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 rounded-xl"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="videoUrl" className="text-gray-300">
              Video URL
            </Label>
            <Input
              id="videoUrl"
              type="url"
              placeholder="YouTube or MP4 link"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 rounded-xl"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="upload-genre" className="text-gray-300">
              Genre
            </Label>
            <Select value={genre} onValueChange={setGenre} required>
              <SelectTrigger
                id="upload-genre"
                className="bg-white/5 border-white/10 text-white rounded-xl"
              >
                <SelectValue placeholder="Select genre" />
              </SelectTrigger>
              <SelectContent className="bg-[#1e293b] border-white/10">
                <SelectItem value="Action">Action</SelectItem>
                <SelectItem value="Drama">Drama</SelectItem>
                <SelectItem value="Comedy">Comedy</SelectItem>
                <SelectItem value="Documentary">Documentary</SelectItem>
                <SelectItem value="Thriller">Thriller</SelectItem>
                <SelectItem value="Sci-Fi">Sci-Fi</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="upload-hd"
              checked={isHD}
              onCheckedChange={(checked) => setIsHD(checked as boolean)}
              className="border-white/30 data-[state=checked]:bg-[#e11d48] data-[state=checked]:border-[#e11d48] rounded"
            />
            <Label htmlFor="upload-hd" className="text-gray-300 cursor-pointer">
              HD Quality
            </Label>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3">
            <p className="text-amber-200 text-xs">
              This is a frontend demo only. A real backend/server is required for
              uploads.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              className="flex-1 text-gray-300 hover:text-white hover:bg-white/10 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#e11d48] hover:bg-[#be123c] text-white rounded-xl"
            >
              Add
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
