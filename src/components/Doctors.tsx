import { Mail, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Doctors = () => {
  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      specialty: "Chief Cardiologist",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
      phone: "+1 (555) 123-4567",
      email: "s.johnson@citycare.com",
    },
    {
      name: "Dr. Michael Chen",
      specialty: "Neurologist",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
      phone: "+1 (555) 234-5678",
      email: "m.chen@citycare.com",
    },
    {
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatric Specialist",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
      phone: "+1 (555) 345-6789",
      email: "e.rodriguez@citycare.com",
    },
    {
      name: "Dr. James Anderson",
      specialty: "Orthopedic Surgeon",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
      phone: "+1 (555) 456-7890",
      email: "j.anderson@citycare.com",
    },
  ];

  return (
    <section id="doctors" className="section-padding bg-secondary/20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-lg">Our Team</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
            Expert Medical Professionals
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet our dedicated team of experienced doctors committed to providing you
            with the highest quality of care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <Card
              key={index}
              className="overflow-hidden group hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{doctor.name}</h3>
                  <p className="text-primary font-medium">{doctor.specialty}</p>
                </div>
                <div className="space-y-2">
                  <a
                    href={`tel:${doctor.phone}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {doctor.phone}
                  </a>
                  <a
                    href={`mailto:${doctor.email}`}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    {doctor.email}
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
