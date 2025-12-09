# Testing Checklist - MetaMask Integration

## ✅ Pre-Testing Setup

- [ ] MetaMask browser extension installed
- [ ] At least 2 Ethereum accounts in MetaMask
- [ ] Access to multiple networks in MetaMask (Mainnet, Sepolia, etc.)
- [ ] Node.js installed (v16.14+ or v18.10+)
- [ ] Project dependencies installed (`npm install`)

## 🚀 Application Start

- [ ] Run `npm run dev` successfully
- [ ] Navigate to `http://localhost:4200`
- [ ] Page loads without errors
- [ ] Console shows no errors

## 🧪 Feature Testing

### 1. Initial State (Not Connected)

- [ ] "Connect Wallet" button is visible
- [ ] No wallet address displayed
- [ ] No network information displayed
- [ ] Instructions section is visible

### 2. MetaMask Detection

**With MetaMask Installed:**

- [ ] "Connect Wallet" button is enabled
- [ ] No "MetaMask not installed" warning

**Without MetaMask (test in incognito/different browser):**

- [ ] "MetaMask not installed" warning appears
- [ ] Download link is provided
- [ ] "Connect Wallet" button is not shown

### 3. Wallet Connection

- [ ] Click "Connect Wallet" button
- [ ] MetaMask popup appears
- [ ] Button shows "Connecting..." state
- [ ] Approve connection in MetaMask
- [ ] Connection succeeds
- [ ] Wallet info card appears with green background
- [ ] "Connected" checkmark is visible

### 4. Wallet Address Display

- [ ] Full wallet address is displayed
- [ ] Shortened address format is shown (0x1234...abcd)
- [ ] Shortened address matches the account in MetaMask
- [ ] Full address is readable in the UI

### 5. Network Information Display

- [ ] Network name is displayed (e.g., "Ethereum Mainnet")
- [ ] Chain ID is displayed correctly
- [ ] Network info has blue background badge

### 6. Account Switching

- [ ] Open MetaMask extension
- [ ] Switch to a different account
- [ ] Address in UI updates automatically (without page refresh)
- [ ] New address is correct
- [ ] Connection state remains "Connected"
- [ ] No page refresh required

### 7. Network Switching (Supported Networks)

**Test with each supported network:**

- [ ] **Ethereum Mainnet (Chain ID: 1)**

  - Switch to Ethereum Mainnet
  - Network name updates to "Ethereum Mainnet"
  - Chain ID shows "1"
  - No warning message

- [ ] **Sepolia Testnet (Chain ID: 11155111)**

  - Switch to Sepolia
  - Network name updates to "Sepolia Testnet"
  - Chain ID shows "11155111"
  - No warning message

- [ ] **Goerli Testnet (Chain ID: 5)**

  - Switch to Goerli
  - Network name updates to "Goerli Testnet"
  - Chain ID shows "5"
  - No warning message

- [ ] **Mumbai Testnet (Chain ID: 80001)**

  - Switch to Mumbai (Polygon testnet)
  - Network name updates to "Mumbai Testnet"
  - Chain ID shows "80001"
  - No warning message

- [ ] **Polygon Mainnet (Chain ID: 137)**
  - Switch to Polygon
  - Network name updates to "Polygon Mainnet"
  - Chain ID shows "137"
  - No warning message

### 8. Unsupported Network Warning

- [ ] Switch to an unsupported network (e.g., Arbitrum, Optimism, or a custom network)
- [ ] Yellow warning banner appears
- [ ] Warning message explains network is unsupported
- [ ] Message suggests switching to supported network
- [ ] Connection remains active
- [ ] Network name shows as "Unknown Network (XXXX)"

### 9. Disconnect Functionality

- [ ] Click "Disconnect Wallet" button
- [ ] Wallet info card disappears
- [ ] "Connect Wallet" button reappears
- [ ] UI returns to initial state
- [ ] No error messages

### 10. Reconnection After Disconnect

