"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles, Star } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-banner.jpg"
          alt="الأسطورة للدعاية والإعلان"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-l from-background via-background/90 to-background/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">منصة رقمية متكاملة</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-foreground">مرحباً بك في</span>
            <br />
            <span className="text-primary">الأسطورة</span>
            <br />
            <span className="text-foreground">للدعاية والإعلان</span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
            نقدم لك خدمات احترافية في التصميم والطباعة الرقمية وتجهيز العرسان بأعلى معايير الجودة والإبداع. 
            حيث تلتقي الفخامة بالحداثة.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12">
            <Button size="lg" className="text-lg px-8" asChild>
              <a href="#services">
                <span>اكتشف خدماتنا</span>
                <ArrowLeft className="w-5 h-5 mr-2" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8" asChild>
              <a href="https://wa.me/967781590392" target="_blank" rel="noopener noreferrer">
                اطلب الآن
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span className="text-3xl font-bold text-foreground">+500</span>
              </div>
              <p className="text-sm text-muted-foreground">عميل سعيد</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span className="text-3xl font-bold text-foreground">+1000</span>
              </div>
              <p className="text-sm text-muted-foreground">تصميم منجز</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-4 h-4 text-primary fill-primary" />
                <span className="text-3xl font-bold text-foreground">+5</span>
              </div>
              <p className="text-sm text-muted-foreground">سنوات خبرة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  )
}
