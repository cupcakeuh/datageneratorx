# Bank Transaction Data Generator - Desktop Application

A professional desktop application for generating realistic bank transaction data for testing and development purposes.

## Features

- Generate 200-2000 realistic bank transaction records
- Export data in CSV, Excel (.xlsx), and PDF formats
- Professional desktop interface with native menus
- Keyboard shortcuts for common actions
- Cross-platform support (Windows, macOS, Linux)

## Development Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development Mode
```bash
# Start the development server with Electron
npm run electron-dev
```

### Building for Production

#### Build for Windows (.exe)
```bash
# Build installer and portable executable
npm run build-win

# Build only portable executable
npm run build-portable
```

#### Build for All Platforms
```bash
npm run build-electron
```

## Build Output

After building, you'll find the executables in the `dist-electron` folder:

### Windows
- `BankTransactionGenerator Setup.exe` - Installer
- `BankTransactionGenerator-Portable.exe` - Portable executable

### macOS
- `BankTransactionGenerator.dmg` - macOS installer

### Linux
- `BankTransactionGenerator.AppImage` -Linux AppImage

## Keyboard Shortcuts

- `Ctrl+N` (Cmd+N on Mac) - Generate new data
- `Ctrl+Shift+C` - Export as CSV
- `Ctrl+Shift+E` - Export as Excel


- `Ctrl+Shift+P` - Export as PDF
- `Ctrl+Q` (Cmd+Q on Mac) - Quit application

## Distribution

The built executables are standalone and don't require Node.js or any other dependencies to be installed on the target machine.

### Windows Distribution Options

1. **Installer (.exe)**: Full installer that creates Start Menu shortcuts and desktop icons
2. **Portable (.exe)**: Single executable file that can be run from anywhere without installation

## Technical Details

- Built with Electron for cross-platform desktop support
- React + TypeScript frontend
- Vite for fast development and building
- Professional data export capabilities (CSV, Excel, PDF)
- Secure context isolation and modern Electron security practices

## File Structure

```
├── electron/
│   ├── main.js          # Main Electron process
│   ├── preload.js       # Preload script for security
│   └── assets/          # Application icons and resources
├── build-config/
│   └── electron-builder.json  # Build configuration
├── src/                 # React application source
└── dist-electron/       # Built executables (after build)
```