# Account and Network Management Testing Guide

This guide helps you verify that the MetaMask account and network management features are working correctly.

## Prerequisites

- MetaMask browser extension installed
- At least 2 accounts set up in MetaMask
- Access to multiple networks in MetaMask (e.g., Ethereum Mainnet, Sepolia, etc.)

## Features Implemented

### 1. Account Management

- **Automatic Account Detection**: When you switch accounts in MetaMask, the application automatically detects and updates the displayed address
- **Real-time Updates**: The wallet address shown in the UI updates immediately when you change accounts

### 2. Network Management

- **Automatic Network Detection**: When you switch networks in MetaMask, the application detects the change
- **Network Information Display**: Shows current network name and chain ID
- **Unsupported Network Warning**: Displays a warning message when connected to an unsupported network

## Supported Networks

The application supports the following networks:

- **Ethereum Mainnet** (Chain ID: 1)
- **Sepolia Testnet** (Chain ID: 11155111)
- **Goerli Testnet** (Chain ID: 5)
- **Ropsten Testnet** (Chain ID: 3)
- **Rinkeby Testnet** (Chain ID: 4)
- **Kovan Testnet** (Chain ID: 42)
- **Polygon Mainnet** (Chain ID: 137)
- **Mumbai Testnet** (Chain ID: 80001)

## Testing Steps

### Test 1: Account Switching

1. Start the application: `npm start`
2. Open the application in your browser (usually http://localhost:4200)
3. Click "Connect Wallet" button
4. Approve the connection in MetaMask
5. Note the wallet address displayed in the UI
6. **Open MetaMask extension**
7. **Switch to a different account** (click on account selector and choose another account)
8. **Expected Result**:
   - The wallet address in the UI should update automatically to show the new account
   - Console should log: "Account changed: [new_address]"
   - The address should change without requiring a page reload

### Test 2: Network Switching (Supported Network to Supported Network)

1. Ensure your wallet is connected
2. Note the current network displayed (e.g., "Ethereum Mainnet")
3. **Open MetaMask extension**
4. **Switch to a different supported network** (e.g., from Mainnet to Sepolia)
5. **Expected Result**:
   - The network name in the UI should update automatically
   - The chain ID should update to reflect the new network
   - Console should log: "Chain changed: [hex_chain_id]"
   - No warning message should appear
   - The update should happen without requiring a page reload

### Test 3: Network Switching (Supported to Unsupported Network)

1. Ensure your wallet is connected to a supported network
2. **Open MetaMask extension**
3. **Add a custom network** (if not already added):
   - Network Name: Localhost
   - RPC URL: http://localhost:8545
   - Chain ID: 1337
   - Currency Symbol: ETH
4. **Switch to the custom/unsupported network**
5. **Expected Result**:
   - A yellow warning banner should appear at the top
   - Warning message: "You are connected to an unsupported network: Unknown Network (1337). Please switch to a supported network..."
   - The network information should still update to show "Unknown Network (1337)"
   - Console should log the network change and warning

### Test 4: Disconnection via Account Removal

1. Ensure your wallet is connected
2. **Open MetaMask extension**
3. **Lock MetaMask or disconnect from the site** (Settings → Connected Sites → Disconnect)
4. **Expected Result**:
   - The wallet should show as disconnected
   - The "Connect Wallet" button should reappear
   - All wallet information (address, network) should be cleared
   - Console should log: "Wallet disconnected"

### Test 5: Multiple Rapid Changes

1. Ensure your wallet is connected
2. **Rapidly switch between accounts multiple times**
3. **Then rapidly switch between networks multiple times**
4. **Expected Result**:
   - Each change should be detected and reflected in the UI
   - No errors should appear in the console
   - The UI should remain responsive
   - The final state should match your current MetaMask state

## Debugging Tips

### Check Browser Console

Open the browser console (F12 or Ctrl+Shift+I) to see detailed logs:

- "Account changed: [accounts]" - When account changes
- "Chain changed: [chainId]" - When network changes
- "Wallet state updated: {object}" - When any state updates
- "Network info: {object}" - When checking network support

### Common Issues and Solutions

**Issue**: Account doesn't update when switching

- **Solution**: Check browser console for errors. Ensure MetaMask is properly connected. Try disconnecting and reconnecting.

**Issue**: Network warning doesn't appear for unsupported networks

- **Solution**: Verify the network chain ID is not in the SUPPORTED_NETWORKS list. Check console logs for network info.

**Issue**: Changes require page reload

- **Solution**: This indicates event listeners aren't working. Check that MetaMask is properly initialized and listeners are attached after connection.

**Issue**: Console shows "removeAllListeners is not a function"

- **Solution**: This is a warning only - the fallback behavior will still work. It appears when using older MetaMask versions.

## Implementation Details

### Event Listeners

The application listens to three MetaMask events:

- `accountsChanged`: Triggered when user switches accounts
- `chainChanged`: Triggered when user switches networks
- `disconnect`: Triggered when wallet disconnects

### State Management

- Uses RxJS `BehaviorSubject` to maintain wallet state
- Components subscribe to `walletState$` observable for real-time updates
- State includes: address, network, chainId, isConnected, isMetaMaskInstalled

### Console Logging

Debug logs are added throughout to help verify functionality:

- All event handlers log when triggered
- State changes are logged
- Network validation results are logged

## Success Criteria

✅ Account switching is detected and UI updates without reload  
✅ Network switching is detected and UI updates without reload  
✅ Unsupported networks display warning message  
✅ Supported networks don't show warnings  
✅ Disconnection is properly handled  
✅ Console logs show all state changes  
✅ No errors appear in console during normal operation

## Notes

- The application intentionally does NOT reload the page on network changes (though MetaMask recommends this). Instead, it gracefully updates the provider and state.
- All state changes are logged to console for debugging purposes.
- The event listeners are re-initialized after wallet connection to ensure they're active.
