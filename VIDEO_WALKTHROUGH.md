# 4–7 Minute Video Walkthrough (Suggested: ~5–6 minutes)

Record your **screen and voice**. Show Visual Studio Code and your website running. Speak naturally rather than reading every word.

## 0:00–0:45 — Introduction and home page

“Hi everyone. My final project is called **My Soccer Dream**. When I was younger I was interested in soccer and wanted to become a soccer player. I built a React website about this interest. I used TypeScript, React Router, Bootstrap 5, and CSS. The homepage talks about why I love the sport, such as teamwork and the excitement of the game.”

**On screen:** Show the Home page and scroll to the three feature cards.

## 0:45–1:35 — Navigation and reusable components

“Across the top I have a navigation bar with four pages: Home, Players, News, and Contact Us. The pages work using React Router. In `App.tsx` I used `Routes` and `Route` to connect each URL to a page. I also have components like Navbar, Footer, PageHeader, FeatureCard, PlayerTable, and ContactForm so I don't have to repeat the same code.”

**On screen:** Click the four navbar links. Show `src/App.tsx` and the `src/components` folder.

## 1:35–3:10 — Players table: add and remove (MOST IMPORTANT)

“My favorite part is the Players page. It starts with sample player data in `src/data/players.ts`, including the player's name, position, country, and best skill. I also show photos for my five favorite players. The data is shown in a table by the `PlayerTable` component. I created a form that allows the user to add a player. For example, I'll add a new player now. Then you can see a new record in the table. If I click Remove, it deletes that record.”

**On screen:** Enter a sample player such as `Alex Morgan`, position `Forward`, country `USA`, skill `Finishing`. Click **Add Player**, then click **Remove** for that record.

“I used React's `useState` to update the list and `filter` to remove a selected player. I also used localStorage, so the list stays saved when I refresh my browser.”

**On screen:** Add another sample player, refresh the page, then remove them or use Reset sample list.

## 3:10–4:05 — TypeScript and data

“In `src/types.ts`, I used a TypeScript type called `Player`. It defines the fields each player needs. In `Players.tsx`, the `addPlayer` function uses the `FormEvent` TypeScript type, and `newPlayer` has the `Player` type. This helps make sure that records follow the correct structure.”

**On screen:** Show `src/types.ts`, the `addPlayer` function in `src/pages/Players.tsx`, and `src/data/players.ts`.

## 4:05–4:45 — News and contact pages

“On the News page I have a few soccer stories about training, teamwork, and dreams of the World Cup. The stories come from a data array and are displayed using a reusable NewsCard component. The Contact Us page has a form with name, email, and message. This is only a demo form and doesn't send a real email.”

**On screen:** Show News and Contact. Fill in the contact form with safe demo information and submit it to demonstrate the success message.

## 4:45–5:30 — Styling and conclusion

“I styled the site with Bootstrap 5 for the table, buttons, forms, and grid, and I used my own CSS to add the green soccer theme. I updated the site with soccer photos, including the stadium, Champions League and World Cup trophies, and pictures of five players. The pictures are stored in the src/assets folder. Overall, this project helped me practice routing, creating components, working with TypeScript, and adding and removing records in React. Thank you.”

**On screen:** Open `index.html` to show Bootstrap and `src/styles.css` for your CSS, then return to the Home page.

---

**Before submitting:** Make sure the video is between **4 and 7 minutes**, includes you explaining the code, demonstrates the live application, and shows add/remove functionality. Submit the video **along with the project ZIP**.

**Photo update:** During the walkthrough, show the stadium on Home, the five player photos on Players, the trophy cards and Messi spotlight on News, and the soccer ball on Contact. In code, show the `src/assets` folder and photo imports.
