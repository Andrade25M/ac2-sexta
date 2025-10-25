import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa';
import { Tarefa } from '../../models/tarefa';

@Component({
  selector: 'app-lista-tarefas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-tarefas.html',
  styleUrls: ['./lista-tarefas.css']
})
export class ListaTarefas implements OnInit {
  tarefas: Tarefa[] = [];
  contadores = { total: 0, concluidas: 0, pendentes: 0 };

  constructor(private tarefaService: TarefaService) {}

  atualizarLista(): void {
    this.tarefas = this.tarefaService.listar();
    this.contadores = this.tarefaService.getContadores();
  }

  ngOnInit(): void {
    this.atualizarLista();
  }

  remover(id: number): void {
    this.tarefaService.remover(id);
    this.atualizarLista();
  }

  concluir(id: number): void {
    this.tarefaService.marcarConcluida(id);
    this.atualizarLista();
  }
}
