<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0D1117,50:1E3A5F,100:2563EB&height=200&section=header&text=IIT%20ID%20Card%20Generator&fontSize=48&fontColor=FFFFFF&fontAlignY=38&desc=Generate%20Professional%20ID%20Cards%20in%20Seconds&descAlignY=58&descSize=18&animation=fadeIn" width="100%"/>

<br/>

<!-- Tech Badges -->
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

<br/>

<!-- Meta Badges -->
![GitHub License](https://img.shields.io/github/license/Armaan582/iit-id-card-generator?style=flat-square&color=2563EB)
![Last Commit](https://img.shields.io/github/last-commit/Armaan582/iit-id-card-generator?style=flat-square&color=22c55e)
![Repo Size](https://img.shields.io/github/repo-size/Armaan582/iit-id-card-generator?style=flat-square&color=f59e0b)
![Stars](https://img.shields.io/github/stars/Armaan582/iit-id-card-generator?style=flat-square&color=facc15)
![Forks](https://img.shields.io/github/forks/Armaan582/iit-id-card-generator?style=flat-square&color=8b5cf6)
![Issues](https://img.shields.io/github/issues/Armaan582/iit-id-card-generator?style=flat-square&color=ef4444)
[![Deploy Status](https://img.shields.io/badge/Deploy-Live%20on%20Vercel-00C7B7?style=flat-square&logo=vercel)](https://iit-id-card-generator.vercel.app/)

<br/>

<a href="https://iit-id-card-generator.vercel.app/">
  <img src="https://img.shields.io/badge/🚀%20Live%20Demo-Visit%20Now-2563EB?style=for-the-badge" alt="Live Demo"/>
</a>
&nbsp;&nbsp;
<a href="https://github.com/Armaan582/iit-id-card-generator">
  <img src="https://img.shields.io/badge/📂%20GitHub%20Repo-View%20Code-1f2937?style=for-the-badge&logo=github" alt="GitHub Repository"/>
</a>

<br/><br/>

</div>

---

## 📌 About

**IIT ID Card Generator** is a modern, lightweight web application built to eliminate the manual effort involved in creating institutional ID cards. Whether you're an administrator managing hundreds of student records or a developer looking for a clean bulk-export solution, this tool was built with you in mind.

Instead of designing cards one at a time, simply upload an Excel sheet with student details, attach the corresponding photographs, and the system handles the rest — generating accurate, print-ready ID cards instantly.

> **Who is this for?**
> College administrators, departmental coordinators, internship program managers, and developers who need a fast and reliable ID card generation pipeline without complex infrastructure.

**Why this project stands out:**
- Zero external dependencies on the frontend — pure HTML, CSS, and Vanilla JS
- Serverless backend via Vercel — no servers to manage, no uptime to worry about
- Runs entirely in the browser with near-instant previews
- Clean, professional card output ready for print or digital use

---

## ✨ Features

| Feature | Description |
|---|---|
| 📊 **Excel Import** | Upload `.xlsx` / `.xls` files with student data and auto-parse all records in bulk |
| 🖼️ **Student Image Upload** | Attach individual or bulk student photographs linked to their records |
| 👁️ **Live Preview** | Instantly preview generated ID cards before exporting — what you see is what you get |
| 🆔 **Automatic ID Generation** | Auto-generates unique, sequential ID numbers following institutional format |
| 📄 **High-Quality PDF Export** | Export pixel-perfect, print-ready PDF ID cards with no quality loss |
| 📱 **Responsive Design** | Fully optimized for desktops, tablets, and mobile screens |
| ⚡ **Fast Performance** | Processes large Excel datasets without any lag or loading delays |
| 🪶 **Lightweight** | No bloated libraries — lean codebase with minimal load time |
| 🎨 **Clean UI** | Minimal, distraction-free interface designed for productivity |
| 🌐 **Cross-Browser Support** | Works seamlessly on Chrome, Firefox, Edge, Brave, Opera, and Safari |

---

## 🛠️ Technology Stack

<div align="center">

| Layer | Technology | Purpose |
|---|---|---|
| 🎨 **Frontend** | HTML5 | Markup and document structure |
| 🎨 **Frontend** | CSS3 | Styling, layout, and responsive design |
| ⚙️ **Frontend** | JavaScript (Vanilla) | Logic, DOM manipulation, data processing |
| ☁️ **Backend** | Vercel Serverless Functions | API endpoints, server-side operations |
| 🚀 **Deployment** | Vercel | Hosting, CI/CD, edge delivery |

</div>

---

## 📁 Folder Structure

```
iit-id-card-generator/
│
├── 📂 api/                              # Vercel Serverless Functions
│   └── drive-image.js                  # Google Drive image proxy API
│
├── 🖼️ BG image.png                      # Background image for ID card
├── 🖼️ Border-removebg-preview.png       # Border asset (background removed)
├── 🖼️ IIt_Logo-removebg-preview.png     # IIT Logo variant 1 (transparent)
├── 🖼️ IIt_Logo2-removebg-preview.png    # IIT Logo variant 2 (transparent)
├── 🖼️ IIT_Ropar_Logo-removebg.png       # IIT Ropar official logo (transparent)
├── 🖼️ sensrs-footer-logo.png            # SEnSRS footer branding logo
├── 🖼️ sensrs-id-card-recreated.png      # ID card design reference / preview
│
├── ⚙️ sensrs-id-card-exact-copy.js      # Core ID card generation logic
├── 🌐 index.html                        # Main application entry point
├── 🌐 old-index.html                    # Legacy version (archived)
├── 🎨 style.css                         # Main stylesheet
│
├── 📦 package.json                      # Project metadata & dependencies
├── 📦 package-lock.json                 # Dependency lock file
└── 📄 README.md                         # Project documentation
```

---

## 🚀 Installation & Setup

### Option 1 — Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/Armaan582/iit-id-card-generator.git

# 2. Navigate to the project directory
cd iit-id-card-generator

# 3. Open the application
# Simply open index.html in your browser
open index.html
# or on Windows:
start index.html
```

> No build step, no package installation — just clone and open. It's that simple.

---

### Option 2 — Deploy on Vercel

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy the project
vercel

# Follow the prompts — your project will be live in under a minute
```

Alternatively, click the button below for one-click deployment:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Armaan582/iit-id-card-generator)

---

## 📖 How to Use

<details>
<summary><strong>Step-by-step walkthrough (click to expand)</strong></summary>

<br/>

**Step 1 — Upload Excel File** 📊

Prepare your Excel sheet (`.xlsx` or `.xls`) with the following columns:

| Column | Description |
|---|---|
| `ID Number` | Unique student/intern identifier |
| `Name` | Full name of the student |
| `Father's Name` | Father's full name |
| `Date of Birth` | In `DD/MM/YYYY` format |
| `Department` | Department name |
| `Date of Issue` | Card issue date |
| `Contact` | Phone number |
| `Address` | Residential address |
| `Photo URL` | Link or path to student photo |
| `Signature URL` | Link or path to student signature |

Upload this file using the **"Upload Excel"** button on the home screen.

---

**Step 2 — Upload Student Images** 🖼️

Upload student photographs when prompted. Images are automatically matched to the corresponding student records from the Excel sheet.

---

**Step 3 — Preview ID Cards** 👁️

Once uploaded, the application renders a live preview of each generated ID card. Review the cards and ensure all details are correct before proceeding.

---

**Step 4 — Generate IDs** 🆔

Hit **"Generate ID Cards"** to process all records. The application auto-calculates fields like validity dates and formats the card layout precisely.

---

**Step 5 — Export as PDF** 📄

Click **"Export PDF"** to download print-ready, high-resolution ID cards. Cards are exported with clean margins and consistent formatting, ready for physical printing.

</details>

---

## 🖼️ Screenshots

> _Screenshots coming soon — deploy the project locally or visit the [Live Demo](https://iit-id-card-generator.vercel.app/) to see it in action._

<details>
<summary><strong>📸 Preview Sections</strong></summary>

<br/>

| Section | Preview |
|---|---|
| 🏠 Home Page | _Coming Soon_ |
| 📊 Excel Upload | _Coming Soon_ |
| 🖼️ Image Upload | _Coming Soon_ |
| 👁️ Card Preview | _Coming Soon_ |
| 🆔 Generated ID Card | _Coming Soon_ |
| 📄 PDF Export | _Coming Soon_ |

</details>

---

## 🌐 Live Demo

<div align="center">

> 🔗 **[https://iit-id-card-generator.vercel.app/](https://iit-id-card-generator.vercel.app/)**

The application is live and fully functional. No login required — just open the link and start generating ID cards.

</div>

---

## 🌍 Browser Support

<div align="center">

| Browser | Supported | Notes |
|---|---|---|
| ![Chrome](https://img.shields.io/badge/Chrome-4285F4?style=flat-square&logo=googlechrome&logoColor=white) Google Chrome | ✅ Full Support | Recommended |
| ![Edge](https://img.shields.io/badge/Edge-0078D7?style=flat-square&logo=microsoftedge&logoColor=white) Microsoft Edge | ✅ Full Support | — |
| ![Firefox](https://img.shields.io/badge/Firefox-FF7139?style=flat-square&logo=firefox&logoColor=white) Mozilla Firefox | ✅ Full Support | — |
| ![Brave](https://img.shields.io/badge/Brave-FB542B?style=flat-square&logo=brave&logoColor=white) Brave | ✅ Full Support | — |
| ![Opera](https://img.shields.io/badge/Opera-FF1B2D?style=flat-square&logo=opera&logoColor=white) Opera | ✅ Full Support | — |
| ![Safari](https://img.shields.io/badge/Safari-000000?style=flat-square&logo=safari&logoColor=white) Safari | ✅ Full Support | macOS / iOS |

</div>

---

## 🏆 Project Highlights

<div align="center">

| | | |
|---|---|---|
| ⚡ **Instant Processing** | 📱 **Fully Responsive** | 🪶 **Zero Dependencies** |
| Handles large datasets without slowdowns | Works on any screen size or device | No npm install needed for frontend |
| 🖨️ **Print-Ready Output** | 🎨 **Modern UI** | 🔒 **Runs Client-Side** |
| Export perfect PDF cards every time | Clean, distraction-free interface | Your data never leaves the browser |

</div>

---

## 🔮 Future Improvements

Here's what's on the roadmap:

- [ ] 🌙 **Dark Mode** — System-aware theme with manual toggle
- [ ] 🃏 **Multiple Card Templates** — Choose from different ID card layouts and designs
- [ ] 📱 **QR Code Integration** — Embed scannable QR codes with student info
- [ ] 🔲 **Barcode Support** — Add barcodes for institutional scanning systems
- [ ] ☁️ **Cloud Storage** — Save and retrieve generated cards from the cloud
- [ ] 🔐 **Authentication** — Admin login with role-based access control
- [ ] 🗄️ **Database Integration** — Persistent student record storage
- [ ] 🖥️ **Admin Dashboard** — Manage students, cards, and exports from one panel
- [ ] 🖨️ **Bulk Printing** — Print all cards in a single click with optimized layout
- [ ] ✏️ **Custom Templates** — Upload and use your own card designs

---

## 🤝 Contributing

Contributions are what make open source such an amazing space to learn, build, and share. Any contributions you make are **genuinely appreciated**.

**Here's how to get started:**

```bash
# 1. Fork the repository
# (Click the 'Fork' button at the top of this page)

# 2. Clone your fork
git clone https://github.com/YOUR_USERNAME/iit-id-card-generator.git

# 3. Create a feature branch
git checkout -b feature/your-feature-name

# 4. Make your changes and commit
git commit -m "feat: add your feature description"

# 5. Push to your fork
git push origin feature/your-feature-name

# 6. Open a Pull Request on GitHub
```

**Contribution guidelines:**
- Follow existing code style and formatting conventions
- Write clear, descriptive commit messages
- For major changes, please open an issue first to discuss what you'd like to change
- Ensure your changes don't break existing functionality

---

## 📜 License

This project is licensed under the **MIT License** — you're free to use, modify, and distribute it.

```
MIT License

Copyright (c) 2024 Armaanjot Singh

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

See [LICENSE](./LICENSE) for full terms.

---

## 👨‍💻 Author

<div align="center">

<br/>

Made with ❤️ by **Armaanjot Singh**

[![GitHub](https://img.shields.io/badge/GitHub-@Armaan582-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Armaan582)

<br/>

</div>

---

## ⭐ Support the Project

If this project saved you time or you found it useful, consider showing some love:

<div align="center">

[![Star this repo](https://img.shields.io/badge/⭐%20Star%20this%20repo-Give%20it%20a%20star!-facc15?style=for-the-badge)](https://github.com/Armaan582/iit-id-card-generator/stargazers)
[![Fork this repo](https://img.shields.io/badge/🍴%20Fork%20it-Make%20it%20yours-8b5cf6?style=for-the-badge)](https://github.com/Armaan582/iit-id-card-generator/fork)
[![Share](https://img.shields.io/badge/📢%20Share%20it-Spread%20the%20word-22c55e?style=for-the-badge)](https://twitter.com/intent/tweet?text=Check%20out%20IIT%20ID%20Card%20Generator%20by%20@Armaan582!%20%F0%9F%9A%80&url=https://github.com/Armaan582/iit-id-card-generator)

</div>

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2563EB,50:1E3A5F,100:0D1117&height=100&section=footer" width="100%"/>

<sub>Built with ❤️ using HTML, CSS & JavaScript · Deployed on Vercel</sub>

</div>
