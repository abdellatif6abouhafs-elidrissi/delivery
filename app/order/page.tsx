"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Upload, MapPin, Phone, User, FileText, Clock, Shield } from "lucide-react"

export default function OrderPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    medicineName: "",
    notes: "",
    prescription: null as File | null,
  })

  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Form validation function
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.name.trim()) {
      newErrors.name = "الاسم مطلوب"
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "الاسم يجب أن يكون أكثر من حرفين"
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "رقم الهاتف مطلوب"
    } else if (!/^(\+212|0)[5-7]\d{8}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "رقم الهاتف غير صحيح (مثال: 0612345678)"
    }

    if (!formData.address.trim()) {
      newErrors.address = "العنوان مطلوب"
    } else if (formData.address.trim().length < 10) {
      newErrors.address = "يرجى إدخال عنوان مفصل"
    }

    if (!formData.medicineName.trim()) {
      newErrors.medicineName = "اسم الدواء مطلوب"
    }

    if (!formData.prescription) {
      newErrors.prescription = "صورة الوصفة الطبية مطلوبة"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
      if (!allowedTypes.includes(file.type)) {
        setErrors({ ...errors, prescription: "يرجى رفع صورة بصيغة JPG أو PNG" })
        return
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors({ ...errors, prescription: "حجم الصورة يجب أن يكون أقل من 5 ميجابايت" })
        return
      }

      setFormData({ ...formData, prescription: file })
      setErrors({ ...errors, prescription: "" })
    }
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Here you would typically send the data to your backend
      alert("تم إرسال طلبكم بنجاح! سنتواصل معكم خلال 15 دقيقة لتأكيد الطلب.")

      // Reset form
      setFormData({
        name: "",
        phone: "",
        address: "",
        medicineName: "",
        notes: "",
        prescription: null,
      })

      // Reset file input
      const fileInput = document.getElementById("prescription") as HTMLInputElement
      if (fileInput) fileInput.value = ""
    } catch (error) {
      alert("حدث خطأ في إرسال الطلب. يرجى المحاولة مرة أخرى.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">طلب دواء</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            املأ النموذج أدناه وسنقوم بتوصيل الدواء إليكم في أسرع وقت ممكن
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  معلومات الطلب
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b border-border pb-2">المعلومات الشخصية</h3>

                    <div>
                      <Label htmlFor="name" className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        الاسم الكامل *
                      </Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="أدخل اسمك الكامل"
                        className={errors.name ? "border-destructive" : ""}
                      />
                      {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                    </div>

                    <div>
                      <Label htmlFor="phone" className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        رقم الهاتف *
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0612345678"
                        className={errors.phone ? "border-destructive" : ""}
                      />
                      {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <Label htmlFor="address" className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        العنوان الكامل *
                      </Label>
                      <Textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="أدخل عنوانك الكامل مع تفاصيل الوصول (الحي، الشارع، رقم المنزل، الطابق...)"
                        rows={3}
                        className={errors.address ? "border-destructive" : ""}
                      />
                      {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
                    </div>
                  </div>

                  {/* Medicine Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b border-border pb-2">معلومات الدواء</h3>

                    <div>
                      <Label htmlFor="medicineName">اسم الدواء *</Label>
                      <Input
                        id="medicineName"
                        value={formData.medicineName}
                        onChange={(e) => setFormData({ ...formData, medicineName: e.target.value })}
                        placeholder="أدخل اسم الدواء المطلوب"
                        className={errors.medicineName ? "border-destructive" : ""}
                      />
                      {errors.medicineName && <p className="text-sm text-destructive mt-1">{errors.medicineName}</p>}
                    </div>

                    <div>
                      <Label htmlFor="prescription" className="flex items-center gap-2">
                        <Upload className="h-4 w-4" />
                        صورة الوصفة الطبية *
                      </Label>
                      <div className="mt-2">
                        <input
                          id="prescription"
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => document.getElementById("prescription")?.click()}
                          className="w-full justify-center gap-2"
                        >
                          <Upload className="h-4 w-4" />
                          {formData.prescription ? formData.prescription.name : "اختر صورة الوصفة"}
                        </Button>
                      </div>
                      {errors.prescription && <p className="text-sm text-destructive mt-1">{errors.prescription}</p>}
                      <p className="text-xs text-muted-foreground mt-1">
                        الصيغ المدعومة: JPG, PNG (حد أقصى 5 ميجابايت)
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="notes">ملاحظات إضافية</Label>
                      <Textarea
                        id="notes"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="أي ملاحظات أو تعليمات خاصة (اختياري)"
                        rows={3}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" className="w-full text-lg py-6" disabled={isSubmitting}>
                    {isSubmitting ? "جاري الإرسال..." : "إرسال الطلب"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary & Info */}
          <div className="space-y-6">
            {/* Process Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  كيف تتم العملية
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">إرسال الطلب</h4>
                    <p className="text-xs text-muted-foreground">املأ النموذج وارفع صورة الوصفة</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-secondary text-secondary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">مراجعة الطلب</h4>
                    <p className="text-xs text-muted-foreground">نراجع الطلب ونتواصل معكم خلال 15 دقيقة</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">التوصيل</h4>
                    <p className="text-xs text-muted-foreground">نوصل الدواء إليكم خلال 30-60 دقيقة</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Security Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  الأمان والخصوصية
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>معلوماتكم محمية بالكامل</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>توصيل آمن ومضمون</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>فريق مدرب ومؤهل</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>دفع عند الاستلام</span>
                </div>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardHeader>
                <CardTitle>تحتاج مساعدة؟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">تواصل معنا في أي وقت</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-primary" />
                    <span>+212 5XX-XXXXXX</span>
                  </div>
                  <div className="text-xs text-muted-foreground">متاح 24/7</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
