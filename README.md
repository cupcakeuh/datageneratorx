# Bank Transaction Data Generator<<<<<<< HEAD

# Bank Transaction Data Generator

A professional desktop application for generating realistic bank transaction data for testing and development purposes.

A professional desktop application for generating realistic bank transaction data for testing and development purposes.

## 🚀 Features

## 🚀 Features

- **Generate Realistic Data**: Create 200-2000 bank transaction records with authentic formatting

- **Multiple Export Formats**: Export to CSV, Excel (.xlsx), and PDF- **Generate Realistic Data**: Create 200-2000 bank transaction records with authentic formatting

- **Professional Desktop App**: Native Windows application with menus and shortcuts- **Multiple Export Formats**: Export to CSV, Excel (.xlsx), and PDF

- **Automated Builds**: GitHub Actions automatically builds .exe files on every commit- **Professional Desktop App**: Native Windows application with menus and shortcuts

- **Automated Builds**: GitHub Actions automatically builds .exe files on every commit

## 📋 Data Format

## 📋 Data Format

Generates data matching this exact format:

```Generates data matching this exact format:

Account_ID | TRAN_ID | TRAN_DATE | TRAN_AMT | TRAN_TYPE | TRAN_SUB_TYPE | PART_TRAN_TYPE | PART_TRAN_SRL_NUM | TRAN_PARTICULAR | TRAN_PARTICULAR_CODE | TRAN_RMKS | REF_NUM | RCRE_TIME```

```Account_ID | TRAN_ID | TRAN_DATE | TRAN_AMT | TRAN_TYPE | TRAN_SUB_TYPE | PART_TRAN_TYPE | PART_TRAN_SRL_NUM | TRAN_PARTICULAR | TRAN_PARTICULAR_CODE | TRAN_RMKS | REF_NUM | RCRE_TIME

```

## 🔧 Development Setup

## 🔧 Development Setup

### Prerequisites

- Node.js (v16 or higher)### Prerequisites

- Git- Node.js (v16 or higher)

- Git

### Installation

```bash### Installation

git clone https://github.com/cupcakeuh/datageneratorx.git```bash

cd datageneratorxgit clone <your-repo-url>

npm installcd bank-transaction-generator

```npm install

```

### Development Mode

```bash### Development Mode

# Run web version```bash

npm run dev# Run web version

npm run dev

# Run desktop version

npm run electron-dev# Run desktop version

```npm run electron-dev

```

### Build Locally

```bash### Build Locally

# Build Windows executable```bash

npm run build-win# Build Windows executable

npm run build-win

# Build portable version only

npm run build-portable# Build portable version only

```npm run build-portable

```

## 🏗️ Automated Builds (GitHub Actions)

## 🏗️ Automated Builds (GitHub Actions)

Every time you push to the main branch, GitHub Actions will automatically:

Every time you push to the main branch, GitHub Actions will automatically:

1. **Build the application** on Windows runners

2. **Create two .exe files**:1. **Build the application** on Windows runners

   - `BankTransactionGenerator Setup.exe` (Installer)2. **Create two .exe files**:

   - `BankTransactionGenerator-Portable.exe` (Portable)   - `BankTransactionGenerator Setup.exe` (Installer)

3. **Upload as artifacts** that you can download from the Actions tab   - `BankTransactionGenerator-Portable.exe` (Portable)

3. **Upload as artifacts** that you can download from the Actions tab

### Download Built Executables

### Download Built Executables

1. Go to your repository on GitHub

2. Click the **Actions** tab1. Go to your repository on GitHub

3. Click on the latest successful build2. Click the **Actions** tab

4. Scroll down to **Artifacts** section3. Click on the latest successful build

5. Download:4. Scroll down to **Artifacts** section

   - `windows-installer` - Contains the full installer5. Download:

   - `windows-portable` - Contains the portable .exe   - `windows-installer` - Contains the full installer

   - `windows-portable` - Contains the portable .exe

## 📦 Distribution

## 📦 Distribution

### For Company Use:

