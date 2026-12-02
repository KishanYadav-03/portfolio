import { TestBed } from '@angular/core/testing';
import { ArchitectureSectionComponent } from './architecture.component';

describe('ArchitectureSectionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArchitectureSectionComponent],
    }).compileComponents();
  });

  it('should switch between Voice Agent, RAG, and Full-Stack modes and update selected node', () => {
    const fixture = TestBed.createComponent(ArchitectureSectionComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.activeModeId()).toBe('voice');
    component.selectMode('rag');
    expect(component.activeModeId()).toBe('rag');
    expect(component.selectedNode().id).toBe('docs');

    component.selectNode('vectordb');
    expect(component.selectedNode().label).toBe('Vector Database');
  });
});
