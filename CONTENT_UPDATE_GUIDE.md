# Lailahs Website - Content Update Guide

This guide will help you update content on your website without needing to know much about coding!

## 📝 How to Update Menu Items

**File Location**: `/src/app/components/Menu.tsx`

Look for the `menuData` array (around line 5). Each item in the array represents a menu section.

### To Add a New Menu Item:
```tsx
{
  name: "Item Name",
  price: "R45",
  description: "Optional description" // You can remove this line if not needed
}
```

### To Add a New Menu Section:
Copy one of the existing sections and modify it:
```tsx
{
  title: "New Category Name",
  description: "Description of this category",
  image: "URL or path to image",
  items: [
    { name: "Item 1", price: "R40" },
    { name: "Item 2", price: "R45" },
  ]
}
```

## 📞 How to Update Contact Information

**Files to Update**:
- `/src/app/components/Hero.tsx` - Quick info in hero section
- `/src/app/components/OrderForm.tsx` - Contact cards
- `/src/app/components/Footer.tsx` - Footer contact info

Search for:
- Phone: `072 347 8999`
- Email: `lailahessack@gmail.com`
- Instagram: `@Lailahs` or `@Shaziah Essa`
- TikTok: `@Lailahs`

## ⏰ How to Update Opening Hours

**Files to Update**:
- `/src/app/components/Hero.tsx`
- `/src/app/components/Footer.tsx`

Look for the `<Clock>` icon sections and update the times.

## ❓ How to Update FAQs

**File Location**: `/src/app/components/FAQ.tsx`

Find the `faqs` array and add/edit questions:
```tsx
{
  question: "Your question here?",
  answer: "Your detailed answer here."
}
```

## 🎨 How to Change Colors

The website uses an orange theme. To change the main color:

Search for `orange-600` and `orange-` throughout the files and replace with your preferred color:
- `blue-600` for blue theme
- `green-600` for green theme
- `purple-600` for purple theme
- `red-600` for red theme
- etc.

## 🖼️ How to Replace Images

See the guide in `/src/assets/README.md` for detailed instructions on replacing placeholder images with your own food photos.

## 📧 Email Form Functionality

The order form currently uses a "mailto:" link, which means:
- When someone clicks "Send Order", their default email app opens
- The form data is pre-filled in the email
- They can review and send it to your email

**Important**: This requires the customer to have an email app installed. If you want a more sophisticated system that sends emails directly from the website, you would need to set up a backend service (like Supabase or EmailJS).

## 🔗 Social Media Links

**Files to Update**:
- `/src/app/components/Header.tsx`
- `/src/app/components/Footer.tsx`

Update the `href` attributes in the social media links:
```tsx
href="https://instagram.com/YourHandle"
href="https://tiktok.com/@YourHandle"
```

## 📱 Testing Your Website

After making changes:
1. Save all files
2. Refresh your browser
3. Test on both desktop and mobile views
4. Click all links to make sure they work
5. Test the order form

## 🆘 Need Help?

If you're stuck or need to make changes you're not comfortable with, don't hesitate to ask for help!

## ✅ Quick Checklist Before Going Live

- [ ] Replace all placeholder images with your food photos
- [ ] Update all contact information
- [ ] Test the order form
- [ ] Check all social media links work
- [ ] Verify menu items and prices are correct
- [ ] Review FAQ answers
- [ ] Test on mobile phone
- [ ] Ask a friend to place a test order

---

Good luck with your business, Shaziah! 🎉
