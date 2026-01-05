import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Eye, Sparkles, Code2, Users2, Zap } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us - Code Kshetra Solutions",
  description:
    "Learn about Code Kshetra Solutions, our mission, vision, and the team behind innovative digital solutions in Nepal.",
}

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 py-20">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <div className="mx-auto max-w-3xl text-center animate-scale-in">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl text-balance">
              About Code Kshetra Solutions
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance">
              We are a Nepal-based IT company committed to delivering innovative software solutions and digital programs
              that empower businesses to thrive in the digital age.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6 text-balance">Who We Are</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Code Kshetra Solutions is an online-first technology company based in Nepal, specializing in software
                  development, web and mobile applications, and comprehensive digital programs. Since our inception,
                  we've been dedicated to bridging the gap between innovative technology and business success.
                </p>
                <p>
                  As a fully online company, we leverage modern collaboration tools and agile methodologies to serve
                  clients globally while maintaining our roots in Nepal's thriving tech ecosystem. Our team of
                  experienced developers, designers, and digital strategists work seamlessly to deliver solutions that
                  exceed expectations.
                </p>
                <p>
                  We take pride in our ability to understand diverse business needs and translate them into powerful
                  digital solutions. Whether you're a startup looking to make your mark or an established enterprise
                  seeking digital transformation, we're here to help you succeed.
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground mb-6 text-balance">
                Online-First Approach
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Operating as an online-first company allows us to stay flexible, accessible, and responsive to our
                  clients' needs. We believe that great work doesn't require a physical office—it requires passion,
                  skill, and the right tools.
                </p>
                <p>Our distributed team model enables us to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide round-the-clock support and communication</li>
                  <li>Access top talent regardless of geographic location</li>
                  <li>Offer competitive pricing without overhead costs</li>
                  <li>Maintain flexibility in project management and delivery</li>
                  <li>Reduce our environmental footprint</li>
                </ul>
                <p>
                  This approach has proven successful for both our team and our clients, fostering a culture of
                  innovation and efficiency that traditional office settings often struggle to achieve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gradient-to-br from-muted/30 to-muted/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Card className="group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 animate-slide-in-left border-2">
              <CardHeader>
                <Target className="h-12 w-12 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To empower businesses and individuals through innovative technology solutions, exceptional service,
                  and continuous learning. We strive to make cutting-edge digital solutions accessible to organizations
                  of all sizes, helping them achieve their goals and stay competitive in an ever-evolving digital
                  landscape.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-300 animate-slide-in-right border-2">
              <CardHeader>
                <Eye className="h-12 w-12 text-secondary mb-4 group-hover:scale-110 transition-transform" />
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To become a leading technology partner in South Asia, recognized for our innovation, reliability, and
                  commitment to client success. We envision a future where technology serves as a catalyst for positive
                  change, and we aim to be at the forefront of this transformation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Our Core Values
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-balance">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Innovation",
                description:
                  "We continuously explore new technologies and methodologies to deliver cutting-edge solutions.",
                icon: Sparkles,
                colorClass: "text-primary",
              },
              {
                title: "Quality",
                description: "We never compromise on quality, ensuring every deliverable meets the highest standards.",
                icon: Target,
                colorClass: "text-secondary",
              },
              {
                title: "Integrity",
                description: "We operate with transparency, honesty, and ethical practices in all our interactions.",
                icon: Eye,
                colorClass: "text-accent",
              },
              {
                title: "Collaboration",
                description:
                  "We believe in the power of teamwork and maintain open communication with clients and partners.",
                icon: Users2,
                colorClass: "text-primary",
              },
              {
                title: "Excellence",
                description: "We strive for excellence in every project, constantly raising the bar for ourselves.",
                icon: Zap,
                colorClass: "text-secondary",
              },
              {
                title: "Growth",
                description:
                  "We are committed to continuous learning and professional development for our team and clients.",
                icon: Code2,
                colorClass: "text-accent",
              },
            ].map((value, index) => {
              const Icon = value.icon
              return (
                <Card
                  key={value.title}
                  className="group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader>
                    <Icon className={`h-10 w-10 ${value.colorClass} mb-3 group-hover:scale-125 transition-transform`} />
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]"></div>
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <div className="mx-auto max-w-2xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Meet Our Leadership
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-balance">
              Visionary leaders driving innovation and excellence
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 max-w-4xl mx-auto">
            <Card className="group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 border-2 animate-slide-in-left">
              <CardHeader className="text-center space-y-4">
                <div className="mx-auto mb-4 h-40 w-40 rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center group-hover:scale-105 group-hover:rotate-3 transition-all duration-300 animate-glow">
                  <Users2 className="h-20 w-20 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold">Prabin GC</CardTitle>
                  <p className="text-lg text-primary font-semibold mt-2">Founder</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground leading-relaxed">
                  Visionary leader with extensive experience in software architecture and business strategy, driving
                  innovation and growth at Code Kshetra Solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-500 border-2 animate-slide-in-right">
              <CardHeader className="text-center space-y-4">
                <div className="mx-auto mb-4 h-40 w-40 rounded-2xl bg-gradient-to-br from-secondary via-accent to-primary flex items-center justify-center group-hover:scale-105 group-hover:-rotate-3 transition-all duration-300 animate-glow">
                  <Code2 className="h-20 w-20 text-secondary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-bold">Sudhan Poudel</CardTitle>
                  <p className="text-lg text-secondary font-semibold mt-2">CEO</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground leading-relaxed">
                  Technology expert passionate about creating scalable solutions and fostering a culture of continuous
                  improvement and excellence in every project.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Code2 className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
              Global Presence, Local Expertise
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance">
              Based in Nepal, serving clients worldwide. Our online-first approach enables us to collaborate with
              businesses across continents, bringing local expertise and global perspectives to every project. We
              understand the unique challenges of different markets and tailor our solutions accordingly.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
