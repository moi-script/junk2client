import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Rocket, Code, Settings, Zap } from "lucide-react"
import { Link } from "react-router-dom" // Ensure Link is imported

export function GetStarted() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 dark:from-slate-100 dark:via-indigo-100 dark:to-purple-100 bg-clip-text text-transparent">
          Ready to Get Started?
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          Follow these simple steps to launch your next big project with us.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {[
          {
            icon: Rocket,
            title: "1. Create an Account",
            description: "Sign up in minutes. No credit card required to start your free tier.",
            linkText: "Sign Up Now",
            linkHref: "#", // Placeholder link
            color: "text-indigo-500",
            bg: "bg-indigo-50 dark:bg-indigo-900/20"
          },
          {
            icon: Code,
            title: "2. Connect Your Repository",
            description: "Integrate seamlessly with GitHub, GitLab, or Bitbucket.",
            linkText: "Learn More",
            linkHref: "#", // Placeholder link
            color: "text-purple-500",
            bg: "bg-purple-50 dark:bg-purple-900/20"
          },
          {
            icon: Settings,
            title: "3. Configure Your Project",
            description: "Set up build commands, environment variables, and more.",
            linkText: "Read Docs",
            linkHref: "#", // Placeholder link
            color: "text-pink-500",
            bg: "bg-pink-50 dark:bg-pink-900/20"
          },
          {
            icon: Zap,
            title: "4. Deploy & Go Live!",
            description: "Your application is deployed globally with a single click.",
            linkText: "View Live Demo",
            linkHref: "#", // Placeholder link
            color: "text-rose-500",
            bg: "bg-rose-50 dark:bg-rose-900/20"
          },
        ].map((step, index) => (
          <Card key={index} className="border-none shadow-md hover:shadow-xl transition-shadow bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm flex flex-col items-center text-center p-6">
            <div className={`h-14 w-14 rounded-full ${step.bg} flex items-center justify-center mb-4`}>
              <step.icon className={`h-7 w-7 ${step.color}`} />
            </div>
            <CardTitle className="text-xl mb-2">{step.title}</CardTitle>
            <CardDescription className="text-sm leading-relaxed flex-grow">
              {step.description}
            </CardDescription>
            <Button variant="link" className="mt-4 text-indigo-600 dark:text-indigo-400">
              {step.linkText}
            </Button>
          </Card>
        ))}
      </div>

      <div className="mt-32 text-center max-w-4xl mx-auto space-y-6">
        <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 dark:from-slate-100 dark:via-indigo-100 dark:to-purple-100 bg-clip-text text-transparent">
          Still Have Questions?
        </h2>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          Our team is here to help you every step of the way. Reach out for personalized support.
        </p>
        <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-lg px-8 py-6" asChild>
          <Link to="/contact">Contact Support</Link>
        </Button>
      </div>
    </div>
  )
}