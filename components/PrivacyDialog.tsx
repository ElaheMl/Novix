import type { Dictionary } from "@/content/types";

export function PrivacyDialog({ dict }: { dict: Dictionary }) {
  const { privacy, a11y } = dict;
  return (
    <dialog id="privacy-dialog" className="text-dialog" aria-labelledby="privacy-title">
      <div className="text-dialog-inner">
        <div className="project-dialog-bar">
          <h2 id="privacy-title" className="text-dialog-title">
            {privacy.title}
          </h2>
          <form method="dialog">
            <button type="submit" className="icon-button" aria-label={a11y.close}>
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </form>
        </div>
        {privacy.sections.map((section) => (
          <section key={section.heading} className="text-dialog-section">
            <h3>{section.heading}</h3>
            <p>{section.body}</p>
          </section>
        ))}
        <p className="text-dialog-updated">{privacy.updated}</p>
      </div>
    </dialog>
  );
}
