import Hero from "./src/app/components/Hero";
import Section from "./src/app/components/Section";
import ProductCard from "./src/app/components/ProductCard";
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
      name: "Skim Coat",
      image: "/images/skim-coat.jpg",
      description:
        "Premium wall finishing solution for smooth, flawless surfaces.",
      features: [
        "Easy application",
        "Excellent adhesion",
        "Smooth finish",
        "Durable",
      ],
      weights: ["20kg", "25kg"],
    },
    {
      name: "Tile Adhesive",
      image: "/images/tile-adhesive.jpg",
      description:
        "High-strength adhesive for all types of ceramic and porcelain tiles.",
      features: [
        "Superior bonding",
        "Water resistant",
        "Flexible",
        "Fast setting",
      ],
      weights: ["20kg", "25kg"],
    },
    {
      name: "PT-K11 Waterproof",
      image: "/images/waterproof.jpg",
      description:
        "Advanced waterproofing solution for lasting protection against moisture.",
      features: ["Crack resistant", "Elastic", "Breathable", "UV resistant"],
      weights: ["20kg"],
    },
    {
      name: "Aquaproof",
      image: "/images/aquaproof.jpg",
      description: "Premium liquid waterproofing membrane for roofs and decks.",
      features: [
        "Easy application",
        "Weather resistant",
        "Flexible coating",
        "Long lasting",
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            href="/products"
            className="btn-primary inline-flex items-center gap-2"
          >
            View All Products
          </a>
        </div>
      </Section>

      {/* CTA Section */}
      <section className="bg-primary py-20">
        <div className="container-custom text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Building the Future Together
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of satisfied customers who trust PANDA for their
            construction needs.
          </p>
          <a
            href="/contact"
            className="bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 inline-block"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </>
  );
};

export default HomePage;
