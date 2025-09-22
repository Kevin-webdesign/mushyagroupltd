"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Calendar, User, ArrowRight, Clock } from "lucide-react"
import { useState } from "react"

export default function NewsPage() {
  const [selectedArticle, setSelectedArticle] = useState<any>(null)

  const featuredNews = {
    title: "MUSHYA Group LTD Launches New Digital Transformation Initiative",
    excerpt:
      "We are excited to announce our new comprehensive digital transformation program designed to help Rwandan businesses modernize their operations and compete in the digital economy.",
    fullContent: `
      KIGALI, Rwanda - MUSHYA Group LTD is proud to announce the launch of our comprehensive Digital Transformation Initiative, a groundbreaking program designed to accelerate the digital evolution of businesses across Rwanda and the broader East African region.

      This initiative represents a significant milestone in our mission to make technology accessible and practical for businesses of all sizes. The program encompasses a full suite of services including cloud migration, process automation, data analytics implementation, and digital infrastructure modernization.

      "Digital transformation is not just about adopting new technologies; it's about fundamentally reimagining how businesses operate in the digital age," said ABAYO Remy, CEO of MUSHYA Group LTD. "Our initiative is designed to guide organizations through this transformation journey with practical, results-driven solutions."

      The program features three core components:

      **Assessment & Strategy Development**
      Our expert team conducts comprehensive digital readiness assessments, identifying key areas for improvement and developing customized transformation roadmaps aligned with business objectives.

      **Implementation & Integration**
      We provide end-to-end implementation services, ensuring seamless integration of new digital solutions with existing business processes while minimizing operational disruption.

      **Training & Support**
      Recognizing that successful digital transformation requires skilled personnel, we offer comprehensive training programs and ongoing support to ensure organizations can maximize their technology investments.

      The initiative has already attracted significant interest from various sectors, including healthcare, education, manufacturing, and financial services. Early adopters have reported improved operational efficiency, enhanced customer experiences, and increased competitive advantage.

      This launch aligns with Rwanda's Vision 2050 and the country's commitment to becoming a knowledge-based economy. By empowering local businesses with cutting-edge digital capabilities, MUSHYA Group LTD continues to contribute to the nation's economic transformation and technological advancement.

      For more information about the Digital Transformation Initiative or to schedule a consultation, businesses can contact MUSHYA Group LTD through our website or visit our offices in Kigali.
    `,
    category: "Company News",
    date: "2025-01-15",
    author: "ABAYO Remy",
    readTime: "5 min read",
    image: "/digital-transformation-technology-office.jpg",
  }

  const newsArticles = [
    {
      title: "Partnership with Leading Rwandan University for Tech Education",
      excerpt:
        "MUSHYA Group LTD partners with a prominent university to provide practical tech training and internship opportunities for students.",
      fullContent: `
        MUSHYA Group LTD has entered into a strategic partnership with the University of Rwanda's College of Science and Technology to bridge the gap between academic learning and industry requirements in the technology sector.

        This collaboration will establish a comprehensive program that includes:

        **Practical Training Modules**
        Students will gain hands-on experience with real-world projects, working alongside our experienced developers and engineers on live client projects under careful supervision.

        **Internship Opportunities**
        The partnership creates structured internship programs that provide students with meaningful work experience while contributing to actual business solutions.

        **Curriculum Development**
        Our technical experts will work with university faculty to ensure course content remains current with industry trends and technological advances.

        **Mentorship Programs**
        Senior MUSHYA Group professionals will serve as mentors, providing career guidance and industry insights to participating students.

        The program aims to produce job-ready graduates who can immediately contribute to Rwanda's growing technology sector while addressing the skills gap that many employers face.

        "This partnership represents our commitment to youth empowerment and the development of Rwanda's technology ecosystem," said NTEZIRIYAYO Jean Martin, CTO of MUSHYA Group LTD.

        The first cohort of 50 students will begin the program in March 2025, with plans to expand to additional universities across Rwanda and the region.
      `,
      category: "Partnership",
      date: "2025-01-10",
      author: "NTEZIRIYAYO Jean Martin",
      readTime: "3 min read",
      image: "/university-technology-partnership-students.jpg",
    },
    {
      title: "New Mobile App Development Framework Adopted",
      excerpt:
        "Our development team has successfully integrated the latest mobile development framework, enabling faster and more efficient app creation.",
      category: "Technology",
      date: "2025-01-08",
      author: "ISHIMWE David",
      readTime: "4 min read",
      image: "/mobile-app-development-framework-code.jpg",
    },
    {
      title: "MUSHYA Group Wins Best Tech Startup Award",
      excerpt: "We are honored to receive recognition as the Best Tech Startup at the Rwanda Innovation Awards 2024.",
      category: "Awards",
      date: "2025-01-05",
      author: "UZAMUREKA Kevin",
      readTime: "2 min read",
      image: "/tech-startup-award-ceremony-trophy.jpg",
    },
    {
      title: "Expanding Our IT Support Services Across East Africa",
      excerpt:
        "Following successful operations in Rwanda, we are expanding our IT support services to serve clients across the East African region.",
      category: "Business Growth",
      date: "2025-01-03",
      author: "UWUMUGISHA SENGA David",
      readTime: "4 min read",
      image: "/east-africa-map-technology-expansion.jpg",
    },
    {
      title: "Youth Empowerment Program Launches in Kigali",
      excerpt:
        "Our new youth empowerment initiative provides free coding bootcamps and entrepreneurship training for young Rwandans.",
      category: "Community",
      date: "2024-12-28",
      author: "NSENGIMANA Emmanuel",
      readTime: "6 min read",
      image: "/youth-coding-bootcamp-training-kigali.jpg",
    },
    {
      title: "Sustainable Technology Practices at MUSHYA Group",
      excerpt:
        "Learn about our commitment to environmental sustainability and how we integrate green practices into our technology solutions.",
      category: "Sustainability",
      date: "2024-12-25",
      author: "NSHIMIYIMANA Aime Divin",
      readTime: "5 min read",
      image: "/sustainable-technology-green-practices-office.jpg",
    },
  ]

  const categories = [
    "All",
    "Company News",
    "Technology",
    "Partnership",
    "Awards",
    "Business Growth",
    "Community",
    "Sustainability",
  ]

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-5xl font-heading font-black text-primary mb-6">News & Updates</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Stay updated with the latest news, insights, and developments from MUSHYA Group LTD and the technology
              industry in Rwanda.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Badge className="mb-4">Featured Story</Badge>
          </div>

          <Card className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              <div className="aspect-video lg:aspect-auto">
                <img
                  src={featuredNews.image || "/placeholder.svg"}
                  alt={featuredNews.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <div className="flex items-center space-x-4 mb-4">
                  <Badge variant="secondary">{featuredNews.category}</Badge>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(featuredNews.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{featuredNews.readTime}</span>
                  </div>
                </div>
                <h2 className="text-2xl lg:text-3xl font-heading font-bold text-primary mb-4">{featuredNews.title}</h2>
                <p className="text-muted-foreground mb-6 text-lg">{featuredNews.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>By {featuredNews.author}</span>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="flex items-center space-x-2">
                        <span>Read Full Story</span>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-heading">{featuredNews.title}</DialogTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <Badge variant="secondary">{featuredNews.category}</Badge>
                          <span>By {featuredNews.author}</span>
                          <span>{new Date(featuredNews.date).toLocaleDateString()}</span>
                          <span>{featuredNews.readTime}</span>
                        </div>
                      </DialogHeader>
                      <div className="mt-6">
                        <img
                          src={featuredNews.image || "/placeholder.svg"}
                          alt={featuredNews.title}
                          className="w-full h-64 object-cover rounded-lg mb-6"
                        />
                        <div className="prose prose-lg max-w-none">
                          {featuredNews.fullContent.split("\n").map((paragraph, index) => (
                            <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
                              {paragraph.trim()}
                            </p>
                          ))}
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button key={category} variant={category === "All" ? "default" : "outline"} size="sm" className="mb-2">
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsArticles.map((article, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow overflow-hidden">
                <div className="aspect-video bg-muted">
                  <img
                    src={article.image || "/placeholder.svg"}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{article.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(article.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full mt-4 flex items-center justify-center space-x-2"
                      >
                        <span>Read Full Article</span>
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle className="text-2xl font-heading">{article.title}</DialogTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <Badge variant="secondary">{article.category}</Badge>
                          <span>By {article.author}</span>
                          <span>{new Date(article.date).toLocaleDateString()}</span>
                          <span>{article.readTime}</span>
                        </div>
                      </DialogHeader>
                      <div className="mt-6">
                        <img
                          src={article.image || "/placeholder.svg"}
                          alt={article.title}
                          className="w-full h-64 object-cover rounded-lg mb-6"
                        />
                        <div className="prose prose-lg max-w-none">
                          {article.fullContent?.split("\n").map((paragraph, pIndex) => (
                            <p key={pIndex} className="mb-4 text-muted-foreground leading-relaxed">
                              {paragraph.trim()}
                            </p>
                          )) || <p className="text-muted-foreground leading-relaxed">{article.excerpt}</p>}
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

      {/* Newsletter Signup */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary mb-4">Stay Updated</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter to receive the latest news, insights, and updates directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button>Subscribe</Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
