import {
  CommitteeMember,
  InquiryPayload,
  RegistrationPayload,
  ScheduleSession,
  SubmissionPayload,
  ValidationResult,
} from './models';

export function normalizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().replace(/\s+/g, ' ').slice(0, maxLength);
}

export function normalizeMultilineText(value: unknown, maxLength = 4000): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim().slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 254) {
    return false;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[^0-9]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function isSafeHttpUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function countWords(text: string): number {
  const cleaned = text.trim();
  if (!cleaned) {
    return 0;
  }
  return cleaned.split(/\s+/).length;
}

export function validateSubmission(input: unknown): ValidationResult<SubmissionPayload> {
  const errors: Record<string, string> = {};
  if (!input || typeof input !== 'object') {
    return {valid: false, errors: {form: 'Submission payload must be a valid JSON object.'}};
  }
  const raw = input as Record<string, unknown>;
  const title = normalizeText(raw['title'], 240);
  const correspondingAuthor = normalizeText(raw['correspondingAuthor'], 120);
  const email = normalizeText(raw['email'], 254);
  const affiliation = normalizeText(raw['affiliation'], 200);
  const track = normalizeText(raw['track'], 160);
  const coAuthors = normalizeText(raw['coAuthors'], 400);
  const abstract = normalizeMultilineText(raw['abstract'], 4000);
  const keywords = normalizeText(raw['keywords'], 240);
  const manuscriptUrl = normalizeText(raw['manuscriptUrl'], 500);
  const originalityConfirmed = raw['originalityConfirmed'] === true;

  if (title.length < 10) {
    errors['title'] = 'Enter the full manuscript title (at least 10 characters).';
  }
  if (correspondingAuthor.length < 2) {
    errors['correspondingAuthor'] = 'Enter the corresponding author name.';
  }
  if (!isValidEmail(email)) {
    errors['email'] = 'Enter a valid institutional or personal email address.';
  }
  if (affiliation.length < 2) {
    errors['affiliation'] = 'Enter your university, institute, or organization.';
  }
  if (track.length < 2) {
    errors['track'] = 'Select or specify a conference track.';
  }
  if (countWords(abstract) < 25) {
    errors['abstract'] = 'Provide a manuscript abstract of at least 25 words.';
  }
  if (keywords.length < 3) {
    errors['keywords'] = 'Enter at least 1 keyword separated by commas.';
  }
  if (manuscriptUrl && !isSafeHttpUrl(manuscriptUrl)) {
    errors['manuscriptUrl'] = 'Manuscript URL must start with https:// or http://.';
  }
  if (!originalityConfirmed) {
    errors['originalityConfirmed'] =
      'Confirm that the manuscript is original and complies with IEEE publication ethics.';
  }

  if (Object.keys(errors).length > 0) {
    return {valid: false, errors};
  }

  return {
    valid: true,
    errors: {},
    value: {
      title,
      correspondingAuthor,
      email,
      affiliation,
      track,
      coAuthors: coAuthors || undefined,
      abstract,
      keywords,
      manuscriptUrl: manuscriptUrl || undefined,
      originalityConfirmed,
    },
  };
}

export function validateRegistration(input: unknown): ValidationResult<RegistrationPayload> {
  const errors: Record<string, string> = {};
  if (!input || typeof input !== 'object') {
    return {valid: false, errors: {form: 'Registration payload must be a valid JSON object.'}};
  }
  const raw = input as Record<string, unknown>;
  const fullName = normalizeText(raw['fullName'], 120);
  const email = normalizeText(raw['email'], 254);
  const phone = normalizeText(raw['phone'], 30);
  const affiliation = normalizeText(raw['affiliation'], 200);
  const category = normalizeText(raw['category'], 120);
  const paperId = normalizeText(raw['paperId'], 64);
  const country = normalizeText(raw['country'], 100);
  const attendanceModeRaw = normalizeText(raw['attendanceMode'], 60);
  const attendanceMode =
    attendanceModeRaw === 'Online Presentation' ? 'Online Presentation' : 'In-Person (Shahdol)';

  if (fullName.length < 2) {
    errors['fullName'] = 'Enter your full name as it should appear on the certificate.';
  }
  if (!isValidEmail(email)) {
    errors['email'] = 'Enter a valid email address.';
  }
  if (!isValidPhone(phone)) {
    errors['phone'] = 'Enter a valid contact phone number.';
  }
  if (affiliation.length < 2) {
    errors['affiliation'] = 'Enter your institution or organization.';
  }
  if (category.length < 2) {
    errors['category'] = 'Select a registration category.';
  }
  if (country.length < 2) {
    errors['country'] = 'Enter your country.';
  }

  if (Object.keys(errors).length > 0) {
    return {valid: false, errors};
  }

  return {
    valid: true,
    errors: {},
    value: {
      fullName,
      email,
      phone,
      affiliation,
      category,
      paperId: paperId || undefined,
      attendanceMode,
      country,
    },
  };
}

export function validateInquiry(input: unknown): ValidationResult<InquiryPayload> {
  const errors: Record<string, string> = {};
  if (!input || typeof input !== 'object') {
    return {valid: false, errors: {form: 'Inquiry payload must be a valid JSON object.'}};
  }
  const raw = input as Record<string, unknown>;
  const name = normalizeText(raw['name'], 120);
  const email = normalizeText(raw['email'], 254);
  const subject = normalizeText(raw['subject'], 160);
  const message = normalizeMultilineText(raw['message'], 2500);

  if (name.length < 2) {
    errors['name'] = 'Enter your full name.';
  }
  if (!isValidEmail(email)) {
    errors['email'] = 'Enter a valid email address.';
  }
  if (subject.length < 3) {
    errors['subject'] = 'Enter an inquiry subject.';
  }
  if (message.length < 10) {
    errors['message'] = 'Enter a message of at least 10 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return {valid: false, errors};
  }

  return {
    valid: true,
    errors: {},
    value: {name, email, subject, message},
  };
}

export function formatFeeAmount(amount: number | null, currency: 'INR' | 'USD'): string {
  if (amount === null || !Number.isFinite(amount)) {
    return 'TBA';
  }
  if (currency === 'INR') {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function filterScheduleByDayAndTrack(
  sessions: ScheduleSession[],
  day: string,
  track: string,
): ScheduleSession[] {
  return sessions.filter((session) => {
    const matchDay = !day || day === 'All' || session.day === day;
    const matchTrack = !track || track === 'All' || session.track === track;
    return matchDay && matchTrack;
  });
}

export function filterCommitteeByRole(
  members: CommitteeMember[],
  group: string,
): CommitteeMember[] {
  if (!group || group === 'All') {
    return members;
  }
  return members.filter((member) => member.group === group);
}

export function generateReferenceId(prefix: 'PAP' | 'REG' | 'INQ', sequence: number, year: number): string {
  const padded = String(Math.max(1, sequence)).padStart(4, '0');
  return `PTSNSU-${prefix}-${year}-${padded}`;
}
