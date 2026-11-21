import { Injectable, signal, computed } from '@angular/core';
import { Incident, RiskLevel } from '../models/security.models';
import { INITIAL_INCIDENTS } from '../../mock-data/mock-security-data';

@Injectable({
  providedIn: 'root'
})
export class MockIncidentService {
  private incidentsSignal = signal<Incident[]>([...INITIAL_INCIDENTS]);
  public incidents = this.incidentsSignal.asReadonly();

  public totalIncidentsCount = computed(() => this.incidentsSignal().length);

  public criticalIncidents = computed(() =>
    this.incidentsSignal().filter(i => i.severity === 'Critical')
  );

  public getIncidentById(id: string): Incident | undefined {
    return this.incidentsSignal().find(i => i.id.toLowerCase() === id.toLowerCase());
  }

  public addIncident(incident: Incident): void {
    this.incidentsSignal.update(existing => [incident, ...existing]);
  }

  public addNote(id: string, note: string): void {
    this.incidentsSignal.update(list =>
      list.map(inc => {
        if (inc.id.toLowerCase() === id.toLowerCase()) {
          return {
            ...inc,
            analystNotes: [note, ...inc.analystNotes]
          };
        }
        return inc;
      })
    );
  }

  public updateStatus(id: string, status: 'Open' | 'Investigating' | 'Contained' | 'Closed'): void {
    this.incidentsSignal.update(list =>
      list.map(inc => {
        if (inc.id.toLowerCase() === id.toLowerCase()) {
          return { ...inc, status };
        }
        return inc;
      })
    );
  }

  public resetToInitial(): void {
    this.incidentsSignal.set([...INITIAL_INCIDENTS]);
  }
}
