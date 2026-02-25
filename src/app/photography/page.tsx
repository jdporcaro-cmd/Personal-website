export default function PhotographyPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold mb-8">Photography</h1>
      <p className="text-lg text-gray-500 mb-8">A collection of my recent captures.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder images */}
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="aspect-square bg-gray-200 rounded-lg animate-pulse flex items-center justify-center">
            <span className="text-gray-400">Image {item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
