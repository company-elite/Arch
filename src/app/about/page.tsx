import { AnimatedNavFramer } from "@/components/ui/navigation-menu";
import MayovaFooter from "@/components/MayovaFooter";

export default function AboutPage() {
  return <main>
    <AnimatedNavFramer />
    <header className="mayova-page-header"><p>الاستوديو</p><h1>نبذة عن AL RIFAEE</h1></header>
    <section className="mayova-about-story">
      <div><p>قصتنا</p><h2>كل مساحة تحمل قصة تنتظر أن تُروى.</h2></div>
      <p>يؤمن AL RIFAEE بأن العمارة تبدأ بفهم الإنسان والمكان والغرض. نعمل عبر العمارة والتصميم الداخلي والواجهات والتخطيط والمنتجات، ونبني حلولًا متوازنة بين الجمال والوظيفة والأثر الدائم.</p>
    </section>
    <section className="mayova-team" id="team">
      <p>الفريق المؤسس</p>
      <div className="mayova-team-grid">
        <div className="mayova-team-portrait"><span>AR</span></div>
        <div className="mayova-team-bio"><h2>Ahmed M. Rifaee</h2><h3>المؤسس · مهندس معماري ومصمم</h3><p>رصيد مهني يتمحور حول العمارة، التخطيط الداخلي، التفاصيل المادية وتجربة المكان.</p></div>
      </div>
    </section>
    <section className="mayova-philosophy"><p>الفلسفة</p><h2>كل مساحة تحكي حكاية؛ دورنا هو تشكيل المشهد الذي يجري فيه.</h2><p>نعمل بالفضول والرعاية والاهتمام، ونفهم الغاية والموضع قبل تصميم المساحة لتكون ذات معنى وشخصية وجودة دائمة.</p></section>
    <MayovaFooter />
  </main>;
}