- [ ] Click "Connect Wallet" again after disconnecting
- [ ] MetaMask popup appears
- [ ] Approve connection
- [ ] Connection succeeds
- [ ] Wallet info displays correctly

## 🎨 UI/UX Testing

### Visual Design

- [ ] Buttons have proper styling
- [ ] Colors are consistent with theme
- [ ] Icons display correctly
- [ ] Spacing and padding look good
- [ ] Borders and shadows render properly

### Dark Mode

- [ ] Toggle to dark mode
- [ ] All colors adapt properly
- [ ] Text remains readable
- [ ] Contrast is sufficient
- [ ] Background colors change appropriately

### Responsive Design

- [ ] Test on desktop (1920x1080)
- [ ] Test on tablet (768px width)
- [ ] Test on mobile (375px width)
- [ ] Layout adapts appropriately
- [ ] No horizontal scroll
- [ ] Touch targets are large enough on mobile

### Loading States

- [ ] "Connecting..." text shows during connection
- [ ] Button is disabled while connecting
- [ ] No flickering or jumpy UI

### Error States

- [ ] Error messages display in red
- [ ] Error icon is visible
- [ ] Error text is clear and helpful

### Success States

- [ ] Connected state shows green background
- [ ] Success icon (checkmark) is visible
- [ ] Information is clearly organized

### Warning States

- [ ] Unsupported network warning shows yellow/orange
- [ ] Warning icon is visible
- [ ] Message is clear

## 🔍 Browser Console Testing

- [ ] No errors in console during connection
- [ ] No errors when switching accounts
- [ ] No errors when switching networks
- [ ] No errors when disconnecting
- [ ] No memory leaks (check in Chrome DevTools)

## ⚡ Performance Testing

- [ ] Connection happens quickly (< 2 seconds)
- [ ] Account switch updates immediately
- [ ] Network switch updates immediately
- [ ] No lag in UI updates
- [ ] Page remains responsive

## 🔒 Security Testing

- [ ] No private keys exposed in console
- [ ] No sensitive data in local storage (check DevTools)
- [ ] MetaMask approval required for connection
- [ ] Cannot connect without user approval

## 📱 Browser Compatibility

Test in multiple browsers:

- [ ] **Chrome/Edge** (Chromium-based)

  - MetaMask extension installed
  - All features work

- [ ] **Firefox**

  - MetaMask extension installed
  - All features work

- [ ] **Brave**
  - MetaMask extension installed
  - All features work

## 🎬 Video Recording Checklist

When recording your demo, ensure you show:

1. [ ] Start with clean state (not connected)
2. [ ] Click "Connect Wallet"
3. [ ] Show MetaMask popup
4. [ ] Approve connection
5. [ ] Show connected state with address and network
6. [ ] Open MetaMask and switch account
7. [ ] Show address update in UI
8. [ ] Open MetaMask and switch network (to supported network)
9. [ ] Show network info update in UI
10. [ ] Switch to unsupported network
11. [ ] Show warning message
12. [ ] Switch back to supported network
13. [ ] Show warning disappear
14. [ ] Click "Disconnect Wallet"
15. [ ] Show return to initial state

## 📋 Final Verification

- [ ] All features working as expected
- [ ] No console errors
- [ ] UI looks professional
- [ ] All transitions are smooth
- [ ] Error messages are helpful
- [ ] Code is ready for submission
- [ ] Documentation is complete
- [ ] Video is recorded and clear

## 🐛 Known Issues (if any)

Document any issues you encounter:

```
None found - all features working as expected!
```

## ✅ Sign Off

- [ ] All critical features tested and working
- [ ] All supported networks tested
- [ ] UI/UX is polished
- [ ] Ready for submission

---

**Testing Completed By:** ********\_\_\_********

**Date:** ********\_\_\_********

**Browser(s) Used:** ********\_\_\_********

**MetaMask Version:** ********\_\_\_********

**Status:** ✅ PASS / ❌ FAIL

**Notes:**

```
All features implemented and tested successfully!
Ready for video recording and submission.
```
