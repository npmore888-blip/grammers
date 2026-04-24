* {
  margin: 0;
  padding: 0;function showContent(topic) {
  const content = document.getElementById("content");

  const data = {
    tense: `
      <h2>⏳ Tenses</h2>
      <p>Tense shows the time of action.</p>
      <ul>
        <li><b>Present:</b> I eat</li>
        <li><b>Past:</b> I ate</li>
        <li><b>Future:</b> I will eat</li>
      </ul>
    `,
    noun: `
      <h2>📦 Nouns</h2>
      <p>Name of person, place, or thing.</p>
      <ul>
        <li>Rahul</li>
        <li>Mumbai</li>
        <li>Book</li>
      </ul>
    `,
    pronoun: `
      <h2>🔁 Pronouns</h2>
      <p>Replaces nouns.</p>
      <ul>
        <li>He</li>
        <li>She</li>
        <li>They</li>
      </ul>
    `,
    verb: `
      <h2>⚡ Verbs</h2>
      <p>Action words.</p>
      <ul>
        <li>Run</li>
        <li>Eat</li>
        <li>Play</li>
      </ul>
    `
  };

  content.innerHTML = data[topic];
}
  box-sizing: border-box;
  font-family: 'Segoe UI', sans-serif;
}

body {
  background: linear-gradient(135deg, #a5b4fc, #f9a8d4);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Header */
.header {
  text-align: center;
  padding: 30px 15px;
  color: #1f2937;
}

.header h1 {
  font-size: 2.5rem;
}

.header p {
  margin-top: 8px;
  color: #374151;
}

/* Grid Layout */
.topics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  padding: 20px;
}

/* Glass Cards */
.card {
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
}

/* Hover Animation */
.card:hover {
  transform: translateY(-10px) scale(1.05);
  background: rgba(255, 255, 255, 0.4);
}

/* Content Section */
.content {
  margin: 20px;
  padding: 25px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  max-width: 700px;
  width: calc(100% - 40px);
  align-self: center;
  box-shadow: 0 8px 20px rgba(0,0,0,0.15);
  animation: fadeIn 0.4s ease;
}

/* Animation */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

footer {
  margin-top: auto;
  text-align: center;
  padding: 15px;
  color: #374151;
}

/* Mobile */
@media (max-width: 500px) {
  .header h1 {
    font-size: 2rem;
  }

  .content {
    padding: 15px;
  }
}