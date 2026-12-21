import { Plus } from "lucide-react";
import Link from "@/components/Link";
import "./why-buzzly.css";

const questions = [
  {
    industry: "Food",
    question: "How are Food Stories and brand shows built?",
    idea: "We feature restaurant founders, kitchens, and openings on Food Stories by Aravind and Doctor’s Plate, and run ongoing video and social channels for food brands.",
  },
  {
    industry: "Health",
    question: "How does Buzzly work with doctors and hospitals?",
    idea: "Through The Doctor Next Door, 60-Second Doctor, Myth or Fact, and dedicated podcasts, specialists answer patient questions directly on camera.",
  },
  {
    industry: "Properties",
    question: "What does Buzzly Homes cover for real estate?",
    idea: "Site Visit walkthroughs, Locality Report Card breakdowns on schools, water, traffic, and pricing, and Document Doctor episodes on RERA and title checks.",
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
