// Importando o TestBed, ferramenta do Angular utilizada para criar um ambiente de testes:
import { TestBed } from '@angular/core/testing';

// Importando o componente App que será testado:
import { App } from './app';

// Criando um grupo de testes para o componente App:
describe('App', () => {

  // Executa essa preparação antes de cada teste:
  beforeEach(async () => {

    // Configurando o ambiente de testes para utilizar o componente App:
    await TestBed.configureTestingModule({

      // Informando que o componente App será utilizado no teste:
      imports: [App],

    })

    // Preparando os componentes para que possam ser testados:
    .compileComponents();
  });

  // Primeiro teste: verifica se o componente App consegue ser criado:
  it('should create the app', () => {

    // Criando uma instância do componente App para o teste:
    const fixture = TestBed.createComponent(App);

    // Acessando a instância da classe App:
    const app = fixture.componentInstance;

    // Verificando se o componente foi criado corretamente:
    // toBeTruthy() verifica se o valor existe e não é falso:
    expect(app).toBeTruthy();
  });

  // Segundo teste: verifica se o título aparece na tela:
  it('should render title', async () => {

    // Criando uma instância do componente App:
    const fixture = TestBed.createComponent(App);

    // Esperando o Angular terminar as atualizações pendentes:
    await fixture.whenStable();

    // Acessando o HTML gerado pelo componente:
    const compiled = fixture.nativeElement as HTMLElement;

    // Verificando se existe um h1 com o texto "Hello, angular1":
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, angular1');
  });
});