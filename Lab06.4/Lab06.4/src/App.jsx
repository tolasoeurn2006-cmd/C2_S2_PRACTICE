import { useState } from "react";

const SmartImage = ({ src, alt = "Image" }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // If src is null, undefined, or empty string
  if (!src) {
    return (
      <div className="w-full h-40 bg-gray-300 flex items-center justify-center text-gray-600">
        No Image
      </div>
    );
  }

  return (
    <div className="w-full h-40 bg-gray-200 relative overflow-hidden">
      {loading && !error && (
        <div className="absolute inset-0 flex items-center justify-center text-gray-500">
          Loading...
        </div>
      )}

      {error ? (
        <div className="w-full h-full flex items-center justify-center text-gray-600 bg-gray-300">
          No Image
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover ${
            loading ? "hidden" : "block"
          }`}
          onLoad={() => setLoading(false)}
          onError={() => {
            setLoading(false);
            setError(true);
          }}
        />
      )}
    </div>
  );
};

export default SmartImage;
