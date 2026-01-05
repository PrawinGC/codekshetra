import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms & Conditions - Code Kshetra Solutions",
  description: "Terms and Conditions for Code Kshetra Solutions",
}

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Terms & Conditions
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="prose prose-slate max-w-none">
            <div className="space-y-8 text-muted-foreground leading-relaxed">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Agreement to Terms</h2>
                <p>
                  By accessing or using Code Kshetra Solutions' services, you agree to be bound by these Terms and
                  Conditions. If you disagree with any part of these terms, you may not access our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Services</h2>
                <p>
                  Code Kshetra Solutions provides software development, web and mobile application development, IT
                  consulting, and digital training programs. The scope, timeline, and deliverables for each project will
                  be outlined in a separate service agreement.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Intellectual Property</h2>
                <p className="mb-4">Unless otherwise specified in a project agreement:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>We retain ownership of our proprietary methodologies and tools</li>
                  <li>You retain ownership of your business data and content</li>
                  <li>Custom-developed solutions become your property upon full payment</li>
                  <li>We may showcase completed projects in our portfolio with your permission</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Payment Terms</h2>
                <p>
                  Payment terms will be specified in individual project agreements. Generally, we require an upfront
                  deposit before work begins, with the remaining balance due upon project completion or according to
                  agreed milestones.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Limitation of Liability</h2>
                <p>
                  Code Kshetra Solutions shall not be liable for any indirect, incidental, special, or consequential
                  damages arising out of or in connection with our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Contact Information</h2>
                <p>For questions about these Terms and Conditions, please contact us at info.codekshetra@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
