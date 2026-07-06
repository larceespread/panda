import { Package, Check, Shield, Droplets, Brush, Zap } from "lucide-react";

const ProductsPage = () => {
  const products = [
    {
      id: 1,
      name: "PANDA Skim Coat Indoor",
      category: "Wall Finishing",
      description:
        "Premium interior wall finishing compound that delivers a smooth, flawless surface for painting and decoration. Specifically formulated for indoor applications where a high-quality finish is essential.",
      features: [
        "Excellent adhesion to various substrates",
        "Easy to apply and sand",
        "Produces a smooth, even finish",
        "Durable and crack-resistant",
        "Low shrinkage formulation",
        "Fine-grain composition",
        "Quick drying time",
        "Available in 20kg and 25kg packaging",
      ],
      applications: [
        "Interior walls and ceilings",
        "Drywall joints and seams",
        "Plaster repairs and patching",
        "Surface leveling and smoothing",
        "Paint preparation",
        "Wallpaper substrate preparation",
        "Decorative finishes",
        "Commercial and residential interiors",
      ],
      icon: Brush,
      image: "/products/SkimcoatIndoor.png",
    },
    {
      id: 2,
      name: "PANDA Skim Coat Outdoor",
      category: "Wall Finishing",
      description:
        "Durable exterior wall finishing compound engineered to withstand harsh weather conditions while providing a smooth, attractive finish for outdoor surfaces.",
      features: [
        "Weather and UV resistant",
        "Excellent durability and longevity",
        "Superior adhesion to exterior surfaces",
        "Flexible and crack-resistant",
        "Moisture and mildew resistant",
        "Paintable surface",
        "Easy application",
        "Available in 20kg and 25kg packaging",
      ],
      applications: [
        "Exterior walls and facades",
        "Building renovations",
        "Plaster repairs and patching",
        "Surface leveling",
        "Weather protection layer",
        "Commercial buildings",
        "Residential exteriors",
        "Architectural finishes",
      ],
      icon: Brush,
      image: "/products/skimcoatOutdoor.png",
    },
    {
      id: 3,
      name: "PANDA Skim Coat Indoor & Outdoor",
      category: "Wall Finishing",
      description:
        "Versatile wall finishing compound suitable for both interior and exterior applications. This all-purpose formulation provides excellent performance in various environmental conditions.",
      features: [
        "Suitable for interior and exterior use",
        "Weather and moisture resistant",
        "Excellent adhesion to various surfaces",
        "Easy application and sanding",
        "Crack-resistant formulation",
        "Durable and long-lasting",
        "Paintable surface finish",
        "Available in 20kg and 25kg packaging",
      ],
      applications: [
        "Interior walls and ceilings",
        "Exterior walls and facades",
        "Drywall finishing",
        "Plaster repairs",
        "Surface leveling",
        "Renovation projects",
        "New construction",
        "Commercial and residential buildings",
      ],
      icon: Brush,
      image: "/products/skimcoatIndoorAndOutdoor.png",
    },
    {
      id: 4,
      name: "PANDA Tile Adhesive",
      category: "Tile Installation",
      description:
        "High-performance adhesive specifically formulated for ceramic, porcelain, and natural stone tiles. Provides superior bonding strength for all types of tiling projects.",
      features: [
        "Superior bonding strength",
        "Water-resistant formula",
        "Flexible and crack-resistant",
        "Extended open time",
        "Easy to mix and apply",
        "Non-slip properties",
        "Suitable for large format tiles",
        "Available in 20kg and 25kg packaging",
      ],
      applications: [
        "Floor and wall tiling",
        "Interior and exterior use",
        "Wet areas and bathrooms",
        "Kitchens and countertops",
        "Commercial and residential projects",
        "Ceramic and porcelain tiles",
        "Natural stone tiles",
        "Large format tiles",
        "Underfloor heating systems",
      ],
      icon: Shield,
      image: "/products/tileAdhesive.png",
    },
    {
      id: 5,
      name: "PANDA PT-K11 Waterproof Slurry",
      category: "Waterproofing",
      description:
        "Advanced cementitious waterproofing system that provides long-lasting protection against water ingress. This two-component slurry creates an effective water barrier for concrete structures.",
      features: [
        "Crack-bridging capability",
        "Excellent adhesion to concrete",
        "Breathable yet waterproof",
        "UV resistant",
        "Can withstand positive and negative water pressure",
        "Easy to apply with brush or roller",
        "Non-toxic and safe",
        "Durable and long-lasting protection",
        "Available in 20kg packaging",
      ],
      applications: [
        "Basements and foundations",
        "Retaining walls and below-grade structures",
        "Swimming pools and water tanks",
        "Wet areas and bathrooms",
        "Balconies and terraces",
        "Concrete roofs",
        "Underground structures",
        "Tunnels and culverts",
        "Water treatment facilities",
      ],
      icon: Droplets,
      image: "/products/waterProofSlurry.png",
    },
    {
      id: 6,
      name: "PANDA Aquaproof",
      category: "Liquid Waterproofing",
      description:
        "Premium liquid-applied waterproofing membrane offering superior protection for roofs, decks, and concrete surfaces. This advanced formula creates a seamless, flexible, and durable waterproof barrier.",
      features: [
        "Easy roller or spray application",
        "Flexible and durable coating",
        "Weather and UV resistant",
        "Excellent adhesion to various substrates",
        "Crack-bridging capability",
        "Seamless waterproof barrier",
        "Breathable yet waterproof",
        "Available in 20kg packaging",
      ],
      applications: [
        "Roofs and terraces",
        "Balconies and decks",
        "Concrete surfaces",
        "Metal roofs",
        "Basement walls",
        "Water tanks",
        "Swimming pools",
        "Retaining walls",
      ],
      icon: Zap,
      image: "/products/Aquaproof.png",
    },
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary to-secondary/90 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-2xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
              Our Products
              <span className="block text-primary mt-1">
                Construction Excellence
              </span>
            </h1>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Discover our comprehensive range of premium construction solutions
              engineered to deliver superior performance and lasting results.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-10 md:py-14 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="space-y-6 md:space-y-8">
            {products.map((product, index) => (
              <div
                key={product.id}
                className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Product Image - Smaller */}
                <div className="md:w-1/3 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
                  <div className="w-full h-40 sm:h-48 md:h-52 flex items-center justify-center overflow-hidden rounded-lg">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="text-5xl md:text-6xl">🏗️</div>
                    )}
                  </div>
                </div>

                {/* Product Details */}
                <div className="md:w-2/3 p-5 sm:p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <product.icon
                      className="text-primary flex-shrink-0"
                      size={18}
                    />
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {product.category}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-secondary mb-2">
                    {product.name}
                  </h2>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-secondary text-xs sm:text-sm mb-2">
                      Key Features:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {product.features.slice(0, 6).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check
                            size={14}
                            className="text-primary flex-shrink-0 mt-0.5"
                          />
                          <span className="text-xs sm:text-sm text-gray-600">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-secondary text-xs sm:text-sm mb-2">
                      Applications:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {product.applications.slice(0, 6).map((app, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 text-secondary px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {app}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/contact"
                      className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-300 inline-block"
                    >
                      Inquire About This Product
                    </a>
                    <button className="border-2 border-gray-300 hover:border-primary text-gray-700 hover:text-primary px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-300">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="bg-white py-10 md:py-14 border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-secondary mb-3">
              Need More Information?
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Download our comprehensive product catalog or contact our team for
              technical support and expert advice.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg text-sm font-semibold transition-colors duration-300 inline-flex items-center gap-2">
                <span>📄</span>
                Download Catalog
              </button>
              <button className="bg-secondary hover:bg-secondary/90 text-white px-8 py-3 rounded-lg text-sm font-semibold transition-colors duration-300 inline-flex items-center gap-2">
                <span>📦</span>
                Request Sample
              </button>
              <button className="border-2 border-gray-300 hover:border-primary text-gray-700 hover:text-primary px-8 py-3 rounded-lg text-sm font-semibold transition-colors duration-300 inline-flex items-center gap-2">
                <span>📞</span>
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
