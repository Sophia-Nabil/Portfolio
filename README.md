<<<<<<< HEAD
# Sophia Nabil · Front-end Engineer Portfolio

A static React portfolio with website and e-commerce project walkthroughs.

## Personalize it

- Edit `src/portfolio.js` with your name, headline, bio, skills, email, and projects. For WhatsApp, set `profile.whatsapp` to your number in international format, including its country code. The contact icons become clickable when the corresponding information is filled in.
- Add or edit projects in the `projects` array. Give each project a unique `id`. Add project information in `about` or `brief`, your contribution in `approach`, and your published website URL in `previewUrl`.
- Add your project images under `public/projects/` and use paths such as `projects/my-site.webp` in each project’s `image` and optional `backgroundImage` fields. An HTTPS image URL also works. If `backgroundImage` is empty, the full project page uses the card image. Add alt text in `imageAlt` and `backgroundImageAlt`.
- The homepage slider uses the first five eligible projects in list order and advances every three seconds. Set `featured: false` for projects that belong only in the full directory. **View all projects** lists every entry. Case study links can be opened directly or shared.

The **View CV** link opens the PDF in a new tab. To update the PDF, replace `public/sophia-nabil-cv.pdf`.

## Run locally

Use Node.js 20.19+ within the 20.x release line, or 22.12 or newer. Open the project folder in a terminal and run:

```sh
npm ci
npm run dev
```

Open the **Local** URL shown in the terminal. Save changes in `src/` and Vite refreshes the running page. The root `index.html` is the Vite entry point. Keep downloaded standalone previews outside the project.

Use `npm run build` to create a fresh production copy in `dist/`.

## Publish to GitHub Pages

1. Push the project contents to a GitHub repository on the `main` branch. Include the hidden `.github` directory.
2. Go to **Settings → Pages**, and select **GitHub Actions** as the source.
3. Under **Actions → Deploy portfolio to GitHub Pages**, run the workflow if it has not started. Future pushes to `main` deploy automatically.
4. Get the live link from the workflow or the Pages settings.

The deploy workflow builds the source with Node 22.
=======
# Portfolio
Sophia Nabil’s front-end developer portfolio, built with React and Vite. It features nine project case studies, live demos, and a downloadable CV
>>>>>>> 53e1862698d22f9e37101b0ee786b92488fb26bf
