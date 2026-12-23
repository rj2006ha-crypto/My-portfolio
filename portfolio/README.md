# Rohith S — Personal Portfolio

A responsive, static portfolio built with plain HTML, CSS and vanilla JavaScript. The visual direction is based on the supplied Astro 3D template (dark navy palette, blue accent, layered glow/orbit treatment and card-based sections), adapted to the facts in the supplied resume.

## Files

All project files are in this single folder; there are no asset or source subfolders.

- `index.html` — portfolio markup
- `style.css` — responsive styling
- `main.js` — mobile navigation and contact form validation/email handoff
- `profile.webp` — supplied profile photograph
- `template-background.jpg` — background asset from the supplied template
- `resume.pdf` — PDF conversion of the supplied resume DOCX
- `resume-original.docx` — original uploaded resume document, preserved unchanged

## Run locally

No package installation or build step is required.

1. Extract the ZIP.
2. Open the `portfolio` folder.
3. Open `index.html` in a browser.

For a local web server, run this command inside the folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Resume

The uploaded resume was a DOCX file, not a PDF. To satisfy the site's `./resume.pdf` download link, `resume.pdf` was created by converting that supplied DOCX to PDF. The original DOCX is also included unchanged as `resume-original.docx`. The download buttons point to `./resume.pdf`.

## Contact form

The form validates required fields and email format, then opens the visitor's default email application with a pre-filled message addressed to `rj2006ha@gmail.com`. It does not claim to send a message and does not use a backend. To receive submissions without the visitor's email app, connect a real form backend or email service and update `main.js`.

## Social profiles

No LinkedIn or GitHub URLs were present in the supplied resume, so no profile links or fabricated URLs have been added.

## Deployment

The project is static. For Vercel, import the folder/repository and set the project root to the folder containing `index.html`. No build command is needed; the output directory is the project root (or use Vercel's static deployment defaults). Ensure `resume.pdf` is deployed alongside `index.html`.
