// hooks/useWebSocketOCR.js - Updated to use ocrClient service
import { useState } from 'react';
import ocrClient from '../services/ocrClient';

export const useWebSocketOCR = (wsUrl) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const processFileStream = async (file, onPageResult, onProgress) => {
    try {
      setIsProcessing(true);
      console.log(`[useWebSocketOCR] Starting streaming upload for ${file.name}`);

      const result = await ocrClient.uploadFileStreaming(file, {
        onTaskCreated: (data) => {
          console.log('[useWebSocketOCR] Task created:', data.task_id);
        },
        onProgress: (progressData) => {
          // Only fire onPageResult during the OCR phase (not during chunk upload)
          // Upload phase sends page: 0 and text: null — skip those
          if (onPageResult && progressData.phase === 'ocr' && progressData.page > 0) {
            onPageResult({
              pageNumber: progressData.page,
              extractedText: progressData.text,
              error: null,
              confidence: null,
              preview: progressData.preview
            });
          }

          // Always forward progress updates
          if (onProgress) {
            onProgress({
              totalPages: progressData.totalPages,
              currentPage: progressData.page,
              percentage: progressData.progress
            });
          }
        },
        onComplete: (completeData) => {
          console.log('[useWebSocketOCR] Processing complete');
          setIsProcessing(false);
        },
        onError: (error) => {
          console.error('[useWebSocketOCR] Error:', error);
          setIsProcessing(false);
        },
        onCancel: (data) => {
          console.log('[useWebSocketOCR] Task cancelled');
          setIsProcessing(false);
        }
      });

      return result;
    } catch (error) {
      console.error('[useWebSocketOCR] Stream processing failed:', error);
      setIsProcessing(false);
      throw error;
    }
  };

  return { processFileStream, isProcessing };
};