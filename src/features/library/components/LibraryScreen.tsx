import React from 'react';
import { IconBook, IconFileText } from '../../../design-system/icons/Icons';
import type { LibraryBook } from '../types';

interface LibraryScreenProps {
  books: LibraryBook[];
}

export const LibraryScreen: React.FC<LibraryScreenProps> = ({ books }) => {
  return (
    <div className="screen">
      <header className="screen-intro">
        <span className="screen-intro__kicker">Curriculum Archive</span>
        <h1 className="screen-intro__title">Source Library</h1>
        <p className="screen-intro__sub">
          8 unique PDF volumes converted once into tiny offline JSON packs. Raw PDFs are never sent to users.
        </p>
      </header>

      <div className="kpi-grid">
        <div className="kpi-card">
          <span className="kpi-card__v mono">8</span>
          <span className="kpi-card__k">Books</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-card__v mono">48</span>
          <span className="kpi-card__k">L1 units</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-card__v mono">71+</span>
          <span className="kpi-card__k">Vocab sets</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-card__v mono">$0</span>
          <span className="kpi-card__k">Content CDN</span>
        </div>
      </div>

      <div className="book-stack">
        {books.map((book) => (
          <article key={book.id} className="app-card book-item">
            <div className="book-item__top">
              <span
                className="book-item__icon"
                style={{ background: book.accentSoft, color: book.accent }}
              >
                <IconBook size={17} />
              </span>
              <span
                className={`status-chip ${
                  book.status === 'mapped' ? 'status-chip--ready' : ''
                }`}
              >
                {book.stageLabel}
              </span>
            </div>

            <h2 className="book-item__title">{book.title}</h2>
            <p className="book-item__sub">{book.subtitle}</p>

            <div className="book-item__tags">
              {book.highlights.map((h) => (
                <span key={h} className="micro-pill">{h}</span>
              ))}
            </div>

            <div className="book-item__foot">
              <span className="book-item__file mono">
                <IconFileText size={13} />
                <span>{book.fileName}</span>
              </span>
              <span className="mono">{book.sizeLabel}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
