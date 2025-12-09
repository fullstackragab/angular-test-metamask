import { inject, Injectable, NgZone } from '@angular/core';
import { BrowserProvider } from 'ethers';
import { BehaviorSubject, Observable } from 'rxjs';

export interface WalletState {
    address: string | null;
    network: string | null;
    chainId: number | null;
    isConnected: boolean;
    isMetaMaskInstalled: boolean;
}

export interface NetworkInfo {
    chainId: number;
    name: string;
    isSupported: boolean;
}

// Extend Window interface to include ethereum
declare global {
    interface Window {
        ethereum?: any;
    }
}

// Define supported networks
const SUPPORTED_NETWORKS: { [key: number]: string } = {
    // Mainnets
    1: 'Ethereum Mainnet',
    56: 'BNB Chain',
    137: 'Polygon Mainnet',
    8453: 'Base',
    42161: 'Arbitrum One',
    10: 'OP Mainnet',
    59144: 'Linea',
    // Note: Bitcoin and Solana are not EVM-compatible and won't be detected via MetaMask
    // Testnets
    11155111: 'Sepolia Testnet',
    3: 'Ropsten Testnet',
    4: 'Rinkeby Testnet',
    42: 'Kovan Testnet',
};

@Injectable({
    providedIn: 'root',
})
export class Web3Service {
    private readonly _ngZone = inject(NgZone);

    private _walletState$ = new BehaviorSubject<WalletState>({
        address: null,
        network: null,
        chainId: null,
        isConnected: false,
        isMetaMaskInstalled: false,
    });

    private _provider: BrowserProvider | null = null;
    private _ethereum: any = null;

    constructor() {
        this._checkMetaMaskInstalled();
        this._initializeListeners();
    }

    get walletState$(): Observable<WalletState> {
        return this._walletState$.asObservable();
    }

    get currentWalletState(): WalletState {
        return this._walletState$.value;
    }

    private _checkMetaMaskInstalled(): void {
        const ethereum = window.ethereum;
        const isInstalled = typeof ethereum !== 'undefined' && ethereum.isMetaMask;

        this._ethereum = ethereum;
        this._updateWalletState({ isMetaMaskInstalled: isInstalled });
    }

    private _initializeListeners(): void {
        if (!this._ethereum) return;

        // Remove existing listeners to prevent duplicates
        this._ethereum.removeAllListeners?.('accountsChanged');
        this._ethereum.removeAllListeners?.('chainChanged');
        this._ethereum.removeAllListeners?.('disconnect');

        // Listen for account changes
        this._ethereum.on('accountsChanged', (accounts: string[]) => {
            console.log('Account changed:', accounts);
            this._ngZone.run(() => {
                this._handleAccountsChanged(accounts);
            });
        });

        // Listen for chain/network changes
        this._ethereum.on('chainChanged', (chainId: string) => {
            console.log('Chain changed:', chainId);
            this._ngZone.run(async () => {
                await this._handleChainChanged(chainId);
            });
        });

        // Listen for disconnection
        this._ethereum.on('disconnect', () => {
            console.log('Wallet disconnected');
            this._ngZone.run(() => {
                this._handleDisconnect();
            });
        });
    }

    async connectWallet(): Promise<{ success: boolean; error?: string }> {
        if (!this.currentWalletState.isMetaMaskInstalled) {
            return {
                success: false,
                error: 'MetaMask is not installed. Please install MetaMask to continue.',
            };
        }

        try {
            if (!this._ethereum) {
                throw new Error('Ethereum provider not found');
            }

            // Request account access
            const accounts = await this._ethereum.request({
                method: 'eth_requestAccounts',
            });

            if (!accounts || accounts.length === 0) {
                throw new Error('No accounts found');
            }

            // Initialize provider
            this._provider = new BrowserProvider(this._ethereum);

            // Get network information
            const network = await this._provider.getNetwork();
            const chainId = Number(network.chainId);
            const networkName = this._getNetworkName(chainId);

            // Update state
            this._updateWalletState({
                address: accounts[0],
                network: networkName,
                chainId: chainId,
                isConnected: true,
            });

            // Re-initialize listeners to ensure they're active
            this._initializeListeners();

            return { success: true };
        } catch (error: any) {
            console.error('Error connecting wallet:', error);
            return {
                success: false,
                error: error.message || 'Failed to connect wallet',
            };
        }
    }

    async disconnectWallet(): Promise<void> {
        this._updateWalletState({
            address: null,
            network: null,
            chainId: null,
            isConnected: false,
        });
        this._provider = null;
    }

    getNetworkInfo(chainId: number): NetworkInfo {
        const name = SUPPORTED_NETWORKS[chainId];
        return {
            chainId,
            name: name || `Unknown Network (${chainId})`,
            isSupported: !!name,
        };
    }

    getShortenedAddress(address: string | null): string {
        if (!address) return '';
        return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
    }

    private _handleAccountsChanged(accounts: string[]): void {
        console.log('Handling account change. Accounts:', accounts);

        if (accounts.length === 0) {
            // User disconnected all accounts
            console.log('No accounts available, disconnecting...');
            this.disconnectWallet();
        } else if (accounts[0] !== this.currentWalletState.address) {
            // User switched accounts - update the address
            console.log('Account switched from', this.currentWalletState.address, 'to', accounts[0]);
            this._updateWalletState({
                address: accounts[0],
                isConnected: true,
            });
        }
    }

    private async _handleChainChanged(chainIdHex: string): Promise<void> {
        console.log('Handling chain change. Chain ID (hex):', chainIdHex);

        // Handle both hex string and number formats
        const chainId = typeof chainIdHex === 'string' ? parseInt(chainIdHex, 16) : Number(chainIdHex);
        const networkName = this._getNetworkName(chainId);

        console.log('Chain ID:', chainId, 'Network:', networkName);
        console.log('Current state before update:', this.currentWalletState);

        // Update state immediately - this should trigger UI update
        this._updateWalletState({
            chainId: chainId,
            network: networkName,
        });

        console.log('State after update:', this.currentWalletState);

        // Reload provider with new network
        if (this._ethereum && this.currentWalletState.isConnected) {
            try {
                this._provider = new BrowserProvider(this._ethereum);
                console.log('Provider reloaded for new network');
            } catch (error) {
                console.error('Error reloading provider:', error);
            }
        }

        // MetaMask recommends reloading the page on chain changes
        // but we'll handle it gracefully by updating the provider
    }

    private _handleDisconnect(): void {
        this.disconnectWallet();
    }

    private _getNetworkName(chainId: number): string {
        return SUPPORTED_NETWORKS[chainId] || `Unknown Network (${chainId})`;
    }

    private _updateWalletState(partial: Partial<WalletState>): void {
        const newState = {
            ...this.currentWalletState,
            ...partial,
        };
        console.log('Updating wallet state:', newState);
        this._walletState$.next(newState);
    }
}
