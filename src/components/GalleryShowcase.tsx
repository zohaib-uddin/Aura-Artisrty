import React, { useState } from 'react';
import { Artwork } from '../types';
import { PRESET_ARTWORKS } from '../data/presetArtworks';
import { 
  Image as ImageIcon, 
  Heart, 
  Download, 
  Trash2, 
  Sparkles, 
  X, 
  Palette as PaletteIcon, 
  Tag, 
  Eye,
  Paintbrush
} from 'lucide-react';

interface GalleryShowcaseProps {
  artworks: Artwork[];
  onDeleteArtwork: (id: string) => void;
  onSelectArtworkToEdit?: (artwork: Artwork) => void;
}

export const GalleryShowcase: React.FC<GalleryShowcaseProps> = ({
  artworks,
  onDeleteArtwork,
  onSelectArtworkToEdit,
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [likedArtworks, setLikedArtworks] = useState<Record<string, boolean>>({});

  const allArtworks = [...artworks, ...PRESET_ARTWORKS];

  const tags = ['All', 'Generative', 'Fluid', 'Cosmic', 'Symmetry', 'Aura', 'Cyber'];

  const filteredArtworks = selectedTag === 'All'
    ? allArtworks
    : allArtworks.filter((art) => art.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase()));

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedArtworks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDownload = (art: Artwork, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (art.dataUrl) {
      const a = document.createElement('a');
      a.href = art.dataUrl;
      a.download = `${art.title.toLowerCase().replace(/\s+/g, '-')}.png`;
      a.click();
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Tag Filters */}
      <div className="bg-slate-900/90 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-cyan-400" /> Artwork Showcase & Studio Gallery
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Explore generative artworks created in Aura Artistry Studio or saved during session drawing.
            </p>
          </div>

          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-800 text-cyan-400 border border-slate-700 self-start sm:self-auto">
            {filteredArtworks.length} Masterpieces
          </span>
        </div>

        {/* Tag Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
          <span className="text-xs font-medium text-slate-400 flex items-center gap-1 mr-2">
            <Tag className="w-3.5 h-3.5 text-indigo-400" /> Filter:
          </span>
          {tags.map((tag) => (
            <button
              key={tag}
              id={`filter-tag-${tag.toLowerCase()}`}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedTag === tag
                  ? 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-semibold shadow-md'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArtworks.map((art) => {
          const isLiked = likedArtworks[art.id];
          return (
            <div
              key={art.id}
              onClick={() => setSelectedArtwork(art)}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-slate-700 transition-all cursor-pointer group flex flex-col"
            >
              {/* Image Thumbnail Container */}
              <div className="h-52 bg-slate-950 relative overflow-hidden flex items-center justify-center">
                {art.dataUrl ? (
                  <img
                    src={art.dataUrl}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div
                    style={{
                      background: `linear-gradient(135deg, ${art.palette[0] || '#0f172a'}, ${art.palette[2] || '#8b5cf6'})`,
                    }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <Sparkles className="w-10 h-10 text-white/40 animate-pulse" />
                  </div>
                )}

                {/* Top Hover Controls */}
                <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => toggleLike(art.id, e)}
                    className="p-2 rounded-full bg-slate-950/80 backdrop-blur-md text-white hover:text-pink-400 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-pink-500 text-pink-500' : ''}`} />
                  </button>
                  {art.dataUrl && (
                    <button
                      onClick={(e) => handleDownload(art, e)}
                      className="p-2 rounded-full bg-slate-950/80 backdrop-blur-md text-white hover:text-cyan-400 transition-colors"
                      title="Download PNG"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Artwork Info Footer */}
              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {art.title}
                    </h3>
                    <span className="text-[10px] text-slate-500">{art.createdAt}</span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1">{art.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs text-slate-400">
                  {/* Palette dots */}
                  <div className="flex items-center gap-1">
                    {art.palette.slice(0, 4).map((c, i) => (
                      <div key={i} style={{ backgroundColor: c }} className="w-3.5 h-3.5 rounded-full border border-slate-700/50" />
                    ))}
                  </div>

                  <span className="text-[11px] font-medium text-indigo-400 flex items-center gap-1">
                    <Paintbrush className="w-3 h-3" /> {art.brushUsed}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Artwork Inspection Modal */}
      {selectedArtwork && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-auto shadow-2xl p-6 space-y-6 relative">
            <button
              onClick={() => setSelectedArtwork(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Image Preview */}
              <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center min-h-[280px]">
                {selectedArtwork.dataUrl ? (
                  <img
                    src={selectedArtwork.dataUrl}
                    alt={selectedArtwork.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain"
                  />
                ) : (
                  <div
                    style={{
                      background: `linear-gradient(135deg, ${selectedArtwork.palette[0]}, ${selectedArtwork.palette[2]})`,
                    }}
                    className="w-full h-64 flex items-center justify-center"
                  >
                    <Sparkles className="w-12 h-12 text-white/40" />
                  </div>
                )}
              </div>

              {/* Artwork Specs */}
              <div className="space-y-4 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-100">{selectedArtwork.title}</h3>
                  <p className="text-xs text-slate-400">{selectedArtwork.description}</p>

                  {/* Palette */}
                  <div className="pt-2">
                    <span className="text-xs font-semibold text-slate-300 block mb-1.5">Color Palette:</span>
                    <div className="flex items-center gap-2">
                      {selectedArtwork.palette.map((hex, idx) => (
                        <div key={idx} className="flex items-center gap-1">
                          <div style={{ backgroundColor: hex }} className="w-6 h-6 rounded-md border border-slate-700" />
                          <span className="text-[10px] font-mono text-slate-400">{hex}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                  {selectedArtwork.dataUrl && (
                    <button
                      onClick={() => handleDownload(selectedArtwork)}
                      className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-cyan-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
                    >
                      <Download className="w-4 h-4" /> Export High-Res PNG
                    </button>
                  )}

                  {!selectedArtwork.id.startsWith('art-0') && (
                    <button
                      onClick={() => {
                        onDeleteArtwork(selectedArtwork.id);
                        setSelectedArtwork(null);
                      }}
                      className="px-3 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 rounded-xl text-xs font-medium flex items-center gap-1"
                    >
                      <Trash2 className="w-4 h-4" /> Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
