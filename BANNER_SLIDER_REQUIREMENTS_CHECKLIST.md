# Banner Slider Requirements Checklist

## Client Requirements for Banner Slider (Web + Responsive)

---

## ✅ Implementation Checklist

### 1. **Horizontal Scroll Direction**
- [ ] Change banner movement from **vertical** to **horizontal** scroll
- [ ] Verify banners slide left/right instead of up/down
- [ ] Ensure horizontal layout works on all screen sizes
- [ ] Test that horizontal scrolling feels natural and smooth

---

### 2. **Active Banner Highlighting**
- [ ] **Active banner** should be clearly highlighted/emphasized
- [ ] **Other banners** should be slightly blurred (using CSS `filter: blur()` or opacity)
- [ ] Active banner should have higher opacity (e.g., 100%)
- [ ] Inactive banners should have reduced opacity (e.g., 60-70%) and slight blur
- [ ] Smooth transition when banner becomes active/inactive
- [ ] Highlight effect should be visually distinct but not jarring

**Visual States:**
- [ ] Active banner: Full opacity, no blur, possibly scale up slightly
- [ ] Inactive banners: Reduced opacity (60-70%), slight blur (2-4px), possibly scale down slightly

---

### 3. **Auto-Scroll Functionality**
- [ ] Auto-scroll moves to next banner every **1-2 seconds** (recommend 1.5 seconds)
- [ ] Auto-scroll should **loop back** to first banner after the last one
- [ ] Auto-scroll should pause when user hovers over the slider
- [ ] Auto-scroll should resume when user moves mouse away
- [ ] Auto-scroll should pause when user manually navigates (clicks next/prev)
- [ ] Auto-scroll should resume after manual navigation (after 3-5 seconds)
- [ ] Auto-scroll should work smoothly without janky transitions

**Timing Configuration:**
- [ ] Delay: 1500ms (1.5 seconds) - adjustable between 1-2 seconds
- [ ] Transition speed: Smooth (500-800ms)
- [ ] Loop: Enabled (infinite loop)

---

### 4. **Manual Controls**
- [ ] **Next button** - moves to next banner
- [ ] **Previous button** - moves to previous banner
- [ ] Buttons should be clearly visible and accessible
- [ ] Buttons should have hover effects
- [ ] Buttons should be disabled/hidden when appropriate (e.g., loading)
- [ ] Buttons should work on both desktop and mobile
- [ ] Buttons should be positioned appropriately (left/right sides or bottom)

**Button Design:**
- [ ] Visible on all screen sizes
- [ ] Accessible (keyboard navigation, ARIA labels)
- [ ] Clear visual indication (arrows, icons)
- [ ] Hover/active states

---

### 5. **Mouse Scrolling Support**
- [ ] Enable **horizontal mouse wheel scrolling** to navigate banners
- [ ] Mouse wheel scroll left/right should move to previous/next banner
- [ ] Smooth scroll behavior (not jumpy)
- [ ] Scroll should work on trackpad (two-finger swipe)
- [ ] Scroll should work on mouse wheel (horizontal scroll if supported)
- [ ] Prevent vertical page scroll when scrolling horizontally on banner slider
- [ ] Touch/swipe support for mobile devices

**Scroll Behavior:**
- [ ] Horizontal mouse wheel → Next/Previous banner
- [ ] Trackpad swipe → Next/Previous banner
- [ ] Touch swipe (mobile) → Next/Previous banner
- [ ] Smooth scroll animation

---

## 🎨 Visual & UX Requirements

### Visual States
- [ ] Active banner: Clear, sharp, highlighted
- [ ] Inactive banners: Slightly blurred, reduced opacity
- [ ] Smooth transitions between states
- [ ] No flickering or janky animations

### Responsive Design
- [ ] Works on **desktop** (1920px, 1366px, etc.)
- [ ] Works on **tablet** (768px, 1024px)
- [ ] Works on **mobile** (375px, 414px, etc.)
- [ ] Touch-friendly controls on mobile
- [ ] Appropriate sizing for each screen size

### Performance
- [ ] Smooth 60fps animations
- [ ] No lag or stuttering
- [ ] Fast load times
- [ ] Optimized images/assets

---

## 🔧 Technical Implementation Checklist

### Swiper Configuration
- [ ] `direction: 'horizontal'` (or default)
- [ ] `slidesPerView: 1` (one banner at a time)
- [ ] `autoplay: { delay: 1500, disableOnInteraction: false }`
- [ ] `loop: true` (infinite loop)
- [ ] `navigation: true` (next/prev buttons)
- [ ] `mousewheel: { enabled: true, forceToAxis: true }`
- [ ] `speed: 800` (smooth transition)

### CSS Styling
- [ ] Active slide: `opacity: 1`, `filter: blur(0)`
- [ ] Inactive slides: `opacity: 0.6-0.7`, `filter: blur(2-4px)`
- [ ] Smooth transitions: `transition: all 0.3s ease`
- [ ] Responsive breakpoints for different screen sizes

### JavaScript/React
- [ ] Auto-scroll pause on hover
- [ ] Auto-scroll pause on manual navigation
- [ ] Loop functionality working correctly
- [ ] Event handlers for mouse wheel
- [ ] Touch/swipe event handlers

---

## 📱 Mobile-Specific Requirements

- [ ] Touch swipe gestures work smoothly
- [ ] Auto-scroll works on mobile
- [ ] Manual controls (buttons) are touch-friendly
- [ ] No accidental vertical scrolling when swiping horizontally
- [ ] Appropriate sizing for mobile screens
- [ ] Performance optimized for mobile devices

---

## ✅ Testing Checklist

### Functionality Testing
- [ ] Auto-scroll works correctly
- [ ] Auto-scroll loops back to first banner
- [ ] Next/Previous buttons work
- [ ] Mouse wheel scrolling works
- [ ] Touch swipe works on mobile
- [ ] Active banner highlighting works
- [ ] Blur effect on inactive banners works
- [ ] Pause on hover works
- [ ] Resume after pause works

### Cross-Browser Testing
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

### Responsive Testing
- [ ] Desktop (1920px+)
- [ ] Laptop (1366px)
- [ ] Tablet (768px-1024px)
- [ ] Mobile (375px-414px)
- [ ] Small mobile (320px)

### Performance Testing
- [ ] Smooth animations (60fps)
- [ ] No memory leaks
- [ ] Fast load times
- [ ] No janky scrolling

---

## 🎯 Priority Levels

### High Priority (Must Have)
1. ✅ Horizontal scroll direction
2. ✅ Active banner highlighting
3. ✅ Auto-scroll (1-2 seconds)
4. ✅ Loop functionality
5. ✅ Manual controls (next/prev buttons)

### Medium Priority (Should Have)
6. ✅ Mouse wheel scrolling
7. ✅ Blur effect on inactive banners
8. ✅ Pause on hover
9. ✅ Responsive design

### Low Priority (Nice to Have)
10. ✅ Touch swipe gestures
11. ✅ Smooth transitions
12. ✅ Visual effects (scale, shadows)

---

## 📝 Notes

- **Auto-scroll timing**: Recommend 1.5 seconds (1500ms) as it's in the middle of 1-2 seconds range
- **Blur amount**: Start with 2-3px blur, adjust based on visual feedback
- **Transition speed**: 500-800ms for smooth but not slow transitions
- **Loop**: Should be seamless, no visible jump from last to first banner

---

## 🔄 Current Status

- [ ] Not Started
- [ ] In Progress
- [ ] Testing
- [ ] Completed
- [ ] Client Approved

---

**End of Checklist**


