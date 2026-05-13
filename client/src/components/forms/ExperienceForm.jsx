import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { createExperience } from "../../api/experienceApi.js";

const emptyRound = { name: "", description: "" };
const emptyQuestion = { text: "", category: "Technical", round: "" };

const initialForm = {
  student: {
    name: "",
    email: "",
    rollNumber: "",
    branch: "",
    graduationYear: new Date().getFullYear()
  },
  companyName: "",
  role: "",
  result: "Not disclosed",
  interviewDate: "",
  difficulty: "Medium",
  rounds: [{ ...emptyRound }],
  questions: [{ ...emptyQuestion }],
  advice: ""
};

export function ExperienceForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const updateStudent = (field, value) => {
    setForm((current) => ({
      ...current,
      student: { ...current.student, [field]: value }
    }));
  };

  const updateListItem = (listName, index, field, value) => {
    setForm((current) => ({
      ...current,
      [listName]: current[listName].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addListItem = (listName, item) => {
    setForm((current) => ({ ...current, [listName]: [...current[listName], item] }));
  };

  const removeListItem = (listName, index) => {
    setForm((current) => ({
      ...current,
      [listName]: current[listName].filter((_item, itemIndex) => itemIndex !== index)
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const payload = {
        ...form,
        rounds: form.rounds.filter((round) => round.name.trim() && round.description.trim()),
        questions: form.questions.filter((question) => question.text.trim())
      };

      await createExperience(payload);
      setForm(initialForm);
      setStatus({ type: "success", message: "Experience submitted and questions counted successfully." });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.response?.data?.message || "Unable to submit experience."
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="experience-form" onSubmit={handleSubmit}>
      <section className="form-section">
        <h2>Student Details</h2>
        <div className="form-grid">
          <label>
            Name
            <input value={form.student.name} onChange={(event) => updateStudent("name", event.target.value)} required />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.student.email}
              onChange={(event) => updateStudent("email", event.target.value)}
              required
            />
          </label>
          <label>
            Roll Number
            <input
              value={form.student.rollNumber}
              onChange={(event) => updateStudent("rollNumber", event.target.value)}
              required
            />
          </label>
          <label>
            Branch
            <input value={form.student.branch} onChange={(event) => updateStudent("branch", event.target.value)} required />
          </label>
          <label>
            Graduation Year
            <input
              type="number"
              value={form.student.graduationYear}
              onChange={(event) => updateStudent("graduationYear", Number(event.target.value))}
              required
            />
          </label>
        </div>
      </section>

      <section className="form-section">
        <h2>Company Details</h2>
        <div className="form-grid">
          <label>
            Company
            <input value={form.companyName} onChange={(event) => updateField("companyName", event.target.value)} required />
          </label>
          <label>
            Role
            <input value={form.role} onChange={(event) => updateField("role", event.target.value)} required />
          </label>
          <label>
            Result
            <select value={form.result} onChange={(event) => updateField("result", event.target.value)}>
              <option>Selected</option>
              <option>Rejected</option>
              <option>Waiting</option>
              <option>Not disclosed</option>
            </select>
          </label>
          <label>
            Interview Date
            <input type="date" value={form.interviewDate} onChange={(event) => updateField("interviewDate", event.target.value)} />
          </label>
          <label>
            Difficulty
            <select value={form.difficulty} onChange={(event) => updateField("difficulty", event.target.value)}>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
          </label>
        </div>
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2>Interview Rounds</h2>
          <button type="button" className="icon-button" onClick={() => addListItem("rounds", { ...emptyRound })}>
            <Plus size={18} />
          </button>
        </div>
        {form.rounds.map((round, index) => (
          <div className="dynamic-row" key={`round-${index}`}>
            <input
              placeholder="Round name"
              value={round.name}
              onChange={(event) => updateListItem("rounds", index, "name", event.target.value)}
              required
            />
            <textarea
              placeholder="What happened in this round?"
              value={round.description}
              onChange={(event) => updateListItem("rounds", index, "description", event.target.value)}
              required
            />
            {form.rounds.length > 1 && (
              <button type="button" className="icon-button danger" onClick={() => removeListItem("rounds", index)}>
                <Trash2 size={18} />
              </button>
            )}
          </div>
        ))}
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2>Questions Asked</h2>
          <button type="button" className="icon-button" onClick={() => addListItem("questions", { ...emptyQuestion })}>
            <Plus size={18} />
          </button>
        </div>
        {form.questions.map((question, index) => (
          <div className="question-row" key={`question-${index}`}>
            <input
              placeholder="Question"
              value={question.text}
              onChange={(event) => updateListItem("questions", index, "text", event.target.value)}
              required
            />
            <select value={question.category} onChange={(event) => updateListItem("questions", index, "category", event.target.value)}>
              <option>Technical</option>
              <option>Aptitude</option>
              <option>HR</option>
              <option>Coding</option>
              <option>Project</option>
              <option>Other</option>
            </select>
            <input
              placeholder="Round"
              value={question.round}
              onChange={(event) => updateListItem("questions", index, "round", event.target.value)}
            />
            {form.questions.length > 1 && (
              <button type="button" className="icon-button danger" onClick={() => removeListItem("questions", index)}>
                <Trash2 size={18} />
              </button>
            )}
          </div>
        ))}
      </section>

      <section className="form-section">
        <h2>Advice</h2>
        <textarea value={form.advice} onChange={(event) => updateField("advice", event.target.value)} />
      </section>

      {status.message && <div className={`form-status ${status.type}`}>{status.message}</div>}
      <button className="primary-button" type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Experience"}
      </button>
    </form>
  );
}
