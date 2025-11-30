"use client"

import { Button } from "@/components/ui/button"
import { Check, Zap, Crown, Rocket, ArrowRight } from "lucide-react"

export function PricingSection() {
  const plans = [
    {
      name: "Starter",
      icon: Zap,
      price: "$19",
      period: "per month",
      description: "Perfect for beginners starting their fitness journey",
      features: [
        "AI-Powered Workout Plans",
        "Basic Progress Tracking",
        "500+ Exercise Library",
        "Mobile App Access",
        "Community Support",
        "Weekly Reports",
      ],
      cta: "Start Free Trial",
      popular: false,
      color: "blue",
    },
    {
      name: "Pro",
      icon: Crown,
      price: "$39",
      period: "per month",
      description: "For serious athletes who want advanced features",
      features: [
        "Everything in Starter",
        "Advanced Analytics Dashboard",
        "Personalized Meal Plans",
        "1-on-1 Coach Consultations",
        "Wearable Device Integration",
        "Custom Program Builder",
        "Priority Support",
        "Exclusive Challenges",
      ],
      cta: "Start Free Trial",
      popular: true,
      color: "purple",
    },
    {
      name: "Elite",
      icon: Rocket,
      price: "$79",
      period: "per month",
      description: "Ultimate package for professional athletes",
      features: [
        "Everything in Pro",
        "Dedicated Personal Coach",
        "Video Form Analysis",
        "Supplement Recommendations",
        "Recovery Optimization",
        "Competition Prep Plans",
        "VIP Community Access",
        "Early Feature Access",
        "Quarterly In-Person Sessions",
      ],
      cta: "Contact Sales",
      popular: false,
      color: "orange",
    },
  ]

  const getColorClasses = (color) => {
    const colors = {
      blue: "from-blue-500/10 to-blue-600/5 border-blue-500/30 text-blue-500",
      purple: "from-purple-500/10 to-purple-600/5 border-purple-500/30 text-purple-500",
      orange: "from-orange-500/10 to-orange-600/5 border-orange-500/30 text-orange-500",
    }
    return colors[color]
  }

  return (
    <section className="relative py-24 bg-linear-to-b from-background to-slate-50/5 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f615_1px,transparent_1px),linear-gradient(to_bottom,#3b82f615_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/10 rounded-full blur-[150px]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 text-sm font-semibold backdrop-blur-sm">
            <Crown className="h-4 w-4 text-purple-400" />
            <span className="text-purple-400">Flexible Pricing</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            Choose Your
            <span className="block bg-linear-to-r from-purple-500 via-blue-500 to-purple-500 bg-clip-text text-transparent mt-2">
              Transformation Plan
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            All plans include a 7-day free trial. No credit card required. Cancel anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <div
                key={index}
                className={`relative bg-card/50 backdrop-blur-sm border rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 ${
                  plan.popular
                    ? "border-purple-500/50 shadow-2xl shadow-purple-500/20 lg:scale-105 lg:-mt-4 lg:mb-4 bg-gradient-to-b from-purple-500/5 to-transparent"
                    : "border-border hover:border-purple-500/30 hover:bg-card/80"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full shadow-lg shadow-purple-500/50">
                    <span className="text-xs font-bold text-white">MOST POPULAR</span>
                  </div>
                )}

                <div className="space-y-6">
                  <div
                    className={`w-14 h-14 rounded-xl bg-linear-to-br ${getColorClasses(plan.color)} border flex items-center justify-center shadow-lg`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  </div>

                  <Button
                    className={`w-full py-6 font-semibold transition-all ${
                      plan.popular
                        ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-2xl hover:shadow-purple-500/50"
                        : "bg-slate-800 hover:bg-slate-700 text-white"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>

                  <div className="pt-6 border-t border-border/50 space-y-4">
                    <p className="text-sm font-semibold text-foreground mb-4">What's included:</p>
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <div className="mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/10 border border-green-500/30 flex items-center justify-center flex-shrink-0">
                          <Check className="h-3 w-3 text-green-500" />
                        </div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-4">Need a custom plan for your gym or team?</p>
          <Button
            variant="outline"
            className="font-semibold bg-transparent border-slate-700 hover:border-purple-500/50 hover:bg-purple-500/5"
          >
            Contact Enterprise Sales
          </Button>
        </div>
      </div>
    </section>
  )
}
