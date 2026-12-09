import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { GameStateService } from '../../core/services/game-state.service';
import { ArchitectureSectionComponent } from './architecture.component';

describe('ArchitectureSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArchitectureSectionComponent],
    }).compileComponents();
  });

  it('should switch between Voice AI, RAG, Agentic AI, and Backend simulators and update selected node', () => {
    const fixture = TestBed.createComponent(ArchitectureSectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.activeModeId()).toBe('voice');
    component.selectMode('rag');
    expect(component.activeModeId()).toBe('rag');
    expect(component.selectedNode().id).toBe('docs');

    component.selectNode('vectordb');
    expect(component.selectedNode().label).toBe('Vector Database');

    component.selectMode('agentic');
    expect(component.activeModeId()).toBe('agentic');
    expect(component.selectedNode().label).toBe('User Request');

    component.selectMode('fullstack');
    expect(component.activeModeId()).toBe('fullstack');
    expect(component.selectedNode().label).toBe('API Gateway');
  });

  it('should complete the local signal simulation without a backend request', fakeAsync(() => {
    const fixture = TestBed.createComponent(ArchitectureSectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.fireTestSignal();
    expect(component.signalRunning()).toBeTrue();

    tick(3000);
    expect(component.signalRunning()).toBeFalse();
    expect(TestBed.inject(GameStateService).unlockedBadgeIds()).toContain('signal_runner');
    fixture.destroy();
  }));
});
