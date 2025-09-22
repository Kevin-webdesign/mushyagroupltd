"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import Link from "next/link"
import { Calendar, Users, ExternalLink, Code, Palette, Smartphone, Globe, Database, Shield } from "lucide-react"
import { useState } from "react"

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const projects = [
    {
      title: "E-Commerce Platform for Local Retailers",
      description:
        "A comprehensive e-commerce solution helping local Rwandan retailers establish their online presence and reach customers nationwide.",
      fullDescription: `
        This comprehensive e-commerce platform was developed to empower local Rwandan retailers with modern digital commerce capabilities. The solution includes a full-featured online storefront, inventory management system, payment processing integration, and customer relationship management tools.

        **Key Features:**
        • Multi-vendor marketplace functionality
        • Mobile-responsive design optimized for African markets
        • Integration with local payment systems (MTN Mobile Money, Airtel Money)
        • Real-time inventory tracking and management
        • Advanced analytics and reporting dashboard
        • Multi-language support (Kinyarwanda, English, French)
        • SEO optimization for local search visibility

        **Technical Implementation:**
        The platform was built using modern web technologies ensuring scalability, security, and performance. React.js powers the dynamic user interface, while Node.js handles the backend API services. MongoDB provides flexible data storage, and Stripe integration enables secure payment processing.

        **Impact & Results:**
        Since launch, the platform has onboarded over 150 local retailers and processed more than $500,000 in transactions. Participating retailers have reported an average 40% increase in sales and expanded customer reach beyond their traditional geographic boundaries.

        **Client Testimonial:**
        "MUSHYA Group transformed our small retail business into a digital powerhouse. We now serve customers across Rwanda and have tripled our revenue." - Local Retailer Partner
      `,
      category: "Web Development",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      status: "Completed",
      duration: "4 months",
      team: "5 developers",
      image: "/modern-ecommerce-interface.png",
      icon: <Globe className="h-6 w-6" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Inventory Management System",
      description:
        "Custom inventory management system for a manufacturing company, featuring real-time tracking, automated reporting, and supplier integration.",
      fullDescription: `
        A sophisticated inventory management system designed for a leading manufacturing company in Rwanda. The system provides comprehensive tracking, automated workflows, and intelligent reporting capabilities.

        **Core Functionality:**
        • Real-time inventory tracking across multiple warehouses
        • Automated reorder point calculations and purchase order generation
        • Supplier integration and vendor management
        • Quality control and batch tracking
        • Advanced reporting and analytics dashboard
        • Mobile app for warehouse staff

        **Business Impact:**
        The system reduced inventory holding costs by 25% while improving stock availability to 99.2%. Automated processes eliminated manual errors and reduced processing time by 60%.
      `,
      category: "Software Development",
      technologies: ["Python", "Django", "PostgreSQL", "React"],
      status: "Completed",
      duration: "6 months",
      team: "4 developers",
      image: "/inventory-management-dashboard-interface.jpg",
      icon: <Database className="h-6 w-6" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Digital Marketing Campaign - Tech Startup",
      description:
        "Comprehensive digital marketing strategy and execution for a fintech startup, resulting in 300% increase in user acquisition.",
      fullDescription: `
        A comprehensive digital marketing campaign for a fintech startup focused on mobile payment solutions. The campaign utilized multi-channel strategies to drive user acquisition and brand awareness.

        **Campaign Strategy:**
        • Target audience analysis and persona development
        • Multi-platform advertising (Google, Facebook, Instagram, LinkedIn)
        • Content marketing and thought leadership
        • Influencer partnerships with local tech leaders
        • SEO optimization and content creation
        • Email marketing automation

        **Results Achieved:**
        • 300% increase in user acquisition
        • 150% improvement in conversion rates
        • 200% growth in brand awareness metrics
        • ROI of 450% on advertising spend
      `,
      category: "Digital Marketing",
      technologies: ["Google Ads", "Facebook Ads", "Analytics", "SEO"],
      status: "Completed",
      duration: "3 months",
      team: "3 marketers",
      image: "/digital-marketing-dashboard.png",
      icon: <Palette className="h-6 w-6" />,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Mobile Banking Application",
      description:
        "Secure mobile banking application with biometric authentication, transaction history, and real-time notifications.",
      fullDescription: `
        A cutting-edge mobile banking application developed for a leading financial institution in Rwanda. The app provides comprehensive banking services with enterprise-grade security.

        **Security Features:**
        • Biometric authentication (fingerprint, face recognition)
        • End-to-end encryption for all transactions
        • Multi-factor authentication
        • Real-time fraud detection
        • Secure PIN and password management

        **Banking Services:**
        • Account balance and transaction history
        • Money transfers and bill payments
        • Mobile money integration
        • Loan applications and management
        • Investment portfolio tracking
        • Customer support chat

        **Technical Excellence:**
        Built with React Native for cross-platform compatibility, ensuring consistent user experience across iOS and Android devices.
      `,
      category: "Mobile Development",
      technologies: ["React Native", "Node.js", "MongoDB", "Firebase"],
      status: "In Progress",
      duration: "8 months",
      team: "6 developers",
      image: "/mobile-banking-app.png",
      icon: <Smartphone className="h-6 w-6" />,
      color: "from-orange-500 to-red-500",
    },
    {
      title: "Corporate Website Redesign",
      description:
        "Complete website redesign and development for a leading construction company, featuring modern design and improved user experience.",
      fullDescription: `
        A complete digital transformation for a leading construction company, featuring modern design principles and enhanced user experience to better showcase their portfolio and capabilities.

        **Design Approach:**
        • Modern, professional aesthetic aligned with industry standards
        • Mobile-first responsive design
        • Optimized performance and loading speeds
        • Accessibility compliance (WCAG 2.1)
        • SEO optimization for improved search visibility

        **Key Features:**
        • Interactive project portfolio with filtering
        • Client testimonials and case studies
        • Service pages with detailed descriptions
        • Contact forms with CRM integration
        • Blog section for thought leadership
        • Multi-language support

        **Results:**
        The new website increased lead generation by 180% and improved user engagement metrics by 250%.
      `,
      category: "Web Design",
      technologies: ["Next.js", "Tailwind CSS", "Strapi", "Vercel"],
      status: "Completed",
      duration: "2 months",
      team: "3 designers",
      image: "/modern-corporate-website.png",
      icon: <Code className="h-6 w-6" />,
      color: "from-indigo-500 to-blue-500",
    },
    {
      title: "School Management System",
      description:
        "Comprehensive school management platform with student records, grade tracking, parent communication, and administrative tools.",
      fullDescription: `
        A comprehensive school management system designed to digitize and streamline educational administration processes for schools across Rwanda.

        **Administrative Features:**
        • Student enrollment and records management
        • Teacher and staff management
        • Class scheduling and timetable management
        • Fee collection and financial tracking
        • Report generation and analytics

        **Academic Features:**
        • Grade book and assessment tracking
        • Assignment and homework management
        • Attendance monitoring
        • Parent-teacher communication portal
        • Student performance analytics

        **Communication Tools:**
        • SMS and email notifications
        • Parent portal for progress tracking
        • Teacher collaboration tools
        • School announcement system

        The system serves over 5,000 students across 15 schools and has improved administrative efficiency by 70%.
      `,
      category: "Software Development",
      technologies: ["Laravel", "Vue.js", "MySQL", "AWS"],
      status: "In Progress",
      duration: "10 months",
      team: "7 developers",
      image: "/school-management-dashboard.png",
      icon: <Shield className="h-6 w-6" />,
      color: "from-teal-500 to-green-500",
    },
  ]

  const categories = [
    "All",
    "Web Development",
    "Software Development",
    "Mobile Development",
    "Digital Marketing",
    "Web Design",
  ]

  const filteredProjects =
    selectedCategory === "All" ? projects : projects.filter((project) => project.category === selectedCategory)

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section - Inspired by Harper Construction layout */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-7xl font-heading font-black text-white mb-6 tracking-tight">
            WE TAKE PRIDE IN OUR
          </h1>
          <h2 className="text-6xl lg:text-8xl font-heading font-black text-white mb-8 tracking-tight">PROJECTS</h2>
          <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto text-pretty">
            Explore our portfolio of innovative technology solutions that drive digital transformation across Rwanda and
            East Africa.
          </p>
        </div>
      </section>

      {/* Project Categories - Inspired by Harper's category layout */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-4">PROJECT CATEGORIES</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {categories.slice(1).map((category, index) => {
              const categoryProjects = projects.filter((p) => p.category === category)
              const icons = [
                <Globe key="globe" className="h-8 w-8" />,
                <Database key="database" className="h-8 w-8" />,
                <Smartphone key="smartphone" className="h-8 w-8" />,
                <Palette key="palette" className="h-8 w-8" />,
                <Code key="code" className="h-8 w-8" />,
              ]

              return (
                <Card
                  key={category}
                  className="hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedCategory(category)}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto mb-4 p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      {icons[index]}
                    </div>
                    <CardTitle className="text-xl font-heading">{category}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-4">
                      {category === "Web Development" &&
                        "Creating modern, responsive websites and web applications that drive business growth."}
                      {category === "Software Development" &&
                        "Building custom software solutions that streamline operations and boost productivity."}
                      {category === "Mobile Development" &&
                        "Developing native and cross-platform mobile apps for iOS and Android."}
                      {category === "Digital Marketing" &&
                        "Comprehensive digital marketing strategies that increase brand visibility and drive conversions."}
                      {category === "Web Design" &&
                        "Crafting beautiful, user-centered designs that enhance user experience and engagement."}
                    </p>
                    <Badge variant="secondary">{categoryProjects.length} Projects</Badge>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === selectedCategory ? "default" : "outline"}
                size="sm"
                className="mb-2"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid - Image-based cards inspired by Harper layout */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80`}></div>
                  <div className="absolute inset-0 bg-black/30"></div>
                  <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6">
                    <div className="mb-4 p-3 rounded-full bg-white/20 backdrop-blur-sm">{project.icon}</div>
                    <h3 className="text-white font-heading font-bold text-xl mb-2 line-clamp-2">
                      {project.category.toUpperCase()}
                    </h3>
                    <Badge variant="secondary" className="bg-white/90 text-gray-900">
                      {project.status}
                    </Badge>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-lg line-clamp-2">{project.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{project.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{project.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{project.team}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <span>View Project Details</span>
                        <ExternalLink className="h-4 w-4 ml-2" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-heading">{project.title}</DialogTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <Badge variant="secondary">{project.category}</Badge>
                          <Badge variant={project.status === "Completed" ? "default" : "secondary"}>
                            {project.status}
                          </Badge>
                          <span>{project.duration}</span>
                          <span>{project.team}</span>
                        </div>
                      </DialogHeader>
                      <div className="mt-6">
                        <img
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          className="w-full h-64 object-cover rounded-lg mb-6"
                        />
                        <div className="prose prose-lg max-w-none">
                          {project.fullDescription.split("\n").map((paragraph, pIndex) => (
                            <p key={pIndex} className="mb-4 text-muted-foreground leading-relaxed">
                              {paragraph.trim()}
                            </p>
                          ))}
                        </div>
                        <div className="mt-6 pt-6 border-t">
                          <h4 className="font-semibold mb-3">Technologies Used:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIndex) => (
                              <Badge key={techIndex} variant="outline">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-4">Project Statistics</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Numbers that reflect our commitment to delivering exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-heading font-black text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-black text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-black text-secondary mb-2">25+</div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-heading font-black text-secondary mb-2">3</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Let's bring your vision to life with our proven expertise and innovative approach. Contact us today to
            discuss your project requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Start Your Project</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
