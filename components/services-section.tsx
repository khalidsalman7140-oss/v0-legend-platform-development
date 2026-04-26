"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Printer, Palette, Heart, Stamp, ArrowLeft } from "lucide-react"

const services = [
  {
    id: "printing",
    icon: Printer,
    title: "المطبعة الرقمية",
    description: "طباعة احترافية بأعلى جودة تشمل البنرات، الفلكس، اللاصق، والأختام الليزرية بمقاسات متنوعة.",
    image: "/images/printing-service.jpg",
    features: ["بنرات إعلانية", "طباعة فلكس", "لاصق عالي الجودة", "أختام ليزر"],
  },
  {
    id: "branding",
    icon: Palette,
    title: "الهوية البصرية",
    description: "تصميم هويات بصرية متكاملة تشمل الشعارات، البروشورات، والمواد التسويقية الإبداعية.",
    image: "/images/branding-service.jpg",
    features: ["تصميم شعارات", "بروشورات", "كروت أعمال", "مواد تسويقية"],
  },
  {
    id: "wedding",
    icon: Heart,
    title: "تجهيز العرسان VIP",
    description: "خدمات VIP لتجهيز العرسان تشمل البدلات الفاخرة، كروت الدعوة الذهبية، وحجز الزفات.",
    image: "/images/wedding-service.jpg",
    features: ["بدلات عرسان", "كروت دعوة", "حجز زفات", "إكسسوارات فاخرة"],
  },
  {
    id: "stamps",
    icon: Stamp,
    title: "أختام ليزر",
    description: "أختام احترافية بتقنية الليزر للشركات والمؤسسات بتصاميم مخصصة وجودة استثنائية.",
    image: "/images/stamps-service.jpg",
    features: ["أختام رسمية", "نقش ليزر", "تصاميم مخصصة", "جودة عالية"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
            خدماتنا المميزة
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            ماذا نقدم لك؟
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نقدم مجموعة متكاملة من الخدمات الإبداعية التي تلبي جميع احتياجاتك في عالم الدعاية والإعلان
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <Card 
              key={service.id} 
              id={service.id}
              className="group overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute bottom-4 right-4 left-4 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">{service.title}</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <Button className="w-full group/btn" asChild>
                  <a href="https://wa.me/967781590392" target="_blank" rel="noopener noreferrer">
                    <span>اطلب الخدمة الآن</span>
                    <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover/btn:-translate-x-1" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
