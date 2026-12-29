import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countWords,
  filterCommitteeByRole,
  filterScheduleByDayAndTrack,
  formatFeeAmount,
  generateReferenceId,
  isSafeHttpUrl,
  isValidEmail,
  isValidPhone,
  validateInquiry,
  validateRegistration,
  validateSubmission,
} from './validation';
import type {CommitteeMember, ScheduleSession} from './models';

test('isValidEmail accepts standard emails and rejects malformed values', () => {
  assert.equal(isValidEmail('vc@ptsnsuniversity.ac.in'), true);
  assert.equal(isValidEmail('researcher@ieee.org'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidEmail('a@b'), false);
  assert.equal(isValidEmail(''), false);
});

test('isValidPhone checks digit count bounds', () => {
  assert.equal(isValidPhone('07652-240917'), true);
  assert.equal(isValidPhone('+91 72238 28512'), true);
  assert.equal(isValidPhone('12345'), false);
  assert.equal(isValidPhone('abc-def'), false);
});

test('isSafeHttpUrl blocks dangerous schemes', () => {
  assert.equal(isSafeHttpUrl('https://ptsnsuniversity.ac.in'), true);
  assert.equal(isSafeHttpUrl('http://example.org/paper.pdf'), true);
  assert.equal(isSafeHttpUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpUrl('data:text/html,hi'), false);
  assert.equal(isSafeHttpUrl('not a url'), false);
});

test('countWords accurately counts whitespace-delimited words', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('   '), 0);
  assert.equal(countWords('Edge computing for rural healthcare systems'), 6);
});

test('validateSubmission rejects missing fields and unsafe URLs', () => {
  const bad = validateSubmission({
    title: 'Short',
    correspondingAuthor: '',
    email: 'nope',
    affiliation: '',
    track: '',
    abstract: 'too short',
    keywords: '',
    manuscriptUrl: 'javascript:void(0)',
    originalityConfirmed: false,
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors['title']);
  assert.ok(bad.errors['email']);
  assert.ok(bad.errors['abstract']);
  assert.ok(bad.errors['manuscriptUrl']);
  assert.ok(bad.errors['originalityConfirmed']);
});

test('validateSubmission accepts complete valid payload', () => {
  const abstract = new Array(28).fill('research').join(' ');
  const result = validateSubmission({
    title: 'Energy-Aware Routing in Rural Wireless Sensor Networks',
    correspondingAuthor: 'Dr. A. Sharma',
    email: 'sharma@example.edu',
    affiliation: 'Pandit Shambhu Nath Shukla University',
    track: 'Communication & Networks',
    abstract,
    keywords: 'wireless sensors, routing, energy efficiency',
    manuscriptUrl: 'https://example.edu/manuscript.pdf',
    originalityConfirmed: true,
  });
  assert.equal(result.valid, true);
  assert.equal(result.value?.track, 'Communication & Networks');
});

test('validateRegistration validates contact and category fields', () => {
  const bad = validateRegistration({fullName: 'A', email: 'bad', phone: '12'});
  assert.equal(bad.valid, false);
  assert.ok(bad.errors['fullName']);
  assert.ok(bad.errors['email']);
  assert.ok(bad.errors['phone']);

  const ok = validateRegistration({
    fullName: 'Priya Verma',
    email: 'priya@example.edu',
    phone: '9876543210',
    affiliation: 'PTSNSU Shahdol',
    category: 'Student / Scholar',
    attendanceMode: 'In-Person (Shahdol)',
    country: 'India',
  });
  assert.equal(ok.valid, true);
  assert.equal(ok.value?.attendanceMode, 'In-Person (Shahdol)');
});

test('validateInquiry checks all required fields', () => {
  assert.equal(validateInquiry({name: 'X', email: 'bad', subject: '', message: 'short'}).valid, false);
  const ok = validateInquiry({
    name: 'Rohan Patel',
    email: 'rohan@example.edu',
    subject: 'Accommodation near Nawalpur campus',
    message: 'Could you share verified guest house availability for presenters?',
  });
  assert.equal(ok.valid, true);
});

test('formatFeeAmount handles nulls and currency formatting', () => {
  assert.equal(formatFeeAmount(null, 'INR'), 'TBA');
  assert.equal(formatFeeAmount(5500, 'INR'), '₹5,500');
  assert.equal(formatFeeAmount(250, 'USD'), '$250');
});

test('filterScheduleByDayAndTrack filters sessions strictly', () => {
  const sessions: ScheduleSession[] = [
    {id: '1', day: 'Day 1', startTime: '10:00', endTime: '11:00', track: 'AI', title: 'S1', room: 'Auditorium'},
    {id: '2', day: 'Day 2', startTime: '14:00', endTime: '15:00', track: 'Power', title: 'S2', room: 'Hall B'},
  ];
  assert.equal(filterScheduleByDayAndTrack(sessions, 'Day 1', 'All').length, 1);
  assert.equal(filterScheduleByDayAndTrack(sessions, 'All', 'Power').length, 1);
  assert.equal(filterScheduleByDayAndTrack(sessions, 'Day 1', 'Power').length, 0);
});

test('filterCommitteeByRole matches exact role group', () => {
  const members: CommitteeMember[] = [
    {id: '1', name: 'A', role: 'Chair', group: 'General Chair', affiliation: 'Inst A'},
    {id: '2', name: 'B', role: 'Reviewer', group: 'TPC', affiliation: 'Inst B'},
  ];
  assert.equal(filterCommitteeByRole(members, 'All').length, 2);
  assert.equal(filterCommitteeByRole(members, 'TPC').length, 1);
  assert.equal(filterCommitteeByRole(members, 'Patron').length, 0);
});

test('generateReferenceId formats padded IDs deterministically', () => {
  assert.equal(generateReferenceId('PAP', 7, 2026), 'PTSNSU-PAP-2026-0007');
  assert.equal(generateReferenceId('REG', 42, 2026), 'PTSNSU-REG-2026-0042');
});
