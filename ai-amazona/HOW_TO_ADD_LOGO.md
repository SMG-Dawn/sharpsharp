# How to Add Your SharpSharp Logo Image

## Step 1: Prepare Your Logo File

1. Make sure your logo image is in one of these formats:
   - PNG (recommended for logos with transparency)
   - SVG (scalable vector graphics)
   - JPG/JPEG (if no transparency needed)

2. Name the file: `logo.png` (or `logo.svg`, `logo.jpg`)

## Step 2: Add the Logo to Your Project

1. **Open your project folder**: `ai-amazona`
2. **Navigate to the `public` folder**: `ai-amazona/public/`
3. **Copy your logo file** into the `public` folder
4. **Rename it to `logo.png`** (or keep your format: `logo.svg`, `logo.jpg`)

## Step 3: Update the Component (if needed)

The logo component is already set up to use `/logo.png`. If your file has a different name or format, update the `src` in:

**File**: `components/layout/sharp-sharp-logo.tsx`

Change this line:
```tsx
src='/logo.png'
```

To match your file:
- `src='/logo.svg'` (if using SVG)
- `src='/logo.jpg'` (if using JPG)
- Or whatever you named it: `src='/your-logo-name.png'`

## Step 4: Adjust Size (Optional)

If the logo is too big or too small, you can adjust the size in the component:

```tsx
width={200}  // Change these values
height={60}  // Change these values
```

Or use CSS classes:
```tsx
className='h-auto w-auto max-h-12 object-contain'  // Adjust max-h-12 to your preferred size
```

## File Structure

Your project should look like this:
```
ai-amazona/
  ├── public/
  │   ├── logo.png        ← Your logo file goes here
  │   ├── images/
  │   └── ...
  ├── components/
  │   └── layout/
  │       └── sharp-sharp-logo.tsx
  └── ...
```

## Supported Formats

- **PNG**: Best for logos with transparency
- **SVG**: Best for scalable logos (no quality loss)
- **JPG/JPEG**: Good for photos, not ideal for logos

## Tips

- For best quality, use PNG or SVG
- Recommended size: 200-400px wide
- Make sure the logo has a transparent background if needed
- The logo will automatically scale to fit the header height

## After Adding the Logo

1. Save the file in the `public` folder
2. The logo will automatically appear on your site
3. No need to restart the server - Next.js will pick it up automatically


