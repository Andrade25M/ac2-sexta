import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa';

@Component({
  selector: 'app-cadastrar-tarefa',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './cadastrar-tarefa.html',
  styleUrls: ['./cadastrar-tarefa.css']
})
export class CadastrarTarefa {
  titulo: string = '';
  prazo: string = '';

  constructor(private tarefaService: TarefaService, private router: Router) {}

  cadastrar() {
    if (this.titulo.trim() && this.prazo) {
      this.tarefaService.adicionar(this.titulo, this.prazo);
      this.router.navigate(['/lista']);
    }
  }
}
