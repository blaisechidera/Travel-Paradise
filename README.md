# Travel Paradise ✈️🌍

## Overview
Travel Paradise is a visually rich and interactive travel website built to 
demonstrate the practical integration of multiple JavaScript libraries within 
a responsive web project. Users can explore destinations through animated 
content, an interactive map, a smooth image carousel, and a formatted 
booking/contact form.

## Features
- Image carousel with autoplay powered by Glide.js
- Scroll-triggered animations using AOS.js (Animate On Scroll)
- Interactive destination map powered by Leaflet.js
- Formatted phone number input using Cleave.js
- Fully responsive layout across mobile, tablet, and desktop

## Tech Stack
- HTML5
- CSS3 (Responsive & Mobile-First)
- JavaScript (ES6)
- Glide.js (carousel & autoplay)
- AOS.js (scroll animations)
- Leaflet.js (interactive map)
- Cleave.js (input formatting)
- npm lite-server (local development server)

## Challenges & Solutions
The primary challenge was learning and implementing four different JavaScript 
libraries simultaneously, each with its own API, configuration options, and 
documentation style. The approach was to work through each library's official 
documentation methodically — implementing and testing one library at a time 
before integrating the next. CSS adjustments were then made iteratively to 
ensure all animated and interactive elements remained fully responsive across 
device sizes.

## How to Install & Run

### Prerequisites
Make sure you have **Node.js** installed on your machine.  
Download it here: https://nodejs.org/

### Steps

1. Clone the repository:
   git clone https://github.com/blaisechidera/travel-paradise.git

2. Navigate into the project folder:
   cd travel-paradise

3. Initialize npm (if not already done):
   npm init -y

4. Install lite-server:
   npm install lite-server --save-dev

5. Open your package.json file and ensure the scripts section includes:
   "scripts": {
     "start": "lite-server"
   }

6. Start the development server:
   npm start

7. Your browser will automatically open the site at:
   http://localhost:3000

### Note
Do not open index.html directly in the browser — lite-server is required 
for correct module loading and JS library functionality.
