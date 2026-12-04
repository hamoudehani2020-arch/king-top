export default async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ success: false, message: "طريقة غير مسموحة" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const { password } = await req.json();
    const secretPassword = process.env.admin_password;

    if (!secretPassword) {
      return new Response(
        JSON.stringify({ success: false, message: "المتغير admin_password غير مضبوط في Netlify" }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    if (password === secretPassword) {
      return new Response(
        JSON.stringify({ success: true, message: "تم التحقق بنجاح، أهلاً بك في لوحة التحكم 👑" }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    } else {
      return new Response(
        JSON.stringify({ success: false, message: "كلمة السر غير صحيحة!" }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      );
    }
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, message: "خطأ في الطلب" }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }
};
