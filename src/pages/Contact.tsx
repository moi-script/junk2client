import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin } from "lucide-react"

export function Contact() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 dark:from-slate-100 dark:via-indigo-100 dark:to-purple-100 bg-clip-text text-transparent">
          Get in Touch
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          We'd love to hear from you! Whether you have a question about our features, pricing, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
        {/* Contact Form */}
        <Card className="p-8 border-none shadow-md hover:shadow-xl transition-shadow bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
          <CardHeader className="p-0 mb-6">
            <CardTitle className="text-3xl font-bold mb-2">Send us a message</CardTitle>
            <CardDescription className="text-base text-slate-600 dark:text-slate-400">
              Fill out the form below and we'll get back to you as soon as possible.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input placeholder="Your Name" />
              <Input type="email" placeholder="Your Email" />
            </div>
            <Input placeholder="Subject" />
            <Textarea placeholder="Your Message" rows={5} />
            <Button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
              Send Message
            </Button>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="space-y-8">
          <Card className="p-6 border-none shadow-md bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <CardHeader className="p-0 mb-4">
              <div className="h-10 w-10 rounded-lg bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center mb-2">
                <Mail className="h-5 w-5 text-indigo-500" />
              </div>
              <CardTitle className="text-xl">Email Us</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <CardDescription className="text-base">
                Feel free to email us for any general inquiries.
              </CardDescription>
              <p className="mt-2 text-indigo-600 dark:text-indigo-400 font-medium">
                support@yourbrand.com
              </p>
            </CardContent>
          </Card>

          <Card className="p-6 border-none shadow-md bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <CardHeader className="p-0 mb-4">
              <div className="h-10 w-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center mb-2">
                <Phone className="h-5 w-5 text-purple-500" />
              </div>
              <CardTitle className="text-xl">Call Us</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <CardDescription className="text-base">
                Our support team is available during business hours.
              </CardDescription>
              <p className="mt-2 text-purple-600 dark:text-purple-400 font-medium">
                +1 (555) 123-4567
              </p>
            </CardContent>
          </Card>

          <Card className="p-6 border-none shadow-md bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
            <CardHeader className="p-0 mb-4">
              <div className="h-10 w-10 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center mb-2">
                <MapPin className="h-5 w-5 text-emerald-500" />
              </div>
              <CardTitle className="text-xl">Visit Us</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <CardDescription className="text-base">
                Our office is located in the heart of innovation.
              </CardDescription>
              <p className="mt-2 text-emerald-600 dark:text-emerald-400 font-medium">
                123 Tech Avenue, Suite 400, Silicon Valley, CA 94043
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}