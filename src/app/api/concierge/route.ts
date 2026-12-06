import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message, lang } = await req.json();
    const q = (message || '').toLowerCase();

    let reply = '';

    // Detect Arabic or Turkish script/keywords automatically if user switches language mid-chat
    const isArabic = /[\u0600-\u06FF]/.test(message) || lang === 'ar';
    const isTurkish =
      /[ğüşöçıİĞÜŞÖÇ]/.test(message) ||
      q.includes('türkiye') ||
      q.includes('fiyat') ||
      lang === 'tr';

    if (q.includes('vat') || q.includes('tax') || q.includes('ضريب') || q.includes('kdv')) {
      if (isArabic) {
        reply =
          'لا تُطبّق ضريبة القيمة المضافة البريطانية (VAT) على الثريات المصدّرة خارج المملكة المتحدة أو القطع المصنفة كتحف أثرية. نقدم فواتير تصدير رسمية مفصّلة مع شحن مؤمّن بالكامل.';
      } else if (isTurkish) {
        reply =
          'Birleşik Krallık dışına (Türkiye dahil) ihraç edilen eserlerde ve antika sınıfındaki avizelerde İngiltere KDV’si (VAT) uygulanmaz. Tam sigortalı antika nakliyesi ve resmi ihracat faturası sağlıyoruz.';
      } else {
        reply =
          'UK VAT does not apply to pieces exported outside the United Kingdom or items classified as antique. We provide full export documentation and insured fine-art shipping worldwide.';
      }
    } else if (
      q.includes('ship') ||
      q.includes('install') ||
      q.includes('middle east') ||
      q.includes('dubai') ||
      q.includes('riyadh') ||
      q.includes('شحن') ||
      q.includes('تركيب') ||
      q.includes('الخليج') ||
      q.includes('gönderim') ||
      q.includes('montaj')
    ) {
      if (isArabic) {
        reply =
          'نعم، نقوم بالشحن المؤمّن والتركيب المتخصص عبر فريقنا في دول الخليج والشرق الأوسط وأوروبا وأمريكا الشمالية، خصوصاً للثريات الضخمة وثريات القصور لضمان تجميعها بدقة متناهية.';
      } else if (isTurkish) {
        reply =
          'Evet; Türkiye, Orta Doğu, Avrupa ve Kuzey Amerika’ya uzman antika lojistik partnerlerimizle tam sigortalı teslimat yapıyoruz. Büyük ölçekli avizelerde kendi ekibimizle yerinde montaj hizmeti de sunuyoruz.';
      } else {
        reply =
          'Yes — we ship worldwide using specialist insured fine-art carriers and personally travel across Europe, the Middle East, Turkey, and North America to install large or intricate chandeliers on-site.';
      }
    } else if (
      q.includes('restor') ||
      q.includes('clean') ||
      q.includes('repair') ||
      q.includes('ترميم') ||
      q.includes('تنظيف') ||
      q.includes('onarım') ||
      q.includes('temizlik')
    ) {
      if (isArabic) {
        reply =
          'نتولى ترميم الثريات الأثرية وتذهيب البرونز وتعويض قطع الكريستال الصخري النادرة وتحديث الكهرباء، إضافة لخدمة التنظيف المتخصص. يمكنك إرسال صورة الثرية عبر واتساب للحصول على تقييم مبدئي مباشر من ديمتري.';
      } else if (isTurkish) {
        reply =
          'Antika avize restorasyonu, eksik kaya kristali taşların tamamlanması, altın vermey kaplama ve yerinde uzman temizlik hizmeti sunuyoruz. Ön değerlendirme için avizenizin fotoğrafını WhatsApp hattımıza gönderebilirsiniz.';
      } else {
        reply =
          'Dimitri undertakes museum-grade antique chandelier restoration, rock crystal replacement, precious-metal gilding, rewiring, and specialist London cleaning. Simply send a photo via WhatsApp (+44 7713 285 936) for an initial assessment.';
      }
    } else {
      if (isArabic) {
        reply =
          'يسعدنا خدمتك في صالة ديمتري ستيفانوف (517 كينغز رود، تشيلسي، لندن). جميع ثرياتنا تُصنع أو تُرمم يدوياً حسب الطلب. هل ترغب في استلام ملف الأسعار والمقاسات أو التحدث مباشرة عبر واتساب؟';
      } else if (isTurkish) {
        reply =
          '517 King’s Road, Chelsea (Londra) galerimizde el yapımı kaya kristali avizeler ve özel ölçülü siparişler sunuyoruz. İlgilendiğiniz eserin fiyat ve ölçü dosyasını paylaşmamızı veya WhatsApp üzerinden bağlanmamızı ister misiniz?';
      } else {
        reply =
          'Our showroom at 517 King’s Road, Chelsea is open 7 days a week, stocking rare rock crystal chandeliers and accepting bespoke commissions. Share your ceiling height or preferred style, or click below to message the atelier directly on WhatsApp.';
      }
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: 'Please message our Chelsea showroom directly on WhatsApp at +44 7713 285 936.' },
      { status: 200 }
    );
  }
}