1. **Portable Version**: Download `BankTransactionGenerator-Portable.exe` - runs anywhere without installation### For Company Use:

2. **Installer Version**: Download the installer for full Windows integration with Start Menu shortcuts1. **Portable Version**: Download `BankTransactionGenerator-Portable.exe` - runs anywhere without installation

2. **Installer Version**: Download the installer for full Windows integration with Start Menu shortcuts

### Creating Releases:

1. Go to your GitHub repository### Creating Releases:

2. Click **Releases** → **Create a new release**1. Go to your GitHub repository

3. Tag version (e.g., `v1.0.0`)2. Click **Releases** → **Create a new release**

4. GitHub Actions will automatically attach the .exe files to the release3. Tag version (e.g., `v1.0.0`)

4. GitHub Actions will automatically attach the .exe files to the release

## ⌨️ Keyboard Shortcuts

## ⌨️ Keyboard Shortcuts

- `Ctrl+N` - Generate new data

- `Ctrl+Shift+C` - Export as CSV- `Ctrl+N` - Generate new data

- `Ctrl+Shift+E` - Export as Excel- `Ctrl+Shift+C` - Export as CSV

- `Ctrl+Shift+P` - Export as PDF- `Ctrl+Shift+E` - Export as Excel

- `Ctrl+Q` - Quit application- `Ctrl+Shift+P` - Export as PDF

- `Ctrl+Q` - Quit application

## 🏢 Company Deployment

## 🏢 Company Deployment

### Option 1: Direct Download

- Team members download the portable .exe from GitHub Actions artifacts### Option 1: Direct Download

- No installation required, runs immediately- Team members download the portable .exe from GitHub Actions artifacts

- No installation required, runs immediately

### Option 2: Release Distribution

- Create GitHub releases for version control### Option 2: Release Distribution

- Download .exe files from the Releases page- Create GitHub releases for version control

- Distribute via company file sharing- Download .exe files from the Releases page

- Distribute via company file sharing

### Option 3: Internal Distribution

- Download built .exe files from Actions### Option 3: Internal Distribution

- Host on company intranet or shared drive- Download built .exe files from Actions

- Update as needed when new versions are built- Host on company intranet or shared drive

- Update as needed when new versions are built

## 🔒 Security

## 🔒 Security

- No external dependencies required for end users

- Standalone executables with no network requirements- No external dependencies required for end users

- All data generation happens locally- Standalone executables with no network requirements

- No data is transmitted or stored externally- All data generation happens locally

- No data is transmitted or stored externally

## 📊 Generated Data Includes

## 📊 Generated Data Includes

- Realistic account IDs and transaction IDs

- Authentic bank names (HDFC, SBI, ICICI, etc.)- Realistic account IDs and transaction IDs

- Proper transaction types (Credit/Debit)- Authentic bank names (HDFC, SBI, ICICI, etc.)

- Valid reference numbers and timestamps- Proper transaction types (Credit/Debit)

- Randomized amounts and dates- Valid reference numbers and timestamps

- Professional transaction descriptions- Randomized amounts and dates

- Professional transaction descriptions

## 🛠️ Technical Stack

## 🛠️ Technical Stack

- **Frontend**: React + TypeScript + Tailwind CSS

- **Desktop**: Electron- **Frontend**: React + TypeScript + Tailwind CSS

- **Build**: Vite + Electron Builder- **Desktop**: Electron

- **CI/CD**: GitHub Actions- **Build**: Vite + Electron Builder

- **Export Libraries**: xlsx, jsPDF, jsPDF-AutoTable- **CI/CD**: GitHub Actions
- **Export Libraries**: xlsx, jsPDF, jsPDF-AutoTable
=======
# datageneratorx
Bank Transaction Data Generator - A professional desktop application for generating realistic bank transaction data for testing and development. Built with React, TypeScript, and Electron. Features CSV/Excel/PDF export, customizable transaction parameters, and realistic financial data patterns for QA testing and system validation.
>>>>>>> 7052dea95b880d817c7213f306919aa3de4fc79a
