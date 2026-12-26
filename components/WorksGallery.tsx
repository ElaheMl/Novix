"use client";

import { useRef, useState } from "react";
import type { Dictionary, Locale } from "@/content/types";
import { toLocaleDigits } from "@/lib/digits";
import { ArrowIcon } from "./Icon";

interface Props {
  works: Dictionary["works"];
  closeLabel: string;
  locale: Locale;
}

function ProjectCover({ monogram, palette, large }: { monogram: string; palette: string; large?: boolean }) {
  return (
    <div className={`project-cover palette-${palette} ${large ? "is-large" : ""}`} aria-hidden="true">
      <span className="project-cover-glow" />
      <span className="project-cover-ring" />
      <span className="project-cover-monogram">{monogram}</span>
    </div>
  );
}

export function WorksGallery({ works, closeLabel, locale }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const projects = works.projects;
  const project = projects[index];
  const total = projects.length;

  function open(i: number) {
    setIndex(i);
    dialogRef.current?.showModal();
  }

  function step(delta: number) {
    setIndex((current) => (current + delta + total) % total);
  }

  const counter = works.labels.counter
    .replace("{n}", toLocaleDigits(index + 1, locale))
    .replace("{total}", toLocaleDigits(total, locale));

  return (
    <>
      <ul className="works-grid">
        {projects.map((item, i) => (
          <li key={item.slug} className="reveal" style={{ "--delay": `${(i % 3) * 90}ms` } as React.CSSProperties}>
            <button type="button" className="work-card" onClick={() => open(i)} aria-haspopup="dialog">
              <ProjectCover monogram={item.monogram} palette={item.palette} />
              <span className="work-card-body">
                <span className="work-card-meta">
                  <span>{item.category}</span>
                  <span>{item.year}</span>
                </span>
                <span className="work-card-title">{item.title}</span>
                <span className="work-card-summary">{item.summary}</span>
                <span className="work-card-link">
                  {works.viewDetails}
                  <ArrowIcon />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title">
        <div className="project-dialog-inner">
          <div className="project-dialog-bar">
            <span className="project-dialog-counter">{counter}</span>
            <form method="dialog">
              <button type="submit" className="icon-button" aria-label={closeLabel}>
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </form>
          </div>

          <ProjectCover monogram={project.monogram} palette={project.palette} large />

          <div className="project-dialog-head">
            <p className="eyebrow">{project.category}</p>
            <h3 id="project-dialog-title" className="project-dialog-title">
              {project.title}
            </h3>
            <p className="project-dialog-client">
              {project.client} · {works.labels.year} {project.year}
            </p>
          </div>

          <div className="project-dialog-story">
            <div>
              <h4>{works.labels.challenge}</h4>
              <p>{project.challenge}</p>
            </div>
            <div>
              <h4>{works.labels.solution}</h4>
              <p>{project.solution}</p>
            </div>
            <div>
              <h4>{works.labels.result}</h4>
              <p>{project.result}</p>
            </div>
          </div>

          <div className="project-dialog-tags">
            <div>
              <h4>{works.labels.services}</h4>
              <ul className="tag-list">
                {project.services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>{works.labels.technologies}</h4>
              <ul className="tag-list">
                {project.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="project-dialog-nav">
            <button type="button" className="btn btn-ghost" onClick={() => step(-1)}>
              <ArrowIcon className="is-back" />
              {works.labels.previous}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => step(1)}>
              {works.labels.next}
              <ArrowIcon />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
