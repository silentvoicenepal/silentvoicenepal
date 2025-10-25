# Admin Panel - How to Use

## 🔑 Login

1. Go to: `admin/login.html`
2. Username: `dhanrajsah`
3. Password: `Dhanuu@8591`

## ✏️ Add a New Post

1. Login to admin panel
2. Click "Manage Posts" in sidebar
3. Click "Add New Post" button
4. Fill in the form:
   - **Title**: Your news title
   - **Category**: Choose from dropdown (National, Sports, Education, Entertainment, Technology)
   - **Author**: Your name (e.g., Dhanraj Sah)
   - **Featured Image**: 
     - Click "Choose File" to upload from your device (RECOMMENDED)
     - OR paste image URL
   - **Video** (Optional):
     - Click "Choose File" to upload video from your device
     - OR paste video URL
     - Maximum video size: 10MB
   - **Excerpt**: Short description (2-3 sentences)
   - **Content**: Full article (use HTML tags like `<p>` for paragraphs)
5. Click "Save Post"

### 📸 Image & Video Tips:
- **Images**: JPG, PNG, GIF formats supported
- **Videos**: MP4 format recommended (max 10MB)
- Uploaded files are converted to base64 and stored in browser
- For better performance with large files, use URLs from image hosting sites

## 📝 Edit a Post

1. Go to "Manage Posts"
2. Find the post you want to edit
3. Click "Edit" button
4. Update the information
5. Click "Save Post"

## 🗑️ Delete a Post

1. Go to "Manage Posts"
2. Find the post you want to delete
3. Click "Delete" button
4. Confirm deletion

## 💡 Important Notes

- All posts are saved in your browser's **localStorage**
- **Storage limit**: About 5-10MB depending on browser
- **Images & Videos**: Uploaded files are converted to base64 (increases size)
- **Recommendation**: For large files, use URLs from:
  - Images: https://unsplash.com, https://imgur.com
  - Videos: YouTube, Vimeo (embed links)
- Posts will appear on the website immediately after saving
- If you clear your browser data, posts will be lost
- For a real website, you'll need a backend database (Firebase, etc.)

## 🎯 What Works Now

✅ Add new posts from admin panel
✅ Upload images from your device
✅ Upload videos from your device (max 10MB)
✅ Use image/video URLs instead of uploads
✅ Preview uploaded images/videos before saving
✅ Edit existing posts
✅ Delete posts
✅ Posts appear on homepage immediately
✅ Posts appear in category pages
✅ Individual post pages work
✅ Video playback on post pages
✅ Dark/light mode toggle

## 📱 Viewing Your Posts

After adding a post in admin panel:
1. Go back to homepage (index.html)
2. Your new post will appear at the top
3. Click "Read More" to see full article

---

**Created by: Dhanraj Sah**
**Silent Voice Nepal**
