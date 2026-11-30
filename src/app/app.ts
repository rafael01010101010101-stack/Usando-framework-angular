// o app.ts vai fazer o papel de um arquivo js e mais
// ele vai definir o comportamento, variaveis, funções e configurações
// componente = classe em TypeScript com o nome de "@Component" que controla parte da tela (html, ts, css, etc)

// signal = permite criar variaveis reativas  que armazena algo
// e quando alteradas notifica o programa para atualizar a interface se necessario
// @angular/core = pacote principal do angular

// importando a classe componente e permitindo criar signal e trazendo as funcionalidades do core
import { Component, signal } from '@angular/core';

// FormsModule = disponibiliza recursos do Angular para trabalhar com formulários e campos de entrada, como o input
// preparando o angular para conectar os campos do html as propriedades criadas aqui no app.ts
import { FormsModule } from '@angular/forms';

// indica aonde as paginas estão sendo exibidas
import { RouterOutlet } from '@angular/router';

// @Componente vai fornecer as informações necessarias para transformar a classe em componente
@Component({
  // import o routerOutlet para saber quais recursos podem ser utilizados
  imports: [RouterOutlet, FormsModule],
  // define o nome que representa o componente
  selector: 'app-root',
  // indicando o arquivo css do componente
  styleUrl: './app.css',
  // indicando o arquivo html do componente
  templateUrl: './app.html',
})

// criando a classe "App"...
// export = permite que a classe seja usada em outros arquivos
export class App {

  // declarando as variaveis com seus tipos e valores iniciais
  numero1: number = 0;
  numero2: number = 0;

  // criando variavel para receber os valores
  // essa linha abaixo significa que também pode receber valores como vazio
  resultado: number | null = null;

  // criando função da soma com a variavel resultado recebendo a soma de ambos os números
  somar()
  {
    this.resultado = this.numero1 + this.numero2;
  }
}