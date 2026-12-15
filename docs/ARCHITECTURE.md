# Arquitetura inicial

## Objetivo

Definir uma arquitetura híbrida, modular e privada, que possa começar pequena e crescer sem depender de um servidor próprio.

## Visão em camadas

1. **Interface:** tela de conversa e área de configurações.
2. **Orquestração:** recebe pedidos, escolhe recursos disponíveis e coordena respostas.
3. **Memória:** armazena apenas informações autorizadas, com opções de consulta, correção, exportação e exclusão.
4. **Provedores de IA:** camada adaptadora para modelos locais ou serviços online.
5. **Ferramentas:** pesquisa, arquivos e automações, cada uma com permissões específicas.
6. **Auditoria e segurança:** histórico de ações, gestão de permissões e proteção de segredos.

## Modo local

Deve funcionar sem internet para as funções que não dependam de serviços externos. Prioridades iniciais:

- abrir a interface;
- consultar e editar notas;
- acessar a memória local;
- visualizar histórico e permissões.

Um modelo local pequeno e quantizado poderá ser testado posteriormente. A escolha dependerá de compatibilidade Android, consumo de memória, velocidade e qualidade.

## Modo online

Quando houver conexão e autorização, a aplicação poderá encaminhar uma solicitação a um provedor externo. Antes disso, deverá informar quais dados serão enviados e permitir que a pessoa escolha o que compartilhar.

Chaves de API ficam fora do repositório. A integração deverá ser substituível para evitar dependência permanente de um único fornecedor.

## Memória e privacidade

A memória deve ser separada do histórico bruto de conversas. Cada registro deverá ter origem, data de criação e finalidade. Planejar controles para:

- visualizar e pesquisar registros;
- corrigir informações;
- excluir registros;
- exportar uma cópia;
- definir o que pode ou não ser enviado a provedores online.

## Permissões para ferramentas

As ferramentas começam desativadas ou limitadas. Ações que publiquem conteúdo, enviem mensagens, alterem arquivos, façam compras ou compartilhem dados exigem confirmação explícita.

## Limites de autonomia

Aurora poderá sugerir melhorias e preparar alterações. Não deverá modificar seu próprio código, permissões ou políticas de segurança sem revisão e aprovação humana.

## Diagrama conceitual

```text
Pessoa
  |
Interface
  |
Orquestrador
  |------ Memória local
  |------ Ferramentas autorizadas
  |------ Modelo local (quando disponível)
  |
  `------ Provedor online (com consentimento)
```

## Restrições iniciais

- Primeiro ambiente: Android no POCO X6 Pro.
- Sem servidor pago na fase inicial.
- Priorizar tecnologias gratuitas e portáveis.
- Evitar guardar dados sensíveis no GitHub.
