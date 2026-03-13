import { images } from "../data";

export default function Gallery() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {images.map((img) => (
        <div key={img.id} className="overflow-hidden rounded-lg">
          <img
            src={img.url}
            alt={img.title}
            className="w-full h-full object-cover hover:scale-110 transition duration-300"
          />
        </div>
      ))}
    </div>
  );
}