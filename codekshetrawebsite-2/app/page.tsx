import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Code2, Smartphone, Monitor, GraduationCap, Zap, Users, Shield, TrendingUp } from "lucide-react"
import { ScrollAnimate } from "@/components/scroll-animate"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f3460] via-[#16213e] to-[#0f3460] py-20 sm:py-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#53a8e2]/20 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-[#5eead4]/20 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>
        {/* </CHANGE> */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <ScrollAnimate animation="scale">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl text-balance">
                Building Digital Solutions for a Smarter Future
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-cyan-100 text-balance">
                Empowering businesses with cutting-edge software development, web & mobile applications, and innovative
                digital programs. Your trusted technology partner in Nepal.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-[#53a8e2] to-[#5eead4] hover:opacity-90 text-white font-semibold shadow-lg shadow-cyan-500/50"
                >
                  <Link href="/courses">View Courses</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-cyan-400 text-white hover:bg-white/10 bg-transparent"
                >
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background"></div>
        {/* </CHANGE> */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <ScrollAnimate animation="fade">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">What We Do</h2>
              <p className="mt-4 text-lg text-muted-foreground text-balance">
                Comprehensive IT solutions tailored to your business needs
              </p>
            </div>
          </ScrollAnimate>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <ScrollAnimate animation="slide-up" delay={0}>
              <Card className="h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-2">
                <CardHeader>
                  <Monitor className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Web Development</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    Modern, responsive websites built with the latest technologies to deliver exceptional user
                    experiences.
                  </CardDescription>
                </CardContent>
              </Card>
            </ScrollAnimate>

            <ScrollAnimate animation="slide-up" delay={100}>
              <Card className="h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-2">
                <CardHeader>
                  <Smartphone className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>App Development</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    Native and cross-platform mobile applications that engage users and drive business growth.
                  </CardDescription>
                </CardContent>
              </Card>
            </ScrollAnimate>

            <ScrollAnimate animation="slide-up" delay={200}>
              <Card className="h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-2">
                <CardHeader>
                  <Code2 className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Custom Software</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    Tailored software solutions designed to solve your unique business challenges efficiently.
                  </CardDescription>
                </CardContent>
              </Card>
            </ScrollAnimate>

            <ScrollAnimate animation="slide-up" delay={300}>
              <Card className="h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-2">
                <CardHeader>
                  <GraduationCap className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>Training Courses</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed">
                    Professional training in MERN Stack, Flutter, UI/UX, Digital Marketing, and QA Testing.
                  </CardDescription>
                </CardContent>
              </Card>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gradient-to-br from-muted/80 via-muted/40 to-muted/80 py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-secondary to-transparent"></div>
        {/* </CHANGE> */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <ScrollAnimate animation="fade">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Why Choose Us
              </h2>
              <p className="mt-4 text-lg text-muted-foreground text-balance">
                We bring innovation, expertise, and dedication to every project
              </p>
            </div>
          </ScrollAnimate>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <ScrollAnimate animation="scale" delay={0}>
              <div className="text-center group">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Agile development process ensuring quick turnaround times without compromising quality.
                </p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate animation="scale" delay={100}>
              <div className="text-center group">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-accent mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Expert Team</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Skilled professionals with years of experience in modern technologies and best practices.
                </p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate animation="scale" delay={200}>
              <div className="text-center group">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent to-primary mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Reliable Support</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  24/7 maintenance and support to keep your digital solutions running smoothly.
                </p>
              </div>
            </ScrollAnimate>

            <ScrollAnimate animation="scale" delay={300}>
              <div className="text-center group">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Growth Focused</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Solutions designed to scale with your business and adapt to changing needs.
                </p>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f3460] via-[#16213e] to-[#0f3460] py-16 sm:py-24">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 right-20 w-64 h-64 bg-[#53a8e2]/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-20 w-80 h-80 bg-[#5eead4]/30 rounded-full blur-3xl"></div>
        </div>
        {/* </CHANGE> */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <ScrollAnimate animation="scale">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
                Ready to Transform Your Business?
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-cyan-100 text-balance">
                Let's discuss how we can help you achieve your digital goals. Get in touch with our team today.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100 font-semibold shadow-lg">
                  <Link href="/contact">Start Your Project</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 bg-transparent"
                >
                  <Link href="/programs">View Services</Link>
                </Button>
              </div>
            </div>
          </ScrollAnimate>
        </div>
      </section>
    </div>
  )
}
