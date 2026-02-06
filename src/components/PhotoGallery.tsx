import { useState } from 'react';

/**
 * PhotoGallery Component
 * Displays a beautiful grid of birthday memories
 */

interface Photo {
  id: number;
  src: string;
  alt: string;
}

// Multiple birthday celebration images
const samplePhotos: Photo[] = [
  /*{ 
    id: 1, 
    src: '/photo_2026-01-29_21-14-27.jpg', 
    alt: 'Special Birthday Memory 1' 
  },*/
  { 
    id: 2, 
    src: '/photo_2026-02-07_01-07-28.jpg', 
    alt: 'Special Birthday Memory 2' 
  },
  { 
    id: 3, 
    src: '/photo_2026-02-07_01-07-29.jpg', 
    alt: 'Special Birthday Memory 3' 
  },
  { 
    id: 4, 
    src: '/photo_2026-02-07_01-08-00.jpg', 
    alt: 'Special Birthday Memory 4' 
  },
];

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <h3 className="text-2xl sm:text-3xl font-cursive text-primary text-center mb-6">
        📸 Beautiful Birthday Memories
      </h3>

      {/* Photo Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
        {samplePhotos.map((photo) => (
          <div
            key={photo.id}
            onClick={() => setSelectedPhoto(photo)}
            className="
              group relative aspect-square rounded-2xl overflow-hidden cursor-pointer
              transition-all duration-300 hover:shadow-xl
              border-2 border-primary/20 hover:border-primary/50
              shadow-md hover:shadow-2xl
            "
          >
            {/* Thumbnail Image */}
            <img
              src={photo.src}
              alt={photo.alt}
              className="
                w-full h-full
                object-cover object-center
                transition-transform duration-500 ease-out
                group-hover:scale-110
              "
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center">
              <div className="text-center p-4 mb-2">
                <div className="text-3xl animate-bounce mb-1">🔍</div>
                <p className="text-background font-medium text-sm">
                  Click to view
                </p>
              </div>
            </div>
            
            {/* Photo number badge */}
            <div className="absolute top-3 right-3 bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm shadow-lg">
              {photo.id}
            </div>
          </div>
        ))}
      </div>

      {/* Gallery Info */}
      <div className="text-center mb-6">
        <p className="text-muted-foreground font-display italic text-sm sm:text-base">
          Click on any photo to view it in full detail
        </p>
        <p className="text-primary font-medium mt-2 text-sm">
          {samplePhotos.length} precious memories captured
        </p>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-foreground/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-card rounded-3xl p-4 sm:p-6 max-w-6xl w-full max-h-[90vh] animate-zoom-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-8">
              {/* Modal Image (full view) */}
              <div className="flex-1 w-full lg:w-2/3">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.alt}
                  className="
                    w-full max-h-[50vh] lg:max-h-[75vh]
                    object-contain
                    rounded-2xl
                    bg-black/10
                  "
                />
              </div>
              
              {/* Image Info */}
              <div className="flex-1 w-full lg:w-1/3 max-w-lg">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xl sm:text-2xl font-cursive text-primary">
                    {selectedPhoto.alt}
                  </h4>
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    Photo {selectedPhoto.id}/{samplePhotos.length}
                  </span>
                </div>
                
                <p className="text-muted-foreground mb-6 text-sm sm:text-base">
                  This beautiful memory captures the joy and happiness of this special birthday celebration. Each photo tells a unique story of laughter, love, and cherished moments.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <span className="text-xl">🎂</span>
                    <div>
                      <p className="font-medium">Birthday Celebration</p>
                      <p className="text-xs text-muted-foreground">A moment of pure joy</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <span className="text-xl">❤️</span>
                    <div>
                      <p className="font-medium">Precious Memory</p>
                      <p className="text-xs text-muted-foreground">To cherish forever</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <span className="text-xl">✨</span>
                    <div>
                      <p className="font-medium">Special Moment</p>
                      <p className="text-xs text-muted-foreground">Captured forever</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="w-full py-3 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity font-medium"
                  >
                    Close Preview
                  </button>
                  
                  {/* Navigation buttons for multiple photos */}
                  {samplePhotos.length > 1 && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          const currentIndex = samplePhotos.findIndex(p => p.id === selectedPhoto.id);
                          const prevIndex = currentIndex > 0 ? currentIndex - 1 : samplePhotos.length - 1;
                          setSelectedPhoto(samplePhotos[prevIndex]);
                        }}
                        className="flex-1 py-2 bg-muted text-foreground rounded-full hover:bg-muted/80 transition-colors font-medium"
                      >
                        ← Previous
                      </button>
                      <button
                        onClick={() => {
                          const currentIndex = samplePhotos.findIndex(p => p.id === selectedPhoto.id);
                          const nextIndex = currentIndex < samplePhotos.length - 1 ? currentIndex + 1 : 0;
                          setSelectedPhoto(samplePhotos[nextIndex]);
                        }}
                        className="flex-1 py-2 bg-muted text-foreground rounded-full hover:bg-muted/80 transition-colors font-medium"
                      >
                        Next →
                      </button>
                    </div>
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

export default PhotoGallery;