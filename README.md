# Mini Interceptor Funding Website

A responsive static website for **Mini Interceptor**, a proposed student-built floating waste-collection prototype from Nepal.

The site presents the project concept, engineering approach, 30-day development roadmap, preliminary budget, team information, expected outcomes, and a funding proposal for the project.

## Features

- Responsive single-page project presentation
- Project problem and proposed solution overview
- Engineering and technology highlights
- Week-by-week development roadmap
- Preliminary budget and funding summary
- Downloadable plain-text funding proposal
- External link to the Hack Club funding application
- Accessible navigation and focus styles

## Project Scope

Mini Interceptor is planned as a miniature, manually controlled prototype tested in a controlled water tank. It uses:

- Two pontoons and a floating platform
- Angled barriers to guide floating debris
- A motor-driven conveyor to lift debris
- A collection container
- An ESP32, DC geared motor, IR sensor, and basic monitoring dashboard

This prototype is for learning and demonstration only. It is not intended for autonomous operation or river deployment.

## Files

- `index.html` - Main website structure and content
- `styles.css` - Layout, typography, colors, and responsive styles
- `script.js` - Proposal download behavior
- `README.md` - Project and website information

## Run Locally

Open `index.html` directly in a browser, or serve the project from a local HTTP server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Funding Proposal

The funding section provides a preliminary funding application for review and includes a button that downloads the letter as a `.txt` file. Downloading the proposal does not submit an application.

Budget and component quantities are still subject to supplier quotations. The website currently presents:

- Estimated project budget: NPR 10,000-15,000
- Proposed funding request: approximately NPR 15,000-20,000