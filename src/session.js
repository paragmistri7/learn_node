// Step 1: User Login करता है
// Browser server को username और password भेजता है।

// Step 2: Server credentials verify करता है।
// अगर Login successful है, तो server एक नया Session create करता है।
// example = {
//   sessionId: "abc123xyz",
//   userId: 101,
//   username: "Parag",
//   isLoggedIn: true
// }

// Step 3: Server Session ID browser को भेजता है।
// Server response में Cookie भेजता है:
// Set-Cookie: connect.sid=abc123xyz

// Step 4: Browser Cookie store करता है।
// Browser इस Cookie को आगे की requests में automatically भेजता है (जब Cookie settings इसकी अनुमति देती हैं)।

// Step 5: Server Session ID verify करता है।
// Server Session ID से अपनी Session Store में user की information खोजता है।
// अगर Session valid है, तो user को Dashboard access मिल जाता है।

import session from "express-session";
import express from "express";
import path from "path";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  session({
    secret: "parag12345",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60, // 1 minute
    },
  }),
);

app.get("/signup", (req, res) => {
  req.session.user = {
    id: 101,
    username: "Parag",
    password: 123,
    isLoggedIn: false,
  };
  res.send(`
    <h3>Sign up Successful</h3>
    <a href="/login">Go to Login</a>
    <script>
      const goToLogin = confirm("Sign up Successful! Go to Login page?");
      if (goToLogin) {
        window.location.href = "/login";
      }
    </script>
  `);
});

app.get("/login", (req, res) => {
  res.sendFile(path.join(import.meta.dirname, "..", "public", "session.html"));
});

app.post("/submit", (req, res) => {
  let { username, password } = req.body;

  let sessionData = req.session.user;

  if (!sessionData) {
    return res.send(
      'No active session. Please visit <a href="/signup">/signup</a> first.',
    );
  }

  if (username != sessionData.username) {
    return res.send(
      `<script>
        alert("UserName is wrong");
         window.location.href = "/login";
      </script>`,
    );
  } else if (password != sessionData.password) {
    return res.send(`<script>
        alert("Password is wrong");
         window.location.href = "/login";
      </script>`);
  } else {
    sessionData.isLoggedIn = true;
    return res.redirect("/dashboard");
  }
});

app.get("/dashboard", (req, res) => {
  console.log("<<<dash get data", req.session.user);

  if (!req.session.user?.username) {
    return res.send(`
      <script>
        alert("Session expired! Please sign up again.");
        window.location.href = "/signup";
      </script>
    `);
  }

  if (!req.session.user.isLoggedIn) {
    return res.send(`
      <script>
        alert("Please login first!");
        window.location.href = "/login";
      </script>
    `);
  }
  res.send(
    " <h1> Welcome to The Dashboard </h1> <a href='/dashboard'>Refresh</a> ",
  );
});

app.listen(3001);
