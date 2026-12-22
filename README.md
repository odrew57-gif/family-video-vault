# 🌲 The Olson Family Memory Cabin

A cozy, rustic web application styled after a "Minnesota cabin in the woods" to host, explore, and play family home videos. This project is built as a highly interactive static Single-Page Application (SPA) using HTML5, CSS3, and JavaScript, making it perfect for free hosting on **GitHub Pages**.

---

## 🚀 How to Host on GitHub for Free

GitHub Pages provides free hosting for static websites directly from your repository. Follow these steps to put this site online:

### Step 1: Create a GitHub Repository
1. Log in to [GitHub](https://github.com).
2. Create a new repository named `family-video-vault` (or any name you prefer). Make it **Public** (required for the free GitHub Pages tier).
3. Do not initialize it with a README or `.gitignore` (since we already have them).

### Step 2: Push this project to your Repository
Open your terminal inside this directory and run:
```bash
# Link your local folder to your new GitHub repository
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git

# Rename branch to main (if not already main)
git branch -M main

# Add and commit all files
git add .
git commit -m "Initialize cozy memory cabin project"

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repository on the GitHub website.
2. Click on **Settings** (gear icon in the top navigation).
3. Scroll down the left sidebar and click on **Pages**.
4. Under **Build and deployment**, set the Source to **Deploy from a branch**.
5. Select the **`main`** branch and the **`/ (root)`** folder.
6. Click **Save**.
7. Wait 1–2 minutes. Refresh the page, and you will see a banner at the top of the Pages section saying:
   > 🚀 **Your site is live at `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME/`**

---

## 🎥 How to Host & Add Your Home Videos

GitHub has a storage limit of 1GB per repository and a file limit of 50MB. Because home videos are large, **do not upload video files directly to GitHub.** Instead, host them on Google Drive and link them in the website.

### Step A: Upload Videos to Google Drive
1. Upload your `.mp4` home videos to your personal Google Drive (e.g., organize them in a folder).
2. Right-click on a video file and select **Share** > **Share**.
3. Under **General access**, change it from "Restricted" to **"Anyone with the link"** and set the role to **Viewer**.
4. Click **Copy link**.

The copied link will look like this:
`https://drive.google.com/file/d/1A2B3C4D5E6F7G8H9I0J/view?usp=sharing`

### Step B: Add a Movie Product Page in `app.js`
1. Open the [app.js](file:///Users/drewolson/.gemini/antigravity-ide/scratch/family-video-vault/app.js) file.
2. Locate the `rawMovieEntries` array near the top of the file.
3. Add a new movie entry with its Google Drive link:
   ```javascript
   {
     id: "summer-cabin-2016",
     title: "Summer at the Cabin 2016",
     person: "drew", // drew, bryan, reid, elsie, alex, nate, or family
     year: 2016,
     description: "Fishing off the dock, campfire s'mores, and birthday cake.",
     videoUrl: "https://drive.google.com/file/d/1A2B3C4D5E6F7G8H9I0J/view?usp=sharing",
     thumbnailUrl: "" // Optional: leave blank to auto-load from Google Drive, or paste a custom image URL/path
   }
   ```
4. Save the file, commit your changes, and push to GitHub:
   ```bash
   git add app.js
   git commit -m "Add Summer at the Cabin 2016 home movie"
   git push origin main
   ```
   The site will update automatically in a couple of minutes!

### How the DVD Shelf & Full-Screen Player Work
- **3D Digital DVD Shelf**: Every entry in `rawMovieEntries` appears as a 3D DVD case on the cabin's cedar shelves, searchable and filterable by **Person** and **Year**.
- **Dedicated Product Pages**: Clicking a DVD case opens its own page (`#movie/<id>`) featuring its title, description, thumbnail image, and family guestbook.
- **Full-Screen Google Drive Playback**: The app automatically extracts the `fileID` from your Google Drive sharing link to load the video's preview thumbnail (`https://drive.google.com/thumbnail?id=<fileID>&sz=w1000`) and streams the video inside a full-screen theater player (`https://drive.google.com/file/d/<fileID>/preview`) when you click the thumbnail.

---

## 🪵 Project Features & Customizations

- **Cozy Cabins and Fireplaces**: Includes a flickering digital campfire and rustic illustrations.
- **Dynamic Color Themes**: Clicking on a child adjusts the interface's primary accent colors to reflect their specific nature token:
  - **Drew**: Balsam Fir Green 🌲
  - **Bryan**: Autumn Maple Amber 🍁
  - **Reid**: Lake Superior Blue ⛵
  - **Elsie**: Wild Cranberry Red 🍓
- **Scrapbook Guestbook**: A persistent comments section is built directly under the player. Family members can type memories or notes. Comments are stored in the browser's `localStorage`, meaning they will persist on that family member's device!
- **Fluid Layout**: Completely responsive, working beautifully on desktop screens, tablets, and smartphones.
