# Aidan Dalleck — Engineering Portfolio

A responsive, single-page portfolio built with plain HTML, CSS, and JavaScript for GitHub Pages.

## Customize before publishing

1. **Portrait:** Replace `assets/profile-placeholder.svg` with your photo. The simplest option is to save your photo as `profile.jpg`, then change the portrait image path in `index.html` to `assets/profile.jpg`.
2. **About paragraph:** Edit the intro text in `index.html` to match what you want visitors to know.
3. **Project images:** Replace the three SVG placeholders in `assets/projects/` with your own project photos. Either keep the filenames or update the matching `image` paths in `script.js`.
4. **Project details:** Edit the `projects` array in `script.js`. Each entry has a title, image path, image description, keyword list, project description, and report path.
5. **Reports:** Put each PDF in the `reports/` folder, then set its relative path in `script.js`, for example: `report: "reports/muon-detector-report.pdf"`. Until a report path is supplied, the card displays “Project report link to be added.”
6. **Contact:** Replace the sample email and social links in `index.html` with your actual contact information.

## Add another project

Copy one object inside the `projects` array in `script.js`, paste it at the end of the array, add a comma after the previous object, and update the new project's fields. Upload its image and report into the folders above. The page creates the new card automatically.

Example:

```js
{
  title: "New Project Title",
  image: "assets/projects/new-project.jpg",
  alt: "Photo of the completed project",
  keywords: ["Python", "Signal Processing", "Instrumentation"],
  description: "Describe the problem, what you built, and the results.",
  report: "reports/new-project-report.pdf"
}
```

## Publish with GitHub Pages

1. Create a new public GitHub repository. For a personal site at `https://YOUR-USERNAME.github.io`, name the repository `YOUR-USERNAME.github.io`. You can also use a repository with another name for a project site.
2. Upload the **contents** of this folder to the repository's top level. Make sure `index.html` is at the top level, not inside another nested folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the `main` branch and `/ (root)` folder, then save.
6. After GitHub finishes publishing, use the Pages section to open the live website.

GitHub's official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Notes

- GitHub Pages serves static files. There is no private upload dashboard; to add content, update the repository files on GitHub or on your computer and push the changes.
- Keep the site repository public if you are using GitHub Free. Anything published on the site should be treated as public.
