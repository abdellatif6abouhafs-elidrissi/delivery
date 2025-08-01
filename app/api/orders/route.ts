import { type NextRequest, NextResponse } from "next/server"

// Simulate order submission
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Simulate validation
    if (!body.name || !body.phone || !body.address || !body.medicineName) {
      return NextResponse.json({ error: "جميع الحقول مطلوبة" }, { status: 400 })
    }

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Simulate order creation
    const order = {
      id: Math.random().toString(36).substr(2, 9),
      ...body,
      status: "pending",
      createdAt: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 45 * 60 * 1000).toISOString(), // 45 minutes from now
    }

    return NextResponse.json({
      success: true,
      message: "تم إرسال طلبكم بنجاح",
      order,
    })
  } catch (error) {
    return NextResponse.json({ error: "حدث خطأ في معالجة الطلب" }, { status: 500 })
  }
}

// Get orders (for future admin panel)
export async function GET() {
  // This would typically fetch from a database
  const sampleOrders = [
    {
      id: "1",
      name: "أحمد محمد",
      phone: "0612345678",
      address: "الحي المحمدي، الدار البيضاء",
      medicineName: "باراسيتامول",
      status: "delivered",
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    },
    {
      id: "2",
      name: "فاطمة الزهراء",
      phone: "0687654321",
      address: "عين الشق، الدار البيضاء",
      medicineName: "أموكسيسيلين",
      status: "in_progress",
      createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    },
  ]

  return NextResponse.json({ orders: sampleOrders })
}
