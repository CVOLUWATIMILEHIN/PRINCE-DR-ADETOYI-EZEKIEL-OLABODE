import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { EXECUTIVE_IDENTITY } from '../data/profile';
import {
  CvDownloadButton,
  MonographHeader,
  Reveal,
} from '../components/EditorialPrimitives';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

type EnquiryType = 'board' | 'speaking' | 'partnership' | 'general';

const ENQUIRY_OPTIONS: { id: EnquiryType; label: string; description: string }[] = [
  {
    id: 'board',
    label: 'Board & Institutional Engagement',
    description: 'Corporate boards, governing councils, public-sector & advisory mandates',
  },
  {
    id: 'speaking',
    label: 'Speaking Engagement & Keynote',
    description: 'Executive forums, business schools, policy lectures & conferences',
  },
  {
    id: 'partnership',
    label: 'Strategic Partnership & Investment',
    description: 'Agribusiness investments, public-private partnerships & Value Ingredients trade',
  },
  {
    id: 'general',
    label: 'General Executive Correspondence',
    description: 'Official communications, press & institutional introductions',
  },
];

interface FormState {
  fullName: string;
  organization: string;
  roleTitle: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  message: string;
}

interface FormErrors {
  fullName?: string;
  organization?: string;
  email?: string;
  message?: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialTypeParam = searchParams.get('type') as EnquiryType | null;
  const validInitialType: EnquiryType =
    initialTypeParam && ['board', 'speaking', 'partnership', 'general'].includes(initialTypeParam)
      ? initialTypeParam
      : 'board';

  const [form, setForm] = useState<FormState>({
    fullName: '',
    organization: '',
    roleTitle: '',
    email: '',
    phone: '',
    enquiryType: validInitialType,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitted' | 'error'>('idle');
  const [submittedReference, setSubmittedReference] = useState<string>('');

  useDocumentMeta({
    title: 'Executive Contact & Enquiries',
    description:
      'Official executive office contact details and formal enquiry channel for Prince Dr. Adetoyi Ezekiel Olabode — Lagos, Nigeria.',
  });

  useEffect(() => {
    if (
      initialTypeParam &&
      ['board', 'speaking', 'partnership', 'general'].includes(initialTypeParam)
    ) {
      setForm((prev) => ({ ...prev, enquiryType: initialTypeParam }));
    }
  }, [initialTypeParam]);

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!data.organization.trim()) {
      next.organization = 'Please specify your organisation, ministry, or institution.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid professional email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 20) {
      next.message = 'Please provide a brief overview of your enquiry (at least 20 characters).';
    }
    return next;
  };

