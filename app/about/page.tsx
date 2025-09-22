import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
  const team = [
    {
      name: "ABAYO Remy",
      title: "Managing Director (MD)",
      image: "/team/ceo-profile.jpg",
      description: "Visionary leader driving strategic growth and innovation",
    },
    {
      name: "NTEZIRIYAYO Jean Martin",
      title: "Chief Operating Officer (COO)",
      image: "/team/cto-profile.jpg",
      description: "Operations expert ensuring seamless service delivery",
    },
    {
      name: "NSENGIMANA Emmanuel",
      title: "Chief Financial Officer (CFO)",
      image: "/team/cfo-profile.jpg",
      description: "Financial strategist managing resources and growth",
    },
    {
      name: "UWUMUGISHA SENGA David",
      title: "Client Relations Officer (CRO)",
      image: "/team/ceo-profile.jpg",
      description: "Client advocate ensuring exceptional customer experience",
    },
    {
      name: "NSHIMIYIMANA Aime Divin",
      title: "Legal & Compliance Officer",
      image: "/team/legal-counsel-profile.jpg",
      description: "Legal expert ensuring compliance and risk management",
    },
    {
      name: "ISHIMWE David",
      title: "Technical Lead",
      image: "/team/cto-profile.jpg",
      description: "Technology innovator leading development initiatives",
    },
    {
      name: "UZAMUREKA Kevin",
      title: "Marketing & Creative Lead",
      image: "/team/ceo-profile.jpg",
      description: "Creative strategist driving brand and marketing excellence",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-in fade-in duration-1000">
            <h1 className="text-4xl lg:text-5xl font-heading font-black text-primary mb-6">About MUSHYA Group LTD</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Founded by ambitious young professionals with diverse expertise in Business, IT, Software Engineering, and
              Law, driving transformation through technology and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-in slide-in-from-left duration-700">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-6">
                The Meaning Behind MUSHYA
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                The name "MUSHYA" means <strong>renewal and transformation</strong>, symbolizing our commitment to being
                change agents through technology and innovation. We believe in the power of technology to transform
                businesses, empower youth, and contribute to community progress.
              </p>
              <p className="text-lg text-muted-foreground">
                Our diverse team brings together expertise from multiple disciplines, creating a unique perspective that
                allows us to deliver comprehensive solutions that address both technical and business challenges.
              </p>
            </div>
            <div className="bg-muted/50 p-8 rounded-lg animate-in slide-in-from-right duration-700">
              <h3 className="text-2xl font-heading font-bold text-primary mb-4">Our Foundation</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <Badge variant="secondary">Founded</Badge>
                  <span>By young professionals</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Badge variant="secondary">Expertise</Badge>
                  <span>Business, IT, Software Engineering, Law</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Badge variant="secondary">Location</Badge>
                  <span>Kigali City, Rwanda</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Badge variant="secondary">Focus</Badge>
                  <span>Digital Transformation & Youth Empowerment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-16 lg:py-24 bg-muted/50 justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:scale-105 transition-all duration-300 animate-in fade-in-50 duration-500">
              <CardHeader>
                <CardTitle className="text-2xl font-heading text-primary">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  To deliver innovative tech solutions that foster digital transformation, making technology accessible
                  and practical for businesses while promoting youth empowerment and community development.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:scale-105 transition-all duration-300 animate-in fade-in-50 duration-700">
              <CardHeader>
                <CardTitle className="text-2xl font-heading text-primary">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  To become a leading force in digital innovation, empowering businesses and individuals through
                  cutting-edge, reliable, and accessible technology solutions.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center hover:scale-105 transition-all duration-300 animate-in fade-in-50 duration-1000">
              <CardHeader>
                <CardTitle className="text-2xl font-heading text-primary">Our Impact</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  We deliver tailored solutions that drive digital transformation, foster youth empowerment, and
                  contribute to community progress across Rwanda and beyond.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Management Team */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 animate-in fade-in duration-700">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
              <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h2 className="text-4xl lg:text-5xl font-heading font-black text-primary mb-6 text-balance">
              Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
              Meet the visionary leaders driving MUSHYA Group's mission of digital transformation and youth empowerment
              across Rwanda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-12">
            {team.map((member, index) => (
              <div
                key={index}
                className="group relative animate-in fade-in-50 duration-700"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="bg-card border border-border/50 rounded-2xl p-8 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                  {/* Background gradient accent */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-transparent rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700" />

                  {/* Profile image with enhanced styling */}
                  <div className="relative mb-6">
                    <div className="w-28 h-28 mx-auto relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-500" />
                      <div className="relative w-full h-full overflow-hidden rounded-2xl ring-4 ring-background shadow-xl">
                        <img
                          src={member.image || "/placeholder.svg"}
                          alt={`${member.name} - ${member.title}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Member information with improved typography */}
                  <div className="text-center space-y-4">
                    <div>
                      <h3 className="text-xl font-heading font-bold text-foreground mb-2 text-balance">
                        {member.name}
                      </h3>
                      <div className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                        {member.title}
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm leading-relaxed text-pretty">{member.description}</p>
                  </div>

                  {/* Professional accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary/50 to-primary/0 group-hover:via-primary transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center animate-in fade-in duration-1000 delay-700">
            <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 rounded-2xl p-8 lg:p-12 border border-border/50">
              <h3 className="text-2xl lg:text-3xl font-heading font-bold text-primary mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-muted-foreground text-lg mb-6 max-w-2xl mx-auto text-pretty">
                Our experienced team is ready to help you navigate your digital transformation journey with innovative
                solutions tailored to your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors duration-200"
                >
                  Get In Touch
                </a>
                <a
                  href="/services"
                  className="inline-flex items-center justify-center px-8 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-muted transition-colors duration-200"
                >
                  View Our Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Details */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-in fade-in duration-700">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-4">Company Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300 animate-in slide-in-from-left duration-700">
              <CardHeader>
                <CardTitle>Our Expertise</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Core Areas:</span>
                  <span className="font-medium">Technology & Innovation</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Team Size:</span>
                  <span className="font-medium">7 founding professionals</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Specialization:</span>
                  <span className="font-medium">Digital Transformation</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 animate-in slide-in-from-right duration-700">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <span className="text-muted-foreground block">Registered Office:</span>
                  <span className="font-medium">
                    1 KN 78 St, Indangamirwa Village, Kiyovu Cell, Nyarugenge Sector, Nyarugenge District, Kigali City,
                    Rwanda
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Phone:</span>
                  <span className="font-medium">+250 787 254 817</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">aba1remy@gmail.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Working Hours:</span>
                  <span className="font-medium">Mon-Fri, 9:00 AM – 5:00 PM</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
