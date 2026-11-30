// Esse arquivo faz a inicialização de varios recursos do angular //
// Arquivos TypeScript (.ts) azul ou laranja dão no mesmooooooooo

// Definção de arquivos TypeScript = extensões que utilizam de JavaScript para criar tipagem estatica
// resumindo = define as coisas que vai ser usado em outro lugar

// importando o bootstrap disponibilizado pelo angular...
import { bootstrapApplication } from '@angular/platform-browser';

// importando as configurações gerais da aplicação, que estão no arquivo app.config.ts...
import { appConfig } from './app/app.config';

// importando a classe App ...
// É nela que encontramos a configuração que aponta para o app.html e o app.css
import { App } from './app/app';

// resumindo os import: importou bootstrap, importou as configurações do app e importou todos os arquivos da pasta app

// chamando a função bootstrapApplication e passando dois argumentos:  
// App: informa qual será o componente principal da aplicação.
// appConfig: fornece as configurações que serão utilizadas durante a inicialização.
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
// a parte do .catch é o tratemento de erros
// caso ocorra o catch captura o erro, err representa o erro entrado e o console.error exibe os detalhes no console do navegador

// resumindo a função: ta dizendo que os arquivos da pasta app e o arquivo que está a sua configuração sao os principais