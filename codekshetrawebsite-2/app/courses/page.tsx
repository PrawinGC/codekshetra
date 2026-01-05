import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Clock, BookOpen, Award, ChevronRight } from "lucide-react"
import type { Metadata } from "next"
import { ScrollAnimate } from "@/components/scroll-animate"

export const metadata: Metadata = {
  title: "Training Courses - Code Kshetra Solutions",
  description:
    "Comprehensive training courses in MERN Stack, Flutter, UI/UX Design, Digital Marketing, and QA Testing. Learn from industry experts with hands-on projects.",
}

interface CourseLesson {
  title: string
  topics: string[]
}

interface Course {
  title: string
  duration: string
  description: string
  overview: string[]
  color: string
  bgColor: string
  borderColor: string
  lessons: CourseLesson[]
  projects?: string[]
}

const courses: Course[] = [
  {
    title: "MERN Stack Development",
    duration: "3 Months",
    description:
      "Comprehensive full-stack web development training covering MongoDB, Express.js, React, and Node.js with modern AI tools integration.",
    overview: [
      "Master JavaScript fundamentals and ES6+ features",
      "Build RESTful APIs with Node.js and Express",
      "Create dynamic frontends with React and Next.js",
      "Database design with MongoDB and SQL",
      "Authentication, authorization, and security",
      "AI-assisted development and debugging",
    ],
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    lessons: [
      {
        title: "JavaScript With Git",
        topics: [
          "JavaScript Basics & ES6+ Features",
          "Functions, Closures & Async/Await",
          "Data Structures (Queue, Stack, Linked List)",
          "Git & GitHub Workflow",
          "TypeScript Fundamentals",
        ],
      },
      {
        title: "Node.js With Express",
        topics: [
          "Node.js Architecture & NPM",
          "Express.js Application Setup",
          "Middlewares & File Handling",
          "JWT Authentication & OAuth",
          "Role-Based Access Control",
        ],
      },
      {
        title: "Database Integration",
        topics: [
          "MongoDB & Mongoose",
          "SQL Databases (MySQL, PostgreSQL)",
          "CRUD Operations & Aggregation",
          "Database Design & Normalization",
        ],
      },
      {
        title: "React & Next.js",
        topics: [
          "React Fundamentals & Hooks",
          "State Management (Redux, Zustand)",
          "Next.js App Router & SSR",
          "API Integration & Error Handling",
          "Testing & Performance Optimization",
        ],
      },
    ],
    projects: ["REST API Development", "Full-Stack E-commerce App", "Real-Time Chat Application", "Blog Platform"],
  },
  {
    title: "Flutter Framework Training",
    duration: "2 Months",
    description:
      "Master cross-platform mobile app development with Flutter and Dart. Build beautiful, high-performance apps for iOS and Android.",
    overview: [
      "Dart programming language fundamentals",
      "Flutter widgets and UI development",
      "State management with BLOC",
      "API integration and data handling",
      "Local and cloud database integration",
      "App store deployment process",
    ],
    color: "text-cyan-600",
    bgColor: "bg-cyan-50",
    borderColor: "border-cyan-200",
    lessons: [
      {
        title: "Dart Programming",
        topics: [
          "Dart Basics & Data Types",
          "Control Flow & Loops",
          "Object-Oriented Programming",
          "Generics & Extension Methods",
          "Dart 3 Features (Records, Patterns)",
        ],
      },
      {
        title: "Flutter Development",
        topics: [
          "Widgets & Custom Components",
          "Navigation & Routing",
          "Forms & Validation",
          "HTTP Requests & JSON Handling",
          "Debugging Techniques",
        ],
      },
      {
        title: "State Management",
        topics: [
          "BLOC Pattern Implementation",
          "Streams & RxDart",
          "Repository Pattern",
          "Communication Between Blocs",
        ],
      },
      {
        title: "Advanced Features",
        topics: [
          "SQLite & Shared Preferences",
          "Camera & File Picking",
          "Google Maps Integration",
          "Firebase & Social Login",
          "Animations & Transitions",
        ],
      },
    ],
    projects: ["Video Player App", "E-commerce Mobile App", "Weather Application"],
  },
  {
    title: "UI/UX Designing",
    duration: "2.5 Months",
    description:
      "Create stunning, user-centric designs that enhance user experience. Learn the complete design process from research to prototyping.",
    overview: [
      "UI/UX design principles and methodologies",
      "User research and persona creation",
      "Wireframing and prototyping with Figma",
      "Information architecture and user flows",
      "Interaction design and micro-interactions",
      "Portfolio development and case studies",
    ],
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    lessons: [
      {
        title: "Design Fundamentals",
        topics: [
          "UI/UX Design Principles",
          "Design Process & Sprints",
          "Figma Tool Mastery",
          "Auto Layouts & Components",
          "Design Systems",
        ],
      },
      {
        title: "User Research",
        topics: [
          "Conducting User Interviews",
          "Competitive Analysis",
          "Empathy Mapping",
          "User Persona Creation",
          "Journey Mapping",
        ],
      },
      {
        title: "Design Creation",
        topics: [
          "Wireframing (Low & High Fidelity)",
          "Information Architecture",
          "Gestalt Principles",
          "Typography & Color Theory",
          "Accessibility Standards",
        ],
      },
      {
        title: "Prototyping & Testing",
        topics: [
          "Interactive Prototypes",
          "Usability Testing Methods",
          "Micro & Macro Interactions",
          "Developer Handoff",
          "Portfolio & Case Studies",
        ],
      },
    ],
    projects: [
      "E-commerce Platform Redesign",
      "Educational Platform Design",
      "Travel Booking App",
      "Smart Home Management System",
    ],
  },
  {
    title: "Digital Marketing",
    duration: "2.5 Months",
    description:
      "Master graphic design and digital marketing strategies. Learn industry-standard tools like Adobe Illustrator, Photoshop, and more.",
    overview: [
      "Graphic design fundamentals",
      "Adobe Creative Suite mastery",
      "Social media content creation",
      "Brand identity and logo design",
      "AI-powered design tools",
      "Marketing campaign development",
    ],
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    lessons: [
      {
        title: "Adobe Illustrator",
        topics: [
          "Vector Graphics & Typography",
          "Drawing & Transformation Tools",
          "Icon & Logo Design",
          "Art Illustrations & Linocut",
          "Social Media Content",
        ],
      },
      {
        title: "Adobe Photoshop",
        topics: [
          "Photo Editing & Retouching",
          "Layers & Masks",
          "Smart Objects & Filters",
          "Product Mockups",
          "Content Creation",
        ],
      },
      {
        title: "Adobe InDesign",
        topics: [
          "Page Layouts & Master Pages",
          "Typography for Print",
          "Multi-page Documents",
          "Digital vs Print Media",
          "Export & Packaging",
        ],
      },
      {
        title: "Modern Design Tools",
        topics: [
          "Canva for Quick Designs",
          "Figma for UI/UX",
          "AI Image Generation",
          "Prompt Engineering",
          "Design Automation",
        ],
      },
    ],
  },
  {
    title: "QA Training",
    duration: "2.5 Months",
    description:
      "Comprehensive quality assurance training covering manual and automation testing, API testing, and performance testing with industry tools.",
    overview: [
      "Manual and automation testing fundamentals",
      "Selenium WebDriver automation",
      "API testing with Postman",
      "Performance testing with JMeter",
      "CI/CD integration with Jenkins",
      "Mobile testing with Appium",
    ],
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    lessons: [
      {
        title: "QA Fundamentals",
        topics: [
          "QA vs QC & SDLC vs STLC",
          "Testing Types & Methodologies",
          "Test Design Techniques",
          "Writing Test Cases & Bug Reports",
          "Defect Life Cycle",
        ],
      },
      {
        title: "Test Management",
        topics: [
          "Agile QA Practices",
          "Jira for Bug Tracking",
          "Test Management Tools",
          "SQL for QA Engineers",
          "Git Version Control",
        ],
      },
      {
        title: "Automation Testing",
        topics: [
          "Selenium WebDriver",
          "Programming Basics (Java/Python)",
          "TestNG & unittest Frameworks",
          "Page Object Model",
          "Data-Driven Testing",
        ],
      },
      {
        title: "Advanced Testing",
        topics: [
          "REST & SOAP API Testing",
          "Postman Automation",
          "Performance Testing with JMeter",
          "Mobile Testing with Appium",
          "CI/CD with Jenkins",
        ],
      },
    ],
    projects: ["Automated Login Testing", "API Test Suite", "Load Testing Project", "Mobile App Testing"],
  },
]

