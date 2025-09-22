import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { MapPin, Clock, DollarSign, Users, Lightbulb, Target } from "lucide-react"

export default function CareersPage() {
  const openPositions = [
    {
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "Kigali, Rwanda",
      type: "Full-time",
      salary: "Competitive",
      description:
        "We are looking for an experienced full stack developer to join our growing team and work on exciting projects.",
      requirements: [
        "5+ years of experience",
        "React/Node.js expertise",
        "Database design skills",
        "Team leadership experience",
      ],
      posted: "2 days ago",
    },
    {
      title: "UI/UX Designer",
      department: "Design",
      location: "Kigali, Rwanda",
      type: "Full-time",
      salary: "Competitive",
      description:
        "Join our creative team to design beautiful and intuitive user experiences for our clients' digital products.",
      requirements: [
        "3+ years of design experience",
        "Figma/Adobe Creative Suite",
        "User research skills",
        "Portfolio required",
      ],
      posted: "1 week ago",
    },
    {
      title: "Digital Marketing Specialist",
      department: "Marketing",
      location: "Kigali, Rwanda",
      type: "Full-time",
      salary: "Competitive",
      description:
        "Help our clients grow their online presence through strategic digital marketing campaigns and data-driven insights.",
      requirements: [
        "2+ years marketing experience",
        "Google Ads/Facebook Ads",
        "Analytics expertise",
        "Content creation skills",
      ],
      posted: "3 days ago",
    },
    {
      title: "Junior Software Developer",
      department: "Engineering",
      location: "Kigali, Rwanda",
      type: "Full-time",
      salary: "Entry Level",
      description:
        "Perfect opportunity for recent graduates or junior developers to grow their skills in a supportive environment.",
      requirements: ["Computer Science degree", "Basic programming skills", "Eagerness to learn", "Team collaboration"],
      posted: "5 days ago",
    },
    {
      title: "Business Development Manager",
      department: "Sales",
      location: "Kigali, Rwanda",
      type: "Full-time",
      salary: "Competitive + Commission",
      description:
        "Drive business growth by identifying new opportunities and building relationships with potential clients.",
      requirements: [
        "3+ years sales experience",
        "B2B sales background",
        "Excellent communication",
        "Network in tech industry",
      ],
      posted: "1 week ago",
    },
    {
      title: "DevOps Engineer",
      department: "Engineering",
      location: "Kigali, Rwanda",
      type: "Full-time",
      salary: "Competitive",
      description: "Help us build and maintain robust infrastructure to support our growing portfolio of applications.",
      requirements: ["AWS/Azure experience", "Docker/Kubernetes", "CI/CD pipelines", "Monitoring tools"],
      posted: "4 days ago",
    },
  ]

  const benefits = [
    {
      icon: Users,
      title: "Collaborative Environment",
      description: "Work with a diverse team of talented professionals who support each other's growth.",
    },
    {
      icon: Lightbulb,
      title: "Innovation Focus",
      description: "Be part of cutting-edge projects that push the boundaries of technology.",
    },
    {
      icon: Target,
      title: "Career Growth",
      description: "Clear career progression paths with opportunities for leadership and specialization.",
    },
    {
      icon: Clock,
      title: "Work-Life Balance",
      description: "Flexible working hours and remote work options to maintain healthy work-life balance.",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-heading font-black text-primary mb-6">Join Our Team</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Be part of Rwanda's digital transformation. Join MUSHYA Group LTD and help us build innovative solutions
              that empower businesses and communities.
            </p>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-4">Why Work With Us?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover what makes MUSHYA Group LTD a great place to build your career
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{benefit.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{benefit.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-4">Open Positions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore current opportunities to join our growing team
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {openPositions.map((position, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <CardTitle className="text-xl mb-1">{position.title}</CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>{position.location}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{position.type}</span>
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline">{position.department}</Badge>
                      <div className="text-xs text-muted-foreground mt-1">{position.posted}</div>
                    </div>
                  </div>
                  <CardDescription className="text-base">{position.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Requirements:</h4>
                      <ul className="space-y-1">
                        {position.requirements.map((req, reqIndex) => (
                          <li key={reqIndex} className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <DollarSign className="h-4 w-4" />
                        <span>{position.salary}</span>
                      </div>
                      <Button size="sm" asChild>
                        <Link href="/contact">Apply Now</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-4">Application Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our straightforward hiring process designed to find the best fit for both you and our team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Apply</h3>
              <p className="text-muted-foreground">
                Submit your application with your resume and cover letter through our contact form.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Review</h3>
              <p className="text-muted-foreground">
                Our team reviews your application and assesses your fit for the role and our culture.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-secondary-foreground">3</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Interview</h3>
              <p className="text-muted-foreground">
                If selected, you'll have interviews with team members and leadership to discuss the role.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-secondary-foreground">4</span>
              </div>
              <h3 className="text-xl font-heading font-semibold text-primary mb-2">Welcome</h3>
              <p className="text-muted-foreground">
                Join our team and start your journey of growth and innovation with MUSHYA Group LTD.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Ready to Join Our Team?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Don't see a position that fits? We're always looking for talented individuals. Send us your resume and let's
            talk about opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Send Your Resume</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/about">Learn About Our Culture</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
