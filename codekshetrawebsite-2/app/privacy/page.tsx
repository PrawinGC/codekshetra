import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy - Code Kshetra Solutions",
  description: "Privacy Policy for Code Kshetra Solutions",
}

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">
      <section className="bg-gradient-to-b from-primary/5 to-background py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
              Privacy Policy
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
                <h2 className="text-2xl font-bold text-foreground mb-4">Introduction</h2>
                <p>
                  Code Kshetra Solutions ("we", "our", or "us") is committed to protecting your privacy. This Privacy
                  Policy explains how we collect, use, disclose, and safeguard your information when you visit our
                  website or use our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Information We Collect</h2>
                <p className="mb-4">We may collect information about you in various ways, including:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Personal information you provide (name, email, phone number)</li>
                  <li>Usage data and analytics</li>
                  <li>Cookies and tracking technologies</li>
                  <li>Information from third-party services</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">How We Use Your Information</h2>
                <p className="mb-4">We use collected information for:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Providing and maintaining our services</li>
                  <li>Communicating with you about our services</li>
                  <li>Improving our website and services</li>
                  <li>Marketing and promotional purposes (with your consent)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Data Security</h2>
                <p>
                  We implement appropriate technical and organizational security measures to protect your personal
                  information. However, no method of transmission over the internet is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Contact Us</h2>
                <p>If you have questions about this Privacy Policy, please contact us at info.codekshetra@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
