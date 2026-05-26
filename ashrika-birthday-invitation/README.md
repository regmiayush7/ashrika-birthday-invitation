# 🎂 Ashrika Turns 8 - Birthday Invitation Website

A beautiful, interactive birthday invitation website with luxury gold and green theme, perfect for sharing on WhatsApp and social media!

## Features

✨ **Premium Design Elements**
- Luxury gold (#D4AF37) and elegant green (#2D5016) color scheme
- Responsive design optimized for mobile devices
- Smooth animations and transitions

🎉 **Interactive Features**
- Opening "You're Invited!" popup
- Live countdown timer to June 4, 2026
- Floating balloons and confetti animations
- Background music toggle
- Floating animation effects

📱 **Sharing & RSVP**
- One-click WhatsApp RSVP
- Email RSVP option
- Social media share buttons (WhatsApp, Facebook)
- Perfect for WhatsApp status and sharing

💬 **Engagement**
- Blessings and birthday wishes section
- Add custom birthday messages (saved in browser)
- Event details with Google Maps integration
- Beautiful message cards

## File Structure

```
ashrika-birthday-invitation/
├── index.html          # Main HTML file
├── style.css           # Styling with gold + green theme
├── script.js           # Interactive features and animations
├── images/
│   └── ashrika.jpg     # Hero image (add here)
└── README.md           # This file
```

## Setup Instructions

### 1. Add the Hero Image
1. Take the photo of Ashrika you have
2. Save it as `ashrika.jpg` in the `images/` folder
3. The image should ideally be a portrait or close-up photo for best results
4. Recommended dimensions: 400x500px (will be responsive)

### 2. Open the Website
Simply open `index.html` in any modern web browser:
- Chrome/Edge/Firefox/Safari
- Double-click the file, or
- Right-click → Open with → Choose your browser

### 3. Customize (Optional)

#### Change Event Details
Edit the event details section in `index.html`:
```html
<p>June 4, 2026</p>
<p>5:00 PM - 8:00 PM</p>
<p>Birthday Palace</p>
```

#### Update Google Maps Location
Replace the Maps link in `index.html`:
```html
<a href="https://maps.google.com/?q=YOUR_LOCATION" target="_blank">
```

#### Add Your Own Messages
Pre-populate blessing messages by editing the `.blessing-card` divs in `index.html`

#### Change Color Theme
Edit the CSS variables in `style.css`:
```css
:root {
    --gold: #D4AF37;
    --green: #2D5016;
    /* ... other colors ... */
}
```

## Features Explained

### Opening Popup
- Displays once per browser session
- Click "Let's Go!" to continue
- Sets a great first impression

### Countdown Timer
- Updates every second
- Shows Days, Hours, Minutes, Seconds
- Automatically updated for June 4, 2026

### Music Toggle
- Gold button in top-right corner
- Click to play/pause background music
- Music plays from web source (no download needed)

### Confetti Animation
- Triggers on page load
- Creates additional bursts on button clicks
- Double-click anywhere for instant confetti

### Floating Balloons
- Continuous animation throughout the page
- Gold and green colored balloons
- Gentle floating effect

### Message Section
- View pre-written blessings
- Click "Add Your Wishes" to write a message
- Messages are saved in your browser's local storage
- Perfect for guests to add personalized wishes

### RSVP Options
- **WhatsApp**: Direct link to WhatsApp with pre-filled message
- **Email**: Opens default email client with invite details
- Mobile-friendly for easy sharing

## Mobile Optimization

The website is fully responsive and works great on:
- ✅ iPhones and iPads
- ✅ Android phones and tablets
- ✅ Desktop browsers
- ✅ WhatsApp browser and links

## Sharing on WhatsApp

1. Copy the website link/path
2. Share via WhatsApp status or message
3. Friends can open directly from the link
4. All features work on mobile browsers

## Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers

## Tips for Best Results

1. **Image Quality**: Use a clear, high-resolution photo of Ashrika
2. **Lighting**: Portrait with soft lighting works best
3. **Customization**: Update all event details for accuracy
4. **Sharing**: Test the website on your phone before sharing
5. **Messages**: Encourage guests to add birthday wishes

## Technical Details

- **Pure HTML/CSS/JavaScript** - No dependencies or build required
- **Local Storage** - Messages saved in browser (not on server)
- **Responsive Design** - Mobile-first approach
- **Animation Performance** - Optimized for smooth 60 FPS
- **Accessibility** - Font Awesome icons for better compatibility

## Troubleshooting

### Image Not Showing
- Make sure the image is named `ashrika.jpg`
- Place it in the `images/` folder
- Check that the image format is JPG/JPEG

### Music Not Playing
- Check browser audio permissions
- Some browsers require user interaction before playing
- Click the music button to start playing

### Messages Not Saving
- Messages are saved in browser storage
- Different browsers/devices have separate storage
- Clearing browser cache will delete saved messages
- For permanent storage, consider cloud services

## Browser Compatibility Notes

- Works offline (no internet required except for Google Maps links)
- Music streaming requires internet connection
- Confetti and animations require JavaScript enabled

## Future Enhancements

You can add:
- Server-side message storage
- Guest list management
- Photo gallery
- Gift registry
- Virtual greeting video
- Dark mode theme

## License

This website is created for personal use. Feel free to customize and share!

---

**Made with 💚 and 💛 for Ashrika's 8th Birthday!**
# Ashrika-s-Birthday
