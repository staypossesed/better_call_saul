# Better Call Saul - Attorney Services Website

A retro 1990s-style website for Better Call Saul attorney services, featuring a nostalgic design with modern functionality.

## Features

- 🎨 **1990s Retro Design**: Bright colors, pixel fonts, and retro aesthetics
- 📞 **Consultation Booking**: Request consultations for different legal services
- ⭐ **Testimonials**: Client testimonials display
- 📺 **As Seen on TV**: TV-style section showcasing Saul's media presence
- 📧 **Contact Form**: Get in touch with Saul's office
- 🎯 **Smooth Navigation**: Easy navigation between sections
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Backend**: Node.js with Express
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Fonts**: Press Start 2P (pixel font), VT323 (retro monospace)

## Installation

1. Navigate to the project directory:
```bash
cd better-call-saul
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

## Project Structure

```
better-call-saul/
├── server.js          # Express backend server
├── package.json       # Dependencies and scripts
├── public/           # Frontend files
│   ├── index.html    # Main HTML page
│   ├── styles.css    # 1990s retro styling
│   └── script.js     # Frontend JavaScript
└── README.md         # This file
```

## API Endpoints

- `GET /api/consultations` - Get available consultation types
- `GET /api/testimonials` - Get client testimonials
- `POST /api/contact` - Submit contact form
- `POST /api/consultation-request` - Request a consultation

## Design Features

- Animated scanline background effect
- Glowing text animations
- Flashing text elements
- Retro color scheme (yellow, blue, pink, green)
- Pixel-style fonts
- TV frame effect for video section
- Sticky navigation bar

## Notes

This is a fan-made website inspired by the Better Call Saul TV show. Better Call Saul is a trademark of AMC Network Entertainment LLC.

## License

This project is for educational and entertainment purposes only.
