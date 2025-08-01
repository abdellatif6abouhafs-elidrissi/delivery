"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"
import { Shield, Clock, HeadphonesIcon, Truck, FileText, CheckCircle, Phone, Mail, MapPin, Star } from "lucide-react"
import { useState } from "react"

export default function HomePage() {
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    message: "",
  })

  // Handle contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    alert("تم إرسال رسالتكم بنجاح! سنتواصل معكم قريباً.")
    setContactForm({ name: "", phone: "", message: "" })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-l from-primary/10 to-secondary/10 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-in-right">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                توصيل الأدوية
                <span className="text-primary block">السريع والآمن</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                نوفر لكم خدمة توصيل الأدوية في الدار البيضاء بسرعة وأمان. اطلبوا أدويتكم الآن واستلموها في أقل من ساعة.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg px-8">
                  <Link href="/order">اطلب دواءك الآن</Link>
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                  <a href="#how-it-works">كيف يعمل النظام</a>
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">خدمة متواصلة</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">30 دقيقة</div>
                  <div className="text-sm text-muted-foreground">متوسط التوصيل</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">آمن ومضمون</div>
                </div>
              </div>
            </div>
            <div className="animate-slide-in-left">
              <div className="relative">
                <img
                  src="/placeholder.svg?height=500&width=600"
                  alt="خدمة توصيل الأدوية"
                  className="rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-6 w-6" />
                    <span className="font-semibold">متوفر الآن</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">عن خدمتنا</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              نحن نقدم خدمة توصيل الأدوية الأكثر موثوقية في الدار البيضاء، مع التركيز على السرعة والأمان وخدمة العملاء
              المتميزة.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">لماذا نحن الخيار الأفضل؟</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">أمان مضمون</h4>
                    <p className="text-sm text-muted-foreground">
                      نحافظ على سلامة الأدوية من خلال التبريد المناسب والتعبئة الآمنة
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">توصيل سريع</h4>
                    <p className="text-sm text-muted-foreground">
                      نصل إليكم في أقل من ساعة في معظم مناطق الدار البيضاء
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-lg">
                    <HeadphonesIcon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">دعم متواصل</h4>
                    <p className="text-sm text-muted-foreground">فريق خدمة العملاء متاح 24/7 لمساعدتكم في أي وقت</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img src="/placeholder.svg?height=400&width=500" alt="فريق العمل" className="rounded-xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">كيف يعمل النظام</h2>
            <p className="text-lg text-muted-foreground">ثلاث خطوات بسيطة للحصول على دوائكم</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center mx-auto text-sm font-bold">
                  1
                </div>
                <h3 className="text-xl font-bold">اطلب الدواء</h3>
                <p className="text-muted-foreground">املأ النموذج بمعلوماتك وارفع صورة الوصفة الطبية</p>
              </CardContent>
            </Card>

            {/* Step 2 */}
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="h-8 w-8 text-secondary" />
                </div>
                <div className="bg-secondary text-secondary-foreground w-8 h-8 rounded-full flex items-center justify-center mx-auto text-sm font-bold">
                  2
                </div>
                <h3 className="text-xl font-bold">تأكيد الطلب</h3>
                <p className="text-muted-foreground">نراجع طلبكم ونتأكد من توفر الدواء ونتواصل معكم للتأكيد</p>
              </CardContent>
            </Card>

            {/* Step 3 */}
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                  <Truck className="h-8 w-8 text-primary" />
                </div>
                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center mx-auto text-sm font-bold">
                  3
                </div>
                <h3 className="text-xl font-bold">استلام الدواء</h3>
                <p className="text-muted-foreground">نوصل لكم الدواء في الموعد المحدد مع ضمان الجودة والأمان</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">لماذا تختارنا</h2>
            <p className="text-lg text-muted-foreground">مميزات تجعلنا الخيار الأول لتوصيل الأدوية</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">سرعة في التوصيل</h3>
                <p className="text-muted-foreground">نضمن وصول الدواء إليكم في أقل من ساعة في معظم المناطق</p>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">أمان وجودة</h3>
                <p className="text-muted-foreground">نحافظ على سلامة الأدوية ونضمن وصولها بأفضل حالة</p>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                  <HeadphonesIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold">دعم متميز</h3>
                <p className="text-muted-foreground">فريق خدمة العملاء متاح دائماً لمساعدتكم والإجابة على استفساراتكم</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">آراء عملائنا</h2>
            <p className="text-lg text-muted-foreground">ما يقوله عملاؤنا عن خدمتنا</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6">
              <CardContent className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground">
                  "خدمة ممتازة وسريعة، وصل الدواء في الوقت المحدد وبحالة ممتازة. أنصح بهذه الخدمة بشدة."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">أ</span>
                  </div>
                  <div>
                    <div className="font-semibold">أحمد المغربي</div>
                    <div className="text-sm text-muted-foreground">عين الشق</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground">
                  "فريق محترف ومتعاون، ساعدوني في الحصول على الدواء في وقت متأخر من الليل. شكراً لكم."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">ف</span>
                  </div>
                  <div>
                    <div className="font-semibold">فاطمة الزهراء</div>
                    <div className="text-sm text-muted-foreground">المعاريف</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-muted-foreground">
                  "أسعار معقولة وخدمة سريعة. أستخدم هذه الخدمة بانتظام ولم أواجه أي مشاكل."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold">م</span>
                  </div>
                  <div>
                    <div className="font-semibold">محمد الإدريسي</div>
                    <div className="text-sm text-muted-foreground">الحي المحمدي</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">تواصل معنا</h2>
            <p className="text-lg text-muted-foreground">نحن هنا لمساعدتكم في أي وقت</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">معلومات التواصل</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">الهاتف</div>
                      <div className="text-muted-foreground">+212 5XX-XXXXXX</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">البريد الإلكتروني</div>
                      <div className="text-muted-foreground">info@medicine-delivery.ma</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">العنوان</div>
                      <div className="text-muted-foreground">الدار البيضاء - عمالة أنفا</div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">ساعات العمل</h4>
                <p className="text-muted-foreground">24 ساعة / 7 أيام في الأسبوع</p>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="p-6">
              <CardContent>
                <h3 className="text-xl font-bold mb-6">أرسل لنا رسالة</h3>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      الاسم الكامل
                    </label>
                    <Input
                      id="name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="أدخل اسمك الكامل"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      رقم الهاتف
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      placeholder="أدخل رقم هاتفك"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      الرسالة
                    </label>
                    <Textarea
                      id="message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="اكتب رسالتك هنا..."
                      rows={4}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    إرسال الرسالة
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
