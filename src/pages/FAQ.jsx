import CallToAction from "../components/CallToAction";
import Seo from "../components/Seo";
import { FAQ_ITEMS } from "../data";

export default function FAQ() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  };
  return (
    <>
      <Seo title="Questions and Answers" description="Answers about PGs and apartments, tenants, online payments, reminders, moving from Excel and document privacy." path="/faq" structuredData={structuredData} />
      <section className="band">
        <div className="wrap services-grid">
          <h1>Questions owners ask us</h1>
          <div className="faq">{FAQ_ITEMS.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </div>
      </section>
      <CallToAction title="Have a different question?">Ask it on the demo call and see the answer in the product.</CallToAction>
    </>
  );
}
