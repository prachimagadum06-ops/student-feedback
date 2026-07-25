const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const dataFilePath = path.join(__dirname, 'feedback.json');

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

function loadFeedback() {
  try {
    const fileData = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(fileData);
  } catch (error) {
    return [];
  }
}

function saveFeedback(feedbackList) {
  fs.writeFileSync(dataFilePath, JSON.stringify(feedbackList, null, 2));
}

app.get('/feedback', (req, res) => {
  const feedbackList = loadFeedback();
  res.json(feedbackList);
});

app.post('/feedback', (req, res) => {
  const { name, email, feedback } = req.body;

  if (!name || !email || !feedback) {
    return res.status(400).json({ error: 'Name, email, and feedback are required.' });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const feedbackEntry = {
    id: Date.now(),
    name: name.trim(),
    email: email.trim(),
    feedback: feedback.trim(),
    createdAt: new Date().toISOString()
  };

  const feedbackList = loadFeedback();
  feedbackList.push(feedbackEntry);
  saveFeedback(feedbackList);

  res.status(201).json({
    message: 'Feedback saved successfully.',
    feedback: feedbackEntry
  });
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Student Feedback Website is running on http://localhost:${PORT}`);
});