export default function CoursesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f3460] via-[#16213e] to-[#0f3460] py-20">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-96 h-96 bg-[#53a8e2]/20 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-10 right-10 w-72 h-72 bg-[#5eead4]/20 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "3s" }}
          ></div>
        </div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <ScrollAnimate animation="scale">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl text-balance">
                Professional Training Courses
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-cyan-100 text-balance">
                Industry-focused courses designed to transform you into a skilled professional. Learn from experts,
                build real projects, and launch your career in tech.
              </p>
            </div>
          </ScrollAnimate>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <div className="space-y-16">
            {courses.map((course, index) => (
              <ScrollAnimate key={course.title} animation="slide-up" delay={index * 100}>
                <Card
                  className={`border-2 ${course.borderColor} overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-1`}
                >
                  <div className={`h-2 ${course.bgColor}`}></div>
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between flex-wrap gap-4">
                      <div className="flex-1">
                        <CardTitle className={`text-3xl mb-3 ${course.color}`}>{course.title}</CardTitle>
                        <CardDescription className="text-base leading-relaxed">{course.description}</CardDescription>
                      </div>
                      <div
                        className={`${course.bgColor} ${course.color} px-4 py-2 rounded-full flex items-center gap-2`}
                      >
                        <Clock className="w-4 h-4" />
                        <span className="font-semibold">{course.duration}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {/* Course Overview */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <BookOpen className={`w-5 h-5 ${course.color}`} />
                        What You'll Learn
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {course.overview.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <ChevronRight className={`w-5 h-5 ${course.color} flex-shrink-0 mt-0.5`} />
                            <span className="text-sm text-muted-foreground">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Course Curriculum */}
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Award className={`w-5 h-5 ${course.color}`} />
                        Course Curriculum
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {course.lessons.map((lesson, idx) => (
                          <Card key={idx} className={`${course.bgColor} border ${course.borderColor}`}>
                            <CardHeader className="pb-3">
                              <CardTitle className="text-base">{lesson.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <ul className="space-y-2">
                                {lesson.topics.map((topic, topicIdx) => (
                                  <li key={topicIdx} className="text-sm text-muted-foreground flex items-start gap-2">
                                    <span className={`${course.color} mt-1`}>•</span>
                                    <span>{topic}</span>
                                  </li>
                                ))}
                              </ul>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>

                    {/* Projects */}
                    {course.projects && (
                      <div className="mb-6">
                        <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wide">
                          Capstone Projects
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {course.projects.map((project, idx) => (
                            <span
                              key={idx}
                              className={`${course.bgColor} ${course.color} px-3 py-1 rounded-full text-sm`}
                            >
                              {project}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3 mt-6">
                      <Button asChild className={`${course.color} ${course.bgColor} hover:opacity-80`}>
                        <Link href="/contact">Enroll Now</Link>
                      </Button>
                      <Button asChild variant="outline">
                        <Link href="/contact">Request Details</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Courses */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Why Choose Our Courses?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Curriculum designed based on current industry demands and hiring trends.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Learn from professionals with real-world experience in their respective fields.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Learn at your own pace with flexible schedules and lifetime course access.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4">
                  <ChevronRight className="w-6 h-6 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Get career guidance, portfolio reviews, and interview preparation assistance.
                </p>
              </CardContent>
            </Card>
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
                  Ready to Start Your Learning Journey?
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-cyan-100 text-balance">
                  Join hundreds of students who have transformed their careers through our training programs. Get
                  started today!
                </p>
                <div className="mt-10 flex gap-4 justify-center">
                  <Button
                    asChild
                    size="lg"
                    className="bg-gradient-to-r from-[#53a8e2] to-[#5eead4] hover:opacity-90 text-white font-semibold"
                  >
                    <Link href="/contact">Enroll Today</Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                  >
                    <Link href="/contact">Request Brochure</Link>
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
