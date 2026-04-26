"use client"

import Link from "next/link"
import { Phone, MessageCircle, MapPin, Mail } from "lucide-react"

const quickLinks = [
  { href: "#home", label: "الرئيسية" },
  { href: "#printing", label: "المطبعة الرقمية" },
  { href: "#branding", label: "الهوية البصرية" },
  { href: "#wedding", label: "تجهيز العرسان" },
  { href: "#contact", label: "تواصل معنا" },
]

const services = [
  "طباعة بنرات",
  "طباعة فلكس",
  "لاصق عالي الجودة",
  "أختام ليزر",
  "تصميم شعارات",
  "كروت دعوة",
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">أ</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-primary">الأسطورة</h3>
                <p className="text-xs text-muted-foreground">للدعاية والإعلان</p>
              </div>
            </Link>
            <p className="text-muted-foreground leading-relaxed mb-6">
              منصة الأسطورة الرقمية للدعاية والإعلان وتجهيز العرسان. نقدم لك خدمات احترافية بأعلى معايير الجودة والإبداع.
            </p>
            <p className="text-sm text-muted-foreground">
              المالك: <span className="text-foreground">أ/ عبدالحكيم العميسي</span>
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-foreground mb-6">روابط سريعة</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold text-foreground mb-6">خدماتنا</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service} className="text-muted-foreground">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-foreground mb-6">تواصل معنا</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+967783701365"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span dir="ltr">+967 783 701 365</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/967781590392"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-primary" />
                  <span dir="ltr">+967 781 590 392</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>اليمن - إب - شارع الثلاثين</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-right">
            <p className="text-muted-foreground text-sm">
              جميع الحقوق محفوظة © 2026 لـ{" "}
              <span className="text-primary font-medium">المهندس خالد سلمان</span>
            </p>
            <p className="text-muted-foreground text-sm">
              توصيل لكافة المحافظات
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
