import { Heart, Users, Award, Clock } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, value: "50,000+", label: "Patients Served" },
    { icon: Award, value: "25+", label: "Years Excellence" },
    { icon: Heart, value: "100+", label: "Expert Doctors" },
    { icon: Clock, value: "24/7", label: "Emergency Care" },
  ];

  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="text-primary font-semibold text-lg">About Us</span>
              <div className="h-1 w-20 bg-accent mt-2" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Committed to Excellence in Healthcare
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For over 25 years, CityCare Hospital has been at the forefront of medical
              innovation and patient care. Our mission is to provide comprehensive,
              compassionate healthcare services that improve the quality of life for our
              patients and community.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              With state-of-the-art facilities, cutting-edge technology, and a team of
              highly skilled medical professionals, we're dedicated to delivering
              exceptional care across all specialties.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-accent">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="font-medium">Patient-Centered Care</span>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="font-medium">Advanced Technology</span>
              </div>
              <div className="flex items-center gap-2 text-accent">
                <div className="w-2 h-2 bg-accent rounded-full" />
                <span className="font-medium">Expert Medical Team</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
