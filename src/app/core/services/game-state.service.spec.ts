import { TestBed } from '@angular/core/testing';
import { GameStateService } from './game-state.service';

describe('GameStateService', () => {
  let service: GameStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GameStateService);
  });

  it('should award XP and unlock Neural Pilot badge after catching 3 hero orbs', () => {
    expect(service.heroScore()).toBe(0);
    service.recordHeroOrbCatch();
    service.recordHeroOrbCatch();
    expect(service.unlockedBadgeIds()).not.toContain('orb_hunter');

    service.recordHeroOrbCatch();
    expect(service.heroScore()).toBe(3);
    expect(service.unlockedBadgeIds()).toContain('orb_hunter');
    expect(service.level()).toBeGreaterThanOrEqual(2);
  });
});
