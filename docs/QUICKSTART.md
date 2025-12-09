# Quick Start Guide - MetaMask Integration

## 🚀 Quick Start

Follow these simple steps to run the application:

### 1. Prerequisites

- Ensure MetaMask browser extension is installed
- Node.js version 16.14+ or 18.10+
- Terminal/Command Prompt

### 2. Start the Application

Open your terminal and run:

```bash
cd angular-test
npm install
npm run dev
```

Or alternatively:

```bash
cd angular-test
npm install
npx ng serve
```

### 3. Open in Browser

Once the server starts, open your browser to:

```
http://localhost:4200
```

### 4. Test the Features

#### Connect Wallet:

1. Click the "Connect Wallet" button
2. Approve the connection in MetaMask popup
3. See your wallet address and network displayed

#### Test Account Switching:

1. Open MetaMask extension
2. Switch to a different account
3. Watch the address update automatically

#### Test Network Switching:

1. Open MetaMask extension
2. Switch to a different network (Sepolia, Goerli, etc.)
3. Watch the network name and chain ID update

#### Test Unsupported Network:

1. Switch to a network not in the supported list
2. See the warning message appear

#### Disconnect:

1. Click "Disconnect Wallet" button
2. Return to initial state

## 📋 Supported Networks

- Ethereum Mainnet (Chain ID: 1)
- Sepolia Testnet (Chain ID: 11155111)
- Goerli Testnet (Chain ID: 5)
- Mumbai Testnet (Chain ID: 80001)
- Polygon Mainnet (Chain ID: 137)

## ⚠️ Troubleshooting

### MetaMask not detected?

- Ensure MetaMask extension is installed
- Refresh the page
- Check browser console for errors

### Connection fails?

- Make sure you approve the connection in MetaMask
- Check that MetaMask is unlocked
- Try refreshing the page and reconnecting

### Build errors?

- Run `npm install` again
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version`

## 📹 Video Recording Checklist

When recording your demo video, show:

1. ✅ Initial page load
2. ✅ Click "Connect Wallet" button
3. ✅ MetaMask popup and approval
4. ✅ Connected state showing address and network
5. ✅ Switch MetaMask account → address updates
6. ✅ Switch MetaMask network → network info updates
7. ✅ Switch to unsupported network → warning appears
8. ✅ Click "Disconnect Wallet" → returns to initial state

## 📝 Notes

- The application is running in development mode
- Hot reload is enabled - changes will auto-refresh
- Check browser console for any warnings/errors
- Dark mode is supported - toggle in UI

## 🎯 What to Look For

✅ Smooth connection flow
✅ Instant updates on account/network changes
✅ Clear error messages
✅ Responsive design
✅ Professional UI

---

For detailed implementation information, see `SUBMISSION.md`
