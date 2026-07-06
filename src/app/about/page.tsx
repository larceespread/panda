import { Shield, Users, Target, Award } from "lucide-react";

const AboutPage = () => {
  const values = [
    {
      icon: Shield,
      title: "Quality First",
      description:
        "We never compromise on quality. Every product undergoes rigorous testing to ensure it meets the highest standards.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description:
        "Our customers are at the heart of everything we do. We listen, understand, and deliver solutions that exceed expectations.",
    },
    {
      icon: Target,
      title: "Innovation Driven",
      description:
        "We continuously invest in research and development to bring innovative solutions to the construction industry.",
    },
    {
      icon: Award,
      title: "Excellence Committed",
      description:
        "We are committed to excellence in every aspect of our business - from product quality to customer service.",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-secondary text-white py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About PANDA
              <span className="block text-primary">
                Construction Essentials
              </span>
            </h1>
            <p className="text-xl text-gray-300">
              PANDA Construction Essentials embodies quality, innovation, and
              customer focus. Our flagship products—Skim Coat and Tile
              Adhesive—are engineered to elevate building standards and set new
              benchmarks in construction.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-3xl font-bold text-secondary mb-4">
                Our Mission
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To provide innovative, high-quality construction solutions that
                empower builders and contractors to achieve excellence in every
                project, while contributing to sustainable development.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-3xl font-bold text-secondary mb-4">
                Our Vision
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                To be the most trusted name in construction essentials,
                recognized globally for our commitment to quality, innovation,
                and customer satisfaction in the building industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 py-20">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center text-secondary mb-12">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg text-center"
              >
                <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-primary text-white py-16">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-bold">15+</p>
              <p className="text-lg opacity-90">Years of Excellence</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold">500+</p>
              <p className="text-lg opacity-90">Projects Completed</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold">98%</p>
              <p className="text-lg opacity-90">Customer Satisfaction</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold">50+</p>
              <p className="text-lg opacity-90">Expert Team Members</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
