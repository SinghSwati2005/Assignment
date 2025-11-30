"use client"

import { Star, Quote } from "lucide-react"

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "CrossFit Athlete",
      image: "/female-athlete-portrait.png",
      rating: 5,
      text: "This platform completely transformed how I train. The AI coaching adapts perfectly to my needs, and I've seen a 40% increase in strength in just 3 months!",
      stats: "+40% Strength",
    },
    {
      name: "Marcus Chen",
      role: "Marathon Runner",
      image: "/male-runner-athlete-portrait.jpg",
      rating: 5,
      text: "The analytics are incredibly detailed. I finally understand my training patterns and recovery needs. Cut my marathon time by 15 minutes thanks to the insights.",
      stats: "15min Faster",
    },
    {
      name: "Jessica Rodriguez",
      role: "Personal Trainer",
      image: "/female-fitness-trainer-portrait.png",
      rating: 5,
      text: "As a trainer, this is my secret weapon. I can manage all my clients' programs efficiently and they love the personalized experience. Game changer!",
      stats: "50+ Clients",
    },
    {
      name: "David Thompson",
      role: "Weight Loss Journey",
      image: "/male-fitness-transformation-portrait.jpg",
      rating: 5,
      text: "Lost 50 pounds and gained so much confidence. The community support and tracking features kept me accountable every single day. Best investment ever!",
      stats: "-50 Pounds",
    },
    {
      name: "Emily Watson",
      role: "Yoga Enthusiast",
      image: "/female-yoga-instructor-portrait.png",
      rating: 5,
      text: "Love how it integrates strength training with flexibility work. The equipment library with video guides is phenomenal. My practice has never been better!",
      stats: "365 Day Streak",
    },
    {
      name: "Ryan Foster",
      role: "Bodybuilding Competitor",
      image: "/male-bodybuilder-portrait.jpg",
      rating: 5,
      text: "The nutrition tracking combined with workout plans is perfect for prep season. Helped me nail my competition weight while maintaining strength.",
      stats: "1st Place Win",
    },
  ]

  return (
    <section className="relative py-24 bg-gradient-to-b from-background via-slate-950/50 to-background overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f620_1px,transparent_1px),linear-gradient(to_bottom,#3b82f620_1px,transparent_1px)] bg-[size:80px_80px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-blue-500/5 rounded-full blur-[150px]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-sm font-semibold backdrop-blur-sm">
            <Star className="h-4 w-4 text-blue-400 fill-blue-400" />
            <span className="text-blue-400">Client Success Stories</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            Loved by Athletes
            <span className="block bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mt-2">
              Around the World
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Real stories from real people who transformed their fitness journey with our platform.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute top-4 right-4 text-blue-500/10 group-hover:text-blue-500/20 transition-colors">
                <Quote className="h-12 w-12" />
              </div>

              <div className="relative space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{testimonial.text}</p>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image || "/placeholder.svg?height=48&width=48"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full border-2 border-slate-700 object-cover"
                    />
                    <div>
                      <p className="font-semibold text-white text-sm">{testimonial.name}</p>
                      <p className="text-xs text-slate-400">{testimonial.role}</p>
                    </div>
                  </div>
                  <div className="px-3 py-1.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg backdrop-blur-sm">
                    <span className="text-xs font-semibold text-blue-400">{testimonial.stats}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center gap-4 p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <div>
              <p className="text-3xl font-bold text-white mb-2">4.9 out of 5</p>
              <p className="text-sm text-slate-400">Based on 12,847 reviews from verified users</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
