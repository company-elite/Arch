import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "الشروط والأحكام | AL RIFAEE",
  description: "الشروط العامة لاستخدام موقع AL RIFAEE ومحتواه وروابطه الخارجية.",
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="الاستخدام والحقوق"
      title="الشروط والأحكام"
      description="يرجى قراءة هذه الشروط قبل استخدام الموقع أو الاستفادة من مواده المنشورة."
    >
      <p className="legal-updated">آخر تحديث: 25 كانون الأول 2026</p>

      <section className="legal-section" aria-labelledby="terms-use">
        <h2 id="terms-use">استخدام الموقع</h2>
        <p>يُتاح هذا الموقع للتعريف باستوديو AL RIFAEE وأعماله وخدماته وأخباره. باستخدامك للموقع، توافق على استخدامه لأغراض مشروعة وبما لا يضر بالموقع أو بحقوق الآخرين، والامتناع عن محاولة تعطيل خدماته أو إساءة استخدام محتواه.</p>
      </section>

      <section className="legal-section" aria-labelledby="terms-content">
        <h2 id="terms-content">المحتوى والملكية الفكرية</h2>
        <p>النصوص والعلامات والتصاميم والصور والأعمال المنشورة في الموقع محمية بحقوق أصحابها. لا يجوز نسخها أو إعادة نشرها أو استخدامها تجاريًا دون إذن مسبق من صاحب الحق، ما لم يُذكر خلاف ذلك. عرض مشروع أو صورة على الموقع لا يمنح إذنًا بإعادة استخدامها.</p>
      </section>

      <section className="legal-section" aria-labelledby="terms-accuracy">
        <h2 id="terms-accuracy">المعلومات وتوافر الموقع</h2>
        <p>تُعرض المعلومات لأغراض التعريف، وقد تتغير تفاصيل الخدمات أو الأعمال أو الأخبار بمرور الوقت. نبذل عناية معقولة في تحديث المحتوى، لكننا لا نضمن خلوه الدائم من الخطأ أو استمرار إتاحة الموقع دون انقطاع. يرجى التواصل معنا للتحقق من معلومة تخص مشروعًا أو خدمة.</p>
      </section>

      <section className="legal-section" aria-labelledby="terms-external">
        <h2 id="terms-external">روابط خارجية</h2>
        <p>قد يحتوي الموقع على روابط لمواقع أو خدمات خارجية لتسهيل التواصل أو الاطلاع على حسابات الاستوديو. لا يدير الاستوديو تلك المواقع ولا يتحمل مسؤولية محتواها أو سياساتها أو توفرها؛ ويكون استخدامك لها وفق شروط الجهات التابعة لها.</p>
      </section>

      <section className="legal-section" aria-labelledby="terms-changes">
        <h2 id="terms-changes">التعديلات والتواصل</h2>
        <p>قد نحدّث هذه الشروط عند الحاجة، ويُنشر النص المحدّث في هذه الصفحة. للاستفسارات المتعلقة بالموقع أو بهذه الشروط، راسلنا على <a href="mailto:archahmadrefaee@gmail.com">archahmadrefaee@gmail.com</a>.</p>
      </section>

      <section className="legal-section" aria-labelledby="terms-law">
        <h2 id="terms-law">القانون المرجعي</h2>
        <p>تُفسر هذه الشروط وفق القوانين والأنظمة النافذة في الجمهورية العربية السورية، مع مراعاة القواعد الإلزامية التي قد تنطبق بحسب الحالة. ولا تحل هذه الصياغة العامة محل استشارة قانونية محلية.</p>
      </section>
    </LegalPageLayout>
  );
}
