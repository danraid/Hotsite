# Atualização da experiência do hotsite

Status: proposta de revisão, baseada na solicitação direta do proprietário de 09/12/2026.
Não implica aprovação profissional, legal ou autorização de publicação. A implementação
é isolada em branch de revisão; o design e os specs originais permanecem como referência.

## Direção

Preservar o verde oliva, bege linho, dourado fosco, tipografia editorial e tom acolhedor.
O grafismo botânico original em SVG é decorativo, não uma fotografia ou alegação de resultado.
Movimento automático finito (até 4,4 segundos), sem hover, sem autoplay de mídia e com
respeito a movimento reduzido. Animações de entrada ocorrem uma vez por seção e não escondem conteúdo.

## Contrato de revisão

- Design: hierarquia editorial, separação visual, cartões e processo mais legíveis.
- UX: navegação responsiva, destaque de seção, menu móvel com fechamento e foco, links sem autoâncoras.
- Performance: Astro estático, fontes locais, CSS e JavaScript nativos, nenhuma dependência adicionada.
- SEO: domínio real e configuração de indexação explícitos; dados profissionais não verificados
  não devem gerar dados estruturados.
- Integrações: não inventar domínio, contactos, calendário, números ou políticas.
- QA: formatação, lint, tipos, testes, build, inspeção desktop/móvel (320px+), teclado,
  movimento reduzido, links, Lighthouse e Search Console após domínio confirmado.

## Limites

As descrições de serviços, credenciais e políticas legais existentes permanecem pendentes
de revisão profissional/legal. Não publicar nem ativar analytics sem decisão do responsável.
O SPEC-012 permanece bloqueado para integração real enquanto faltarem destinos verificados.
