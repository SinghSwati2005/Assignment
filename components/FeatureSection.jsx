"use client"

import { Dumbbell, Heart, TrendingUp, Users, Zap, Target, Sparkles, Activity, Trophy } from "lucide-react"

export function FeaturesSection() {
  const mainFeatures = [
    {
      icon: Zap,
      title: "AI-Powered Training",
      description:
        "Adaptive workout plans that evolve with your progress. Our AI analyzes your performance and adjusts intensity, volume, and exercises in real-time.",
      image: "/modern-gym-with-ai-technology-screens.jpg",
      accent: "cyan",
    },
    {
      icon: TrendingUp,
      title: "Performance Analytics",
      description:
        "Track every metric with precision. Advanced dashboards show strength gains, endurance improvements, and body composition changes.",
      image: "/fitness-analytics-dashboard-with-charts.jpg",
      accent: "purple",
    },
    {
      icon: Users,
      title: "Global Community",
      description:
        "Train with 50,000+ athletes worldwide. Share achievements, join challenges, and get motivated by real transformation stories.",
      image: "/fitness-community-group-workout.jpg",
      accent: "pink",
    },
  ]

  const secondaryFeatures = [
    {
      icon: Dumbbell,
      title: "Exercise Library",
      description: "500+ exercises with HD video guides and form tips",
      accent: "blue",
    },
    {
      icon: Target,
      title: "Goal Tracking",
      description: "Set targets and celebrate every milestone achieved",
      accent: "green",
    },
    {
      icon: Heart,
      title: "Health Sync",
      description: "Connect wearables for heart rate and recovery data",
      accent: "red",
    },
  ]

  const getGradient = (accent) => {
    const gradients = {
      cyan: "from-cyan-500/20 via-blue-500/10 to-transparent",
      purple: "from-purple-500/20 via-violet-500/10 to-transparent",
      pink: "from-pink-500/20 via-rose-500/10 to-transparent",
      blue: "from-blue-500/20 to-transparent",
      green: "from-green-500/20 to-transparent",
      red: "from-red-500/20 to-transparent",
    }
    return gradients[accent]
  }

  const getBorderGlow = (accent) => {
    const glows = {
      cyan: "group-hover:shadow-cyan-500/50 border-cyan-500/20",
      purple: "group-hover:shadow-purple-500/50 border-purple-500/20",
      pink: "group-hover:shadow-pink-500/50 border-pink-500/20",
      blue: "group-hover:shadow-blue-500/50 border-blue-500/20",
      green: "group-hover:shadow-green-500/50 border-green-500/20",
      red: "group-hover:shadow-red-500/50 border-red-500/20",
    }
    return glows[accent]
  }

  const getIconColor = (accent) => {
    const colors = {
      cyan: "text-cyan-400",
      purple: "text-purple-400",
      pink: "text-pink-400",
      blue: "text-blue-400",
      green: "text-green-400",
      red: "text-red-400",
    }
    return colors[accent]
  }

  // Reference the icon component for the first main feature so it can be used in JSX
  const FirstIcon = mainFeatures[0].icon

  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Background pulses */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      {/* Grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 border border-cyan-500/20 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-semibold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Premium Features
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white text-balance leading-tight">
            Transform Your
            <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mt-2">
              Fitness Journey
            </span>
          </h2>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Cutting-edge technology meets world-class fitness expertise. Everything you need to achieve your goals
            faster.
          </p>
        </div>

        {/* Main Features */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* First main feature - large */}
          <div className="group relative lg:row-span-2 bg-gradient-to-br from-gray-900/90 to-black/90 border border-gray-800 rounded-3xl overflow-hidden backdrop-blur-xl hover:border-cyan-500/50 transition-all duration-500">
            <div className="relative p-8 flex flex-col h-full">
              <div className="mb-6">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border border-cyan-500/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-cyan-500/50 transition-all duration-300`}
                >
                  <FirstIcon className="h-7 w-7 text-cyan-400" />
                </div>

                <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                  {mainFeatures[0].title}
                </h3>

                <p className="text-gray-400 text-lg leading-relaxed">{mainFeatures[0].description}</p>
              </div>

              <div className="mt-auto relative h-64 lg:h-80 -mx-8 -mb-8 lg:-mx-10 lg:-mb-10">
                <img
                  src={mainFeatures[0].image || "/placeholder.svg"}
                  alt={mainFeatures[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>
            </div>
          </div>

          {/* Second & third features */}
          <div className="grid gap-6">
            {mainFeatures.slice(1).map((feature, index) => {
              const Icon = feature.icon
              return (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-gray-900/90 to-black/90 border border-gray-800 rounded-3xl overflow-hidden backdrop-blur-xl hover:border-purple-500/50 transition-all duration-500"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${getGradient(feature.accent)} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  <div className="relative p-8 flex gap-6">
                    <div className="flex-1">
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${getGradient(feature.accent)} border ${getBorderGlow(
                          feature.accent
                        )} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}
                      >
                        <Icon className={getIconColor(feature.accent)} />
                      </div>

                      <h3
                        className={`text-2xl font-bold text-white mb-3 group-hover:text-${feature.accent}-400 transition-colors`}
                      >
                        {feature.title}
                      </h3>

                      <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                    </div>

                    <div className="w-40 h-40 rounded-2xl overflow-hidden flex-shrink-0">
                      <img
                        src={feature.image || "/placeholder.svg"}
                        alt={feature.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Secondary Features */}
        <div className="grid md:grid-cols-3 gap-6">
          {secondaryFeatures.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`group relative bg-gradient-to-br from-gray-900/50 to-black/50 border ${getBorderGlow(
                  feature.accent
                )} rounded-2xl p-8 backdrop-blur-xl hover:shadow-2xl transition-all duration-500`}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${getGradient(
                    feature.accent
                  )} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
                />

                <div className="relative">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getGradient(
                      feature.accent
                    )} border ${getBorderGlow(feature.accent)} flex items-center justify-center mb-5 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}
                  >
                    <Icon className={getIconColor(feature.accent)} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>

                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Stats */}
        <div className="mt-20 relative">
          <div className="bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 border border-gray-800 rounded-3xl p-8 lg:p-12 backdrop-blur-xl">
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Activity className="h-6 w-6 text-cyan-400" />
                  <div className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    500+
                  </div>
                </div>
                <p className="text-gray-400 font-medium">Exercise Videos</p>
              </div>

              <div className="text-center border-x border-gray-800/50">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Users className="h-6 w-6 text-purple-400" />
                  <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    50K+
                  </div>
                </div>
                <p className="text-gray-400 font-medium">Active Athletes</p>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Trophy className="h-6 w-6 text-pink-400" />
                  <div className="text-5xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                    98%
                  </div>
                </div>
                <p className="text-gray-400 font-medium">Success Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
