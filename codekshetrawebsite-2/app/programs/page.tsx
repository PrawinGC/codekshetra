import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar, Clock, Laptop, Users, Palette, Code, Megaphone, CheckCircle, Search, Smartphone } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Programs - Code Kshetra Solutions",
  description:
    "Explore our digital training programs, workshops, and initiatives designed to upskill teams and foster innovation in technology.",
}

const programs = [
  {
    title: "UI/UX Design",
    description:
      "Create stunning, user-centric designs that enhance user experience and drive engagement. Our design services focus on creating intuitive interfaces.",
    duration: "Flexible",
    icon: Palette,
    gradient: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/20",
    highlights: [
      "User Research & Analysis",
      "Wireframing & Prototyping",
      "Visual Design & Branding",
      "Usability Testing",
    ],
  },
  {
    title: "Full Stack Development",
    description:
      "End-to-end web application development using modern technologies. We build scalable, secure, and high-performance applications.",
    duration: "Flexible",
    icon: Code,
    gradient: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    highlights: [
      "Frontend Development (React, Next.js)",
      "Backend Development (Node.js, Python)",
      "Database Design & Management",
      "API Development & Integration",
    ],
  },
  {
    title: "Digital Marketing",
    description:
      "Comprehensive digital marketing strategies to grow your online presence, reach target audiences, and drive conversions.",
    duration: "Flexible",
    icon: Megaphone,
    gradient: "from-orange-500 to-red-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    highlights: [
      "Social Media Marketing",
      "Content Marketing Strategy",
      "Email Marketing Campaigns",
      "Performance Analytics",
    ],
  },
  {
    title: "Quality Assurance",
    description:
      "Comprehensive testing services to ensure your applications are bug-free, secure, and deliver excellent user experience.",
    duration: "Flexible",
    icon: CheckCircle,
    gradient: "from-green-500 to-emerald-500",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/20",
    highlights: [
      "Manual & Automated Testing",
      "Performance Testing",
      "Security Testing",
      "Test Documentation & Reports",
    ],
  },
  {
    title: "SEO Optimization",
    description:
      "Boost your website's visibility and ranking on search engines. We implement proven SEO strategies for sustainable organic growth.",
    duration: "Flexible",
    icon: Search,
    gradient: "from-indigo-500 to-purple-500",
    bgColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/20",
    highlights: [
      "Keyword Research & Strategy",
      "On-Page SEO Optimization",
      "Technical SEO Audit",
      "Link Building & Content Strategy",
    ],
  },
  {
    title: "Flutter Development Training",
    description:
      "Master cross-platform mobile app development with Flutter. Learn to build beautiful, high-performance apps for iOS and Android.",
    duration: "12 Weeks",
    icon: Smartphone,
    gradient: "from-cyan-500 to-teal-500",
    bgColor: "bg-cyan-500/10",
    borderColor: "border-cyan-500/20",
    highlights: [
      "Flutter Framework Fundamentals",
      "State Management (Provider, Bloc)",
      "Firebase Integration",
      "App Store & Play Store Deployment",
    ],
  },
]

export default function ProgramsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f3460] via-[#16213e] to-[#0f3460] py-20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl text-balance animate-fade-in">
              Digital Programs & Training
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cyan-100 text-balance">
              Empower yourself and your team with industry-relevant skills through our comprehensive digital programs.
              Learn from experienced professionals and build real-world projects.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Why Join Our Programs?
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#53a8e2] to-[#5eead4] mb-4 group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Expert Instructors</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Learn from industry professionals with years of practical experience.
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#53a8e2] to-[#5eead4] mb-4 group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300">
                <Laptop className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Hands-On Learning</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Build real projects and gain practical skills you can apply immediately.
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#53a8e2] to-[#5eead4] mb-4 group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300">
                <Calendar className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Flexible Schedule</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Online programs designed to fit your schedule and learning pace.
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#53a8e2] to-[#5eead4] mb-4 group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Ongoing Support</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Get continued support and mentorship even after program completion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Available Programs
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-balance">
              Choose from our range of comprehensive programs designed for different skill levels
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => {
              const Icon = program.icon
              const iconColor = program.gradient.includes("purple")
                ? "text-purple-500"
                : program.gradient.includes("blue")
                  ? "text-blue-500"
                  : program.gradient.includes("orange")
                    ? "text-orange-500"
                    : program.gradient.includes("green")
                      ? "text-green-500"
                      : program.gradient.includes("indigo")
                        ? "text-indigo-500"
                        : "text-cyan-500"

              return (
                <Card
                  key={program.title}
                  className={`group relative overflow-hidden border-2 ${program.borderColor} hover:shadow-2xl transition-all duration-500 hover:-translate-y-2`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${program.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  ></div>
                  <CardHeader className="relative">
                    <div
                      className={`w-16 h-16 rounded-2xl ${program.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className={`w-8 h-8 ${iconColor}`} />
                    </div>
                    <CardTitle className="text-2xl mb-2">{program.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed">{program.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="relative">
                    <div className="mb-6 pb-4 border-b border-border">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="font-medium text-foreground">{program.duration}</span>
                      </div>
                    </div>
                    <div className="space-y-3 mb-6">
                      {program.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-3 group/item">
                          <div
                            className={`mt-0.5 w-5 h-5 rounded-full ${program.bgColor} flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform duration-300`}
                          >
                            <CheckCircle
                              className={`w-3 h-3 ${
                                program.gradient.includes("purple")
                                  ? "text-purple-500"
                                  : program.gradient.includes("blue")
                                    ? "text-blue-500"
                                    : program.gradient.includes("orange")
                                      ? "text-orange-500"
                                      : program.gradient.includes("green")
                                        ? "text-green-500"
                                        : program.gradient.includes("indigo")
                                          ? "text-indigo-500"
                                          : "text-cyan-500"
                              }`}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground leading-relaxed">{highlight}</span>
                        </div>
                      ))}
                    </div>
                    <Button
                      asChild
                      className={`w-full bg-gradient-to-r ${program.gradient} hover:opacity-90 border-0 text-white font-semibold shadow-lg`}
                    >
                      <Link href="/contact">Enroll Now</Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Card className="relative overflow-hidden border-2 border-[#53a8e2]/20">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0f3460] via-[#16213e] to-[#0f3460]"></div>
            <CardContent className="p-12 relative">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance text-white">
                  Can't Find What You're Looking For?
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-cyan-100 text-balance">
                  We offer custom training programs tailored to your organization's specific needs. Contact us to
                  discuss creating a program that fits your requirements.
                </p>
                <div className="mt-10">
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-[#53a8e2] to-[#5eead4] hover:opacity-90 text-white font-semibold shadow-lg shadow-cyan-500/50"
                  >
                    <Link href="/contact">Request Custom Program</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
