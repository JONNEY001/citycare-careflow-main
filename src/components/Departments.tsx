import { Heart, Brain, Baby, Bone, AlertCircle, Eye } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import cardiologyImg from "@/assets/departments/cardiology.jpg";
import neurologyImg from "@/assets/departments/neurology.jpg";
import pediatricsImg from "@/assets/departments/pediatrics.jpg";
import orthopedicsImg from "@/assets/departments/orthopedics.jpg";
import emergencyImg from "@/assets/departments/emergency.jpg";
import ophthalmologyImg from "@/assets/departments/ophthalmology.jpg";

const Departments = () => {
  const departments = [
    {
      icon: Heart,
      name: "Cardiology",
      description: "Advanced heart care with state-of-the-art diagnostic and treatment facilities.",
      color: "text-red-500",
      bgColor: "bg-red-50",
      image: cardiologyImg,
    },
    {
      icon: Brain,
      name: "Neurology",
      description: "Expert care for brain and nervous system disorders with cutting-edge technology.",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      image: neurologyImg,
    },
    {
      icon: Baby,
      name: "Pediatrics",
      description: "Comprehensive healthcare for children from infancy through adolescence.",
      color: "text-pink-500",
      bgColor: "bg-pink-50",
      image: pediatricsImg,
    },
    {
      icon: Bone,
      name: "Orthopedics",
      description: "Specialized treatment for bones, joints, muscles, and spine conditions.",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      image: orthopedicsImg,
    },
    {
      icon: AlertCircle,
      name: "Emergency",
      description: "24/7 emergency services with rapid response and critical care capabilities.",
      color: "text-orange-500",
      bgColor: "bg-orange-50",
      image: emergencyImg,
    },
    {
      icon: Eye,
      name: "Ophthalmology",
      description: "Complete eye care services including surgery and vision correction.",
      color: "text-teal-500",
      bgColor: "bg-teal-50",
      image: ophthalmologyImg,
    },
  ];

  return (
    <section id="departments" className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-lg">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Medical Departments
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive healthcare services across multiple specialties, delivered by
            experienced medical professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, index) => {
            const Icon = dept.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/20 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={dept.image} 
                    alt={`${dept.name} patient care`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className={`absolute top-4 right-4 w-12 h-12 ${dept.bgColor} rounded-lg flex items-center justify-center shadow-lg`}>
                    <Icon className={`w-6 h-6 ${dept.color}`} />
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl font-bold">{dept.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {dept.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Departments;
