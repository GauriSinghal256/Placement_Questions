export function QuestionTable({ questions }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Category</th>
            <th>Count</th>
            <th>Rounds</th>
          </tr>
        </thead>
        <tbody>
          {questions.map((question) => (
            <tr key={question._id}>
              <td>{question.text}</td>
              <td>{question.category}</td>
              <td>{question.count}</td>
              <td>{question.askedInRounds?.join(", ") || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
