import { Component, OnInit, ViewChild, ViewContainerRef, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { TarefaService } from '../../services/tarefa-service';
import { Tarefa } from '../../services/models/tarefa';

@Component({
  selector: 'app-lista-tarefas',
  standalone: true,
  templateUrl: './lista-tarefas.html',
  styleUrls: ['./lista-tarefas.css']
})
export class ListaTarefas implements OnInit {
  @ViewChild('tarefaTemplate', { read: TemplateRef }) tarefaTemplate!: TemplateRef<any>;
  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;

  constructor(private service: TarefaService, private router: Router) {}

  ngOnInit() {}

  ngAfterViewInit() {
    this.atualizarLista();
  }

  atualizarLista() {
    this.container.clear();
    const tarefas = this.service.listar();

    if (tarefas.length === 0) {
      const elemento = document.createElement('p');
      elemento.textContent = 'Nenhuma tarefa cadastrada';
      this.container.element.nativeElement.appendChild(elemento);
    } else {
      tarefas.forEach((tarefa) => {
        const view = this.container.createEmbeddedView(this.tarefaTemplate, { tarefa });
        view.detectChanges();
      });
    }
  }

  remover(id: number) {
    this.service.remover(id);
    this.atualizarLista();
  }

  concluir(id: number) {
    this.service.marcarConcluida(id);
    this.atualizarLista();
  }

  irParaCadastro() {
    this.router.navigate(['/cadastrar-tarefa']);
  }

  contar(): number {
    return this.service.contar();
  }
}
