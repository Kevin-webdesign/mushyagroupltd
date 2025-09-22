import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Code, Monitor, Palette, Megaphone, Database, Settings, Users, ShoppingCart } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Code,
      title: "Software & Website Development",
      description:
        "Custom software solutions and modern websites built with cutting-edge technologies to meet your specific business needs.",
      features: [
        "Custom Web Applications",
        "Mobile App Development",
        "E-commerce Solutions",
        "API Development",
        "Database Design",
      ],
    },
    {
      icon: Monitor,
      title: "IT Support & Maintenance",
      description: "Comprehensive IT support services to keep your systems running smoothly and efficiently.",
      features: [
        "24/7 Technical Support",
        "System Maintenance",
        "Network Management",
        "Security Updates",
        "Performance Optimization",
      ],
    },
    {
      icon: Palette,
      title: "Graphic Design & Multimedia",
      description: "Creative design solutions for branding, marketing materials, and multimedia content.",
      features: ["Brand Identity Design", "Marketing Materials", "Web Graphics", "Video Production", "Print Design"],
    },
    {
      icon: Megaphone,
      title: "Digital Marketing",
      description: "Strategic digital marketing campaigns to grow your online presence and reach your target audience.",
      features: [
        "Social Media Marketing",
        "SEO Optimization",
        "Content Marketing",
        "Email Campaigns",
        "Analytics & Reporting",
      ],
    },
    {
      icon: Database,
      title: "Inventory Solutions",
      description: "Efficient inventory management systems to streamline your business operations.",
      features: [
        "Inventory Management",
        "Order Tracking",
        "Supplier Management",
        "Reporting Dashboard",
        "Integration Services",
      ],
    },
    {
      icon: Settings,
      title: "System Analysis & Design",
      description: "Comprehensive analysis and design of business systems to optimize your operations.",
      features: [
        "Business Process Analysis",
        "System Architecture",
        "Requirements Gathering",
        "Solution Design",
        "Implementation Planning",
      ],
    },
    {
      icon: Users,
      title: "Technology Partnership",
      description: "Strategic technology partnerships to help you leverage the best solutions for your business.",
      features: [
        "Technology Consulting",
        "Vendor Selection",
        "Partnership Management",
        "Solution Integration",
        "Ongoing Support",
      ],
    },
    {
      icon: ShoppingCart,
      title: "Reseller Services",
      description: "Authorized reseller services for leading technology products and solutions.",
      features: [
        "Hardware Solutions",
        "Software Licensing",
        "Cloud Services",
        "Technical Support",
        "Training Services",
      ],
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-in fade-in duration-1000">
            <h1 className="text-4xl lg:text-5xl font-heading font-black text-primary mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Comprehensive technology solutions designed to drive your digital transformation and accelerate your
              business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <Card
                  key={index}
                  className="hover:shadow-lg hover:scale-105 transition-all duration-300 animate-in fade-in-50"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors duration-300">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-in fade-in duration-700">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-4">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We follow a proven methodology to ensure successful project delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center animate-in slide-in-from-bottom duration-500">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Discovery</h3>
              <p className="text-muted-foreground">
                We understand your business needs, challenges, and objectives through detailed consultation.
              </p>
            </div>

            <div className="text-center animate-in slide-in-from-bottom duration-700">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Planning</h3>
              <p className="text-muted-foreground">
                We create a comprehensive project plan with clear timelines, milestones, and deliverables.
              </p>
            </div>

            <div className="text-center animate-in slide-in-from-bottom duration-1000">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-secondary-foreground">3</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Development</h3>
              <p className="text-muted-foreground">
                Our expert team develops your solution using best practices and cutting-edge technologies.
              </p>
            </div>

            <div className="text-center animate-in slide-in-from-bottom duration-1000">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4 hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold text-secondary-foreground">4</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Delivery</h3>
              <p className="text-muted-foreground">
                We deploy your solution and provide ongoing support to ensure optimal performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-in fade-in duration-1000">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Let's discuss how our services can help transform your business. Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="hover:scale-105 transition-transform duration-300"
              >
                <Link href="/contact">Get Free Consultation</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary hover:scale-105 transition-all duration-300"
                asChild
              >
                <Link href="/projects">View Our Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
