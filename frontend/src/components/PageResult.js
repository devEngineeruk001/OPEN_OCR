


















// import React, { useState, useRef } from 'react';
// import { Copy, Download, CheckCircle } from 'lucide-react';
// import './style.css';

// const PageResult = ({ result, isLatest }) => {
//   const [copyStatus, setCopyStatus] = useState('idle'); // 'idle', 'copying', 'copied'
//   const textToCopyRef = useRef(null);

//   const handleCopy = async () => {
//     console.log("handleCopy called");
//     setCopyStatus('copying');
//     try {
//       const textToCopy = textToCopyRef.current.textContent;
//       if (navigator.clipboard && window.isSecureContext) {
//         await navigator.clipboard.writeText(textToCopy);
//       } else {
//         // Fallback for non-secure contexts
//         const textArea = document.createElement('textarea');
//         textArea.value = textToCopy;
//         textArea.style.position = 'absolute';
//         textArea.style.left = '-9999px';
//         document.body.appendChild(textArea);
//         textArea.select();
//         document.execCommand('copy');
//         document.body.removeChild(textArea);
//       }
//       setCopyStatus('copied');
//       setTimeout(() => setCopyStatus('idle'), 2000);
//     } catch (error) {
//       console.error('Copy failed:', error);
//       alert('Failed to copy text. Please try again.');
//       setCopyStatus('idle');
//     }
//   };

//   // const handleDownload = () => {
//   //   const blob = new Blob([result.extractedText], { type: 'text/plain' });
//   //   const url = URL.createObjectURL(blob);
//   //   const a = document.createElement('a');
//   //   a.href = url;
//   //   a.download = `${result.fileName.replace(/\.[^/.]+$/, "")}_page_${result.pageNumber}.txt`;
//   //   document.body.appendChild(a);
//   //   a.click();
//   //   document.body.removeChild(a);
//   //   URL.revokeObjectURL(url);
//   // };
//   const handleDownload = async () => {
//     try {
//       if (!result.extractedText || !result.extractedText.trim()) {
//         alert('No text to download');
//         return;
//       }

//       // Add charset for better compatibility
//       const blob = new Blob([result.extractedText], { 
//         type: 'text/plain;charset=utf-8' 
//       });

//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
//       link.download = `${result.fileName.replace(/\.[^/.]+$/, "")}_page_${result.pageNumber}.txt`;

//       // Important: Append to body for cross-browser/network compatibility
//       document.body.appendChild(link);
//       link.click();

//       // Cleanup with delay for network file systems
//       setTimeout(() => {
//         document.body.removeChild(link);
//         window.URL.revokeObjectURL(url);
//       }, 100);

//     } catch (error) {
//       console.error('Download failed:', error);
//       alert('Download failed. Please try copying the text instead.');
//     }
//   };


//   return (
//     <div className={`page-result ${isLatest ? 'latest-page' : ''}`}>
//       {/* CLEAN: Single header with page info - no redundancy */}
//       <div className="page-header">
//         <div className="page-info">
//           <h4>Page {result.pageNumber}</h4>
//           <span className="file-name">{result.fileName}</span>
//           {result.tokenCount > 0 && (
//             <span className="token-count">{result.tokenCount} words processed</span>
//           )}
//           {result.pageType && (
//             <span className="page-type">{result.pageType}</span>
//           )}
//         </div>

//         <div className="page-actions">
//           <button
//             onClick={handleCopy}
//             className={`action-btn copy-btn ${copyStatus}`}
//             title="Copy text"
//             disabled={copyStatus === 'copying' || !result.extractedText || result.extractedText.trim() === ""}
//             aria-label={`Copy text from page ${result.pageNumber}`}
//           >
//             {copyStatus === 'copied' ? (
//               <CheckCircle size={14} />
//             ) : (
//               <Copy size={14} />
//             )}
//             {copyStatus === 'idle' && 'Copy'}
//             {copyStatus === 'copying' && 'Copying...'}
//             {copyStatus === 'copied' && 'Copied!'}
//           </button>

//           <button
//             onClick={handleDownload}
//             className="action-btn download-btn"
//             title="Download text file"
//             disabled={!result.extractedText || result.extractedText.trim() === ""}
//             aria-label={`Download text from page ${result.pageNumber}`}
//           >
//             <Download size={14} />
//             Download
//           </button>
//         </div>
//       </div>

//       <div className="page-content">
//         {result.error ? (
//           <div className="error-content" role="alert">
//             <span className="error-icon">⚠️</span>
//             <span>Error: {result.error}</span>
//           </div>
//         ) : (
//           <div className="page-content-grid">
//             {/* ENHANCED: Larger image preview without redundant text */}
//             <div className="page-preview-container">
//               {result.preview ? (
//                 <img
//                   src={result.preview}
//                   alt={`Page ${result.pageNumber} preview`}
//                   className="page-preview-image"
//                   loading="lazy"
//                 />
//               ) : (
//                 <div className="no-preview-placeholder">
//                   <div className="placeholder-icon">📄</div>
//                   <div className="placeholder-text">
//                     <div>No Preview Available</div>
//                     <div className="placeholder-filename">Image processing...</div>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* CLEAN: Simplified text header without redundant page info */}
//             <div className="extracted-content">
//               <div className="text-header">
//                 <h5>Extracted Text</h5>
//                 <div className="text-stats">
//                 {result.extractedText ? result.extractedText.split('\n').length : 0} lines | {result.extractedText ? result.extractedText.trim().split(/\s+/).filter(word => word.length > 0).length : 0} words
//                 </div>
//               </div>
//               <pre className="extracted-text" ref={textToCopyRef}>{result.extractedText}</pre>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default PageResult;





























