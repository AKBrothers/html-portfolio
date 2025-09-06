Meme Studio – Dynamic Meme Generator

Tech stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- fabric.js v6 for canvas editing
- React Dropzone for drag-and-drop uploads
- Next.js API route for temporary uploads

Features
- Upload your own image or pick from preloaded templates
- Top/bottom captions, draggable, resizable, editable
- Font family, size, fill, stroke, uppercase toggle
- Client-side rendering in HTML Canvas via fabric.js
- Download PNG or share via Web Share API (with fallback)
- Responsive UI, toasts for errors/success

Getting started
```bash
npm install
npm run dev
```
Visit http://localhost:3000

Adding templates
- Add an image to `public/templates/`
- Update `src/lib/templates.ts` with `{ id, name, imagePath, width, height }`

Uploads/Deployment notes
- Upload endpoint writes to `public/uploads` in dev. On serverless hosts, consider writing to `/tmp` or using object storage (S3, R2). This demo keeps uploads ephemeral.
- Deploy to Vercel or Netlify out of the box.
