// src/components/ProductCard.tsx
import Link from "next/link";
import { Check } from "lucide-react";

interface ProductCardProps {
  product: {
    name: string;
    image: string;
    description: string;
    features: string[];
    weights: string[];
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  // Create a URL-friendly slug from the product name
  const productSlug = product.name.toLowerCase().replace(/\s+/g, "-");

  return (
    <Link
      href={`/products/${productSlug}`}
      className="block bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
    >
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-300 flex items-center justify-center">
            <span className="text-6xl">🏗️</span>
          </div>
        )}
        <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
          Premium
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="space-y-2 mb-4">
          {product.features.slice(0, 4).map((feature, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <Check size={16} className="text-primary flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {product.weights.map((weight, index) => (
            <span
              key={index}
              className="bg-gray-100 text-secondary px-3 py-1 rounded-full text-sm font-medium"
            >
              {weight}
            </span>
          ))}
        </div>

        <div className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors text-center">
          Learn More →
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
