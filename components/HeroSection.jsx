"use client"

import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Play,
  CheckCircle2,
  TrendingUp,
  Users,
  Award,
  Star,
  Zap,
  Target,
  BarChart3,
  Activity,
  Dumbbell,
} from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-blue-600/10 via-background to-background" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f610_1px,transparent_1px),linear-gradient(to_bottom,#3b82f610_1px,transparent_1px)] bg-size-[80px_80px]" />

      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen py-20">
          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center space-y-8 z-10">
            <div className="inline-flex self-start">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm font-semibold backdrop-blur-sm hover:bg-blue-500/15 transition-colors">
                <Zap className="h-4 w-4 text-blue-500" />
                <span className="text-blue-400">Trusted by 50,000+ Athletes</span>
              </div>
            </div>

            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight">
                <span className="block text-foreground">Transform Your</span>
                <span className="block text-foreground">Fitness Journey</span>
                <span className="block text-blue-500 mt-2">with AI Coaching</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Achieve your fitness goals with personalized AI-powered workouts, real-time progress tracking, and
                expert guidance tailored to your unique needs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="text-base px-8 py-6 h-auto font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
              >
                <Zap className="mr-2 h-5 w-5" />
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="text-base px-8 py-6 h-auto font-semibold border-border hover:bg-muted/50 transition-all bg-transparent"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-blue-500" />
                </div>
                <div className="text-xs font-medium text-muted-foreground">No Credit Card</div>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <Activity className="h-5 w-5 text-green-500" />
                </div>
                <div className="text-xs font-medium text-muted-foreground">7-Day Free Trial</div>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-purple-500" />
                </div>
                <div className="text-xs font-medium text-muted-foreground">50K+ Users</div>
              </div>
            </div>

            <div className="flex items-center gap-6 pt-6 border-t border-border">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-background bg-linear-to-br from-slate-700 to-slate-800"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <span className="font-semibold">4.9/5</span>
                </div>
                <div className="text-xs text-muted-foreground">Based on 12,847 reviews</div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT - IMAGES */}
          <div className="relative lg:h-[700px] flex items-center justify-center z-10">
            <div className="relative w-full h-full max-w-[600px]">
              {/* Main Center Image - Largest */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[400px] z-20">
                <div className="relative h-full rounded-2xl overflow-hidden border border-border/50 shadow-2xl bg-card hover:border-blue-500/30 transition-all duration-500 hover:scale-105">
                  <img
                    src="/img1.jpeg"
                    alt="Intense Workout"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="text-xl font-bold text-white mb-1">Elite Training Programs</div>
                    <div className="text-sm text-white/70">Professional workout routines</div>
                  </div>
                </div>
              </div>

              {/* Top Left Image - Visible above center */}
              <div
                className="absolute top-0 left-0 w-[200px] h-60 -rotate-6 hover:rotate-0 transition-all duration-500 z-30"
                style={{ animation: "float 6s ease-in-out infinite" }}
              >
                <div className="relative h-full rounded-xl overflow-hidden border border-border/50 shadow-xl bg-card hover:border-green-500/30 transition-all hover:scale-105">
                  <img
                    src="/img2.jpeg"
                    alt="Strength Training"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-sm font-semibold text-white">Strength Training</div>
                  </div>
                </div>
              </div>

              {/* Bottom Right Image - Visible below center */}
              <div
                className="absolute bottom-0 right-0 w-[220px] h-[260px] rotate-6 hover:rotate-0 transition-all duration-500 z-30"
                style={{ animation: "float 5s ease-in-out infinite", animationDelay: "1s" }}
              >
                <div className="relative h-full rounded-xl overflow-hidden border border-border/50 shadow-xl bg-card hover:border-purple-500/30 transition-all hover:scale-105">
                  <img
                    src="/img3.jpeg"
                    alt="Cardio Training"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-sm font-semibold text-white">Cardio Training</div>
                  </div>
                </div>
              </div>

              {/* Floating Stat Cards - Adjusted positions to avoid image overlap */}
              <div
                className="absolute top-16 right-8 bg-card/95 border border-border rounded-xl p-4 shadow-lg backdrop-blur-sm hover:shadow-xl hover:border-blue-500/30 transition-all z-40"
                style={{ animation: "float 4s ease-in-out infinite" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">+245%</div>
                    <div className="text-xs text-muted-foreground">Strength Gain</div>
                  </div>
                </div>
              </div>

              <div
                className="absolute bottom-40 left-8 bg-card/95 border border-border rounded-xl p-4 shadow-lg backdrop-blur-sm hover:shadow-xl hover:border-green-500/30 transition-all z-40"
                style={{ animation: "float 4.5s ease-in-out infinite", animationDelay: "1s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">28.5k</div>
                    <div className="text-xs text-muted-foreground">Calories Today</div>
                  </div>
                </div>
              </div>

              <div
                className="absolute top-1/2 -left-4 bg-card/95 border border-border rounded-full p-4 shadow-lg backdrop-blur-sm hover:shadow-xl hover:scale-110 transition-all z-40"
                style={{ animation: "float 5s ease-in-out infinite", animationDelay: "2s" }}
              >
                <Target className="h-8 w-8 text-purple-500" />
              </div>

              <div
                className="absolute top-1/4 right-0 bg-card/95 border border-border rounded-full p-3.5 shadow-lg backdrop-blur-sm hover:shadow-xl hover:scale-110 transition-all z-40"
                style={{ animation: "float 4.2s ease-in-out infinite", animationDelay: "0.5s" }}
              >
                <Award className="h-7 w-7 text-yellow-500" />
              </div>

              <div
                className="absolute bottom-1/3 right-8 bg-card/95 border border-border rounded-xl px-5 py-3.5 shadow-lg backdrop-blur-sm hover:shadow-xl hover:border-orange-500/30 transition-all z-40"
                style={{ animation: "float 4.8s ease-in-out infinite", animationDelay: "1.5s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center">
                    <Dumbbell className="h-7 w-7 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">47</div>
                    <div className="text-xs text-muted-foreground">Day Streak</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-background to-transparent" />
    </section>
  )
}
