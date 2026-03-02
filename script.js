const urlInput = document.getElementById('urlInput');
const customPanel = document.getElementById('customPanel');
const result = document.getElementById('result');
const dotStyle = document.getElementById('dotStyle');
const dotColor = document.getElementById('dotColor');
const logoInput = document.getElementById('logoInput');
const logoSize = document.getElementById('logoSize');
const logoSizeValue = document.getElementById('logoSizeValue');
const removeLogoBtn = document.getElementById('removeLogoBtn');
const message = document.getElementById('message');
const qrCanvas = document.getElementById('qrCanvas');
const downloadBtn = document.getElementById('downloadBtn');

let logoDataUrl = '';
let previewTimer = null;
let qrCode = null;

function isValidHttpUrl(value) {
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function getLogoSizeDecimal() {
  return Number(logoSize.value) / 100;
}

function getQrOptions(url) {
  return {
    data: url,
    image: logoDataUrl || undefined,
    dotsOptions: {
      color: dotColor.value,
      type: dotStyle.value
    },
    imageOptions: {
      crossOrigin: 'anonymous',
      margin: 6,
      imageSize: getLogoSizeDecimal(),
      hideBackgroundDots: true
    }
  };
}

function setPanelVisibility(rawValue, isValid) {
  const hasUrl = rawValue.length > 0;
  customPanel.classList.toggle('hidden', !hasUrl);
  result.classList.toggle('hidden', !isValid);
}

function updatePreviewNow() {
  const rawValue = urlInput.value.trim();
  const valid = isValidHttpUrl(rawValue);

  setPanelVisibility(rawValue, valid);

  if (!rawValue) {
    message.textContent = 'Paste a URL to start generating and editing your QR.';
    message.className = 'message';
    return;
  }

  if (!valid) {
    message.textContent = 'Please enter a valid URL starting with http:// or https://';
    message.className = 'message error';
    return;
  }

  if (!qrCode) {
    message.textContent = 'QR engine is unavailable. Check internet and reload.';
    message.className = 'message error';
    return;
  }

  qrCode.update(getQrOptions(rawValue));
  message.textContent = 'Live preview updated (non-expiring QR content).';
  message.className = 'message ok';
}

function schedulePreviewUpdate() {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(updatePreviewNow, 120);
}

function handleLogoChange(event) {
  const [file] = event.target.files;
  if (!file) {
    logoDataUrl = '';
    schedulePreviewUpdate();
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    logoDataUrl = String(reader.result || '');
    schedulePreviewUpdate();
  };
  reader.readAsDataURL(file);
}

function initQrEngine() {
  if (typeof QRCodeStyling === 'undefined') {
    message.textContent = 'QR library failed to load. Please check internet and reload.';
    message.className = 'message error';
    return;
  }

  qrCode = new QRCodeStyling({
    width: 560,
    height: 560,
    type: 'canvas',
    data: 'https://example.com',
    margin: 4,
    dotsOptions: {
      color: '#111827',
      type: 'square'
    },
    backgroundOptions: {
      color: '#ffffff'
    },
    imageOptions: {
      crossOrigin: 'anonymous',
      margin: 6,
      imageSize: getLogoSizeDecimal(),
      hideBackgroundDots: true
    }
  });

  qrCode.append(qrCanvas);
}

urlInput.addEventListener('input', schedulePreviewUpdate);
dotStyle.addEventListener('change', schedulePreviewUpdate);
dotColor.addEventListener('input', schedulePreviewUpdate);
logoInput.addEventListener('change', handleLogoChange);
logoSize.addEventListener('input', () => {
  logoSizeValue.textContent = `${logoSize.value}%`;
  schedulePreviewUpdate();
});

removeLogoBtn.addEventListener('click', () => {
  logoDataUrl = '';
  logoInput.value = '';
  schedulePreviewUpdate();
});

downloadBtn.addEventListener('click', () => {
  const rawValue = urlInput.value.trim();
  if (!isValidHttpUrl(rawValue)) {
    message.textContent = 'Enter a valid URL before downloading.';
    message.className = 'message error';
    return;
  }

  if (!qrCode) {
    message.textContent = 'QR engine is unavailable. Please reload.';
    message.className = 'message error';
    return;
  }

  qrCode.download({ name: 'cliqr-code', extension: 'png' });
});

initQrEngine();
setPanelVisibility('', false);
message.textContent = 'Paste a URL to start generating and editing your QR.';
