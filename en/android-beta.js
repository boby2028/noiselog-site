(() => {
  'use strict';

  function openTrial() {
    if (location.hash === '#trial') document.getElementById('trial').open = true;
  }
  openTrial();
  window.addEventListener('hashchange', openTrial);
  const apiOrigin = 'https://activate.noiselog.tingweistudio.com';
  const node = (id) => document.getElementById(id);
  const form = node('beta-trial-form');
  if (!form) return;

  const controls = node('beta-trial-controls');
  const installation = node('beta-installation-id');
  const claimButton = node('beta-trial-claim');
  const pasteButton = node('beta-trial-paste');
  const retryButton = node('beta-trial-retry');
  const statusText = node('beta-trial-status');
  const result = node('beta-trial-result');
  const resultTitle = node('beta-trial-result-title');
  const resultMessage = node('beta-trial-result-message');
  const issuedAt = node('beta-trial-issued-at');
  const expiresAt = node('beta-trial-expires-at');
  const codeText = node('beta-trial-code');
  const copyStatus = node('beta-trial-copy-status');
  let serviceStatus = null;
  let statusPending = false;
  let claimPending = false;
  let currentLicense = null;

  const formatTime = (value) => new Intl.DateTimeFormat('en-GB', {
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short'
  }).format(new Date(value));

  function clearResult() {
    currentLicense = null;
    result.hidden = true;
    codeText.textContent = '';
    resultMessage.textContent = '';
    issuedAt.textContent = '';
    expiresAt.textContent = '';
    copyStatus.textContent = '';
  }

  function refreshControls() {
    const ready = serviceStatus !== null;
    controls.disabled = !ready || claimPending;
    claimButton.disabled = !ready || claimPending;
    pasteButton.disabled = !ready || claimPending;
    retryButton.disabled = statusPending || claimPending;
    form.dataset.apiReady = ready ? 'true' : 'false';
    claimButton.textContent = claimPending ? 'Please wait' : !ready
      ? 'Service unavailable'
      : serviceStatus.claimOpen ? 'Get 7-day trial' : 'Retrieve trial';
  }

  async function request(path, options = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(apiOrigin + path, {
        method: options.method || 'GET',
        headers: { Accept: 'application/json', ...(options.body ? { 'Content-Type': 'application/json' } : {}) },
        body: options.body,
        credentials: 'omit', cache: 'no-store', redirect: 'error',
        referrerPolicy: 'no-referrer', signal: controller.signal
      });
      if (!response.ok) {
        const error = new Error('Service request failed');
        error.httpStatus = response.status;
        throw error;
      }
      const contentType = response.headers.get('Content-Type') || '';
      if (!contentType.toLowerCase().includes('application/json')) throw new Error('Invalid response type');
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function checkStatus() {
    if (statusPending || claimPending) return;
    statusPending = true;
    serviceStatus = null;
    refreshControls();
    statusText.textContent = 'Checking trial service…';
    try {
      const data = await request('/v1/beta/status');
      if (!data || typeof data.claimOpen !== 'boolean' || data.days !== 7 ||
          (data.endAt !== null && data.endAt !== undefined && !Number.isFinite(Date.parse(data.endAt)))) {
        throw new Error('Invalid status response');
      }
      serviceStatus = { claimOpen: data.claimOpen, days: 7, endAt: data.endAt || null };
      if (data.claimOpen) {
        statusText.textContent = 'Your seven days start at first issue. Reusing an ID retrieves the same code and expiry.' +
          (serviceStatus.endAt ? ' New trials available until ' + formatTime(serviceStatus.endAt) + '.' : '');
      } else {
        statusText.textContent = 'New trials have ended. Recover your original code with the original ID. Its expiry stays the same.';
      }
    } catch {
      serviceStatus = null;
      statusText.textContent = 'Service unavailable. Retry later or contact support.';
    } finally {
      statusPending = false;
      refreshControls();
    }
  }

  const normalizedInstallation = () => installation.value.trim().toLowerCase();

  function validLicense(data) {
    return data && typeof data.code === 'string' && data.code.length <= 16384 &&
      /^NL[123]\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(data.code) &&
      typeof data.existing === 'boolean' && typeof data.expired === 'boolean' &&
      typeof data.issuedAt === 'string' && typeof data.expiresAt === 'string' &&
      Number.isFinite(Date.parse(data.issuedAt)) && Number.isFinite(Date.parse(data.expiresAt)) &&
      Date.parse(data.expiresAt) > Date.parse(data.issuedAt) &&
      data.licenseFile && data.licenseFile.schemaVersion === 1 &&
      data.licenseFile.product === 'noiselog.direct.android' && data.licenseFile.licenseCode === data.code;
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!serviceStatus || claimPending) return;
    const installationId = normalizedInstallation();
    if (!/^[a-f0-9]{32}$/.test(installationId)) {
      statusText.textContent = 'Enter the 32-character installation ID from the app (0–9 and A–F). Do not enter an activation code.';
      installation.focus();
      return;
    }
    installation.value = installationId;
    claimPending = true;
    clearResult();
    refreshControls();
    statusText.textContent = serviceStatus.claimOpen ? 'Requesting your code…' : 'Looking up your original code…';
    try {
      const data = await request('/v1/beta/claim', { method: 'POST', body: JSON.stringify({ installationId }) });
      if (!validLicense(data) || (!serviceStatus.claimOpen && !data.existing)) throw new Error('Invalid claim response');
      currentLicense = { code: data.code, installationId };
      codeText.textContent = data.code;
      issuedAt.textContent = formatTime(data.issuedAt);
      expiresAt.textContent = formatTime(data.expiresAt);
      resultTitle.textContent = data.expired ? 'Original code recovered (expired)' : data.existing ? 'Original code recovered' : 'Trial code issued';
      resultMessage.textContent = data.expired
        ? 'This trial has expired. Existing logs remain available to view and export.'
        : data.existing ? 'Your original expiry is unchanged. Copy the entire code and redeem it in the app.'
          : 'Copy the code and redeem it in the app. Your trial has started.';
      statusText.textContent = data.expired ? 'Expired trial found.' : 'Redeem in the app and check the expiry date.';
      result.hidden = false;
    } catch (error) {
      clearResult();
      statusText.textContent = error.httpStatus === 429 ? 'Too many attempts. Retry later.'
        : error.httpStatus === 403 || error.httpStatus === 409
          ? 'No code issued. Check availability or contact support.'
          : 'Please retry or contact support. Keep the original ID. Repeating a request does not extend your trial.';
    } finally {
      claimPending = false;
      refreshControls();
    }
  });

  pasteButton.addEventListener('click', async () => {
    if (!serviceStatus || claimPending) return;
    try {
      if (!navigator.clipboard || !navigator.clipboard.readText) throw new Error('Clipboard unavailable');
      const value = (await navigator.clipboard.readText()).trim().toLowerCase();
      if (!/^[a-f0-9]{32}$/.test(value)) {
        statusText.textContent = 'Copy the full 32-character installation ID from the app or paste it manually.';
        return;
      }
      clearResult();
      installation.value = value;
      statusText.textContent = 'Installation ID filled in. Request or retrieve your code.';
    } catch {
      statusText.textContent = 'Clipboard unavailable. Paste your ID manually.';
    }
  });

  node('beta-trial-copy').addEventListener('click', async () => {
    if (!currentLicense) return;
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(currentLicense.code);
      copyStatus.textContent = 'Trial code copied. Paste it in the app.';
    } catch {
      copyStatus.textContent = 'Copy failed. Expand the full code and copy it manually.';
    }
  });

  installation.addEventListener('input', () => {
    if (currentLicense && normalizedInstallation() !== currentLicense.installationId) clearResult();
  });
  retryButton.addEventListener('click', checkStatus);
  window.addEventListener('pagehide', clearResult);
  checkStatus();
})();
