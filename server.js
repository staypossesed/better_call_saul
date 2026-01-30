const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Sample data
const testimonials = [
  {
    id: 1,
    name: "Jimmy McGill",
    text: "Saul got me out of a real jam! Best lawyer in ABQ!",
    rating: 5
  },
  {
    id: 2,
    name: "Mike Ehrmantraut",
    text: "Professional, discreet, and gets results. Highly recommend.",
    rating: 5
  },
  {
    id: 3,
    name: "Kim Wexler",
    text: "Saul knows the system inside and out. Trustworthy attorney.",
    rating: 5
  }
];

const consultations = [
  {
    id: 1,
    title: "Criminal Defense Consultation",
    description: "Get expert legal advice for your criminal case",
    duration: "30 minutes",
    price: "$99"
  },
  {
    id: 2,
    title: "Personal Injury Consultation",
    description: "Discuss your injury case with an experienced attorney",
    duration: "45 minutes",
    price: "$149"
  },
  {
    id: 3,
    title: "Business Law Consultation",
    description: "Legal advice for your business needs",
    duration: "60 minutes",
    price: "$199"
  }
];

// API Routes
app.get('/api/testimonials', (req, res) => {
  res.json(testimonials);
});

app.get('/api/consultations', (req, res) => {
  res.json(consultations);
});

app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  
  // In a real app, you'd save this to a database
  console.log('New contact form submission:', { name, email, phone, message });
  
  res.json({ 
    success: true, 
    message: 'Thank you! Saul will contact you soon. Better call Saul!' 
  });
});

app.post('/api/consultation-request', (req, res) => {
  const { name, email, phone, consultationType, preferredDate } = req.body;
  
  console.log('New consultation request:', { 
    name, email, phone, consultationType, preferredDate 
  });
  
  res.json({ 
    success: true, 
    message: 'Consultation request received! We\'ll be in touch.' 
  });
});

// Serve main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Better Call Saul server running on http://localhost:${PORT}`);
  console.log(`📞 Better call Saul!`);
});
