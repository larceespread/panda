// src/app/products/[slug]/page.tsx
"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Shield, Truck, Package, Scale } from "lucide-react";
import { getProductBySlug } from "./../data/products";

interface ProductDetailPageProps {
  params: {
    slug: string;
  };
}

const ProductDetailPage = ({ params }: ProductDetailPageProps) => {
  const router = useRouter();

  // Find the product based on the slug using the helper function
  const product = getProductBySlug(params.slug);

  // If no product found, redirect to home page
  if (!product) {
    router.push("/");
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-custom">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Products
        </button>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-12">
            {/* Product Image */}
            <div className="bg-gray-100 rounded-xl aspect-square flex items-center justify-center p-8">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-6xl">🏗️</div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-4xl font-bold text-secondary mb-4">
                {product.name}
              </h1>

              <p className="text-gray-600 text-lg mb-6">
                {product.description}
              </p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-secondary mb-4">
                  Key Features
                </h3>
                <ul className="grid grid-cols-2 gap-3">
                  {product.features.map((feature: string, index: number) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <Check size={18} className="text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Available Weights */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-secondary mb-4">
                  Available Weights
                </h3>
                <div className="flex flex-wrap gap-3">
                  {product.weights.map((weight: string) => (
                    <span
                      key={weight}
                      className="bg-primary bg-opacity-10 text-primary px-6 py-3 rounded-lg font-semibold"
                    >
                      {weight}
                    </span>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <Shield className="text-primary mb-2" size={24} />
                  <p className="font-semibold text-sm">Premium Quality</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <Truck className="text-primary mb-2" size={24} />
                  <p className="font-semibold text-sm">Reliable Supply</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <Package className="text-primary mb-2" size={24} />
                  <p className="font-semibold text-sm">Complete Solutions</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <Scale className="text-primary mb-2" size={24} />
                  <p className="font-semibold text-sm">Trusted Quality</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/contact" className="btn-primary text-center flex-1">
                  Get a Quote
                </a>
                <button
                  onClick={() => router.push("/")}
                  className="bg-gray-200 text-secondary px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors flex-1"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
