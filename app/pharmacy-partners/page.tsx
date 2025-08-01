"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MapPin, Phone, Clock, Star, Plus, Building, User, FileText } from "lucide-react"

export default function PharmacyPartnersPage() {
  const [showJoinForm, setShowJoinForm] = useState(false)
  const [joinForm, setJoinForm] = useState({
    pharmacyName: "",
    ownerName: "",
    phone: "",
    email: "",
    address: "",
    license: "",
    description: "",
  })

  // Sample pharmacy data
  const pharmacies = [
    {
      id: 1,
      name: "صيدلية النور",
      address: "شارع الحسن الثاني، الدار البيضاء",
      phone: "+212 522-123456",
      hours: "08:00 - 22:00",
      rating: 4.8,
      specialties: ["أدوية عامة", "مستحضرات تجميل", "أدوية الأطفال"],
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 2,
      name: "صيدلية الشفاء",
      address: "حي المعاريف، الدار البيضاء",
      phone: "+212 522-789012",
      hours: "09:00 - 21:00",
      rating: 4.6,
      specialties: ["أدوية مزمنة", "أجهزة طبية", "فيتامينات"],
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 3,
      name: "صيدلية الأمل",
      address: "عين الشق، الدار البيضاء",
      phone: "+212 522-345678",
      hours: "24 ساعة",
      rating: 4.9,
      specialties: ["طوارئ", "أدوية عامة", "مستلزمات طبية"],
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 4,
      name: "صيدلية الصحة",
      address: "الحي المحمدي، الدار البيضاء",
      phone: "+212 522-901234",
      hours: "08:30 - 20:30",
      rating: 4.7,
      specialties: ["أدوية القلب", "السكري", "ضغط الدم"],
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 5,
      name: "صيدلية الرحمة",
      address: "سيدي البرنوصي، الدار البيضاء",
      phone: "+212 522-567890",
      hours: "09:00 - 22:00",
      rating: 4.5,
      specialties: ["أدوية نسائية", "أطفال", "مكملات غذائية"],
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: 6,
      name: "صيدلية البركة",
      address: "مولاي رشيد، الدار البيضاء",
      phone: "+212 522-111222",
      hours: "07:00 - 23:00",
      rating: 4.4,
      specialties: ["أعشاب طبية", "أدوية طبيعية", "علاج تقليدي"],
      image: "/placeholder.svg?height=200&width=300",
    },
  ]

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("تم إرسال طلبكم بنجاح! سنتواصل معكم خلال 48 ساعة لمراجعة الطلب.")
    setJoinForm({
      pharmacyName: "",
      ownerName: "",
      phone: "",
      email: "",
      address: "",
      license: "",
      description: "",
    })
    setShowJoinForm(false)
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">الصيدليات الشريكة</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            شبكة من الصيدليات المعتمدة في الدار البيضاء لضمان توفير أفضل الأدوية وأسرع خدمة
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center p-6">
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-2">{pharmacies.length}+</div>
              <div className="text-sm text-muted-foreground">صيدلية شريكة</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6">
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">خدمة متواصلة</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6">
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">نسبة التوفر</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6">
            <CardContent>
              <div className="text-3xl font-bold text-primary mb-2">4.7</div>
              <div className="text-sm text-muted-foreground">تقييم العملاء</div>
            </CardContent>
          </Card>
        </div>

        {/* Join as Pharmacy Button */}
        <div className="text-center mb-12">
          <Button onClick={() => setShowJoinForm(!showJoinForm)} size="lg" className="gap-2">
            <Plus className="h-5 w-5" />
            انضم كصيدلية شريكة
          </Button>
        </div>

        {/* Join Form */}
        {showJoinForm && (
          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5 text-primary" />
                طلب الانضمام كصيدلية شريكة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleJoinSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">اسم الصيدلية *</label>
                  <Input
                    value={joinForm.pharmacyName}
                    onChange={(e) => setJoinForm({ ...joinForm, pharmacyName: e.target.value })}
                    placeholder="أدخل اسم الصيدلية"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">اسم المالك *</label>
                  <Input
                    value={joinForm.ownerName}
                    onChange={(e) => setJoinForm({ ...joinForm, ownerName: e.target.value })}
                    placeholder="أدخل اسم المالك"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">رقم الهاتف *</label>
                  <Input
                    type="tel"
                    value={joinForm.phone}
                    onChange={(e) => setJoinForm({ ...joinForm, phone: e.target.value })}
                    placeholder="0612345678"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">البريد الإلكتروني *</label>
                  <Input
                    type="email"
                    value={joinForm.email}
                    onChange={(e) => setJoinForm({ ...joinForm, email: e.target.value })}
                    placeholder="pharmacy@example.com"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">العنوان الكامل *</label>
                  <Input
                    value={joinForm.address}
                    onChange={(e) => setJoinForm({ ...joinForm, address: e.target.value })}
                    placeholder="أدخل العنوان الكامل للصيدلية"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">رقم الترخيص *</label>
                  <Input
                    value={joinForm.license}
                    onChange={(e) => setJoinForm({ ...joinForm, license: e.target.value })}
                    placeholder="رقم ترخيص الصيدلية"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">التخصصات</label>
                  <Input
                    value={joinForm.description}
                    onChange={(e) => setJoinForm({ ...joinForm, description: e.target.value })}
                    placeholder="أدوية عامة، مستحضرات تجميل..."
                  />
                </div>
                <div className="md:col-span-2 flex gap-4">
                  <Button type="submit" className="flex-1">
                    إرسال الطلب
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowJoinForm(false)} className="flex-1">
                    إلغاء
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Pharmacies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pharmacies.map((pharmacy) => (
            <Card key={pharmacy.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative">
                <img
                  src={pharmacy.image || "/placeholder.svg"}
                  alt={pharmacy.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold">{pharmacy.rating}</span>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3">{pharmacy.name}</h3>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{pharmacy.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4" />
                    <span>{pharmacy.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{pharmacy.hours}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold mb-2">التخصصات:</h4>
                  <div className="flex flex-wrap gap-1">
                    {pharmacy.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-transparent" variant="outline">
                  عرض التفاصيل
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <section className="mt-20 py-16 bg-muted/30 rounded-2xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">مزايا الانضمام لشبكتنا</h2>
            <p className="text-lg text-muted-foreground">لماذا تختار الصيدليات الانضمام إلى شبكة توصيل الأدوية؟</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">زيادة المبيعات</h3>
              <p className="text-muted-foreground">وصول أكبر للعملاء وزيادة في حجم المبيعات اليومية</p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">عملاء جدد</h3>
              <p className="text-muted-foreground">الوصول إلى قاعدة عملاء أوسع في منطقتكم</p>
            </div>

            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">إدارة سهلة</h3>
              <p className="text-muted-foreground">نظام إدارة بسيط ومتابعة مستمرة للطلبات</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
