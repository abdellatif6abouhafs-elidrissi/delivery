"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown, ChevronUp, HelpCircle, Clock, Shield, Truck, Phone } from "lucide-react"

export default function FAQsPage() {
  const [openItems, setOpenItems] = useState<number[]>([])

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]))
  }

  const faqCategories = [
    {
      title: "أسئلة عامة",
      icon: HelpCircle,
      questions: [
        {
          question: "ما هي خدمة توصيل الأدوية؟",
          answer:
            "خدمة توصيل الأدوية هي منصة تربط بين المرضى والصيدليات في الدار البيضاء لتوصيل الأدوية بسرعة وأمان إلى منازلهم. نحن نعمل مع شبكة من الصيدليات المعتمدة لضمان توفير الأدوية الأصلية والمضمونة.",
        },
        {
          question: "في أي مناطق تتوفر الخدمة؟",
          answer:
            "نحن نغطي معظم مناطق الدار البيضاء بما في ذلك: الحي المحمدي، عين الشق، المعاريف، سيدي البرنوصي، مولاي رشيد، الفداء، وسط المدينة، والمناطق المجاورة. نعمل على توسيع نطاق التغطية باستمرار.",
        },
        {
          question: "هل الخدمة متاحة 24 ساعة؟",
          answer:
            "نعم، خدمتنا متاحة 24 ساعة في اليوم و7 أيام في الأسبوع. لدينا صيدليات شريكة تعمل في نوبات مختلفة لضمان توفر الخدمة في جميع الأوقات، خاصة للحالات الطارئة.",
        },
        {
          question: "كيف يمكنني التأكد من جودة الأدوية؟",
          answer:
            "نحن نتعامل فقط مع الصيدليات المرخصة والمعتمدة من وزارة الصحة المغربية. جميع الأدوية أصلية ومحفوظة في ظروف مناسبة. كما نوفر فاتورة رسمية مع كل طلب.",
        },
      ],
    },
    {
      title: "الطلب والتوصيل",
      icon: Truck,
      questions: [
        {
          question: "كيف يمكنني طلب دواء؟",
          answer:
            "يمكنكم طلب الدواء من خلال ملء نموذج الطلب على موقعنا، أو الاتصال بنا مباشرة. تحتاجون إلى تقديم معلوماتكم الشخصية، العنوان، اسم الدواء، وصورة من الوصفة الطبية.",
        },
        {
          question: "كم يستغرق التوصيل؟",
          answer:
            "متوسط وقت التوصيل هو 30-60 دقيقة حسب موقعكم وتوفر الدواء. في الحالات الطارئة، نسعى للتوصيل في أقل من 30 دقيقة. سنتواصل معكم لتأكيد الوقت المتوقع للوصول.",
        },
        {
          question: "ما هي تكلفة التوصيل؟",
          answer:
            "رسوم التوصيل تبدأ من 15 درهم داخل المدينة وقد تختلف حسب المسافة والوقت. التوصيل مجاني للطلبات التي تزيد عن 200 درهم. سيتم إعلامكم بالتكلفة الإجمالية قبل تأكيد الطلب.",
        },
        {
          question: "هل يمكنني تتبع طلبي؟",
          answer:
            "نعم، بعد تأكيد الطلب سنرسل لكم رسالة نصية تحتوي على رقم الطلب ومعلومات التتبع. يمكنكم أيضاً الاتصال بنا في أي وقت للاستفسار عن حالة طلبكم.",
        },
      ],
    },
    {
      title: "الدفع والأمان",
      icon: Shield,
      questions: [
        {
          question: "ما هي طرق الدفع المتاحة؟",
          answer:
            "نقبل الدفع نقداً عند الاستلام، وهي الطريقة الأكثر شيوعاً. كما نقبل الدفع بالبطاقة البنكية عند التوصيل. نعمل على إضافة المزيد من طرق الدفع الإلكترونية قريباً.",
        },
        {
          question: "هل معلوماتي الشخصية آمنة؟",
          answer:
            "نعم، نحن نلتزم بأعلى معايير الأمان والخصوصية. جميع المعلومات الشخصية والطبية محمية ومشفرة. لا نشارك معلوماتكم مع أي طرف ثالث دون موافقتكم الصريحة.",
        },
        {
          question: "ماذا لو لم يكن الدواء متوفراً؟",
          answer:
            "إذا لم يكن الدواء متوفراً في الصيدلية الأولى، سنبحث في شبكتنا من الصيدليات الشريكة. إذا لم نجده، سنقترح عليكم بدائل مناسبة بعد استشارة الصيدلي، أو نساعدكم في طلبه خصيصاً.",
        },
        {
          question: "هل يمكنني إرجاع الدواء؟",
          answer:
            "لأسباب صحية وقانونية، لا يمكن إرجاع الأدوية بعد التوصيل. لكن إذا كان هناك خطأ في الطلب من جانبنا، سنقوم بتصحيحه فوراً ومجاناً. يرجى التحقق من الطلب عند الاستلام.",
        },
      ],
    },
    {
      title: "خدمة العملاء",
      icon: Phone,
      questions: [
        {
          question: "كيف يمكنني التواصل معكم؟",
          answer:
            "يمكنكم التواصل معنا عبر الهاتف على الرقم +212 5XX-XXXXXX، أو عبر البريد الإلكتروني info@medicine-delivery.ma، أو من خلال نموذج التواصل على الموقع. فريق خدمة العملاء متاح 24/7.",
        },
        {
          question: "ماذا لو واجهت مشكلة في الطلب؟",
          answer:
            "في حالة وجود أي مشكلة، يرجى التواصل معنا فوراً. لدينا فريق متخصص لحل المشاكل بسرعة. نحن نضمن رضاكم التام ونعمل على حل أي مشكلة في أقل وقت ممكن.",
        },
        {
          question: "هل تقدمون استشارات دوائية؟",
          answer:
            "نعم، لدينا صيادلة مؤهلون يمكنهم تقديم استشارات أساسية حول الأدوية واستخداماتها. لكن للاستشارات الطبية المتخصصة، ننصح بمراجعة الطبيب المختص.",
        },
        {
          question: "كيف يمكنني تقييم الخدمة؟",
          answer:
            "نحن نقدر آراءكم وتقييماتكم. يمكنكم تقييم الخدمة من خلال الرسالة النصية التي نرسلها بعد التوصيل، أو عبر موقعنا الإلكتروني، أو بالاتصال بخدمة العملاء مباشرة.",
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">الأسئلة الشائعة</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            إجابات على أكثر الأسئلة شيوعاً حول خدمة توصيل الأدوية
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center p-6 bg-primary/5">
            <CardContent>
              <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary mb-1">30 دقيقة</div>
              <div className="text-sm text-muted-foreground">متوسط التوصيل</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6 bg-secondary/5">
            <CardContent>
              <Shield className="h-8 w-8 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold text-secondary mb-1">100%</div>
              <div className="text-sm text-muted-foreground">آمن ومضمون</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6 bg-primary/5">
            <CardContent>
              <Truck className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary mb-1">24/7</div>
              <div className="text-sm text-muted-foreground">خدمة متواصلة</div>
            </CardContent>
          </Card>
          <Card className="text-center p-6 bg-secondary/5">
            <CardContent>
              <Phone className="h-8 w-8 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold text-secondary mb-1">دعم فوري</div>
              <div className="text-sm text-muted-foreground">استجابة سريعة</div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Categories */}
        <div className="space-y-8">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <category.icon className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold">{category.title}</h2>
              </div>

              <div className="space-y-4">
                {category.questions.map((faq, faqIndex) => {
                  const itemIndex = categoryIndex * 100 + faqIndex
                  const isOpen = openItems.includes(itemIndex)

                  return (
                    <Card key={faqIndex} className="overflow-hidden">
                      <button
                        onClick={() => toggleItem(itemIndex)}
                        className="w-full p-6 text-right hover:bg-muted/50 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-semibold">{faq.question}</h3>
                          {isOpen ? (
                            <ChevronUp className="h-5 w-5 text-primary flex-shrink-0 mr-4" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-primary flex-shrink-0 mr-4" />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <CardContent className="pt-0 pb-6 px-6">
                          <div className="border-t border-border pt-4">
                            <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                          </div>
                        </CardContent>
                      )}
                    </Card>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <Card className="mt-12 bg-gradient-to-l from-primary/5 to-secondary/5">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">لم تجد إجابة لسؤالك؟</h3>
            <p className="text-muted-foreground mb-6">فريق خدمة العملاء متاح دائماً لمساعدتكم</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span>+212 5XX-XXXXXX</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span>متاح 24/7</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
