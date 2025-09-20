# Bank Transaction Data Generator

A professional desktop application for generating realistic bank transaction data for testing and development purposes.

## 🚀 Features

- **Generate Realistic Data**: Create 200-2000 bank transaction records with authentic formatting
- **Multiple Export Formats**: Export to CSV, Excel (.xlsx), and PDF
- **Professional Desktop App**: Native Windows application with menus and shortcuts
- **Automated Builds**: GitHub Actions automatically builds .exe files on every commit

## 📋 Data Format

Generates data matching this exact format:
```
Account_ID | TRAN_ID | TRAN_DATE | TRAN_AMT | TRAN_TYPE | TRAN_SUB_TYPE | PART_TRAN_TYPE | PART_TRAN_SRL_NUM | TRAN_PARTICULAR | TRAN_PARTICULAR_CODE | TRAN_RMKS | REF_NUM | RCRE_TIME
```

## 🔧 Development Setup

### Prerequisites
- Node.js (v16 or higher)
- Git

### Installation
```bash
git clone <your-repo-url>
cd bank-transaction-generator
npm install
```

### Development Mode
```bash
# Run web version
npm run dev

# Run desktop version
npm run electron-dev
```

### Build Locally
```bash
# Build Windows executable
npm run build-win

# Build portable version only
npm run build-portable
```

## 🏗️ Automated Builds (GitHub Actions)

Every time you push to the main branch, GitHub Actions will automatically:

1. **Build the application** on Windows runners
2. **Create two .exe files**:
   - `BankTransactionGenerator Setup.exe` (Installer)
   - `BankTransactionGenerator-Portable.exe` (Portable)
3. **Upload as artifacts** that you can download from the Actions tab

### Download Built Executables

1. Go to your repository on GitHub
2. Click the **Actions** tab
3. Click on the latest successful build
4. Scroll down to **Artifacts** section
5. Download:
   - `windows-installer` - Contains the full installer
   - `windows-portable` - Contains the portable .exe

## 📦 Distribution

### For Company Use:
1. **Portable Version**: Download `BankTransactionGenerator-Portable.exe` - runs anywhere without installation
2. **Installer Version**: Download the installer for full Windows integration with Start Menu shortcuts

### Creating Releases:
1. Go to your GitHub repository
2. Click **Releases** → **Create a new release**
3. Tag version (e.g., `v1.0.0`)
4. GitHub Actions will automatically attach the .exe files to the release

## ⌨️ Keyboard Shortcuts

- `Ctrl+N` - Generate new data
- `Ctrl+Shift+C` - Export as CSV
- `Ctrl+Shift+E` - Export as Excel
- `Ctrl+Shift+P` - Export as PDF
- `Ctrl+Q` - Quit application

## 🏢 Company Deployment

### Option 1: Direct Download
- Team members download the portable .exe from GitHub Actions artifacts
- No installation required, runs immediately

### Option 2: Release Distribution
- Create GitHub releases for version control
- Download .exe files from the Releases page
- Distribute via company file sharing

### Option 3: Internal Distribution
- Download built .exe files from Actions
- Host on company intranet or shared drive
- Update as needed when new versions are built

## 🔒 Security

- No external dependencies required for end users
- Standalone executables with no network requirements
- All data generation happens locally
- No data is transmitted or stored externally

## 📊 Generated Data Includes

- Realistic account IDs and transaction IDs
- Authentic bank names (HDFC, SBI, ICICI, etc.)
- Proper transaction types (Credit/Debit)
- Valid reference numbers and timestamps
- Randomized amounts and dates
- Professional transaction descriptions

## 🛠️ Technical Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Desktop**: Electron
- **Build**: Vite + Electron Builder
- **CI/CD**: GitHub Actions
- **Export Libraries**: xlsx, jsPDF, jsPDF-AutoTable