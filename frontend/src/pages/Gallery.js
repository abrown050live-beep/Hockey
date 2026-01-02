import { useState, useEffect } from "react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    try {
      const response = await axios.get(`${API}/gallery`);
      setPhotos(response.data);
    } catch (error) {
      console.error("Error fetching photos:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" data-testid="gallery-loading">
        <div className="text-2xl font-anton">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section
        className="bg-[#0A1128] text-white py-20"
        data-testid="gallery-hero"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-anton uppercase tracking-wide mb-4">
            Photo Gallery
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl">
            Capturing moments of excellence, teamwork, and growth.
          </p>
        </div>
      </section>

      <section className="py-20" data-testid="gallery-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {photos.length === 0 ? (
            <div className="text-center py-20" data-testid="gallery-empty">
              <p className="text-xl text-gray-500">
                No photos yet. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  data-testid={`gallery-photo-${photo.id}`}
                  className="relative overflow-hidden border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.1)] transition-shadow group"
                >
                  <img
                    src={photo.url}
                    alt={photo.caption || "Gallery photo"}
                    className="w-full h-full object-cover"
                  />
                  {photo.caption && (
                    <div className="absolute bottom-0 left-0 right-0 bg-[#0A1128] bg-opacity-90 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform">
                      <p className="text-white text-sm">{photo.caption}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Gallery;