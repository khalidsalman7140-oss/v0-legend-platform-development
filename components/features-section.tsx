"use client"

import { Truck, Clock, Award, Headphones, Shield, Zap } from "lucide-react"

const features = [
  {
    icon: Clock,
    title: "سرعة التنفيذ",
    description: "ننجز طلباتك في أسرع وقت ممكن مع الحفاظ على أعلى معايير الجودة",
  },
  {
    icon: Award,
    title: "جودة استثنائية",
    description: "نستخدم أحدث التقنيات والمعدات لضمان نتائج تفوق التوقعات",
  },
  {
    icon: Truck,
    title: "توصيل لكل المحافظات",
    description: "خدمة توصيل سريعة وآمنة لجميع محافظات اليمن",
  },
  {
    icon: Headphones,
    title: "دعم متواصل",
    description: "فريق دعم متخصص جاهز لمساعدتك على مدار الساعة",
  },
  {
    icon: Shield,
    title: "ضمان الرضا",
    description: "نضمن رضاك التام عن جميع خدماتنا أو نعيد لك أموالك",
  },
  {
    icon: Zap,
    title: "أسعار تنافسية",
    description: "أفضل الأسعار في السوق مع عروض وخصومات مستمرة",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
            لماذا تختارنا؟
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            مميزات تجعلنا الخيار الأول
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            نفخر بتقديم خدمات استثنائية تجعل تجربتك معنا فريدة ومميزة
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
