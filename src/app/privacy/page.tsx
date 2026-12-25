import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | AL RIFAEE",
  description: "تعرّف على معلومات الخصوصية ووسائل الاتصال المستخدمة في موقع AL RIFAEE.",
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="المعلومات والخصوصية"
      title="سياسة الخصوصية"
      description="نوضح هنا المعلومات التي يعرضها الموقع وكيفية استخدام تفضيل اللغة ووسائل التواصل المتاحة."
    >
      <p className="legal-updated">آخر تحديث: 25 كانون الأول 2026</p>

      <section className="legal-section" aria-labelledby="privacy-about">
        <h2 id="privacy-about">من نحن؟</h2>
        <p>موقع AL RIFAEE لاستوديو العمارة والفن، ويعود الاستوديو إلى أحمد بن مصطفى رفاعي، مهندس العمارة خريج جامعة دمشق. للاستفسار عن هذه السياسة أو عن معلومات الموقع، يمكنك مراسلتنا على <a href="mailto:archahmadrefaee@gmail.com">archahmadrefaee@gmail.com</a>.</p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-info">
        <h2 id="privacy-info">المعلومات التي تقدمها لنا</h2>
        <p>يعرض الموقع معلومات عن الاستوديو ومشاريعه وأخباره ووسائل التواصل معه. لا يتضمن الموقع نموذجًا داخليًا لإرسال الطلبات؛ إذا تواصلت معنا عبر البريد الإلكتروني أو بدأت محادثة واتساب، فستُعالج الرسائل والمعلومات التي تختار إرسالها عبر الخدمة التي استخدمتها، وذلك لمتابعة تواصلك والرد عليك.</p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-storage">
        <h2 id="privacy-storage">تفضيل اللغة والتخزين المحلي</h2>
        <p>عند تغيير لغة الموقع، يحفظ المتصفح التفضيل في التخزين المحلي تحت المفتاح <code>site-language</code> ليتمكن الموقع من تذكّر اختيارك عند الزيارة التالية. تستخدم واجهة الموقع هذه القيمة لتحديد اللغة واتجاه العرض فقط؛ ولا ترسلها إلى الاستوديو ولا تستخدمها للتعرّف عليك أو لقياس نشاطك. يمكنك إزالة بيانات التخزين المحلي من إعدادات المتصفح.</p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-third-parties">
        <h2 id="privacy-third-parties">الخدمات والروابط الخارجية</h2>
        <p>تفتح روابط البريد وواتساب وحسابات التواصل خدمات تابعة لجهات أخرى. عند الانتقال إليها أو مراسلتنا من خلالها، تخضع المعلومات التي تقدمها لسياسات تلك الجهات وشروطها، ولا يتحكم الاستوديو في ممارساتها. يرجى مراجعة سياسات الخصوصية الخاصة بالخدمة التي تختار استخدامها.</p>
      </section>

      <section className="legal-section" aria-labelledby="privacy-choice">
        <h2 id="privacy-choice">اختياراتك وتحديثات السياسة</h2>
        <p>يمكنك اختيار عدم استخدام روابط التواصل، أو مراسلتنا لطلب توضيح بشأن المعلومات التي أرسلتها إلينا. لا ترسل عبر قنوات التواصل معلومات لا ترغب في مشاركتها مع مزوّد الخدمة الذي تستخدمه. قد نحدّث هذه الصفحة عند تغيّر محتوى الموقع أو وسائله؛ وستظهر النسخة الأحدث هنا.</p>
      </section>
    </LegalPageLayout>
  );
}
