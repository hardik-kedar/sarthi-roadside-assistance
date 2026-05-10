import { ISSUE_TYPES } from '@sarthi/shared';

export function UserHomePage() {
  return (
    <section className="page">
      <h1>Sarthi</h1>
      <button type="button">Need Help Now</button>
      <ul>
        {ISSUE_TYPES.map((issue) => (
          <li key={issue.value}>{issue.label}</li>
        ))}
      </ul>
    </section>
  );
}
