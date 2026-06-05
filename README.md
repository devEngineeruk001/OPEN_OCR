# OCR Project - Enhanced with Real-time Processing

This OCR project has been enhanced with improved UI layout, real-time processing capabilities, and better text extraction.

## Recent Fixes & Enhancements

### ✅ Layout Improvements
- **Side-by-side Layout**: Image previews now display on the left, extracted text on the right
- **Placeholder Support**: When no image preview is available, a styled placeholder is shown
- **Responsive Design**: Works on different screen sizes

### ✅ Real-time Processing
- **WebSocket Streaming**: Multi-page PDFs are processed page-by-page with live updates
- **Progress Tracking**: Real-time progress indicators show current page being processed
- **Toggle Control**: Users can enable/disable real-time processing

### ✅ Enhanced Text Extraction
- **Better Prompts**: Optimized prompts for chat conversations and document text
- **Improved Parameters**: Enhanced generation parameters for better text quality
- **JSON Handling**: Better extraction from model responses

### ✅ UI Enhancements
- **Copy All Button**: Copy all extracted text to clipboard
- **Download All Button**: Download all text as a file
- **Fixed Page Counts**: Accurate page count display for PDFs
- **Image Previews**: Generated thumbnails for all processed pages

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Start the backend server:
   ```bash
   uvicorn server:app --host 0.0.0.0 --port 8000 --reload --ws-max-size 157286400
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the frontend:
   ```bash
   npm start
   ```

## Testing the Fixes

### Test Real-time Processing
1. Upload a multi-page PDF
2. Check the "Real-time processing (PDFs)" checkbox
3. Click "Extract Text"
4. Observe pages being processed one by one with live updates

### Test Layout
1. Upload any image or PDF
2. Verify image preview appears on the left
3. Verify extracted text appears on the right side
4. Check that the layout is properly side-by-side

### Test Copy/Download Features
1. After processing any document
2. Click "Copy All" to copy all text to clipboard
3. Click "Download All" to download text as a file

### Test Enhanced Text Extraction
1. Upload documents with chat conversations or complex layouts
2. Verify better text extraction quality
3. Check that timestamps, usernames, and formatting are preserved

## API Endpoints

- **HTTP Upload**: `POST http://localhost:8000/upload/`
- **WebSocket Streaming**: `ws://localhost:8000/ws/upload/`
- **Health Check**: `GET http://localhost:8000/health`

## Configuration

### Environment Variables (Frontend)
```env
REACT_APP_OCR_API_URL=http://localhost:8000/upload/
REACT_APP_OCR_WS_URL=ws://localhost:8000/ws/upload/
```

### Model Requirements
- olmOCR-7B-0225-preview model in `./models/olmOCR-7B-0225-preview/`
- Qwen2-VL-7B-Instruct processor in `./models/Qwen2-VL-7B-Instruct/`

## Troubleshooting

### Real-time Processing Not Working
1. Check WebSocket connection in browser dev tools
2. Verify backend WebSocket endpoint is accessible
3. Check console logs for connection errors
4. Fallback to standard HTTP processing if WebSocket fails

### Page Count Issues
1. Ensure PDF files are not corrupted
2. Check backend logs for PDF processing errors
3. Verify pdf2image library is installed for better PDF handling

### Layout Issues
1. Clear browser cache
2. Check CSS is loading properly
3. Verify responsive design on different screen sizes

## Performance Notes

- **Real-time Processing**: Best for multi-page PDFs to see progress
- **Standard Processing**: More reliable for single images or small PDFs
- **Image Quality**: Higher DPI (300) used for better OCR accuracy
- **Token Limits**: Increased to 3072 tokens for longer documents