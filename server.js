// server.js
const express = require('express');
const cors = require('cors'); // Required for cross-origin requests
const app = express();
const port = 3000;

app.use(cors()); // Enable CORS for all routes

// Placeholder data for the talks
const talks = [
  {
    id: 'talk1',
    title: 'The Future of AI in Software Development',
    speakers: ['Alice Smith'],
    category: ['AI', 'Software Engineering'],
    duration: 60, // minutes
    description: 'An insightful look into how AI is transforming the software development lifecycle, from code generation to automated testing.'
  },
  {
    id: 'talk2',
    title: 'Mastering Modern JavaScript Frameworks',
    speakers: ['Bob Johnson', 'Carol White'],
    category: ['Web Development', 'JavaScript', 'Frontend'],
    duration: 60,
    description: 'A deep dive into the latest features and best practices in popular JavaScript frameworks like React, Vue, and Angular.'
  },
  {
    id: 'talk3',
    title: 'DevOps for Scalable Applications',
    speakers: ['David Green'],
    category: ['DevOps', 'Cloud', 'Architecture'],
    duration: 60,
    description: 'Strategies and tools for building robust, scalable, and maintainable applications through effective DevOps practices.'
  },
  {
    id: 'talk4',
    title: 'Secure Coding Practices',
    speakers: ['Eve Black'],
    category: ['Security', 'Best Practices'],
    duration: 60,
    description: 'Essential guidelines and techniques for writing secure code to prevent common vulnerabilities and attacks.'
  },
  {
    id: 'talk5',
    title: 'Data Science with Python',
    speakers: ['Frank Brown', 'Grace Lee'],
    category: ['Data Science', 'Python', 'Machine Learning'],
    duration: 60,
    description: 'Explore the powerful libraries and methodologies used in data science, from data cleaning to model deployment.'
  },
  {
    id: 'talk6',
    title: 'Building RESTful APIs with Node.js',
    speakers: ['Harry Wilson'],
    category: ['Backend', 'Node.js', 'API'],
    duration: 60,
    description: 'A comprehensive guide to designing and implementing efficient and robust RESTful APIs using Node.js and Express.'
  },
];

// Function to calculate the schedule
function calculateSchedule() {
  const eventStartTime = new Date();
  eventStartTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

  let currentTime = eventStartTime;
  const schedule = [];

  for (let i = 0; i < talks.length; i++) {
    const talk = talks[i];
    const talkStartTime = new Date(currentTime);
    const talkEndTime = new Date(currentTime.getTime() + talk.duration * 60 * 1000);

    schedule.push({
      ...talk,
      startTime: talkStartTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      endTime: talkEndTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    currentTime = new Date(talkEndTime.getTime() + 10 * 60 * 1000); // Add 10 minutes transition

    // Insert lunch break after the third talk
    if (i === 2) {
      const lunchStartTime = new Date(currentTime);
      const lunchEndTime = new Date(currentTime.getTime() + 60 * 60 * 1000); // 1 hour lunch

      schedule.push({
        id: 'lunch',
        title: 'Lunch Break',
        speakers: [],
        category: [],
        duration: 60,
        description: 'Enjoy your lunch!',
        startTime: lunchStartTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        endTime: lunchEndTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      currentTime = lunchEndTime;
    }
  }
  return schedule;
}

app.get('/schedule', (req, res) => {
  const schedule = calculateSchedule();
  res.json(schedule);
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
