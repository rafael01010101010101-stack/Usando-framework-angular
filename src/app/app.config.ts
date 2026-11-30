// ApplicationConfig = define o formato da configuração da aplicação, no nosso caso o app.config

// provideBrowserGlobalErrorListeners() = Configura ouvintes para capturar erros globais que acontecem no navegador, 
// ajudando o Angular a lidar com esses erros

// Importando ApplicationConfig e provideBrowserGlobalErrorListeners do Angular Core:
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// provideRouter = Disponibiliza o sistema de rotas do Angular 
// e informa quais caminhos foram cadastrados no arquivo app.routes.ts
// Importando provideRouter, utilizado para disponibilizar o sistema de rotas do Angular:
import { provideRouter } from '@angular/router';

// routes = variavel que armazena as rotas que levam as paginas de criação
// Importando a lista de rotas que criamos no arquivo app.routes.ts:
import { routes } from './app.routes';

// Criando e exportando a configuração principal da aplicação:
export const appConfig: ApplicationConfig = {

  // providers = É uma propriedade usada para disponibilizar serviços e funcionalidades que a aplicação poderá utilizar
  // Informando os serviços e recursos que estarão disponíveis na aplicação:
  providers: [

    // Configurando os ouvintes de erros globais do navegador:
    provideBrowserGlobalErrorListeners(),

    // Disponibilizando o sistema de rotas e passando a lista de rotas cadastradas:
    provideRouter(routes)

  ]
};