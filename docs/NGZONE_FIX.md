# NgZone Fix for MetaMask Event Handling

## Problem

Events from MetaMask (account changes, network changes) were being captured and logged to the console correctly, but the UI was not updating to reflect these changes.

## Root Cause

MetaMask events fire **outside of Angular's zone**. When events occur outside Angular's zone, Angular's change detection doesn't automatically run, so the UI doesn't update even though the underlying state has changed.

This is a common issue when integrating external libraries or browser APIs with Angular.

## Solution

We wrapped all MetaMask event handlers with `NgZone.run()` to ensure they execute inside Angular's zone, which triggers change detection automatically.

### Changes Made

#### 1. Web3 Service (`web3.service.ts`)

**Added NgZone import and injection:**

```typescript
import { inject, Injectable, NgZone } from '@angular/core';

export class Web3Service {
  private readonly _ngZone = inject(NgZone);
  // ... rest of code
}
```

**Wrapped all event handlers with NgZone.run():**

```typescript
// Account changes
this._ethereum.on('accountsChanged', (accounts: string[]) => {
  console.log('Account changed:', accounts);
  this._ngZone.run(() => {
    this._handleAccountsChanged(accounts);
  });
});

// Network changes
this._ethereum.on('chainChanged', (chainId: string) => {
  console.log('Chain changed:', chainId);
  this._ngZone.run(() => {
    this._handleChainChanged(chainId);
  });
});

// Disconnection
this._ethereum.on('disconnect', () => {
  console.log('Wallet disconnected');
  this._ngZone.run(() => {
    this._handleDisconnect();
  });
});
```

**Added state update logging:**

```typescript
private _updateWalletState(partial: Partial<WalletState>): void {
    const newState = {
        ...this.currentWalletState,
        ...partial,
    };
    console.log('Updating wallet state:', newState);
    this._walletState$.next(newState);
}
```

#### 2. Home Component (`home.component.ts`)

**Added ChangeDetectorRef for extra safety:**

```typescript
import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';

export class HomeComponent implements OnInit, OnDestroy {
    private readonly _cdr = inject(ChangeDetectorRef);

    // In the subscription:
    this._web3Service.walletState$.pipe(takeUntil(this._destroy$)).subscribe((state) => {
        console.log('Wallet state updated:', state);
        this.walletState = state;
        this._checkNetworkSupport();
        this._cdr.markForCheck(); // Explicitly mark for check
    });
}
```

## How It Works

### Before (Not Working)

```
MetaMask Event → Event Handler → State Update → ❌ No Change Detection → UI Doesn't Update
```

### After (Working)

```
MetaMask Event → NgZone.run() → Event Handler → State Update → ✅ Change Detection → UI Updates
```

## Testing

After this fix, the following should work perfectly:

1. **Account Switching:**

   - Switch accounts in MetaMask
   - UI instantly updates with new address
   - No page reload needed

2. **Network Switching:**

   - Switch networks in MetaMask
   - UI instantly updates with new network name and chain ID
   - Warning appears/disappears for unsupported networks
   - No page reload needed

3. **Console Verification:**
   ```
   Account changed: ["0x..."]
   Handling account change. Accounts: ["0x..."]
   Account switched from 0x... to 0x...
   Updating wallet state: {address: "0x...", network: "...", ...}
   Wallet state updated: {address: "0x...", network: "...", ...}
   ```

## Why This Pattern is Necessary

Angular uses Zone.js to automatically detect when to run change detection. However, external events (like MetaMask callbacks) happen outside Angular's zone. The `NgZone.run()` method:

1. Executes the callback inside Angular's zone
2. Triggers change detection after the callback completes
3. Updates the UI with the new state

## Additional Resources

- [Angular Zone.js Documentation](https://angular.io/guide/zone)
- [NgZone API Reference](https://angular.io/api/core/NgZone)
- [Change Detection in Angular](https://angular.io/guide/change-detection)

## Files Modified

1. `src/app/lib/services/web3/web3.service.ts` - Added NgZone wrapping
2. `src/app/pages/home/home.component.ts` - Added ChangeDetectorRef
