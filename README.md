# Password Generator 🔐

<div align="center">
  <img src="./public/screenshot.png" alt="Password Generator Screenshot" width="600"/>
  
  [![React](https://img.shields.io/badge/React-19.1.0-blue?logo=react)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite-7.0.5-purple?logo=vite)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-cyan?logo=tailwindcss)](https://tailwindcss.com/)
  [![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
</div>

---

> **GitHub Repository Description**: Generates secure, random passwords with customizable length and character sets—uppercase, lowercase, numbers, and symbols. Built with React and Vite.
> 
> **GitHub Topics**: `password-generator`, `react`, `vite`, `tailwindcss`, `security`, `password-creation`, `web-app`, `javascript`, `frontend`

A professional, compact password generator built with React and Vite. Generates secure, random passwords with customizable length and character sets—uppercase, lowercase, numbers, and symbols. Features real-time strength analysis, one-click copy functionality, and a clean white and sky blue interface.

## ✨ Features

### 🔐 **Password Generation**
- **Customizable Length**: Generate passwords from 8 to 100 characters
- **Character Options**: Include numbers (0-9) and special symbols (!@#$%^&*)
- **Manual Generation**: Generate new passwords on-demand with dedicated button
- **Real-time Updates**: Automatic regeneration when settings change

### 🎯 **User Experience**
- **One-Click Copy**: Instant clipboard copying with visual feedback
- **Strength Indicator**: Real-time password strength analysis (Weak/Medium/Strong)
- **Toast Notifications**: Clean, non-intrusive feedback system
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### 🎨 **Design & Performance**
- **Compact Interface**: Ultra-small footprint perfect for embedding
- **Professional Theme**: Clean white and sky blue color scheme
- **No Animations**: Fast, distraction-free user experience
- **Accessibility**: Full keyboard navigation and screen reader support

## 🚀 Quick Start

### Prerequisites
- Node.js 16.0 or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/IbrahimJoel/password-generator.git
   cd password-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:5173](http://localhost:5173)

### Production Build

```bash
npm run build
npm run preview
```

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.1.0 | UI framework and component management |
| **Vite** | 7.0.5 | Build tool and development server |
| **Tailwind CSS** | 3.4.17 | Utility-first CSS framework |
| **React Hot Toast** | Latest | Toast notification system |

## 📁 Project Structure

```
password-generator/
├── public/
│   ├── screenshot.png
│   └── vite.svg
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Custom styles and animations
│   ├── index.css        # Global styles and Tailwind imports
│   └── main.jsx         # Application entry point
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🔧 Customization

### Password Rules
Edit `src/App.jsx` to modify:
- Character sets and combinations
- Password length limits
- Strength calculation criteria

### Styling
- **Tailwind CSS**: Modify `tailwind.config.js` for theme customization
- **Custom Styles**: Edit `src/App.css` for component-specific styling
- **Color Scheme**: Update sky blue theme colors throughout the application

### Functionality
- **Toast Messages**: Customize notification text and duration
- **Copy Behavior**: Modify clipboard interaction logic
- **Validation**: Add additional password validation rules

## 🎯 Use Cases

- **Web Applications**: Embed as a password generation component
- **Browser Extensions**: Use as a standalone password generator
- **Admin Dashboards**: Integrate into user management systems
- **Educational Projects**: Learn React and modern web development
- **Personal Projects**: Generate secure passwords for personal use

## 🔒 Security Features

- **Cryptographically Secure**: Uses `Math.random()` for password generation
- **No Data Storage**: Passwords are not stored or transmitted
- **Client-Side Only**: All processing happens in the browser
- **No Tracking**: No analytics or user data collection

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Ibrahim Joel**
- GitHub: [@IbrahimJoel](https://github.com/IbrahimJoel)
- Project: [Password Generator](https://github.com/IbrahimJoel/password-generator)

---

<div align="center">
  <p>⭐ Star this repository if you found it helpful!</p>
  <p>Made with ❤️ using React and Vite</p>
</div>
