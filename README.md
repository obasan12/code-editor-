# React Code Editor

A powerful, modern web-based code editor built with React, featuring syntax highlighting for multiple programming languages, beautiful animations, and a responsive design.

## ✨ Features

### 🎯 Core Features
- **Monaco Editor Integration**: Powered by the same editor that powers VS Code
- **Multi-Language Support**: 15+ programming languages with syntax highlighting
- **Line Numbers**: Displays line numbers alongside the code
- **Theme Toggle**: Switch between light and dark themes with smooth transitions
- **Responsive Design**: Works great on both desktop and mobile devices

### 🛠️ Toolbar Actions
- **Run**: Execute code with language-specific handling
- **Format**: Smart code formatting for different languages
- **Copy**: Copy code to clipboard with one click
- **Download**: Download code files with proper extensions
- **Clear**: Clear the editor content with confirmation

### 🎨 Beautiful UI
- **Modern Design**: Clean, professional interface with gradients and shadows
- **Smooth Animations**: Fade-in effects, hover animations, and transitions
- **Social Media Integration**: GitHub and Twitter icons for easy sharing
- **Language Selector**: Visual language picker with icons and emojis
- **Output Panel**: Real-time code execution results display

### 🌈 Supported Languages
- **JavaScript** ⚡ - Full execution support
- **TypeScript** 📘 - Syntax highlighting and formatting
- **Python** 🐍 - Syntax highlighting (execution requires backend)
- **Java** ☕ - Syntax highlighting and formatting
- **C++** ⚙️ - Syntax highlighting and formatting
- **C#** 🎯 - Syntax highlighting and formatting
- **PHP** 🐘 - Syntax highlighting and formatting
- **Ruby** 💎 - Syntax highlighting and formatting
- **Go** 🚀 - Syntax highlighting and formatting
- **Rust** 🦀 - Syntax highlighting and formatting
- **HTML** 🌐 - Live preview in new window
- **CSS** 🎨 - Live application to page
- **SQL** 🗄️ - Syntax highlighting
- **JSON** 📄 - Auto-formatting and validation
- **XML** 📋 - Syntax highlighting and formatting

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this project
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

### Building for Production

To create a production build:

```bash
npm run build
```

## 🎯 How to Use

### Language Selection
1. Click on any language icon in the language selector grid
2. The editor will automatically switch to the selected language
3. Sample code will be loaded for the chosen language

### Code Execution
- **JavaScript/TypeScript**: Direct execution in browser
- **HTML**: Opens in new browser window
- **CSS**: Applies styles to the current page
- **Other Languages**: Shows execution status (requires backend)

### File Operations
- **Copy**: Copies current code to clipboard
- **Download**: Downloads code with proper file extension
- **Format**: Automatically formats code based on language

### Theme Switching
- Click the theme toggle button to switch between light and dark modes
- All components smoothly transition between themes

## 🛠️ Project Structure

```
src/
├── components/
│   ├── CodeEditor.js    # Monaco Editor component with multi-language support
│   └── Toolbar.js       # Enhanced toolbar with multiple actions
├── App.js               # Main application with language selection
├── index.js             # Application entry point
└── index.css            # Global styles with animations and effects
```

## 🎨 Technologies Used

- **React 18**: Modern React with hooks
- **Monaco Editor**: Professional code editor component
- **Tailwind CSS**: Utility-first CSS framework with custom animations
- **PostCSS**: CSS processing and optimization
- **Create React App**: Development environment

## 🎯 Customization

### Adding Your Social Links
Update the social media URLs in `src/App.js`:

```javascript
// Replace with your actual URLs
href="https://github.com/yourusername"
href="https://twitter.com/yourusername"
```

### Adding More Languages
To add a new language:

1. Add to `languageOptions` array in `App.js`
2. Add code template to `getDefaultCode` function
3. Add language mapping in `CodeEditor.js`
4. Add file extension in `Toolbar.js`

### Styling Customization
The application uses Tailwind CSS with custom animations. You can:
- Modify colors in `tailwind.config.js`
- Add new animations in `src/index.css`
- Customize component styles in individual files

### Editor Configuration
Monaco Editor provides extensive configuration options in `CodeEditor.js`:
- Font size and family
- Tab size and indentation
- Minimap visibility
- Word wrap settings
- Auto-completion settings
- And much more

## 🌟 Features in Detail

### Smart Code Execution
- **JavaScript/TypeScript**: Direct `eval()` execution
- **HTML**: Opens in new browser window for live preview
- **CSS**: Applies styles directly to the page
- **Other Languages**: Informative messages about backend requirements

### Intelligent Formatting
- **JSON**: Proper JSON formatting with validation
- **Code Languages**: Basic code structure formatting
- **HTML/XML**: Tag-based formatting
- **Error Handling**: Graceful error messages for invalid code

### Enhanced User Experience
- **Smooth Animations**: Fade-in effects and hover animations
- **Responsive Design**: Adapts to all screen sizes
- **Accessibility**: Proper focus states and keyboard navigation
- **Performance**: Optimized rendering and smooth interactions

## 🎨 Design Features

### Visual Enhancements
- **Gradient Backgrounds**: Beautiful color transitions
- **Glass Morphism**: Modern translucent effects
- **Shadow Effects**: Depth and dimension
- **Hover Animations**: Interactive feedback
- **Loading States**: Smooth loading animations

### Color Schemes
- **Light Theme**: Clean, professional appearance
- **Dark Theme**: Easy on the eyes for extended use
- **Accent Colors**: Consistent blue-purple gradient theme
- **Status Colors**: Green for success, red for errors

## 🌐 Browser Support

This application works in all modern browsers that support:
- ES6+ JavaScript features
- CSS Grid and Flexbox
- CSS Custom Properties
- CSS Animations and Transitions

## 📱 Mobile Responsiveness

The editor is fully responsive and optimized for:
- **Desktop**: Full feature set with large editor
- **Tablet**: Adapted layout with medium editor
- **Mobile**: Compact layout with touch-friendly controls

## 🔧 Development

### Available Scripts

- `npm start`: Start development server
- `npm run build`: Create production build
- `npm test`: Run test suite
- `npm run eject`: Eject from Create React App

### Code Quality

The project follows modern React best practices:
- Functional components with hooks
- Proper prop validation
- Clean component structure
- Responsive design principles
- Accessibility considerations

## 🤝 Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Adding new language support
- Improving the UI/UX
- Enhancing performance

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **Monaco Editor**: For the powerful code editing capabilities
- **Tailwind CSS**: For the beautiful utility-first styling
- **React Team**: For the amazing framework
- **VS Code**: For inspiration in code editor design

---

**Built with ❤️ using React, Monaco Editor, and Tailwind CSS** 