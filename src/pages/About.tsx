import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Lightbulb, TrendingUp, HeartHandshake, History } from "lucide-react"

export function About() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 dark:from-slate-100 dark:via-indigo-100 dark:to-purple-100 bg-clip-text text-transparent">
          About YourBrand
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          We are passionate about empowering developers and teams to build the next generation of web applications.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-16">
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Our Mission
            </h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              At YourBrand, our mission is to simplify complex web development challenges, providing a robust, scalable, and intuitive platform that allows creators to focus on innovation rather than infrastructure. We believe in building tools that inspire, accelerate, and elevate the digital experience for everyone.
            </p>
          </div>
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl h-64 shadow-2xl flex items-center justify-center">
             <Lightbulb className="h-24 w-24 text-white/20 animate-pulse" />
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl h-64 shadow-2xl flex items-center justify-center order-2 md:order-1">
             <Users className="h-24 w-24 text-white/20 animate-pulse" />
          </div>
          <div className="space-y-6 order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Our Team
            </h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              We are a diverse team of engineers, designers, and product enthusiasts united by a common goal: to build exceptional software. Our culture fosters collaboration, continuous learning, and a relentless pursuit of excellence, ensuring that we deliver the best possible experience to our users.
            </p>
          </div>
        </section>

        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
              Our Vision
            </h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              Our vision is to be the leading platform for modern web development, continuously pushing the boundaries of what's possible. We aim to create an ecosystem where creativity flourishes, performance is paramount, and every developer can bring their most ambitious ideas to life with ease.
            </p>
          </div>
          <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl h-64 shadow-2xl flex items-center justify-center">
             <TrendingUp className="h-24 w-24 text-white/20 animate-pulse" />
          </div>
        </section>

        {/* New Section: Our Values */}
        <section className="pt-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
              Our Core Values
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              The principles that guide our work and shape our culture.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-none shadow-md bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-4">
                  <HeartHandshake className="h-6 w-6 text-indigo-500" />
                </div>
                <CardTitle className="text-xl">Customer Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  We put our users first, listening to their needs and building solutions that genuinely help them succeed.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center mb-4">
                  <Lightbulb className="h-6 w-6 text-purple-500" />
                </div>
                <CardTitle className="text-xl">Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  We constantly explore new technologies and ideas to deliver cutting-edge solutions and stay ahead.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-emerald-500" />
                </div>
                <CardTitle className="text-xl">Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  We believe in the power of teamwork, fostering an environment where diverse perspectives lead to better outcomes.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* New Section: Our History */}
        <section className="pt-8">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
              Our Journey
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              From a small idea to a thriving platform.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-200">
                Founded in 2023
              </h3>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                YourBrand was born out of a desire to simplify the complexities of modern web development. A small team of passionate engineers started with a vision to create a platform that would empower developers to build and deploy applications with unprecedented speed and ease.
              </p>
              <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-200 mt-8">
                Growth and Milestones
              </h3>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Over the past few years, we've grown significantly, expanding our features, scaling our infrastructure, and building a vibrant community of users. Key milestones include launching our global edge network, introducing real-time collaboration tools, and achieving SOC2 compliance. We continue to evolve, driven by user feedback and a commitment to innovation.
              </p>
            </div>
            <div className="bg-gradient-to-br from-cyan-500 to-teal-600 rounded-2xl h-64 shadow-2xl flex items-center justify-center">
              <History className="h-24 w-24 text-white/20 animate-pulse" />
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}