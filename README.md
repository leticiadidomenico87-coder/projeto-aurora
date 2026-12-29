# Aurora

**Uma inteligência artificial pessoal, privada e híbrida.**

Aurora é um projeto pessoal em desenvolvimento. Sua proposta é reunir uma interface própria, memória persistente e ferramentas úteis, combinando recursos locais no dispositivo com serviços online quando autorizados.

## Visão

Construir uma assistente que ajude a pensar, pesquisar, organizar, criar e desenvolver projetos, com transparência, autonomia da pessoa usuária e controle explícito sobre os dados.

## Princípios

- **Privacidade primeiro:** dados pessoais não devem ser enviados a serviços externos sem autorização.
- **Controle humano:** ações importantes exigem confirmação.
- **Honestidade:** distinguir fatos, hipóteses e incertezas; não simular capacidades que ainda não existem.
- **Memória com governança:** permitir consultar, corrigir, exportar e apagar informações armazenadas.
- **Desenvolvimento seguro:** testar mudanças antes de adotá-las; nunca permitir autoalterações irrestritas.
- **Evolução gradual:** priorizar uma base simples, compreensível e sustentável.

## Arquitetura pretendida

- **Modo local:** interface, notas, memória e funções básicas no dispositivo.
- **Modo online:** modelos mais capazes, pesquisa e ferramentas externas, sempre conforme permissões.
- **Sincronização controlada:** nenhuma transferência automática de conteúdo privado sem configuração e consentimento.

## Primeiro marco: Aurora 0.1

1. Definir a estrutura do projeto e suas decisões técnicas.
2. Criar uma memória persistente simples e controlável.
3. Desenvolver uma interface de conversa.
4. Conectar um modelo de IA por uma camada substituível.
5. Registrar atividades e permissões.
6. Planejar um modo local inicial compatível com o hardware disponível.

## Dispositivo inicial

Desenvolvimento e primeiros testes serão feitos em um Xiaomi POCO X6 Pro, com 12 GB de RAM e 512 GB de armazenamento. O aparelho será o ambiente inicial de trabalho; modelos locais serão avaliados por compatibilidade e desempenho, sem presumir que modelos grandes rodarão nele.

## Segurança

- Nunca enviar chaves de API, senhas ou tokens para o Git.
- Guardar segredos em arquivos locais ignorados pelo controle de versão ou em armazenamento seguro.
- Solicitar confirmação antes de ações externas, destrutivas ou que compartilhem dados.
- Manter registros claros das operações relevantes.

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Roteiro de desenvolvimento](docs/ROADMAP.md)
- [Decisões do projeto](docs/DECISIONS.md)

## Protótipo local

A primeira interface está em `app/`. Ela permite registrar mensagens e memórias no armazenamento local do navegador, apagar memórias individualmente, exportar os dados em JSON e limpar os dados locais.

Para testar, abra `app/index.html` em um navegador. Alguns recursos de instalação como aplicativo dependem de hospedagem HTTPS; o protótipo básico não exige servidor próprio.

**Limite importante:** esta versão ainda não possui um modelo de IA conectado. As respostas exibidas são avisos fixos do protótipo, não respostas geradas por inteligência artificial. Os dados ficam no armazenamento do navegador e podem ser perdidos se os dados do site forem apagados; use a exportação para manter uma cópia.

## Estado atual

**Fase:** protótipo de interface e memória local.  
**Versão:** 0.1 — primeira base funcional.

Aurora é um projeto experimental. Recursos descritos como objetivos ainda não estão implementados.

