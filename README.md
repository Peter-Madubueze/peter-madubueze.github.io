# Peter Madubueze

Public portfolio site for [peter-madubueze.github.io](https://peter-madubueze.github.io). Built with Vite and React.

## Develop

```bash
npm install
npm run dev
```

The dev server listens on port 5173.

```bash
npm run build
npm run preview
```

`npm run check` confirms the visible facts still match the resume, that the approved headshot is `public/peter.jpg`, and that the About portrait is `public/peter-office.jpg`.

## Portrait

The hero uses `public/peter.jpg`. It is framed with a border and shadow, `object-fit: cover`, and `object-position: top center`, so a replacement headshot keeps the head in frame. The About section uses `public/peter-office.jpg` the same way. That office portrait shows Peter holding a mug with the Raccoon Networks paw-print logo. Swap either file and rebuild. The phone number stays off the public page; email and LinkedIn are the contact paths.

## Facts

Copy comes from Peter’s standard resume. Experience bullets, metrics, dates, certifications, and education are reproduced from that resume. Live links he supplied are included for CPP Mastermind, ApexQuant Online, Medium, LinkedIn, and GitHub.

Public GitHub repositories linked from the Projects section are described from their current contents. `aws-terraform-project` contains a Terraform starter for a 3-tier AWS architecture. `serverless-web-scraping` contains a serverless Python scraping service with a local runner and unit tests. `AWS-3-tier-web-application` is architecture documentation only and does not include a CloudFormation template. `genai-rag-demo` and `cloud-security-monitoring-dashboard` currently contain README files only.

The MBA is marked In Progress, as on the resume. Cloud work is described as cloud platforms such as AWS.

## Deploy

GitHub Pages publishes this user site from the default branch `main` at the repository root. The production build is the `dist/` folder. Asset paths are relative, so the same build works at the site root.

```bash
npm run publish-root
```

That command builds the site and copies `dist/` to the repository root, which is where GitHub Pages serves `https://peter-madubueze.github.io`.

`.github/workflows/pages.yml` can also build and deploy `dist/` if Pages is later switched to GitHub Actions.
