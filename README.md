# Vertical Slide Content

A responsive, modern vertical slide showcase with smooth animations and multiple navigation methods. Perfect for displaying room collections, portfolio items, or any vertical scrolling content gallery.

## Features

- **Vertical Slide Navigation**: Smooth scroll-based transitions between slides
- **Multiple Navigation Methods**:
  - Mouse wheel scrolling
  - Arrow keys (↑/↓)
  - Touch swipe gestures (mobile)
  - Click buttons (up/down)
- **Fully Responsive Design**:
  - Desktop: Side-by-side layout (35% content, 65% images)
  - Tablet (≤1024px): Adjusted proportions
  - Mobile (≤768px): Stacked vertical layout
  - Small screens (≤480px): Optimized spacing and controls
- **Smooth Animations**: 1-second ease-in-out transitions
- **Accessibility Features**: ARIA labels, keyboard navigation, focus states
- **Professional UI**:
  - Styled navigation buttons with hover/active states
  - Modern typography and spacing
  - Subtle shadows and visual feedback

## Project Structure

```
.
├── index.html          # HTML structure with room content
├── style.css           # Responsive styling and animations
├── script.js           # JavaScript logic and event handlers
└── README.md          # Project documentation
```

## How to Use

1. **Open in Browser**: Simply open `index.html` in any modern web browser
2. **Navigate Between Slides**:
   - **Mouse Wheel**: Scroll up/down on the page
   - **Keyboard**: Press ↑ (up arrow) or ↓ (down arrow)
   - **Touch**: Swipe up/down on mobile devices
   - **Buttons**: Click the up/down buttons at the center

## Content

The project includes 4 rooms with images:

1. **Bedroom** - Modern bedroom design
2. **Livingroom** - Contemporary living space
3. **Kitchen** - Modern kitchen setup
4. **Restroom** - Modern bathroom design

Each slide features:
- A colored text panel on the left (35% width on desktop)
- A high-quality background image on the right (65% width on desktop)
- Smooth synchronized transitions

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

| Screen Size | Layout | Content Width |
|-----------|--------|---|
| Desktop (>1024px) | Side-by-side | Left: 35%, Right: 65% |
| Tablet (768-1024px) | Side-by-side | Left: 40%, Right: 60% |
| Mobile (≤768px) | Stacked | Full width, 50vh each |
| Small Mobile (≤480px) | Stacked | Full width with optimized spacing |

## Customization

### Adding New Slides

1. Add a new `<div>` in `.left-content` with background color and text
2. Add a corresponding `<div>` in `.right-content` with a background image URL

```html
<!-- Left Content -->
<div style="background-color: #your-color">
  <h1>Room Name</h1>
  <p>Room description</p>
</div>

<!-- Right Content -->
<div style="background-image: url(your-image-url);"></div>
```

### Styling

- **Button Styling**: Modify `.slider-container .action-button button` in `style.css`
- **Colors**: Update inline `background-color` styles on left content divs
- **Fonts**: Change `font-family` in `body` selector

### Animation Speed

Change the transition duration by modifying the CSS:
```css
.left-content div, .right-content {
  transition: transform 1s ease-in-out; /* Change 1s to your desired duration */
}
```

## Dependencies

- **Font Awesome** (CDN): For up/down arrow icons
- No npm dependencies required

## Technical Details

### JavaScript Features

- **Transition Lock**: Prevents multiple simultaneous transitions
- **Touch Support**: Detects swipe direction and distance (minimum 50px)
- **Window Resize Handler**: Maintains proper positioning on orientation change
- **Event Prevention**: Prevents default wheel scroll behavior for smooth custom scrolling

### Performance

- Hardware-accelerated CSS transforms for smooth animations
- Event debouncing for transition lock
- Minimal DOM manipulation

## Tips

- Use high-quality images (optimized for web) for best performance
- Keep text descriptions concise for better mobile display
- Test on various devices to ensure content looks good
- Consider lazy-loading images for larger projects

## License

Free to use and modify for personal and commercial projects.

## Support

If you encounter any issues:
1. Ensure JavaScript is enabled
2. Clear browser cache and refresh
3. Test on a modern browser (Chrome, Firefox, Safari, Edge)
4. Check console for any JavaScript errors (F12 → Console tab)