  const selectedOption =
    ENQUIRY_OPTIONS.find((o) => o.id === form.enquiryType) ?? ENQUIRY_OPTIONS[0];

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[${selectedOption.label}] ${form.fullName.trim()} — ${form.organization.trim()}`
    );
    const body = encodeURIComponent(
      [
        `Enquiry Category: ${selectedOption.label}`,
        `Full Name: ${form.fullName.trim()}`,
        `Organisation / Institution: ${form.organization.trim()}`,
        form.roleTitle.trim() ? `Title / Role: ${form.roleTitle.trim()}` : null,
        `Email: ${form.email.trim()}`,
        form.phone.trim() ? `Telephone: ${form.phone.trim()}` : null,
        '',
        'Message:',
        form.message.trim(),
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${EXECUTIVE_IDENTITY.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    const refId = `AEO-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`;
    setSubmittedReference(refId);
    setStatus('submitted');
  };

  const resetForm = () => {
    setForm({
      fullName: '',
      organization: '',
      roleTitle: '',
      email: '',
      phone: '',
      enquiryType: 'board',
      message: '',
    });
    setErrors({});
    setStatus('idle');
  };

  return (
    <div className="bg-[#F7F4EE]">
      <MonographHeader
        tone="midnight"
        kicker="EXECUTIVE OFFICE & CORRESPONDENCE"
        title="Formal Institutional Enquiries"
        lead="Direct executive channel for board appointments, public-sector advisory mandates, strategic agribusiness partnerships, and keynote invitations."
        meta="Lagos, Nigeria · bodeadetoyi@gmail.com · +234 803 322 5333"
      />

      <section className="bg-[#FCFBF8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
              {/* Executive Office Dossier */}
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#B59254]">
                  DIRECT CHANNELS
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#0D1B2A] sm:text-4xl">
                  Office of Prince Dr. Adetoyi Ezekiel Olabode
                </h2>
                <p className="mt-4 text-sm leading-[1.85] text-[#59636E]">
                  All correspondence regarding board governance, public advisory, institutional speaking, or trade partnerships is handled with strict executive discretion.
                </p>

                <dl className="mt-10 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12 text-sm">
                  <div className="py-5">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-[#B59254]">
                      LOCATION
                    </dt>
                    <dd className="mt-1 font-serif text-xl text-[#0D1B2A]">
                      {EXECUTIVE_IDENTITY.location}
                    </dd>
                  </div>
                  <div className="py-5">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-[#B59254]">
                      OFFICIAL EMAIL
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${EXECUTIVE_IDENTITY.email}`}
                        className="font-serif text-xl text-[#0D1B2A] transition-colors hover:text-[#B59254]"
                      >
                        {EXECUTIVE_IDENTITY.email}
                      </a>
                    </dd>
                  </div>
                  <div className="py-5">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-[#B59254]">
                      TELEPHONE
                    </dt>
                    <dd className="mt-1 tabular-nums">
                      <a
                        href={EXECUTIVE_IDENTITY.phoneHref}
                        className="font-serif text-xl text-[#0D1B2A] transition-colors hover:text-[#B59254]"
                      >
                        {EXECUTIVE_IDENTITY.phone}
                      </a>
                    </dd>
                  </div>
                  <div className="py-5">
                    <dt className="font-mono text-[10px] tracking-[0.14em] text-[#B59254]">
                      ENTERPRISE WEBSITE
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={EXECUTIVE_IDENTITY.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-serif text-xl text-[#0D1B2A] transition-colors hover:text-[#B59254]"
                      >
                        {EXECUTIVE_IDENTITY.website}
                      </a>
                    </dd>
                  </div>
                </dl>

                <div className="mt-10 border border-[#0D1B2A]/12 bg-[#F7F4EE] p-7">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                    EXECUTIVE CREDENTIALS
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#59636E]">
                    Download the official PDF Executive Curriculum Vitae for board nominations, institutional vetting, and event dossiers. References available on request.
                  </p>
                  <div className="mt-5">
                    <CvDownloadButton variant="midnight" size="md" />
                  </div>
                </div>
              </div>

              {/* Formal Enquiry Form */}
              <div className="lg:col-span-7 lg:pl-6">
                <div className="border border-[#0D1B2A]/12 bg-[#F7F4EE] p-7 sm:p-11">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                    FORMAL ENQUIRY FORM
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-[#0D1B2A]">
                    Initiate an Executive Enquiry
                  </h3>

                  {status === 'submitted' ? (
                    <div
                      role="status"
                      className="mt-8 border border-emerald-800/20 bg-[#FCFBF8] p-8"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-6 w-6 shrink-0 text-emerald-800"
                          aria-hidden="true"
                        />
                        <div>
                          <h4 className="font-serif text-2xl font-medium text-[#0D1B2A]">
                            Enquiry Prepared for Dispatch
                          </h4>
                          <p className="mt-1 font-mono text-xs text-[#B59254]">
                            Reference: {submittedReference} · {selectedOption.label}
                          </p>
                          <p className="mt-4 text-sm leading-[1.85] text-[#1F2730]">
                            Thank you, <strong>{form.fullName}</strong>. Your correspondence on behalf of{' '}
                            <strong>{form.organization}</strong> has been validated and formatted. Use the dispatch button below to transmit it directly to Prince Dr. Adetoyi’s executive inbox.
                          </p>
                          <div className="mt-7 flex flex-wrap items-center gap-5">
                            <a
                              href={buildMailtoHref()}
                              className="inline-flex items-center gap-2 bg-[#0D1B2A] px-6 py-3.5 text-xs font-medium tracking-[0.06em] text-[#F7F4EE] hover:bg-[#1E3A58]"
                            >
                              <Send className="h-3.5 w-3.5 text-[#D2B47C]" aria-hidden="true" />
                              <span>DISPATCH TO {EXECUTIVE_IDENTITY.email.toUpperCase()}</span>
                            </a>
                            <button
                              type="button"
                              onClick={resetForm}
                              className="text-xs font-medium text-[#59636E] underline underline-offset-4 hover:text-[#0D1B2A]"
                            >
                              Prepare Another Enquiry
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                      {status === 'error' && (
                        <div
                          role="alert"
                          className="flex items-start gap-3 border border-red-800/25 bg-red-50 px-4 py-3 text-sm text-red-950"
                        >
                          <AlertCircle
                            className="mt-0.5 h-4 w-4 shrink-0 text-red-800"
                            aria-hidden="true"
                          />
                          <span>
                            Please review the highlighted fields before submitting your enquiry.
                          </span>
                        </div>
                      )}

                      <fieldset>
                        <legend className="font-mono text-[11px] tracking-[0.14em] text-[#0D1B2A]">
                          NATURE OF ENGAGEMENT
                        </legend>
                        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {ENQUIRY_OPTIONS.map((option) => {
                            const selected = form.enquiryType === option.id;
                            return (
                              <button
                                key={option.id}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, enquiryType: option.id }))
                                }
                                aria-pressed={selected}
                                className={`border p-4 text-left transition-colors ${
                                  selected
                                    ? 'border-[#0D1B2A] bg-[#0D1B2A] text-[#F7F4EE]'
                                    : 'border-[#0D1B2A]/15 bg-[#FCFBF8] text-[#0D1B2A] hover:border-[#B59254]'
                                }`}
                              >
                                <p className="text-xs font-semibold">{option.label}</p>
                                <p
                                  className={`mt-1 text-[11px] leading-snug ${
                                    selected ? 'text-[#F7F4EE]/70' : 'text-[#59636E]'
                                  }`}
                                >
                                  {option.description}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </fieldset>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="fullName"
                            className="block text-xs font-semibold text-[#0D1B2A]"
                          >
                            Full Name <span className="text-[#B59254]">*</span>
                          </label>
                          <input
                            id="fullName"
                            name="fullName"
                            type="text"
                            required
                            value={form.fullName}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, fullName: e.target.value }));
                              if (errors.fullName)
                                setErrors((prev) => ({ ...prev, fullName: undefined }));
                            }}
                            placeholder="e.g. Dr. Olusegun Adeyemi"
                            aria-invalid={Boolean(errors.fullName)}
                            className={`mt-1.5 w-full border bg-[#FCFBF8] px-4 py-3 text-sm text-[#0D1B2A] placeholder:text-[#59636E]/60 focus:border-[#0D1B2A] focus:outline-none ${
                              errors.fullName ? 'border-red-700' : 'border-[#0D1B2A]/20'
                            }`}
                          />
                          {errors.fullName && (
                            <p className="mt-1 text-xs text-red-800">{errors.fullName}</p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="organization"
                            className="block text-xs font-semibold text-[#0D1B2A]"
                          >
                            Organisation / Institution <span className="text-[#B59254]">*</span>
                          </label>
                          <input
                            id="organization"
                            name="organization"
                            type="text"
                            required
                            value={form.organization}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, organization: e.target.value }));
                              if (errors.organization)
                                setErrors((prev) => ({ ...prev, organization: undefined }));
                            }}
                            placeholder="Company, Ministry, or University"
                            aria-invalid={Boolean(errors.organization)}
                            className={`mt-1.5 w-full border bg-[#FCFBF8] px-4 py-3 text-sm text-[#0D1B2A] placeholder:text-[#59636E]/60 focus:border-[#0D1B2A] focus:outline-none ${
                              errors.organization ? 'border-red-700' : 'border-[#0D1B2A]/20'
                            }`}
                          />
                          {errors.organization && (
                            <p className="mt-1 text-xs text-red-800">{errors.organization}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="roleTitle"
                            className="block text-xs font-semibold text-[#0D1B2A]"
                          >
                            Role / Designation
                          </label>
                          <input
                            id="roleTitle"
                            name="roleTitle"
                            type="text"
                            value={form.roleTitle}
                            onChange={(e) =>
                              setForm((prev) => ({ ...prev, roleTitle: e.target.value }))
                            }
                            placeholder="e.g. Board Chair, Programme Director"
                            className="mt-1.5 w-full border border-[#0D1B2A]/20 bg-[#FCFBF8] px-4 py-3 text-sm text-[#0D1B2A] placeholder:text-[#59636E]/60 focus:border-[#0D1B2A] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email"
                            className="block text-xs font-semibold text-[#0D1B2A]"
                          >
                            Professional Email <span className="text-[#B59254]">*</span>
                          </label>
                          <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={(e) => {
                              setForm((prev) => ({ ...prev, email: e.target.value }));
                              if (errors.email)
                                setErrors((prev) => ({ ...prev, email: undefined }));
                            }}
                            placeholder="name@institution.org"
                            aria-invalid={Boolean(errors.email)}
                            className={`mt-1.5 w-full border bg-[#FCFBF8] px-4 py-3 text-sm text-[#0D1B2A] placeholder:text-[#59636E]/60 focus:border-[#0D1B2A] focus:outline-none ${
                              errors.email ? 'border-red-700' : 'border-[#0D1B2A]/20'
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs text-red-800">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold text-[#0D1B2A]"
                        >
                          Telephone (Optional)
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, phone: e.target.value }))
                          }
                          placeholder="+234 ..."
                          className="mt-1.5 w-full border border-[#0D1B2A]/20 bg-[#FCFBF8] px-4 py-3 text-sm text-[#0D1B2A] placeholder:text-[#59636E]/60 focus:border-[#0D1B2A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold text-[#0D1B2A]"
                        >
                          Enquiry Summary & Proposed Timeline{' '}
                          <span className="text-[#B59254]">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          required
                          value={form.message}
                          onChange={(e) => {
                            setForm((prev) => ({ ...prev, message: e.target.value }));
                            if (errors.message)
                              setErrors((prev) => ({ ...prev, message: undefined }));
                          }}
                          placeholder="Outline the scope of the board nomination, speaking invitation, or strategic partnership..."
                          aria-invalid={Boolean(errors.message)}
                          className={`mt-1.5 w-full border bg-[#FCFBF8] px-4 py-3 text-sm text-[#0D1B2A] placeholder:text-[#59636E]/60 focus:border-[#0D1B2A] focus:outline-none ${
                            errors.message ? 'border-red-700' : 'border-[#0D1B2A]/20'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1 text-xs text-red-800">{errors.message}</p>
                        )}
                      </div>

                      <div className="flex flex-col justify-between gap-4 border-t border-[#0D1B2A]/12 pt-6 sm:flex-row sm:items-center">
                        <p className="text-xs text-[#59636E]">
                          Strict confidentiality observed for all executive enquiries.
                        </p>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2.5 bg-[#0D1B2A] px-7 py-3.5 text-xs font-medium tracking-[0.08em] text-[#F7F4EE] transition-colors hover:bg-[#1E3A58] whitespace-nowrap shrink-0"
                        >
                          <Send className="h-3.5 w-3.5 text-[#D2B47C]" aria-hidden="true" />
                          <span>SUBMIT FORMAL ENQUIRY</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
