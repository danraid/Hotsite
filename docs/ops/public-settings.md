# Configuração pública e SEO

Configure as variáveis públicas no ambiente production do GitHub Actions:

| Variável | Finalidade |
| --- | --- |
| PUBLIC_SITE_URL | Origem HTTPS real, sem caminho ou parâmetros |
| PUBLIC_INDEXABLE | true após aprovação do conteúdo e domínio |
| PUBLIC_OG_IMAGE_URL | URL HTTPS de imagem social aprovada |
| PUBLIC_BOOKING_URL | URL HTTPS de agendamento |
| PUBLIC_WHATSAPP_NUMBER | Número internacional verificado |
| PUBLIC_CONTACT_EMAIL | Email de contato confirmado |
| PUBLIC_CONTACT_PHONE | Telefone internacional confirmado |
| PUBLIC_WORKSHOPS_URL | URL HTTPS de workshops |

O CTA usa agenda, WhatsApp, email ou a seção final, nessa ordem. Sem destinos
verificados, a seção final comunica indisponibilidade.

Ambientes de desenvolvimento permanecem noindex. Sem domínio real ou aprovação
de indexação, o build não emite canonical fictício nem anuncia um sitemap vazio.
Políticas legais, credenciais e textos de serviços precisam de revisão antes de
ativar a indexação. Analytics permanece desativado.

Após publicar, verificar HTTPS, a página inicial, o sitemap e o robots.txt;
validar navegação, teclado, movimento reduzido e Lighthouse.
