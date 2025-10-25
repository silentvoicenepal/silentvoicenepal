# How to Add New Posts to Silent Voice Nepal

## Quick Guide for Adding Posts

Follow these 3 simple steps to add a new post to your website:

---

## Step 1: Add Post to Homepage (js/main.js)

Open `js/main.js` and find the `newsData` array (around line 30).

Add your new post BEFORE the closing bracket `];`:

```javascript
{
    id: 8,  // Always increment the number (next post would be 8, then 9, etc.)
    title: "Your Post Title Here",
    excerpt: "A short description (2-3 sentences) that appears on the homepage",
    category: "National",  // Choose: National, Sports, Education, Entertainment, or Technology
    author: "Dhanraj Sah",  // Your name or contributor name
    date: "2025-10-24",  // Format: YYYY-MM-DD
    image: "https://images.unsplash.com/your-image-url"  // Find free images at unsplash.com
}
```

**Important:** Add a comma `,` after the previous post, but NOT after your new post!

---

## Step 2: Add Post to Category Page (js/category.js)

Open `js/category.js` and find the `newsData` array (around line 35).

Copy and paste THE EXACT SAME post data from Step 1 here!

---

## Step 3: Add Full Post Content (js/post.js)

Open `js/post.js` and find the `postData` object (around line 33).

Add your full article BEFORE the closing bracket `};`:

```javascript
7: {
    id: 7,  // Same ID as in Step 1 and 2
    title: "Your Post Title Here",  // Same title
    content: `<p>Your full article goes here. You can write multiple paragraphs.</p>
    
    <p>Add another paragraph like this.</p>
    
    <p>Use HTML paragraph tags for formatting.</p>`,
    category: "National",  // Same category
    author: "Dhanraj Sah",  // Same author
    date: "2025-10-24",  // Same date
    image: "https://images.unsplash.com/your-image-url",  // Same image
    likes: 0,
    dislikes: 0,
    shares: 0
}
```

**Important:** Add a comma `,` after the previous post entry!

---

## Finding Free Images

Use these websites for free, high-quality images:

1. **Unsplash**: https://unsplash.com
2. **Pexels**: https://pexels.com
3. **Pixabay**: https://pixabay.com

**Image URL Format:**
- Right-click on an image → Copy image address
- Use the full URL starting with `https://`

---

## Categories Available

Choose one of these categories for your post:
- `National` - Nepal news and politics
- `Sports` - Sports and athletics
- `Education` - Education and learning
- `Entertainment` - Culture, music, arts
- `Technology` - Tech and innovation

---

## Date Format

Always use this format: `YYYY-MM-DD`
- ✅ Correct: `2025-10-24`
- ❌ Wrong: `24/10/2025` or `Oct 24, 2025`

---

## Example: Complete New Post

Here's a complete example of adding a post about "New Hospital Opens in Kathmandu":

### In js/main.js and js/category.js:
```javascript
{
    id: 8,
    title: "New Modern Hospital Opens in Kathmandu",
    excerpt: "A state-of-the-art medical facility with 200 beds opens its doors in the heart of Kathmandu, promising better healthcare for residents.",
    category: "National",
    author: "Dhanraj Sah",
    date: "2025-10-25",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d"
}
```

### In js/post.js:
```javascript
8: {
    id: 8,
    title: "New Modern Hospital Opens in Kathmandu",
    content: `<p>A new modern hospital has opened in Kathmandu Valley, marking a significant step forward in Nepal's healthcare infrastructure. The 200-bed facility features state-of-the-art equipment and trained medical professionals.</p>
    
    <p>The hospital will serve thousands of residents in the capital and surrounding areas, offering specialized services in cardiology, pediatrics, and emergency care.</p>
    
    <p>"This hospital represents our commitment to providing world-class healthcare to all Nepalis," said the hospital director during the inauguration ceremony.</p>`,
    category: "National",
    author: "Dhanraj Sah",
    date: "2025-10-25",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d",
    likes: 0,
    dislikes: 0,
    shares: 0
}
```

---

## Tips for Writing Posts

1. **Title**: Keep it clear and engaging (50-70 characters)
2. **Excerpt**: Write 2-3 sentences summarizing the story
3. **Content**: 
   - Use multiple paragraphs (wrapped in `<p>` tags)
   - Make it informative and engaging
   - Aim for 200-500 words
4. **Images**: Choose relevant, high-quality images
5. **Category**: Pick the most appropriate category

---

## After Adding a Post

1. Save all three files (main.js, category.js, post.js)
2. Refresh your website in the browser
3. Check the homepage to see your new post
4. Click "Read More" to verify the full article displays correctly

---

## Need Help?

Contact: silentvoice.np@gmail.com

---

**Created by Dhanraj Sah | Silent Voice Nepal**
