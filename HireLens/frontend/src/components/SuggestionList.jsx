import { explainSuggestion } from "../utils/helpers";

export default function SuggestionList({ suggestions = [] }) {
  if (!suggestions?.length) {
    return <p className="muted-text text-sm">No suggestions available yet.</p>;
  }

  return (
    <div className="suggestion-list">
      {suggestions.map((suggestion, index) => {
        const detail = explainSuggestion(suggestion);
        return (
          <article className="suggestion-card" key={`${detail.title}-${index}`}>
            <p className="suggestion-title">{index + 1}. {detail.title}</p>
            <p className="suggestion-why">{detail.why}</p>
            <ul>
              {detail.actions.map((action) => <li key={action}>{action}</li>)}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
