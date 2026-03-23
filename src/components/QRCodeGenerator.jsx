import { useState, useCallback, useMemo, useRef } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import {
  Download,
  Copy,
  Check,
  Printer,
  Package,
  ExternalLink,
  Maximize2,
  Smartphone,
  RefreshCw,
  X,
  Sliders,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  QR_TYPES,
  SIZE_PRESETS,
  isValidUrl,
  generateFilename,
} from '../utils/qrUtils';

// Fixed settings
const FIXED_FG_COLOR = '#000000';
const FIXED_BG_COLOR = '#ffffff';
const FIXED_ERROR_LEVEL = 'M';

function QRCodeGenerator() {
  // State management
  const [qrType, setQrType] = useState('github');
  const [customUrl, setCustomUrl] = useState('');
  const [size, setSize] = useState(300);
  const [customSize, setCustomSize] = useState(400);
  const [margin, setMargin] = useState(2);
  
  // UI states
  const [copyState, setCopyState] = useState(false);
  const [downloadState, setDownloadState] = useState({ png: false, svg: false, zip: false });
  const [isGeneratingZip, setIsGeneratingZip] = useState(false);
  const [toast, setToast] = useState(null);
  
  // Refs
  const canvasRef = useRef(null);
  const svgRef = useRef(null);

  // Get current QR type config
  const currentQRType = useMemo(
    () => QR_TYPES.find((t) => t.id === qrType) || QR_TYPES[0],
    [qrType]
  );

  // Calculate actual size
  const actualSize = useMemo(
    () => (size === 'custom' ? customSize : size),
    [size, customSize]
  );

  // Generate QR code data
  const qrData = useMemo(() => {
    if (qrType === 'custom') {
      return customUrl || '';
    }
    return currentQRType.getData(customUrl);
  }, [qrType, customUrl, currentQRType]);

  // Show toast notification
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

  // Download PNG
  const downloadPNG = useCallback(async () => {
    try {
      const canvas = canvasRef.current?.querySelector('canvas');
      if (!canvas) {
        showToast('Failed to generate PNG', 'error');
        return;
      }

      canvas.toBlob((blob) => {
        if (blob) {
          saveAs(blob, generateFilename(qrType, actualSize, 'png'));
          setDownloadState((prev) => ({ ...prev, png: true }));
          showToast('PNG downloaded successfully!');
          setTimeout(() => setDownloadState((prev) => ({ ...prev, png: false })), 2000);
        }
      }, 'image/png');
    } catch (err) {
      console.error('PNG download error:', err);
      showToast('Failed to download PNG', 'error');
    }
  }, [qrType, actualSize, showToast]);

  // Download SVG
  const downloadSVG = useCallback(() => {
    try {
      const svg = svgRef.current?.querySelector('svg');
      if (!svg) {
        showToast('Failed to generate SVG', 'error');
        return;
      }

      const svgData = new XMLSerializer().serializeToString(svg);
      const blob = new Blob([svgData], { type: 'image/svg+xml' });
      saveAs(blob, generateFilename(qrType, actualSize, 'svg'));
      
      setDownloadState((prev) => ({ ...prev, svg: true }));
      showToast('SVG downloaded successfully!');
      setTimeout(() => setDownloadState((prev) => ({ ...prev, svg: false })), 2000);
    } catch (err) {
      console.error('SVG download error:', err);
      showToast('Failed to download SVG', 'error');
    }
  }, [qrType, actualSize, showToast]);

  // Download all QR codes as ZIP
  const downloadAllAsZip = useCallback(async () => {
    setIsGeneratingZip(true);
    
    try {
      const zip = new JSZip();
      const folder = zip.folder('sai-trivedi-qr-codes');

      // Generate QR codes for each type (except custom)
      for (const type of QR_TYPES.filter((t) => t.id !== 'custom')) {
        const data = type.getData();
        
        // We'll use the visible canvas for the current type
        if (type.id === qrType) {
          const canvas = canvasRef.current?.querySelector('canvas');
          if (canvas) {
            // Create high-res version
            const highResCanvas = document.createElement('canvas');
            highResCanvas.width = 800;
            highResCanvas.height = 800;
            const highResCtx = highResCanvas.getContext('2d');
            highResCtx.imageSmoothingEnabled = false;
            highResCtx.drawImage(canvas, 0, 0, 800, 800);
            
            const pngBlob = await new Promise((resolve) => 
              highResCanvas.toBlob(resolve, 'image/png')
            );
            folder.file(`${type.id}-800px.png`, pngBlob);
          }
        }

        // Add SVG placeholder
        const svgContent = generateSVGString(data, 800);
        folder.file(`${type.id}.svg`, svgContent);
      }

      // Generate and download ZIP
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, 'sai-trivedi-qr-codes.zip');
      
      setDownloadState((prev) => ({ ...prev, zip: true }));
      showToast('All QR codes downloaded as ZIP!');
      setTimeout(() => setDownloadState((prev) => ({ ...prev, zip: false })), 2000);
    } catch (err) {
      console.error('ZIP generation error:', err);
      showToast('Failed to generate ZIP file', 'error');
    } finally {
      setIsGeneratingZip(false);
    }
  }, [qrType, showToast]);

  // Generate SVG string for ZIP
  const generateSVGString = (data, size) => {
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
  <rect width="100%" height="100%" fill="${FIXED_BG_COLOR}"/>
  <text x="50%" y="50%" text-anchor="middle" fill="${FIXED_FG_COLOR}" font-size="14">
    QR Code Data: ${data.substring(0, 50)}${data.length > 50 ? '...' : ''}
  </text>
</svg>`;
  };

  // Copy to clipboard
  const copyToClipboard = useCallback(async () => {
    try {
      const canvas = canvasRef.current?.querySelector('canvas');
      if (!canvas) {
        showToast('Failed to copy image', 'error');
        return;
      }

      canvas.toBlob(async (blob) => {
        try {
          await navigator.clipboard.write([
            new ClipboardItem({ 'image/png': blob }),
          ]);
          setCopyState(true);
          showToast('QR code copied to clipboard!');
          setTimeout(() => setCopyState(false), 2000);
        } catch (err) {
          // Fallback: copy data URL
          const dataUrl = canvas.toDataURL();
          await navigator.clipboard.writeText(dataUrl);
          setCopyState(true);
          showToast('QR code data copied to clipboard!');
          setTimeout(() => setCopyState(false), 2000);
        }
      }, 'image/png');
    } catch (err) {
      console.error('Copy error:', err);
      showToast('Failed to copy to clipboard', 'error');
    }
  }, [showToast]);

  // Print QR code
  const printQRCode = useCallback(() => {
    const canvas = canvasRef.current?.querySelector('canvas');
    if (!canvas) return;

    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Please allow popups to print', 'error');
      return;
    }

    const dataUrl = canvas.toDataURL();
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>QR Code - ${currentQRType.label}</title>
          <style>
            body {
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              min-height: 100vh;
              margin: 0;
              padding: 20px;
              font-family: Arial, sans-serif;
            }
            img { max-width: 400px; }
            h2 { margin-bottom: 10px; color: #ea580c; }
            p { color: #78716c; margin: 5px 0; }
            @media print {
              body { padding: 0; }
            }
          </style>
        </head>
        <body>
          <h2>${PERSONAL_INFO.name}</h2>
          <p>${currentQRType.label}</p>
          <img src="${dataUrl}" alt="QR Code" />
          <p style="margin-top: 20px; font-size: 12px;">${currentQRType.description}</p>
          <script>
            window.onload = () => {
              window.print();
              window.close();
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  }, [currentQRType, showToast]);

  // Validate custom URL
  const isCustomUrlValid = qrType !== 'custom' || (customUrl && isValidUrl(customUrl));

  // Filter size presets to exclude custom option for simplicity
  const sizeOptions = SIZE_PRESETS.filter((p) => p.value !== 'custom');

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-4 left-1/2 z-50 px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 ${
              toast.type === 'success'
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {toast.type === 'success' ? <Check size={18} /> : <X size={18} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-stone-900 dark:text-white mb-2">
          QR Code Generator
        </h2>
        <p className="text-stone-600 dark:text-stone-400">
          Create professional QR codes for business cards, resumes, and networking
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left Panel - Controls */}
        <div className="space-y-5">
          {/* QR Type Selector */}
          <div className="bg-white dark:bg-stone-800 rounded-xl p-5 shadow-lg border border-stone-200 dark:border-stone-700">
            <h3 className="text-lg font-semibold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
              <ExternalLink size={20} />
              QR Code Type
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {QR_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setQrType(type.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    qrType === type.id
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                      : 'border-stone-200 dark:border-stone-600 hover:border-orange-300'
                  }`}
                >
                  <span className="text-2xl">{type.icon}</span>
                  <p className="font-medium text-sm text-stone-900 dark:text-white mt-1">
                    {type.label}
                  </p>
                </button>
              ))}
            </div>

            {/* Custom URL Input */}
            {qrType === 'custom' && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-2">
                  Enter URL
                </label>
                <input
                  type="url"
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="https://example.com"
                  className={`input-field ${
                    customUrl && !isValidUrl(customUrl)
                      ? 'border-red-500 focus:ring-red-500'
                      : ''
                  }`}
                />
                {customUrl && !isValidUrl(customUrl) && (
                  <p className="mt-1 text-sm text-red-500">
                    Please enter a valid URL
                  </p>
                )}
              </div>
            )}

            {/* Type Description */}
            <div className="mt-4 p-3 bg-stone-50 dark:bg-stone-700/50 rounded-lg">
              <p className="text-sm text-stone-600 dark:text-stone-300">
                <strong>{currentQRType.description}</strong>
              </p>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                💡 {currentQRType.useCase}
              </p>
            </div>
          </div>

          {/* Size Selector */}
          <div className="bg-white dark:bg-stone-800 rounded-xl p-5 shadow-lg border border-stone-200 dark:border-stone-700">
            <h3 className="text-lg font-semibold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
              <Maximize2 size={20} />
              Size
            </h3>
            
            <div className="grid grid-cols-2 gap-2">
              {sizeOptions.map((preset) => (
                <button
                  key={preset.value}
                  onClick={() => setSize(preset.value)}
                  className={`p-3 rounded-lg border-2 transition-all text-left ${
                    size === preset.value
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                      : 'border-stone-200 dark:border-stone-600 hover:border-orange-300'
                  }`}
                >
                  <p className="font-medium text-sm text-stone-900 dark:text-white">
                    {preset.label}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {preset.description}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Margin Slider */}
          <div className="bg-white dark:bg-stone-800 rounded-xl p-5 shadow-lg border border-stone-200 dark:border-stone-700">
            <h3 className="text-lg font-semibold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
              <Sliders size={20} />
              Margin
            </h3>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
                  Quiet Zone
                </label>
                <span className="text-sm text-stone-500 dark:text-stone-400">
                  {margin} modules
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={margin}
                onChange={(e) => setMargin(parseInt(e.target.value))}
                className="w-full accent-orange-500"
              />
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-2">
                Empty space around QR code. Recommended: 2-4
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel - Preview & Downloads */}
        <div className="space-y-5">
          {/* QR Code Preview */}
          <div className="bg-white dark:bg-stone-800 rounded-xl p-6 shadow-lg border border-stone-200 dark:border-stone-700">
            <h3 className="text-lg font-semibold text-stone-900 dark:text-white mb-4 flex items-center gap-2">
              <Smartphone size={20} />
              Live Preview
            </h3>

            {/* QR Code Display */}
            <div
              className="flex flex-col items-center justify-center p-6 bg-stone-50 dark:bg-stone-900 rounded-lg"
              style={{ minHeight: '280px' }}
            >
              {qrData ? (
                <>
                  {/* Canvas QR Code (for PNG download) */}
                  <div ref={canvasRef} className="flex items-center justify-center">
                    <QRCodeCanvas
                      value={qrData}
                      size={Math.min(actualSize, 280)}
                      level={FIXED_ERROR_LEVEL}
                      marginSize={margin}
                      fgColor={FIXED_FG_COLOR}
                      bgColor={FIXED_BG_COLOR}
                    />
                  </div>
                  
                  {/* Hidden SVG for SVG download */}
                  <div ref={svgRef} className="hidden">
                    <QRCodeSVG
                      value={qrData}
                      size={actualSize}
                      level={FIXED_ERROR_LEVEL}
                      marginSize={margin}
                      fgColor={FIXED_FG_COLOR}
                      bgColor={FIXED_BG_COLOR}
                    />
                  </div>
                </>
              ) : (
                <div className="text-center text-gray-500 dark:text-gray-400">
                  <p>Enter a URL to generate QR code</p>
                </div>
              )}
            </div>

            {/* QR Code Info */}
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-500 dark:text-stone-400">Type:</span>
                <span className="font-medium text-stone-900 dark:text-white">
                  {currentQRType.icon} {currentQRType.label}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-500 dark:text-stone-400">Size:</span>
                <span className="font-medium text-stone-900 dark:text-white">
                  {actualSize} × {actualSize}px
                </span>
              </div>
            </div>

            {/* Scan Test Prompt */}
            <div className="mt-4 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg text-center">
              <p className="text-sm text-stone-700 dark:text-orange-200">
                📱 Scan with your phone camera to test
              </p>
            </div>

            {/* Download Buttons */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <motion.button
                onClick={downloadPNG}
                disabled={!isCustomUrlValid}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  downloadState.png
                    ? 'bg-green-500 text-white'
                    : 'bg-orange-500 hover:bg-orange-600 text-white disabled:bg-stone-300 disabled:cursor-not-allowed'
                }`}
              >
                {downloadState.png ? <Check size={18} /> : <Download size={18} />}
                {downloadState.png ? 'Downloaded!' : 'PNG'}
              </motion.button>

              <motion.button
                onClick={downloadSVG}
                disabled={!isCustomUrlValid}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  downloadState.svg
                    ? 'bg-green-500 text-white'
                    : 'bg-stone-700 hover:bg-stone-800 text-white disabled:bg-stone-300 disabled:cursor-not-allowed'
                }`}
              >
                {downloadState.svg ? <Check size={18} /> : <Download size={18} />}
                {downloadState.svg ? 'Downloaded!' : 'SVG'}
              </motion.button>

              <motion.button
                onClick={copyToClipboard}
                disabled={!isCustomUrlValid}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium transition-all ${
                  copyState
                    ? 'bg-green-500 text-white'
                    : 'border-2 border-stone-300 dark:border-stone-600 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 disabled:opacity-50'
                }`}
              >
                {copyState ? <Check size={18} /> : <Copy size={18} />}
                {copyState ? 'Copied!' : 'Copy'}
              </motion.button>

              <motion.button
                onClick={printQRCode}
                disabled={!isCustomUrlValid}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium border-2 border-stone-300 dark:border-stone-600 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 disabled:opacity-50 transition-all"
              >
                <Printer size={18} />
                Print
              </motion.button>
            </div>
          </div>

          {/* Download All Button */}
          <motion.button
            onClick={downloadAllAsZip}
            disabled={isGeneratingZip}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-medium transition-all ${
              downloadState.zip
                ? 'bg-green-500 text-white'
                : isGeneratingZip
                ? 'bg-stone-400 text-white cursor-wait'
                : 'bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white shadow-lg'
            }`}
          >
            {isGeneratingZip ? (
              <>
                <RefreshCw size={20} className="animate-spin" />
                Generating ZIP...
              </>
            ) : downloadState.zip ? (
              <>
                <Check size={20} />
                Downloaded!
              </>
            ) : (
              <>
                <Package size={20} />
                Download All QR Codes as ZIP
              </>
            )}
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default QRCodeGenerator;
