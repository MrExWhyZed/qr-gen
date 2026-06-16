import QRCode from 'qrcode'

document.addEventListener('DOMContentLoaded', () => {
  const dataInput = document.getElementById('data-input');
  const generateBtn = document.getElementById('generate-btn');
  const outputSection = document.getElementById('output-section');
  const qrCanvas = document.getElementById('qr-canvas');
  const downloadBtn = document.getElementById('download-btn');

  let currentQrDataUrl = null;

  generateBtn.addEventListener('click', async () => {
    const text = dataInput.value.trim();
    if (!text) {
      // Small visual shake if empty
      dataInput.style.transform = 'translateX(-5px)';
      setTimeout(() => dataInput.style.transform = 'translateX(5px)', 50);
      setTimeout(() => dataInput.style.transform = 'translateX(0)', 100);
      return;
    }

    // Update button state
    generateBtn.textContent = 'Generating...';
    generateBtn.disabled = true;

    try {
      const options = {
        errorCorrectionLevel: 'H',
        margin: 4,
        width: 300,
        color: {
          dark: '#000000ff', // Black
          light: '#ffffffff' // Solid white for Android
        }
      };

      // Draw to canvas for display
      await QRCode.toCanvas(qrCanvas, text, options);
      
      // Also generate Data URL for downloading
      currentQrDataUrl = await QRCode.toDataURL(text, options);

      // Show output section
      outputSection.classList.remove('hidden');
    } catch (err) {
      console.error(err);
      alert('Error generating QR Code');
    } finally {
      generateBtn.textContent = 'Generate QR Code';
      generateBtn.disabled = false;
    }
  });

  downloadBtn.addEventListener('click', () => {
    if (currentQrDataUrl) {
      const link = document.createElement('a');
      link.download = 'generated-qr.png';
      link.href = currentQrDataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  });
});
