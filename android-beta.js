(() => {
  'use strict';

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

  const formatTime = (value) => new Intl.DateTimeFormat('zh-CN', {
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
    claimButton.textContent = claimPending ? '正在处理，请稍候' : !ready
      ? '自助服务暂未开放'
      : serviceStatus.claimOpen ? '领取 7 天测试码' : '取回已有测试码';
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
    statusText.textContent = '正在确认自助领码服务状态，请稍候。';
    try {
      const data = await request('/v1/beta/status');
      if (!data || typeof data.claimOpen !== 'boolean' || data.days !== 7 ||
          (data.endAt !== null && data.endAt !== undefined && !Number.isFinite(Date.parse(data.endAt)))) {
        throw new Error('Invalid status response');
      }
      serviceStatus = { claimOpen: data.claimOpen, days: 7, endAt: data.endAt || null };
      if (data.claimOpen) {
        statusText.textContent = '自助领取已开放。测试期从首次签发时起算 7 天；同一安装码重复领取只取回原码、原到期时间。' +
          (serviceStatus.endAt ? ' 新码领取预计开放至 ' + formatTime(serviceStatus.endAt) + '。' : '');
      } else {
        statusText.textContent = '新测试码领取已关闭。已有测试码的用户仍可提交原安装码取回原码；原到期时间不变，过期也不会延长。';
      }
    } catch {
      serviceStatus = null;
      statusText.textContent = '自助服务暂未开放或暂时无法连接，请稍后重新检查；也可按原流程联系支持。当前不能在本页领取或取回测试码。';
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
      statusText.textContent = '请填写 App 显示的完整 32 位安装码，仅包含 0–9 和 A–F；不要填写授权码。';
      installation.focus();
      return;
    }
    installation.value = installationId;
    claimPending = true;
    clearResult();
    refreshControls();
    statusText.textContent = serviceStatus.claimOpen ? '正在领取，请勿重复提交。' : '正在查找原测试码，请稍候。';
    try {
      const data = await request('/v1/beta/claim', { method: 'POST', body: JSON.stringify({ installationId }) });
      if (!validLicense(data) || (!serviceStatus.claimOpen && !data.existing)) throw new Error('Invalid claim response');
      currentLicense = { code: data.code, installationId };
      codeText.textContent = data.code;
      issuedAt.textContent = formatTime(data.issuedAt);
      expiresAt.textContent = formatTime(data.expiresAt);
      resultTitle.textContent = data.expired ? '已取回原测试码（已到期）' : data.existing ? '已取回原测试码' : '测试码已签发';
      resultMessage.textContent = data.expired
        ? '原测试码已到期，本次取回不会续期。已有日志仍可查看和导出，继续监听需要有效授权；当前没有付费购买入口。'
        : data.existing ? '这是原测试码，原到期时间保持不变。复制完整码或下载授权文件，回到 App 验证。'
          : '请复制完整测试码或下载授权文件，回到 App 验证。测试期已从本次首次签发时间开始计算。';
      statusText.textContent = data.expired ? '已找到到期的原测试码。' : '已完成，请回到 App 兑换并核对到期时间。';
      result.hidden = false;
    } catch (error) {
      clearResult();
      statusText.textContent = error.httpStatus === 429 ? '请求较频繁，请稍后再试。'
        : error.httpStatus === 403 || error.httpStatus === 409
          ? '本次未能签发测试码，可能已停止新码领取或此安装码没有可取回的测试码。请重新检查服务状态，或按原流程联系支持。'
          : '暂时未能领取或取回测试码，请稍后重试或联系支持。请保留原安装码；重复提交不会延长已经签发的测试期。';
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
        statusText.textContent = '剪贴板中不是完整 32 位安装码。请回 App 复制安装码，或手动粘贴。';
        return;
      }
      clearResult();
      installation.value = value;
      statusText.textContent = '安装码已填入，请点击领取或取回按钮。';
    } catch {
      statusText.textContent = '浏览器未能读取剪贴板，请在输入框中手动粘贴安装码。';
    }
  });

  node('beta-trial-copy').addEventListener('click', async () => {
    if (!currentLicense) return;
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(currentLicense.code);
      copyStatus.textContent = '完整测试码已复制，回 App 粘贴并兑换。';
    } catch {
      copyStatus.textContent = '浏览器未能复制，请展开下方完整测试码并手动选择复制，或下载授权文件。';
    }
  });

  node('beta-trial-file').addEventListener('click', () => {
    if (!currentLicense) return;
    const payload = { schemaVersion: 1, product: 'noiselog.direct.android', licenseCode: currentLicense.code };
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'NoiseLog-test7.noiselog-license.json';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    copyStatus.textContent = '已请求下载授权文件，请回 App 的旧授权页面选择文件并验证。';
  });

  installation.addEventListener('input', () => {
    if (currentLicense && normalizedInstallation() !== currentLicense.installationId) clearResult();
  });
  retryButton.addEventListener('click', checkStatus);
  window.addEventListener('pagehide', clearResult);
  checkStatus();
})();
