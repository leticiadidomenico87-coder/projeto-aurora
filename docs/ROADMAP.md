# Roteiro de desenvolvimento

O roteiro é incremental. Cada fase deve terminar com algo testável antes de avançar.

## Fase 0 — Fundação (atual)

- [x] Criar repositório privado.
- [x] Registrar visão e princípios.
- [x] Documentar arquitetura híbrida.
- [x] Registrar roteiro e decisões iniciais.
- [ ] Escolher a tecnologia da primeira versão.
- [ ] Preparar ambiente de desenvolvimento pelo celular.

## Fase 1 — Aurora 0.1: núcleo

- [ ] Criar interface simples de conversa.
- [ ] Implementar memória local persistente.
- [ ] Criar opções para consultar, corrigir e apagar memórias.
- [ ] Criar histórico de atividades.
- [ ] Implementar configurações básicas de privacidade.

**Critério de conclusão:** abrir a aplicação, conversar ou registrar notas, reiniciar e encontrar os dados locais preservados.

## Fase 2 — Conexão com IA

- [ ] Definir uma interface comum para provedores.
- [ ] Conectar um modelo online por configuração segura.
- [ ] Exibir quando uma solicitação será enviada à internet.
- [ ] Permitir desativar a conexão externa.

**Critério de conclusão:** alternar entre modo local básico e modo online, com indicação clara do que é enviado.

## Fase 3 — Ferramentas

- [ ] Adicionar pesquisa e leitura de arquivos.
- [ ] Criar permissões por ferramenta.
- [ ] Exigir confirmação para ações externas ou destrutivas.
- [ ] Registrar operações relevantes.

## Fase 4 — Modelo local experimental

- [ ] Avaliar modelos pequenos e quantizados compatíveis com Android.
- [ ] Medir memória, temperatura, bateria e velocidade.
- [ ] Comparar qualidade com o modo online.
- [ ] Manter o modelo local opcional.

## Fase 5 — Evolução controlada

- [ ] Criar testes automatizados.
- [ ] Avaliar respostas e falhas.
- [ ] Preparar propostas de melhoria.
- [ ] Exigir revisão humana antes de incorporar alterações.

## Regra de avanço

Não adicionar complexidade só por novidade. Cada recurso deve resolver uma necessidade real, respeitar a privacidade e ser testável no equipamento disponível.
