import { Injectable } from '@angular/core';
import { Tarefa } from '../models/tarefa';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private tarefas: Tarefa[] = [];
  private contadorId = 1;

  getContadores(): { total: number; concluidas: number; pendentes: number } {
    const total = this.tarefas.filter(t => !t.removida).length;
    const concluidas = this.tarefas.filter(t => !t.removida && t.concluida).length;
    const pendentes = this.tarefas.filter(t => !t.removida && !t.concluida).length;
    return { total, concluidas, pendentes };
  }

  listar(): Tarefa[] {
    return this.tarefas.filter(t => !t.removida);
  }

  adicionar(titulo: string, prazo: string): void {
    const nova: Tarefa = {
      id: this.contadorId++,
      titulo,
      prazo,
      concluida: false,
      removida: false
    };
    this.tarefas.push(nova);
  }

  remover(id: number): void {
    const tarefa = this.tarefas.find(t => t.id === id);
    if (tarefa) {
      tarefa.removida = true;
    }
  }

  marcarConcluida(id: number): void {
    const tarefa = this.tarefas.find(t => t.id === id);
    if (tarefa) {
      tarefa.concluida = !tarefa.concluida;
    }
  }
}
