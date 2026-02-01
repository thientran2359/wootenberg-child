# Quick Reference - Wootenberg Child

## 🚀 Common Commands

```bash
# Development (watch mode)
npm run dev:blocks    # Watch blocks
npm run dev:assets   # Watch assets (JS + SCSS)

# Production build
npm run build        # Build everything
npm run build:blocks # Build blocks only
npm run build:assets # Build assets only
```

## 📂 Important Files

### Source Files (Edit here)
- `src/html-blocks/*.html` - ⭐ HTML blocks (auto-convert)
- `src/js/main.js` - Main JavaScript
- `src/scss/main.scss` - Main CSS
- `functions.php` - PHP functions

### Generated Files (Auto-generated)
- `blocks/src/` - Blocks generated from HTML
- `blocks/build/` - Built blocks
- `assets/css/` - Compiled CSS
- `assets/js/` - Compiled JavaScript

## 🎨 HTML Blocks System

### Create New Block

1. Create file `src/html-blocks/your-block.html`:
```html
<section>
    <block-controls>
        <toolbar-button data-bind="myAttr" icon="styles"></toolbar-button>
    </block-controls>
    <div>Your content</div>
</section>
```

2. Build:
```bash
npm run build:blocks
```

3. Block automatically appears in editor!

### HTML Syntax

```html
<!-- Toggle button -->
<toolbar-button data-bind="attributeName" icon="styles"></toolbar-button>

<!-- Dropdown -->
<toolbar-dropdown-menu data-bind="direction" icon="more">
    <toolbar-dropdown-menu-option value="up">Up</toolbar-dropdown-menu-option>
</toolbar-dropdown-menu>
```

## 🔧 Customization

### Add CSS
```scss
// src/scss/main.scss
.your-class {
  // styles
}
```

### Add JavaScript
```javascript
// src/js/main.js
document.addEventListener('DOMContentLoaded', function() {
  // code
});
```

### Override Parent Function
```php
// functions.php
function your_function() {
    // override code
}
add_action('hook', 'your_function', 20);
```

## 🧩 Existing Blocks

- **block** - Basic block
- **hero** - Hero with dark mode & direction
- **section** - Section container

## ⚡ Quick Fixes

### Clear Cache
```bash
rm -rf node_modules
npm install
```

### Rebuild Everything
```bash
npm run build
```

### Check Node Version
```bash
node -v  # Must be >= 16.x
```

## 📝 Important Notes

- ✅ **Edit**: `src/html-blocks/`, `src/js/`, `src/scss/`
- ❌ **Don't edit**: `blocks/src/` (will be overwritten)
- 🔄 **Always run** `npm run dev:blocks` when working with blocks
- 🚀 **Run** `npm run build` before deployment
- ⚠️ **Parent theme** must be activated first

## 🆚 Differences from Parent Theme

| | Parent | Child |
|---|---|---|
| Build | Webpack | WordPress Scripts |
| Blocks | TSX manual | HTML auto |
| CSS | SCSS | SCSS + PostCSS |
| Foundation | ✅ | ❌ |

