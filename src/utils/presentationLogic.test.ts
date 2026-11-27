import test from 'node:test';
import assert from 'node:assert/strict';
import { API_ENDPOINTS } from '../data/presentationData';
import {
  clampSlideIndex,
  computeTotpWindow,
  countCompletedCriteria,
  createInitialSimulatorState,
  enrollOtpAccount,
  filterApiEndpoints,
  formatTotpCode,
  getNextSlideIndex,
  getPrevSlideIndex,
  setOfflineSimulation,
  submitVaultPin,
  validatePin,
  verifyOtpSubmission,
} from './presentationLogic';

test('slide navigation clamps within bounds', () => {
  assert.equal(clampSlideIndex(-3, 9), 0);
  assert.equal(clampSlideIndex(15, 9), 8);
  assert.equal(getNextSlideIndex(8, 9), 8);
  assert.equal(getNextSlideIndex(0, 9), 1);
  assert.equal(getPrevSlideIndex(0, 9), 0);
  assert.equal(getPrevSlideIndex(4, 9), 3);
});

test('API endpoint filtering returns exact category subsets', () => {
  assert.equal(filterApiEndpoints(API_ENDPOINTS, 'todos').length, API_ENDPOINTS.length);
  const verification = filterApiEndpoints(API_ENDPOINTS, 'verificacion');
  assert.equal(verification.length, 2);
  assert.ok(verification.every((e) => e.category === 'verificacion'));
});

test('deterministic TOTP generator produces consistent 6-digit code per 30s window', () => {
  const t1 = computeTotpWindow(1700000010000, 'demo');
  const t2 = computeTotpWindow(1700000025000, 'demo');
  const tNext = computeTotpWindow(1700000045000, 'demo');

  assert.equal(t1.code.length, 6);
  assert.equal(t1.timeStep, t2.timeStep);
  assert.equal(t1.code, t2.code);
  assert.notEqual(t1.timeStep, tNext.timeStep);
  assert.equal(formatTotpCode('123456'), '123 456');
});

test('PIN validation enforces 6 to 12 numeric digits strictly', () => {
  assert.equal(validatePin('').valid, false);
  assert.equal(validatePin('12345').valid, false);
  assert.equal(validatePin('1234567890123').valid, false);
  assert.equal(validatePin('1234ab').valid, false);
  assert.equal(validatePin('482910').valid, true);
  assert.equal(validatePin('123456789012').valid, true);
});

test('complete 6-step MVP acceptance criteria state machine', () => {
  let state = createInitialSimulatorState();
  assert.equal(countCompletedCriteria(state), 0);

  // Step 1: Reject invalid PIN, then accept valid 6-digit PIN
  const badPin = submitVaultPin(state, '123');
  assert.equal(badPin.ok, false);
  assert.equal(badPin.state.vaultCreated, false);

  const goodPin = submitVaultPin(state, '482910');
  assert.equal(goodPin.ok, true);
  state = goodPin.state;
  assert.equal(state.vaultCreated, true);
  assert.equal(countCompletedCriteria(state), 1);

  // Step 2: Enroll with otpauth:// URI
  const badEnroll = enrollOtpAccount(state, 'http://invalid');
  assert.equal(badEnroll.ok, false);

  const goodEnroll = enrollOtpAccount(
    state,
    'otpauth://totp/sovereign-totp:direccion@org.local?secret=JBSWY3DPEHPK3PXP&algorithm=SHA256&digits=6&period=30'
  );
  assert.equal(goodEnroll.ok, true);
  state = goodEnroll.state;
  assert.equal(state.enrolled, true);
  assert.equal(countCompletedCriteria(state), 2);

  // Step 3: Verify valid 6-digit TOTP -> HTTP 200 + JWT
  state = verifyOtpSubmission(state, '654321', '654321', 9001);
  assert.equal(state.lastStatusCode, 200);
  assert.equal(state.verifiedOnce, true);
  assert.ok(state.issuedJwtPreview);
  assert.equal(countCompletedCriteria(state), 3);

  // Step 4: Anti-Replay in same 30s window -> HTTP 401
  state = verifyOtpSubmission(state, '654321', '654321', 9001);
  assert.equal(state.lastStatusCode, 401);
  assert.equal(state.antiReplayVerified, true);
  assert.equal(countCompletedCriteria(state), 4);

  // Step 5: Brute-force 5 consecutive invalid attempts -> HTTP 423 lockout
  for (let i = 1; i <= 4; i += 1) {
    state = verifyOtpSubmission(state, '000000', '654321', 9002);
    assert.equal(state.lastStatusCode, 401);
    assert.equal(state.lockedOut, false);
  }
  state = verifyOtpSubmission(state, '000000', '654321', 9002);
  assert.equal(state.lastStatusCode, 423);
  assert.equal(state.lockedOut, true);
  assert.equal(countCompletedCriteria(state), 5);

  // Step 6: Offline PWA check
  state = setOfflineSimulation(state, true);
  assert.equal(state.offlineMode, true);
  assert.equal(state.offlineVerified, true);
  assert.equal(state.lastStatusCode, null);
  assert.equal(countCompletedCriteria(state), 6);
});
