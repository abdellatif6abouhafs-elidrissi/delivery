import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z" />
                  <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" fill="none" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-primary">توصيل الأدوية</h3>
                <p className="text-xs text-muted-foreground">الدار البيضاء</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              خدمة توصيل الأدوية السريعة والآمنة في الدار البيضاء، نحن نهتم بصحتكم ونوفر لكم الأدوية في أسرع وقت ممكن.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">روابط سريعة</h4>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                الرئيسية
              </Link>
              <Link href="/order" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                طلب دواء
              </Link>
              <Link
                href="/pharmacy-partners"
                className="block text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                الصيدليات الشريكة
              </Link>
              <Link href="/faqs" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                الأسئلة الشائعة
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold">معلومات التواصل</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+212 5XX-XXXXXX</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span>info@medicine-delivery.ma</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                <span>الدار البيضاء - عمالة أنفا</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="font-semibold">تابعونا</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
            <p className="text-xs text-muted-foreground">المالك: عبداللطيف ابوحفص الإدريسي</p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">© 2024 توصيل الأدوية - الدار البيضاء. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
