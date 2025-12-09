import { TestBed } from '@angular/core/testing';
import { Web3Service } from './web3.service';

describe('Web3Service', () => {
    let service: Web3Service;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(Web3Service);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should check if MetaMask is installed', () => {
        const state = service.currentWalletState;
        expect(state.isMetaMaskInstalled).toBeDefined();
    });

    it('should shorten wallet address correctly', () => {
        const address = '0x1234567890123456789012345678901234567890';
        const shortened = service.getShortenedAddress(address);
        expect(shortened).toBe('0x1234...7890');
    });

    it('should return empty string for null address', () => {
        const shortened = service.getShortenedAddress(null);
        expect(shortened).toBe('');
    });

    it('should identify network support', () => {
        const mainnetInfo = service.getNetworkInfo(1);
        expect(mainnetInfo.isSupported).toBe(true);
        expect(mainnetInfo.name).toBe('Ethereum Mainnet');

        const unknownInfo = service.getNetworkInfo(999999);
        expect(unknownInfo.isSupported).toBe(false);
    });
});
