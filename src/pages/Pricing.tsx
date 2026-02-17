import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

const pricingPlans = [
  {
    name: "Starter",
    price: "$0",
    frequency: "per month",
    description: "Perfect for individuals and small projects.",
    features: [
      "Up to 3 projects",
      "Basic analytics",
      "Community support",
      "1GB storage",
    ],
    buttonText: "Sign up for Free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    frequency: "per month",
    description: "Everything you need for growing teams.",
    features: [
      "Up to 20 projects",
      "Advanced analytics",
      "Priority email support",
      "100GB storage",
      "Custom domains",
    ],
    buttonText: "Get Started",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    frequency: "",
    description: "Tailored solutions for large organizations.",
    features: [
      "Unlimited projects",
      "Dedicated account manager",
      "24/7 phone support",
      "Unlimited storage",
      "SSO & RBAC",
    ],
    buttonText: "Contact Sales",
    highlight: false,
  },
]

const faqItems = [
  {
    question: "What is the difference between Starter and Pro?",
    answer: "The Starter plan is ideal for personal projects and testing, offering basic features and limited resources. The Pro plan unlocks advanced analytics, more projects, generous storage, and dedicated support, perfect for growing teams and serious development."
  },
  {
    question: "Can I change my plan later?",
    answer: "Yes, you can upgrade or downgrade your plan at any time directly from your dashboard. Changes will be prorated based on your billing cycle."
  },
  {
    question: "Do you offer a free trial for paid plans?",
    answer: "While we don't offer a traditional free trial for paid plans, our Starter plan is completely free forever, allowing you to explore the core features without any commitment."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express) and PayPal. For Enterprise plans, we can arrange for invoicing and bank transfers."
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We prioritize your data security with end-to-end encryption, regular security audits, and compliance with industry standards like SOC2. Your data is safe with us."
  },
];

export function Pricing() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 dark:from-slate-100 dark:via-indigo-100 dark:to-purple-100 bg-clip-text text-transparent">
          Simple, Transparent Pricing
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
          Choose the plan that's right for you and start building amazing things today.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {pricingPlans.map((plan, index) => (
          <Card
            key={index}
            className={`flex flex-col border-none shadow-lg transition-all duration-300 ${
              plan.highlight
                ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white transform scale-105"
                : "bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm hover:shadow-xl"
            }`}
          >
            <CardHeader className="text-center p-6">
              <CardTitle
                className={`text-3xl font-bold ${plan.highlight ? "text-white" : "bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent"}`}
              >
                {plan.name}
              </CardTitle>
              <CardDescription
                className={`mt-2 text-base ${plan.highlight ? "text-indigo-100 opacity-90" : "text-slate-600 dark:text-slate-400"}`}
              >
                {plan.description}
              </CardDescription>
              <div className="mt-6 flex items-baseline justify-center">
                <span className="text-5xl font-extrabold">
                  {plan.price}
                </span>
                {plan.frequency && (
                  <span
                    className={`ml-1 text-xl font-medium ${plan.highlight ? "text-indigo-100 opacity-90" : "text-slate-600 dark:text-slate-400"}`}
                  >
                    {plan.frequency}
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-grow p-6">
              <ul className="space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center">
                    <CheckCircle2
                      className={`h-5 w-5 mr-3 ${plan.highlight ? "text-indigo-200" : "text-indigo-500"}`}
                    />
                    <span className={`${plan.highlight ? "text-indigo-100" : "text-slate-700 dark:text-slate-300"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Button
                className={`w-full ${
                  plan.highlight
                    ? "bg-white text-indigo-700 hover:bg-indigo-100"
                    : "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white"
                }`}
                size="lg"
              >
                {plan.buttonText}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Frequently Asked Questions Section */}
      <section className="mt-32 max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Find answers to the most common questions about our pricing and plans.
          </p>
        </div>

        <div className="space-y-6">
          {faqItems.map((item, index) => (
            <Card key={index} className="border-none shadow-md bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl font-semibold">
                  {item.question}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {item.answer}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}