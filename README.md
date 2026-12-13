# My Soccer Dream — Advanced Web Development Final Project

A beginner-friendly React and TypeScript website about wanting to become a professional soccer player as a child.

## Run in Visual Studio Code

1. Extract **Soccer_Dream_React_Project.zip**.
2. In VS Code choose **File → Open Folder**, then open **Soccer_Dream_React** (the folder containing `package.json`).
3. Choose **Terminal → New Terminal**.
4. Run `npm.cmd install` and then `npm.cmd run dev` on Windows PowerShell. (Mac/Linux: `npm install`, `npm run dev`.)
5. Open the localhost URL shown in the terminal, usually **http://localhost:5173/**.

You must have internet access when installing packages and when loading Bootstrap 5 from its CDN. All nine uploaded soccer photographs and the example data are included locally.

## Assignment checklist

1. **React application about a childhood interest:** soccer / becoming a soccer player.
2. **Four pages using routing:** Home, Players, News, Contact Us. React Router is used in `src/App.tsx`.
3. **Four or more components:** `Navbar`, `PageHeader`, `Footer`, `FeatureCard`, `PlayerTable`, `NewsCard`, `ContactForm`.
4. **TypeScript:** `.tsx` components, `src/types.ts`, typed functions and properties.
5. **Data in table/list/paragraph:** `src/data/players.ts` and `src/data/stories.ts` hold the initial records and stories.
6. **Add and remove records:** on the Players page, the form adds players and the Remove button deletes them. `src/pages/Players.tsx` uses `useState` and `localStorage`, so the changes are saved in that browser (no database/server).
7. **Styling:** Bootstrap 5 in `index.html` and custom CSS in `src/styles.css`.
8. **ZIP of added/edited files:** **Soccer_Dream_Source_Submission.zip** contains source files plus the minimal configuration required to run them, not `node_modules` or the built `dist` folder.
9. **4–7 minute demo video:** See `VIDEO_WALKTHROUGH.md` for a speaking outline and demonstration checklist.

## Recording checklist

- Launch the app with `npm.cmd run dev` and show the running site.
- Click through all four pages.
- On Players: add a sample player, then remove them. Refresh to show `localStorage` saves the list.
- In VS Code, explain `App.tsx`, `types.ts`, `players.ts`, `Players.tsx`, and `PlayerTable.tsx`.
- Mention the reusable components, Bootstrap, CSS, and React Router.
- Record **4 to 7 minutes** using your preferred screen recorder; upload the video separately to the assignment.

## Notes

- Players and story details are illustrative classroom content, not live news.
- The Contact Us form is a demo; it does not email anyone or store messages on a server.
- The site now uses nine local WebP photographs supplied by the student: a stadium, two trophies, five players, and a soccer ball. All images are stored in `src/assets/` so they load without outside image URLs.
- This project is available on GitHub at https://github.com/zainilb/soccer-dream-final. Submit the repository link with your video.

## Uploaded photo update

- **Home:** stadium photo replaces the generated soccer-field illustration.
- **Players:** photos of Messi, Ronaldo, Mbappé, Haaland, and Neymar appear beside their names. Player records you add use the supplied soccer-ball photo as a placeholder.
- **News:** stadium and Champions League / World Cup trophy photos appear on the three story cards, and Messi's photo appears in the player spotlight.
- **Contact Us:** a soccer-ball photo replaces the large emoji illustration.

If you previously tried the older version, click **Reset sample list** on the Players page to show Neymar as the fifth starter. Your browser's saved player records can otherwise remain unchanged.
