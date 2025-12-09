import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AppTheme, ThemeService } from '@lib/services/theme';
import { WalletState, Web3Service } from '@lib/services/web3';
import { Subject, takeUntil } from 'rxjs';

@Component({
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './home.component.html',
})
export class HomeComponent implements OnInit, OnDestroy {
    currentTheme!: AppTheme | null;
    walletState: WalletState = {
        address: null,
        network: null,
        chainId: null,
        isConnected: false,
        isMetaMaskInstalled: false,
    };
    isConnecting = false;
    errorMessage: string | null = null;
    networkWarning: string | null = null;

    private readonly _themeService = inject(ThemeService);
    private readonly _web3Service = inject(Web3Service);
    private readonly _cdr = inject(ChangeDetectorRef);

    private readonly _destroy$ = new Subject();

    ngOnInit(): void {
        this._themeService.currentTheme$
            .pipe(takeUntil(this._destroy$))
            .subscribe((theme) => (this.currentTheme = theme));

        // Subscribe to wallet state changes
        this._web3Service.walletState$.pipe(takeUntil(this._destroy$)).subscribe((state) => {
            console.log('Component received wallet state update:', state);
            console.log('Previous walletState:', this.walletState);
            this.walletState = state;
            console.log('New walletState assigned:', this.walletState);
            this._checkNetworkSupport();
            // Force change detection
            this._cdr.detectChanges();
            console.log('Change detection triggered');
        });
    }

    ngOnDestroy(): void {
        this._destroy$.next(null);
        this._destroy$.complete();
    }

    handleThemeChange(theme: AppTheme): void {
        this._themeService.setTheme(theme);
    }

    async connectWallet(): Promise<void> {
        this.isConnecting = true;
        this.errorMessage = null;

        const result = await this._web3Service.connectWallet();

        if (!result.success) {
            this.errorMessage = result.error || 'Failed to connect wallet';
        }

        this.isConnecting = false;
    }

    disconnectWallet(): void {
        this._web3Service.disconnectWallet();
        this.networkWarning = null;
        this.errorMessage = null;
    }

    getShortenedAddress(): string {
        return this._web3Service.getShortenedAddress(this.walletState?.address);
    }

    private _checkNetworkSupport(): void {
        if (this.walletState?.chainId && this.walletState?.isConnected) {
            const networkInfo = this._web3Service.getNetworkInfo(this.walletState.chainId);
            console.log('Network info:', networkInfo);

            if (!networkInfo.isSupported) {
                this.networkWarning = `You are connected to an unsupported network: ${networkInfo.name}. Please switch to a supported network (Ethereum, Linea, Base, Arbitrum, BNB Chain, OP Mainnet, Polygon, Sepolia, Ropsten, Rinkeby, or Kovan).`;
                console.log('Network warning:', this.networkWarning);
            } else {
                this.networkWarning = null;
                console.log('Network is supported');
            }
        } else {
            this.networkWarning = null;
        }
    }
}
