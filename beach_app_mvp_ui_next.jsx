import { useState } from "react";

const beaches = [
  {
    id: 1,
    name: "Crash Boat Beach",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    tags: ["Waves", "Popular"],
    rating: 4.7,
    description: "Beautiful clear water, great for swimming and snorkeling.",
  },
  {
    id: 2,
    name: "Flamenco Beach",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    tags: ["Calm", "Family"],
    rating: 4.9,
    description: "One of the most famous beaches in Puerto Rico.",
  },
];

export default function App() {
  const [selectedBeach, setSelectedBeach] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (beach) => {
    if (favorites.find((b) => b.id === beach.id)) {
      setFavorites(favorites.filter((b) => b.id !== beach.id));
    } else {
      setFavorites([...favorites, beach]);
    }
  };

  if (selectedBeach) {
    return (
      <div className="p-4">
        <button onClick={() => setSelectedBeach(null)} className="mb-4">
          ← Back
        </button>

        <img
          src={selectedBeach.image}
          className="w-full h-64 object-cover rounded-2xl"
        />

        <h1 className="text-2xl font-bold mt-4">{selectedBeach.name}</h1>
        <p className="text-gray-500">⭐ {selectedBeach.rating}</p>

        <div className="flex gap-2 mt-2">
          {selectedBeach.tags.map((tag) => (
            <span
              key={tag}
              className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-4">{selectedBeach.description}</p>

        <button
          onClick={() => toggleFavorite(selectedBeach)}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-xl"
        >
          {favorites.find((b) => b.id === selectedBeach.id)
            ? "Remove from Favorites"
            : "Save Beach"}
        </button>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">🌴 Beach Finder</h1>

      <h2 className="text-lg font-semibold mb-2">🔥 Best Beaches Today</h2>
      <div className="flex gap-4 overflow-x-auto mb-6">
        {beaches.map((beach) => (
          <div
            key={beach.id}
            className="min-w-[200px] cursor-pointer"
            onClick={() => setSelectedBeach(beach)}
          >
            <img
              src={beach.image}
              className="w-full h-32 object-cover rounded-xl"
            />
            <p className="font-semibold mt-2">{beach.name}</p>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-2">All Beaches</h2>
      <div className="space-y-4">
        {beaches.map((beach) => (
          <div
            key={beach.id}
            className="flex gap-4 cursor-pointer"
            onClick={() => setSelectedBeach(beach)}
          >
            <img
              src={beach.image}
              className="w-24 h-24 object-cover rounded-xl"
            />
            <div>
              <p className="font-semibold">{beach.name}</p>
              <p className="text-sm text-gray-500">⭐ {beach.rating}</p>
              <div className="flex gap-2 mt-1">
                {beach.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-gray-200 px-2 py-1 rounded-full text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mt-6 mb-2">❤️ Favorites</h2>
      <div className="space-y-2">
        {favorites.length === 0 && <p>No favorites yet</p>}
        {favorites.map((beach) => (
          <p key={beach.id}>{beach.name}</p>
        ))}
      </div>
    </div>
  );
}
