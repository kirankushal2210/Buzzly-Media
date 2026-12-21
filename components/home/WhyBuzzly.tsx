import { Plus } from "lucide-react";
import Link from "@/components/Link";
import "./why-buzzly.css";

const questions = [
  {
    industry: "Food",
    question: "What should I order on my first visit?",
    idea: "Your chef picks a dish for a first-time guest. Viewers tell us what they like in the comments, and the chef picks the next dish for one of them.",
  },
  {
    industry: "Health",
    question: "What happens at my first appointment?",
    idea: "Your doctor walks viewers through a first visit in an empty clinic. Each follow-up reel answers a question patients often ask before they arrive.",
  },
  {
    industry: "Properties",
    question: "How loud is this street at rush hour?",
    idea: "An agent films from the same balcony at breakfast and again at rush hour. Buyers hear the difference and suggest where to film next.",
  },
];

export function WhyBuzzly() {
  return (
    <section id="why" className="why-buzzly" aria-labelledby="why-title">
      <div>
        <h2 id="why-title">Why Buzzly<span>?</span></h2>
        <p>People have questions long before they call you. We turn those questions into shows you host on your own channels.</p>
        <p>We film, edit and publish each episode. When viewers come back for the next one, they come back to you.</p>
        <Link href="/about">More about Buzzly</Link>
      </div>
      <div className="why-questions">
        {questions.map(({industry, question, idea}, index) => (
          <details key={industry} open={index === 0}>
            <summary>
              <span>{industry}</span>
              <strong>{question}</strong>
              <Plus aria-hidden="true" />
            </summary>
            <p>{idea}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
