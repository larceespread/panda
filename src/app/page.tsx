import Link from "next/link";
import Hero from "./components/Hero";
import Section from "./components/Section";
import ProductCard from "./components/ProductCard";
import { Package, Shield, Award, Truck } from "lucide-react";

const HomePage = () => {
  const features = [
    {
      icon: Shield,
      title: "Premium Quality",
      description:
        "Engineered to meet international standards for durability and performance.",
    },
    {
      icon: Award,
      title: "Industry Trusted",
      description:
        "Preferred by professionals across the construction industry.",
    },
    {
      icon: Package,
      title: "Complete Solutions",
      description:
        "Comprehensive range of construction essentials for every project.",
    },
    {
      icon: Truck,
      title: "Reliable Supply",
      description:
        "Consistent availability and timely delivery for your projects.",
    },
  ];

  const products = [
    {
      name: "PANDA Aquaproof",
      image: "/products/Aquaproof.png",
      description:
        "Premium liquid waterproofing membrane for roofs and decks with superior weather protection.",
      features: [
        "Easy application",
        "Weather resistant",
        "Flexible coating",
        "Long lasting",
        "UV resistant",
      ],
      weights: ["20kg"],
    },
    {
      name: "PANDA Skim Coat Indoor",
      image: "/products/SkimcoatIndoor.png",
      description:
        "Premium interior wall finishing solution for smooth, flawless surfaces.",
      features: [
        "Easy application",
        "Excellent adhesion",
        "Smooth finish",
        "Durable",
        "Quick drying",
      ],
      weights: ["20kg", "25kg"],
    },
    {
      name: "PANDA Skim Coat Indoor & Outdoor",
      image: "/products/skimcoatIndoorAndOutdoor.png",
      description:
        "Versatile wall finishing compound for both interior and exterior applications.",
      features: [
        "Versatile use",
        "Weather resistant",
        "Easy sanding",
        "Crack resistant",
        "Paintable",
      ],
      weights: ["20kg", "25kg"],
    },
    {
      name: "PANDA Skim Coat Outdoor",
      image: "/products/skimcoatOutdoor.png",
      description:
        "Durable exterior wall finishing compound for harsh weather conditions.",
      features: [
        "Weather resistant",
        "UV protected",
        "Durable finish",
        "Easy application",
        "Crack resistant",
      ],
      weights: ["20kg", "25kg"],
    },
    {
      name: "PANDA Tile Adhesive",
      image: "/products/tileAdhesive.png",
      description:
        "High-strength adhesive for all types of ceramic and porcelain tiles.",
      features: [
        "Superior bonding",
        "Water resistant",
        "Flexible",
        "Fast setting",
        "Non-slip",
      ],
      weights: ["20kg", "25kg"],
    },
    {
      name: "PANDA PT-K11 Waterproof Slurry",
      image: "/products/waterProofSlurry.png",
      description:
        "Advanced waterproofing solution for lasting protection against moisture and water ingress.",
      features: [
        "Crack resistant",
        "Elastic",
        "Breathable",
        "UV resistant",
        "Easy application",
      ],
      weights: ["20kg"],
    },
  ];

  return (
    <>
      <Hero />

      {/* Features Section */}
      <Section
        title="Why Choose PANDA?"
        subtitle="Building trust through quality and innovation"
        className="py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:bg-opacity-20 transition-all">
                <feature.icon className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Products Preview */}
      <Section
        title="Our Premium Products"
        subtitle="Engineered for excellence in every application"
        className="bg-gray-50 py-20"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="btn-primary inline-flex items-center gap-2"
          >
            View All Products
          </Link>
        </div>
      </Section>

      {/* CTA Section */}
      <section
        className="py-20 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: `url('/join.png')`,
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="container-custom text-center text-white relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Building the Future Together
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of satisfied customers who trust PANDA for their
            construction needs.
          </p>
          <Link
            href="/contact"
            className="bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 inline-block"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
};

export default HomePage;
