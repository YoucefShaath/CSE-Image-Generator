import { useState } from "react";

function App() {
  const [prompt, setPrompt] = useState("");
  const [generatedImages, setGeneratedImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showAllImages, setShowAllImages] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://cse-welcome-day-image-gen.onrender.com/generate?prompt=${encodeURIComponent(
          prompt
        )}`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);

      if (imageUrl) {
        setGeneratedImages((prev) => [
          {
            id: Date.now(),
            url: imageUrl,
            prompt: prompt,
          },
          ...prev,
        ]);
        setPrompt("");
      } else {
        throw new Error("No image received from API");
      }
    } catch (err) {
      setError(err.message || "Failed to generate image");
    } finally {
      setIsLoading(false);
    }
  };

  const clearImages = () => {
    setGeneratedImages([]);
  };

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-gray-900 via-red-900 to-black text-white relative overflow-hidden"
      style={{
        backgroundImage: `url('https://images6.alphacoders.com/119/thumb-1920-1197845.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundBlendMode: "multiply",
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-red-500 rounded-full"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-red-400 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-20 h-20 border border-red-600 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 py-8 min-w-[1200px] relative z-10">
        <h1 className="text-5xl font-bold text-center mb-4 text-red-600 drop-shadow-lg">
          CSE Image Generator
        </h1>
        <h2 className="text-lg font-semibold text-center mb-12 text-red-500">
          Show us your vision and let CSE bring it to life!
        </h2>

        {generatedImages.length > 0 && (
          <div className="mb-12">
            {!showAllImages ? (
              <div className="max-w-lg mx-auto">
                <div className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl border border-red-600 mb-4">
                  <img
                    src={generatedImages[0].url}
                    alt="Generated AOT image"
                    className="w-full h-128 object-cover"
                  />
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-semibold text-red-300">
                    Generated Images
                  </h2>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setShowAllImages(false)}
                      className="bg-gray-700 hover:bg-gray-600 text-red-300 px-4 py-2 rounded-md transition duration-300 border border-red-500"
                    >
                      Show Last
                    </button>
                    <button
                      onClick={clearImages}
                      className="bg-gray-700 hover:bg-gray-600 text-red-300 px-4 py-2 rounded-md transition duration-300 border border-red-500"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-8 max-w-7xl mx-auto">
                  {generatedImages.map((image, index) => (
                    <div
                      key={image.id}
                      className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl border border-red-600 transform hover:scale-105 transition duration-300"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <img
                        src={image.url}
                        alt="Generated AOT image"
                        className="w-full h-64 object-cover"
                      />
                      <div className="p-4">
                        <p className="text-sm text-gray-300 line-clamp-2">
                          {image.prompt}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <div className="max-w-2xl mx-auto bg-gray-800/90 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-red-600">
          <h2 className="text-2xl font-semibold mb-6 text-red-500 text-center">
            Create Your Vision
          </h2>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isLoading}
            placeholder="The CSE Generating App is here for you! Describe whatever you want and CSE will realize it for you."
            className="w-full h-32 p-4 bg-gray-700 border-2 border-red-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent resize-none transition duration-300 disabled:opacity-50"
          />
          <div className="flex justify-center mt-6">
            <button
              onClick={handleGenerate}
              disabled={isLoading || !prompt.trim()}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 disabled:transform-none shadow-lg disabled:opacity-50 flex items-center space-x-2"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Generating...</span>
                </>
              ) : (
                <span>Generate Image</span>
              )}
            </button>
          </div>
          {error && (
            <p className="mt-4 text-red-400 text-center bg-red-900/20 p-3 rounded-lg border border-red-500">
              ⚠️ {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
