# Wootenberg Child Guide

## 📋 Table of Contents

1. [Overview](#overview)
2. [System Requirements](#system-requirements)
3. [Installation](#installation)
4. [Directory Structure](#directory-structure)
5. [Development Workflow](#development-workflow)
6. [HTML Blocks System](#html-blocks-system)
7. [Custom Blocks](#custom-blocks)
8. [Build and Compile](#build-and-compile)
9. [Theme Customization](#theme-customization)

---

## 🎯 Overview

**Wootenberg Child** is a child theme of Wootenberg, designed to:

- **Protect customizations** from parent theme updates
- **Extend functionality** of the parent theme
- **Use HTML Blocks System** - Automatically convert HTML to Gutenberg blocks
- **WordPress Scripts** - Use `@wordpress/scripts` for build process
- **PostCSS** - Autoprefixer and CSS processing

### Special Features

✅ **HTML Blocks System** - Write blocks in HTML, automatically convert to Gutenberg blocks  
✅ **Gutenberg Middleware** - Plugin automatically generates block code from HTML  
✅ **3 Custom Blocks**: Block, Hero, Section  
✅ **PostCSS** - Automatic autoprefixer  
✅ **WordPress Scripts** - Official WordPress build tool  

---

## 💻 System Requirements

### WordPress
- **WordPress**: 6.7+ (to use blocks-manifest.php)
- **PHP**: 7.4 or higher

### Node.js & NPM
- **Node.js**: 16.x or higher
- **NPM**: 8.x or higher

### Parent Theme
- **Wootenberg** must be installed and activated

---

## 🚀 Installation

### 1. Install Dependencies

```bash
# Navigate to child theme directory
cd wootenberg-child

# Install dependencies
npm install
```

### 2. Activate Child Theme

1. Ensure **Wootenberg** (parent) is activated
2. Go to **WordPress Admin** → **Appearance** → **Themes**
3. Activate **Wootenberg Child**

### 3. Initial Build

```bash
# Build everything (blocks + assets)
npm run build

# Or build separately
npm run build:blocks  # Build blocks only
npm run build:assets  # Build assets only
```

---

## 📁 Directory Structure

```
wootenberg-child/
├── assets/
│   ├── css/              # Compiled CSS (auto-generated)
│   │   ├── main.css
│   │   ├── main.min.css
│   │   ├── cart.css
│   │   ├── checkout.css
│   │   └── ...
│   ├── js/               # Compiled JavaScript (auto-generated)
│   │   ├── main.js
│   │   ├── main.min.js
│   │   └── ...
│   └── images/           # Images from CSS
│   └── fonts/            # Fonts from CSS
│
├── blocks/
│   ├── build/            # Built blocks (auto-generated)
│   │   ├── blocks-manifest.php
│   │   ├── block/
│   │   ├── hero/
│   │   └── section/
│   └── src/              # Blocks source (auto-generated from HTML)
│       ├── block/
│       ├── hero/
│       └── section/
│
├── src/
│   ├── html-blocks/      # ⭐ HTML blocks (write here)
│   │   ├── block.html
│   │   ├── hero.html
│   │   └── section.html
│   ├── js/               # JavaScript source
│   │   ├── main.js
│   │   ├── cart.js
│   │   └── checkout.js
│   ├── scss/             # SCSS source
│   │   ├── main.scss
│   │   ├── cart.scss
│   │   ├── checkout.scss
│   │   └── base/
│   └── packages/
│       └── gutenberg-middleware/  # Gutenberg Middleware plugin
│
├── inc/
│   └── enqueue.php       # Enqueue scripts & styles
│
├── functions.php          # Main child theme file
├── webpack.config.js     # Webpack configuration
├── postcss.config.js     # PostCSS configuration
└── package.json          # Dependencies and scripts
```

---

## 🔧 Development Workflow

### Development Mode

#### Run Everything (Blocks + Assets)

```bash
# Terminal 1: Watch blocks
npm run dev:blocks

# Terminal 2: Watch assets
npm run dev:assets
```

Or run separately:

```bash
# Watch blocks only
npm run dev:blocks

# Watch assets only (JS + SCSS)
npm run dev:assets
```

### Production Build

```bash
# Build everything
npm run build

# Or build separately
npm run build:blocks
npm run build:assets
```

---

## 🎨 HTML Blocks System

### How It Works

The child theme uses **Gutenberg Middleware** to automatically convert HTML files to Gutenberg blocks:

1. **Write HTML** in `src/html-blocks/`
2. **Gutenberg Middleware** automatically:
   - Parses HTML
   - Generates `block.json`
   - Generates `edit.js`
   - Generates `index.js`
   - Generates `render.php`
3. **Blocks are built** and registered in WordPress

### Create New Block from HTML

#### Step 1: Create HTML File

Create a new file in `src/html-blocks/your-block.html`:

```html
<section>
    <block-controls>
        <toolbar-group>
            <toolbar-button 
                data-bind="yourAttribute" 
                icon="styles"
            ></toolbar-button>
        </toolbar-group>
    </block-controls>
    
    <!-- Block content -->
    <div class="your-block">
        <h2>Your Block Title</h2>
    </div>
</section>
```

#### Step 2: Build Blocks

```bash
npm run build:blocks
# or
npm run dev:blocks
```

#### Step 3: Block Automatically Appears

The block will automatically appear in the Gutenberg editor!

### HTML Blocks Syntax

#### Block Controls

```html
<block-controls>
    <toolbar-group>
        <!-- Toggle button -->
        <toolbar-button 
            data-bind="attributeName" 
            icon="styles"
        ></toolbar-button>
        
        <!-- Dropdown menu -->
        <toolbar-dropdown-menu
            icon="more"
            label="Select option"
            data-bind="direction"
        >
            <toolbar-dropdown-menu-option 
                icon="arrowUp" 
                value="up"
            >Up</toolbar-dropdown-menu-option>
        </toolbar-dropdown-menu>
    </toolbar-group>
</block-controls>
```

#### Data Binding

- `data-bind="attributeName"` - Bind to block attribute
- Attributes are automatically added to `block.json`
- Type is automatically detected (boolean, string, number)

### Example: Hero Block

File `src/html-blocks/hero.html`:

```html
<section>
    <block-controls>
        <toolbar-group>
            <toolbar-button data-bind="darkMode" icon="styles"></toolbar-button>
            <toolbar-dropdown-menu
                icon="more"
                label="Select a direction"
                data-bind="direction"
            >
                <toolbar-dropdown-menu-option icon="arrowUp" value="up">Up</toolbar-dropdown-menu-option>
                <toolbar-dropdown-menu-option icon="arrowRight" value="right">Right</toolbar-dropdown-menu-option>
                <toolbar-dropdown-menu-option icon="arrowDown" value="down">Down</toolbar-dropdown-menu-option>
                <toolbar-dropdown-menu-option icon="arrowLeft" value="left">Left</toolbar-dropdown-menu-option>
            </toolbar-dropdown-menu>
        </toolbar-group>
    </block-controls>
</section>
```

After building, this block will have:
- Attribute `darkMode` (boolean)
- Attribute `direction` (string, default: "up")
- Corresponding toolbar controls

---

## 🧩 Custom Blocks

### Existing Blocks

1. **Block** - Basic block
2. **Hero** - Hero section with dark mode and direction
3. **Section** - Section container

### Editing Blocks

#### Method 1: Edit HTML (Recommended)

Edit HTML file in `src/html-blocks/` and rebuild:

```bash
npm run build:blocks
```

#### Method 2: Edit Generated Code

If you need to edit directly, edit in `blocks/src/`:

- `block.json` - Block metadata
- `edit.js` - Editor component
- `index.js` - Registration
- `render.php` - PHP template

⚠️ **Note**: Code in `blocks/src/` will be overwritten when rebuilding from HTML!

---

## 🏗️ Build and Compile

### JavaScript Files

Files in `src/js/` will be compiled:
- `main.js` → `assets/js/main.js` (dev) / `main.min.js` (prod)
- `cart.js` → `assets/js/cart.js` (dev) / `cart.min.js` (prod)
- `checkout.js` → `assets/js/checkout.js` (dev) / `checkout.min.js` (prod)

### SCSS Files

Files in `src/scss/` will be compiled:
- `main.scss` → `assets/css/main.css` (dev) / `main.min.css` (prod)
- `cart.scss` → `assets/css/cart.css` (dev) / `cart.min.css` (prod)
- `checkout.scss` → `assets/css/checkout.css` (dev) / `checkout.min.css` (prod)

**PostCSS** will automatically:
- Add vendor prefixes (autoprefixer)
- Optimize CSS

### Blocks

Blocks are built from:
1. HTML files in `src/html-blocks/`
2. Generated code in `blocks/src/`
3. Final build in `blocks/build/`

---

## 🎨 Theme Customization

### Add CSS

Add to `src/scss/main.scss`:

```scss
// Your custom styles
.your-class {
  color: #333;
  padding: 20px;
}
```

### Add JavaScript

Add to `src/js/main.js`:

```javascript
// Your custom JavaScript
document.addEventListener('DOMContentLoaded', function() {
  console.log('Child theme loaded!');
});
```

### Override Parent Theme Functions

Add to `functions.php`:

```php
// Override parent function
function wootenberg_child_custom_function() {
    // Your code
}
add_action('wp_enqueue_scripts', 'wootenberg_child_custom_function', 20);
```

### Add Template Override

Create file in child theme with same directory structure as parent:
- `template-parts/header/custom-header.php`
- `footer.php` (override parent footer)

---

## 🔍 Troubleshooting

### Blocks Not Appearing

**Issue**: Blocks don't display in editor

**Solution**:
1. Ensure blocks are built:
```bash
npm run build:blocks
```

2. Check `blocks/build/blocks-manifest.php` exists
3. Clear WordPress cache
4. Check WordPress version >= 6.7

### HTML Blocks Not Converted

**Issue**: HTML changes but block doesn't update

**Solution**:
1. Ensure `npm run dev:blocks` is running or rebuild
2. Check HTML syntax is correct
3. Check console logs when building

### CSS/JS Not Updating

**Issue**: Code changes not reflected on frontend

**Solution**:
1. Ensure `npm run dev:assets` is running
2. Clear browser cache
3. Check files are compiled in `assets/`

### Build Errors

**Issue**: Webpack/WordPress Scripts reports errors

**Solution**:
1. Delete and reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

2. Check Node.js version:
```bash
node -v  # Must be >= 16.x
```

3. Check WordPress Scripts version:
```bash
npm list @wordpress/scripts
```

---

## 📝 Best Practices

### 1. Use HTML Blocks System
- ✅ Write blocks in HTML in `src/html-blocks/`
- ❌ Avoid editing generated code directly in `blocks/src/`

### 2. Organize Code
- Split SCSS into smaller files in `src/scss/base/`
- Use PostCSS for vendor prefixes
- Import parent theme styles if needed

### 3. Block Development
- Test blocks in editor before deployment
- Use `data-bind` correctly
- Document custom attributes

### 4. Performance
- Only import what's needed
- Minify code in production
- Use `npm run build` before deployment

### 5. Child Theme Best Practices
- Don't edit parent theme directly
- Override functions with higher priority
- Keep customizations in child theme

---

## 🆚 Parent vs Child Theme Comparison

| Feature | Parent Theme | Child Theme |
|---------|--------------|-------------|
| Build Tool | Webpack 5 | WordPress Scripts |
| Blocks System | Manual (TSX) | HTML Blocks (Auto) |
| CSS Processing | SCSS only | SCSS + PostCSS |
| Block Registration | `register_block_type` | `blocks-manifest.php` |
| Foundation Sites | ✅ Yes | ❌ No |

---

## 📚 References

- [WordPress Child Themes](https://developer.wordpress.org/themes/advanced-topics/child-themes/)
- [WordPress Scripts](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-scripts/)
- [Gutenberg Block Development](https://developer.wordpress.org/block-editor/)
- [PostCSS](https://postcss.org/)
- [HTML Blocks System](https://github.com/your-repo/gutenberg-middleware)

---

## 🆘 Support

If you encounter issues:
1. Check the Troubleshooting section
2. Check console logs when building
3. Check WordPress debug log
4. Ensure parent theme is activated

---

**Happy child theme development! 🎉**

