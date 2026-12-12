'use client';

import { useEffect, useRef, useState } from 'react';

import {
  CATEGORY_DETAILS,
  type ConsentPreferences,
  type CookieCategory,
} from '@/lib/cookie-consent';

const ACCENT = '#c5a059';

interface CookiePreferencesModalProps {
  open: boolean;
  initial: ConsentPreferences;
  onSave: (preferences: ConsentPreferences) => void;
  onRejectOptional: () => void;
  onAcceptAll: () => void;
  onClose: () => void;
}

const Toggle = ({
  checked,
  disabled,
  label,
  onChange,
}: {
  checked: boolean;
  disabled?: boolean;
  label: string;
  onChange: (next: boolean) => void;
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    disabled={disabled}
    onClick={() => !disabled && onChange(!checked)}
    style={checked ? { backgroundColor: ACCENT } : undefined}
    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
      checked ? '' : 'bg-gray-300'
    } ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
  >
    <span
      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition ${
        checked ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

const CookiePreferencesModal: React.FC<CookiePreferencesModalProps> = ({
  open,
  initial,
  onSave,
  onRejectOptional,
  onAcceptAll,
  onClose,
}) => {
  const [draft, setDraft] = useState<ConsentPreferences>(initial);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Reopening the panel must show what is actually stored, not what was left
  // half-toggled the last time it was dismissed without saving.
  useEffect(() => {
    if (open) setDraft(initial);
  }, [open, initial]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);

    const previouslyFocused = document.activeElement as HTMLElement | null;

    dialogRef.current?.focus();

    // The page behind must not scroll while a modal dialog is open.
    const { overflow } = document.body.style;

    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const toggle = (id: CookieCategory, value: boolean) =>
    setDraft(current => ({ ...current, [id]: value, necessary: true }));

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cookie-preferences-title"
        tabIndex={-1}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl focus:outline-none sm:p-8"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2
            id="cookie-preferences-title"
            className="text-xl font-bold text-gray-900"
          >
            Preferințe cookie-uri
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Închide preferințele pentru cookie-uri"
            className="shrink-0 rounded-lg p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <p className="mb-6 text-sm leading-relaxed text-gray-600">
          Aici poți alege ce categorii de cookie-uri accepți. Doar cele strict
          necesare sunt active implicit, pentru că fără ele site-ul nu
          funcționează. Îți poți schimba alegerea oricând din subsolul paginii.
        </p>

        <div className="space-y-4">
          {CATEGORY_DETAILS.map(category => (
            <div
              key={category.id}
              className="rounded-xl border border-gray-200 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {category.title}
                    {category.required && (
                      <span className="ml-2 rounded-md bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                        Întotdeauna active
                      </span>
                    )}
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-gray-600">
                    {category.description}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    <span className="font-medium">Cookie-uri: </span>
                    {category.cookies}
                  </p>
                </div>

                <Toggle
                  checked={category.required || draft[category.id]}
                  disabled={category.required}
                  label={category.title}
                  onChange={next => toggle(category.id, next)}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Refuse sits first and carries the same visual weight as accept:
            a refusal that is harder to reach than an acceptance is itself
            the compliance problem this panel exists to fix. */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onRejectOptional}
            className="rounded-xl border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Refuză opționale
          </button>

          <button
            type="button"
            onClick={() => onSave({ ...draft, necessary: true })}
            className="rounded-xl border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Salvează selecția
          </button>

          <button
            type="button"
            onClick={onAcceptAll}
            style={{ backgroundColor: ACCENT }}
            className="rounded-xl px-5 py-2.5 font-semibold text-white transition hover:brightness-110"
          >
            Acceptă toate
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookiePreferencesModal;
