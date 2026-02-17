import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Cpu, Globe, Layers, Layout, MessageSquare, MousePointer2, Smartphone } from "lucide-react"

const features = [
  {
    title: "Real-time Collaboration",
    description: "Work together with your team in real-time with built-in presence and synchronization.",
    icon: MessageSquare,
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/20"
  },
  {
    title: "Responsive Design",
    description: "Your applications will look great on every device, from mobile phones to ultra-wide monitors.",
    icon: Smartphone,
    color: "text-purple-500",
    bg: "bg-purple-50 dark:bg-purple-900/20"
  },
  {
    title: "Advanced Analytics",
    description: "Gain deep insights into how users are interacting with your application with built-in tracking.",
    icon: Cpu,
    color: "text-indigo-500",
    bg: "bg-indigo-50 dark:bg-indigo-900/20"
  },
  {
    title: "Global Edge Network",
    description: "Deploy your code to the edge for lightning-fast response times anywhere in the world.",
    icon: Globe,
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-900/20"
  },
  {
    title: "Drag & Drop Builder",
    description: "Build complex layouts visually with our intuitive drag-and-drop interface.",
    icon: Layout,
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-900/20"
  },
  {
    title: "Component Library",
    description: "Access a massive library of pre-built, accessible components ready for production.",
    icon: Layers,
    color: "text-rose-500",
    bg: "bg-rose-50 dark:bg-rose-900/20"
  },
  {
    title: "Zero-Config Deploy",
    description: "Connect your repository and deploy in seconds. We handle the heavy lifting of CI/CD.",
    icon: MousePointer2,
    color: "text-cyan-500",
    bg: "bg-cyan-50 dark:bg-cyan-900/20"
  },
  {
    title: "Enterprise Security",
    description: "SSO, RBAC, and SOC2 compliance built-in from day one to protect your data.",
    icon: CheckCircle2,
    color: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-900/20"
  }
]

export function Features() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 dark:from-slate-100 dark:via-indigo-100 dark:to-purple-100 bg-clip-text text-transparent">
          Platform Features
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          Explore the powerful tools and capabilities that make our platform the choice for modern engineering teams.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="border-none shadow-md hover:shadow-xl transition-shadow bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <CardHeader>
              <div className={`h-12 w-12 rounded-xl ${feature.bg} flex items-center justify-center mb-2`}>
                <feature.icon className={`h-6 w-6 ${feature.color}`} />
              </div>
              <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-sm leading-relaxed">
                {feature.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feature Highlight Section */}
      <div className="mt-32 rounded-3xl bg-slate-900 dark:bg-indigo-950 p-8 md:p-16 text-white overflow-hidden relative">
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold">Built for performance</h2>
            <p className="text-indigo-100 text-lg opacity-80">
              Our architecture is designed from the ground up to be lean and fast. 
              We've eliminated bloat and optimized the critical path so your users 
              get the best experience possible.
            </p>
            <ul className="space-y-4">
              {[
                "Optimized bundle sizes",
                "Automatic code splitting",
                "Predictive prefetching",
                "Advanced caching strategies"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-indigo-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl h-64 md:h-96 shadow-2xl flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform duration-500">
             <Cpu className="h-32 w-32 text-white/20 animate-pulse" />
          </div>
        </div>
        {/* Background blobs */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-indigo-500 rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-purple-500 rounded-full blur-[120px] opacity-20" />
      </div>
    </div>
  )
}