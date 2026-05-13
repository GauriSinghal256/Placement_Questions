import { ExperienceForm } from "../components/forms/ExperienceForm.jsx";

export function SubmitExperiencePage() {
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Submit Interview Experience</h1>
          <p>Students can add company, rounds, questions, result and preparation advice.</p>
        </div>
      </header>
      <ExperienceForm />
    </div>
  );
}
