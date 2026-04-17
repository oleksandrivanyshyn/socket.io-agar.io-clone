# Socket.io Agar.io Clone 🎮

A real-time multiplayer browser game inspired by Agar.io. This project demonstrates high-frequency data exchange between a **Node.js** server and multiple clients using **Socket.io**, combined with a smooth **HTML5 Canvas** front-end.

## 🚀 Key Features
* **Real-time Multiplayer:** Fast, bi-directional communication ensures all players see the same game state.
* **Dynamic Scaling:** Characters grow in size and radius as they absorb orbs or other players.
* **Collision Detection:** Efficient server-side logic handles orb absorption and player-to-player combat.
* **Live Leaderboard:** A dynamic scoreboard that ranks players in real-time based on their current score.
* **Admin Dashboard:** Integrated with `@socket.io/admin-ui` for monitoring server performance and socket connections.
* **Responsive UI:** Built with **Bootstrap 5** for a clean, accessible interface.

## 🛠 Tech Stack
* **Backend:** Node.js, Express.
* **Real-time Engine:** Socket.io.
* **Frontend:** HTML5 Canvas, Vanilla JavaScript.
* **UI Frameworks:** Bootstrap 5.
* **Monitoring:** @socket.io/admin-ui.

## 📦 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/oleksandrivanyshyn/socket.io-agar.io-clone.git
    ```
2.  **Enter the directory:**
    ```bash
    cd socket.io-agar.io-clone
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Start the development server:**
    ```bash
    npm run dev
    ```
5.  **Play the game:**
    Open your browser and navigate to: [http://localhost:9000/index.html](http://localhost:9000/index.html)

## 📖 How to Play
* **Movement:** Move your mouse on the screen to guide your character.
* **Growth:** Run over small orbs to increase your size.
* **Combat:** Larger players can absorb smaller players to grow faster.
* **Physics:** As you get larger, your movement speed slightly decreases to balance the gameplay.
