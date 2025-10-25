# 📸 File Upload Guide - Silent Voice Nepal

## ✨ New Features

You can now **upload images and videos directly from your device**!

---

## 📷 Uploading Images

### Method 1: Upload from Device (Recommended)
1. In the post form, find "Featured Image"
2. Click "Choose File" button
3. Select an image from your computer
4. Preview appears automatically
5. Save your post

### Method 2: Use URL
1. Find an image online (e.g., Unsplash.com)
2. Copy the image URL
3. Paste in the "Or use URL" field
4. Save your post

**Supported Formats**: JPG, PNG, GIF, WebP

---

## 🎥 Uploading Videos

### Method 1: Upload from Device
1. In the post form, find "Video (Optional)"
2. Click "Choose File" button
3. Select a video file
4. Preview appears automatically
5. Save your post

### Method 2: Use URL
1. Host your video online (YouTube, Vimeo, etc.)
2. Copy the video URL
3. Paste in the "Or use URL" field
4. Save your post

**Maximum Size**: 10MB
**Supported Format**: MP4 (recommended)

---

## ⚠️ Important Limitations

### Browser Storage
- Uploaded files are stored in **localStorage**
- Total storage limit: **5-10MB** per domain
- Large files consume more space

### File Size Recommendations
- **Images**: Keep under 500KB for best performance
- **Videos**: Maximum 10MB, but smaller is better
- **Tip**: Compress images before uploading

### When to Use URLs vs Uploads

**Use Device Upload When:**
- ✅ File is small (under 1MB)
- ✅ You have the file locally
- ✅ Quick and convenient

**Use URL When:**
- ✅ File is large (over 1MB)
- ✅ Video is longer than 30 seconds
- ✅ Want better performance
- ✅ Files already hosted online

---

## 🔧 Best Practices

### For Images:
1. Resize images to 1200x600px before uploading
2. Use online tools to compress:
   - TinyPNG.com
   - CompressJPEG.com
3. Or use free hosting:
   - Unsplash.com (free stock photos)
   - Imgur.com (image hosting)

### For Videos:
1. Keep videos under 10MB
2. Use MP4 format
3. Consider using YouTube or Vimeo:
   - Upload to YouTube
   - Get share link
   - Paste as URL in admin

---

## 🎨 How It Works

1. **File Selection**: You choose a file from your device
2. **Conversion**: File is converted to base64 format
3. **Storage**: Saved in browser's localStorage
4. **Display**: Shows on your website immediately

---

## 💡 Tips for Better Performance

1. **Compress images** before uploading
2. **Use URLs for large files** (videos, high-res images)
3. **Clear old posts** you don't need to free up space
4. **Monitor storage**: Browser will warn if full

---

## 🆘 Troubleshooting

### "Video file is too large" error
- File exceeds 10MB limit
- Compress the video or use URL

### Image doesn't show
- Check file format (should be JPG, PNG, etc.)
- Try using URL instead

### Browser running slow
- Too many large files in storage
- Delete some posts or use URLs

---

## 📊 Storage Calculator

Approximate file sizes in localStorage:

| File Type | Original Size | In Storage |
|-----------|--------------|------------|
| Small image (100KB) | 100KB | ~135KB |
| Medium image (500KB) | 500KB | ~675KB |
| Large image (1MB) | 1MB | ~1.35MB |
| Short video (5MB) | 5MB | ~6.75MB |

**Note**: Base64 encoding increases size by ~33%

---

## 🚀 Future Improvements

For a production website, consider:
- ✅ Cloud storage (Amazon S3, Cloudinary)
- ✅ Backend server for file handling
- ✅ Automatic image optimization
- ✅ CDN for faster loading
- ✅ Unlimited storage

---

**Created by: Dhanraj Sah**
**Silent Voice Nepal - Amplifying Youth Voices**
