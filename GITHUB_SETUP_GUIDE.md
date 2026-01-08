# How to Add Your Projects to GitHub

## Step-by-Step Guide for Smart Home Automation Project

### 1. **Create a New Repository on GitHub**

- Go to [GitHub.com](https://github.com)
- Click **"New"** button (or go to your profile → Repositories → New)
- Repository name: `smart-home-automation`
- Description: "Automated home control system with IoT sensors, Cisco Packet Tracer simulation, and React web interface"
- Choose **Public** (so others can see it)
- Click **"Create repository"**

### 2. **Clone the Repository to Your Computer**

```bash
git clone https://github.com/YOUR_USERNAME/smart-home-automation.git
cd smart-home-automation
```

### 3. **Add Your Project Files**

- Copy your project files into this folder:
  - Documentation files
  - Screenshots (sh1.png, sh2.png, sh3.png)
  - Code files
  - Cisco Packet Tracer files (.pkt files)

### 4. **Create a README.md File**

````markdown
# Smart Home Automation System

## Overview

An IoT-based home control system with real-time monitoring and control capabilities. Built using Cisco Packet Tracer for network simulation, with a React web interface for user control.

## Features

- Real-time monitoring and control
- Integration with various IoT sensors
- User-friendly web interface
- Network simulation with Cisco Packet Tracer

## Technologies Used

- **IoT**: Arduino, Raspberry Pi
- **Backend**: Python
- **Frontend**: React
- **Network Simulation**: Cisco Packet Tracer

## Project Screenshots

![Screenshot 1](sh1.png)
![Screenshot 2](sh2.png)
![Screenshot 3](sh3.png)

## How to Use

1. Open the Cisco Packet Tracer file to view the network simulation
2. Install dependencies: `npm install`
3. Start the React app: `npm start`
4. Access the dashboard at `http://localhost:3000`

## Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/smart-home-automation.git

# Install dependencies
cd smart-home-automation
npm install

# Start the application
npm start
```
````

## License

MIT License - feel free to use this project

```

### 5. **Create a .gitignore File** (optional but recommended)
```

node_modules/
.env
.DS_Store
\*.log
dist/
build/

````

### 6. **Add and Commit Your Files**
```bash
git add .
git commit -m "Initial commit: Smart Home Automation System"
````

### 7. **Push to GitHub**

```bash
git branch -M main
git push -u origin main
```

### 8. **Update Your Portfolio**

- Go back to your `App.jsx` file
- Update the GitHub link:

```javascript
github: "https://github.com/YOUR_USERNAME/smart-home-automation";
```

---

## For Your Other Projects

Repeat the same process with these repository names:

### Educational Management System

```
Repository Name: educational-management-system
Description: QR code-based student attendance system with real-time tracking
Tech Stack: React, Node.js, MongoDB, QR Code Scanner
```

### DocAI Chatbot

```
Repository Name: docai-chatbot-assistant
Description: Intelligent document-based AI chatbot
Tech Stack: Python, Machine Learning, NLP, React
```

---

## Quick Command Reference

```bash
# Clone a repository
git clone <repository-url>

# Check git status
git status

# Stage files
git add .                    # Add all files
git add filename.txt         # Add specific file

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main
```

---

## Making Your GitHub Profile Stand Out

1. **Add a README.md to your profile**: Create a repo named after your username
2. **Keep repos organized** with clear descriptions
3. **Use meaningful commit messages**
4. **Add badges** (build status, license, etc.)
5. **Pin your best projects** to your profile
6. **Update your bio** with links to your portfolio

---

## Tips for Better GitHub Repositories

✅ **DO:**

- Write clear documentation
- Include screenshots/demos
- Add setup instructions
- Use meaningful branch names (`feature/`, `bugfix/`)
- Commit frequently with clear messages

❌ **DON'T:**

- Commit sensitive information (API keys, passwords)
- Leave projects without README
- Use vague commit messages like "updated"
- Commit node_modules or build files

---

## Next Steps

1. Replace `YOUR_USERNAME` with your actual GitHub username
2. Update the GitHub links in your `App.jsx`
3. Push your projects to the repositories
4. Share your portfolio with GitHub links!

Happy coding! 🚀
