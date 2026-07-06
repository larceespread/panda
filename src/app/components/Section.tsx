interface SectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

const Section = ({
  title,
  subtitle,
  children,
  className = "",
}: SectionProps) => {
  return (
    <section className={`py-16 ${className}`}>
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            {title}
          </h2>
          {subtitle && <p className="text-xl text-gray-600">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
};

export default Section;
