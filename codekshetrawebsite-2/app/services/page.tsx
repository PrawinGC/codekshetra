import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Palette, Code2, TrendingUp, CheckCircle2, Search, Smartphone } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services - Code Kshetra Solutions",
  description:
    "Explore our comprehensive IT services including UI/UX Design, Full Stack Development, Digital Marketing, Quality Assurance, SEO, and Flutter Development Training.",
}

export default function ServicesPage() {
  const services = [
    {
      title: "UI/UX Designing",
      description:
        "Create stunning, user-centered designs that captivate and convert. We craft intuitive interfaces and seamless experiences.",
      icon: Palette,
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-500/10",
      textColor: "text-purple-600",
      borderColor: "border-purple-500/20",
      shadowColor: "shadow-purple-500/20",
      hoverTextColor: "group-hover:text-purple-600",
      features: [
        "User Research & Analysis",
        "Wireframing & Prototyping",
        "Visual Design & Branding",
        "Interaction Design",
        "Responsive Design",
        "Design Systems",
      ],
    },
    {
      title: "Full Stack Development",
      description:
        "End-to-end development solutions from front-end to back-end. We build scalable, robust applications using modern technologies.",
      icon: Code2,
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-500/10",
      textColor: "text-blue-600",
      borderColor: "border-blue-500/20",
      shadowColor: "shadow-blue-500/20",
      hoverTextColor: "group-hover:text-blue-600",
      features: [
        "Frontend Development (React, Next.js)",
        "Backend Development (Node.js, Python)",
        "Database Design & Management",
        "RESTful & GraphQL APIs",
        "Cloud Deployment",
        "Microservices Architecture",
      ],
    },
    {
      title: "Digital Marketing",
      description:
        "Amplify your brand's online presence and reach your target audience. Data-driven strategies that deliver measurable results.",
      icon: TrendingUp,
      color: "from-orange-500 to-red-500",
      bgColor: "bg-orange-500/10",
      textColor: "text-orange-600",
      borderColor: "border-orange-500/20",
      shadowColor: "shadow-orange-500/20",
      hoverTextColor: "group-hover:text-orange-600",
      features: [
        "Social Media Marketing",
        "Content Marketing",
        "Email Marketing Campaigns",
        "PPC Advertising",
        "Brand Strategy",
        "Analytics & Reporting",
      ],
    },
    {
      title: "Quality Assurance",
      description:
        "Ensure flawless software delivery with comprehensive testing. We identify and eliminate bugs before they reach users.",
      icon: CheckCircle2,
      color: "from-green-500 to-emerald-500",
      bgColor: "bg-green-500/10",
      textColor: "text-green-600",
      borderColor: "border-green-500/20",
      shadowColor: "shadow-green-500/20",
      hoverTextColor: "group-hover:text-green-600",
      features: [
        "Manual Testing",
        "Automated Testing",
        "Performance Testing",
        "Security Testing",
        "Cross-Browser Testing",
        "Mobile App Testing",
      ],
    },
    {
      title: "SEO",
      description:
        "Boost your search engine rankings and drive organic traffic. Strategic optimization that puts you ahead of competitors.",
      icon: Search,
      color: "from-indigo-500 to-purple-500",
      bgColor: "bg-indigo-500/10",
      textColor: "text-indigo-600",
      borderColor: "border-indigo-500/20",
      shadowColor: "shadow-indigo-500/20",
      hoverTextColor: "group-hover:text-indigo-600",
      features: [
        "On-Page SEO",
        "Technical SEO",
        "Keyword Research",
        "Link Building",
        "Local SEO",
        "SEO Audits & Reporting",
      ],
    },
    {
      title: "Flutter Development Training",
      description:
        "Master cross-platform mobile development with Flutter. Hands-on training from basics to advanced concepts.",
      icon: Smartphone,
      color: "from-cyan-500 to-teal-500",
      bgColor: "bg-cyan-500/10",
      textColor: "text-cyan-600",
      borderColor: "border-cyan-500/20",
      shadowColor: "shadow-cyan-500/20",
      hoverTextColor: "group-hover:text-cyan-600",
      features: [
        "Flutter Fundamentals",
        "Widget & State Management",
        "Firebase Integration",
        "API Integration",
        "App Deployment",
        "Real-World Projects",
      ],
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#0f3460]/5 via-background to-background py-20">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(white,transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance bg-clip-text text-transparent bg-gradient-to-r from-[#0f3460] via-[#53a8e2] to-[#5eead4]">
              Our Services
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance">
              Comprehensive IT solutions and training programs designed to drive your business forward and enhance your
              skills.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className={`group relative overflow-hidden border-2 ${service.borderColor} hover:shadow-xl ${service.shadowColor} transition-all duration-300 hover:-translate-y-2`}
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                />

                <CardHeader>
                  <div
                    className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${service.bgColor} group-hover:scale-110 transition-transform duration-300`}
                  >
                    <service.icon className={`h-7 w-7 ${service.textColor}`} />
                  </div>
                  <CardTitle className={`text-2xl font-bold text-balance ${service.hoverTextColor} transition-colors`}>
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-2.5">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className={`h-5 w-5 ${service.textColor} flex-shrink-0 mt-0.5`} />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f3460] via-[#16537e] to-[#53a8e2] py-16 sm:py-24">
        <div className="absolute inset-0 bg-grid-white/5" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Ready to Get Started?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/90 text-balance">
              Let's discuss your project and how our services can help you achieve your goals.
            </p>
            <div className="mt-10">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="bg-white text-[#0f3460] hover:bg-white/90 font-semibold px-8 py-6 text-lg"
              >
                <Link href="/contact">Contact Us Today</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