import React, { useState, useRef } from 'react';
import { Copy, Download, CheckCircle } from 'lucide-react';
import './style.css';

const PageResult = ({ result, isLatest }) => {
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle', 'copying', 'copied'
  const textToCopyRef = useRef(null);

  const handleCopy = async () => {
    console.log("handleCopy called");
    setCopyStatus('copying');
    try {
      const textToCopy = textToCopyRef.current.textContent;
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        // Fallback for non-secure contexts
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        textArea.style.position = 'absolute';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2000);
    } catch (error) {
      console.error('Copy failed:', error);
      alert('Failed to copy text. Please try again.');
      setCopyStatus('idle');
    }
  };

  const handleDownload = async () => {
    try {
      if (!result.extractedText || !result.extractedText.trim()) {
        alert('No text to download');
        return;
      }

      // Add charset for better compatibility
      const blob = new Blob([result.extractedText], {
        type: 'text/plain;charset=utf-8'
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${result.fileName.replace(/\.[^/.]+$/, "")}_page_${result.pageNumber}.txt`;

      // Important: Append to body for cross-browser/network compatibility
      document.body.appendChild(link);
      link.click();

      // Cleanup with delay for network file systems
      setTimeout(() => {
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }, 100);

    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try copying the text instead.');
    }
  };


  return (
    <div className={`page-result ${isLatest ? 'latest-page' : ''}`}>
      {/* CLEAN: Single header with page info - no redundancy */}
      <div className="page-header">
        <div className="page-info">
          <h4>Page {result.pageNumber}</h4>
          <span className="file-name">{result.fileName}</span>
          {result.tokenCount > 0 && (
            <span className="token-count">{result.tokenCount} words processed</span>
          )}
          {result.pageType && (
            <span className="page-type">{result.pageType}</span>
          )}
        </div>

        <div className="page-actions">
          <button
            onClick={handleCopy}
            className={`action-btn copy-btn ${copyStatus}`}
            title="Copy text"
            disabled={copyStatus === 'copying' || !result.extractedText || result.extractedText.trim() === ""}
            aria-label={`Copy text from page ${result.pageNumber}`}
          >
            {copyStatus === 'copied' ? (
              <CheckCircle size={14} />
            ) : (
              <Copy size={14} />
            )}
            {copyStatus === 'idle' && 'Copy'}
            {copyStatus === 'copying' && 'Copying...'}
            {copyStatus === 'copied' && 'Copied!'}
          </button>

          <button
            onClick={handleDownload}
            className="action-btn download-btn"
            title="Download text file"
            disabled={!result.extractedText || result.extractedText.trim() === ""}
            aria-label={`Download text from page ${result.pageNumber}`}
          >
            <Download size={14} />
            Download
          </button>
        </div>
      </div>

      <div className="page-content">
        {result.error ? (
          <div className="error-content" role="alert">
            <span className="error-icon">⚠️</span>
            <span>Error: {result.error}</span>
          </div>
        ) : (
          <div className="page-content-grid">
            {/* ENHANCED: Larger image preview without redundant text */}
            <div className="page-preview-container">
              {result.preview ? (
                <img
                  src={result.preview}
                  alt={`Page ${result.pageNumber} preview`}
                  className="page-preview-image"
                  loading="lazy"
                />
              ) : (
                <div className="no-preview-placeholder">
                  <div className="placeholder-icon">📄</div>
                  <div className="placeholder-text">
                    <div>No Preview Available</div>
                    <div className="placeholder-filename">Image processing...</div>
                  </div>
                </div>
              )}
            </div>

            {/* CLEAN: Simplified text header without redundant page info */}
            <div className="extracted-content">
              <div className="text-header">
                <h5>Extracted Text</h5>
                <div className="text-stats">
                  {result.extractedText ? result.extractedText.split('\n').length : 0} lines | {result.extractedText ? result.extractedText.trim().split(/\s+/).filter(word => word.length > 0).length : 0} words
                </div>
              </div>
              {/* FIX: Added proper styling inline to ensure text formatting is preserved */}
              <pre
                className="extracted-text"
                ref={textToCopyRef}
                style={{
                  whiteSpace: 'pre-wrap',      // Preserve line breaks but allow wrapping
                  wordWrap: 'break-word',       // Break long words if needed
                  overflowWrap: 'break-word',   // Modern alternative to word-wrap
                  fontFamily: 'monospace',      // Monospace font for better alignment
                  fontSize: '14px',             // Readable font size
                  lineHeight: '1.6',            // Good line spacing
                  padding: '16px',              // Internal padding
                  margin: 0,                    // Remove default margins
                  overflow: 'auto',             // Scroll if content is too large
                  maxHeight: '600px',           // Limit height, allow scrolling
                  backgroundColor: '#f8f9fa',   // Subtle background
                  border: '1px solid #e0e0e0',  // Subtle border
                  borderRadius: '4px',          // Rounded corners
                  tabSize: 4,                   // Tab width (if text contains tabs)
                  MozTabSize: 4,                // Firefox tab width
                }}
              >
                {result.extractedText}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PageResult;