import { siteConfig } from '../config/site.config';
import { heroContent } from '../content/hero';
import { contextoContent } from '../content/contexto';
import { comoPossoAjudarContent } from '../content/como-posso-ajudar';
import { abordagemContent } from '../content/abordagem';
import { sobreContent } from '../content/sobre';
import { atendimentosContent } from '../content/atendimentos';
import { transicaoContent } from '../content/transicao';
import { comoFuncionaContent } from '../content/como-funciona';
import { ctaFinalContent } from '../content/cta-final';

export const source = {
  hero: [
    heroContent.headline,
    heroContent.supportingCopy,
    heroContent.primaryCtaLabel,
    heroContent.secondaryCtaLabel,
  ],
  context: [
    ...contextoContent.opening,
    ...contextoContent.paragraphs,
    contextoContent.optionalLinkLabel,
  ],
  help: [
    comoPossoAjudarContent.heading,
    ...comoPossoAjudarContent.intro,
    ...comoPossoAjudarContent.topics,
    comoPossoAjudarContent.integratedCareDisclaimer,
  ],
  approach: [abordagemContent.heading, ...abordagemContent.paragraphs, abordagemContent.ctaLabel],
  about: [sobreContent.heading, ...sobreContent.paragraphs, sobreContent.ctaLabel],
  services: [
    atendimentosContent.heading,
    ...atendimentosContent.services.flatMap((s) => [s.title, ...s.paragraphs, s.ctaLabel]),
  ],
  transition: [...transicaoContent.quotes],
  process: [
    comoFuncionaContent.heading,
    ...comoFuncionaContent.steps,
    comoFuncionaContent.primaryCtaLabel,
  ],
  final: [
    ...ctaFinalContent.paragraphs,
    ctaFinalContent.primaryCtaLabel,
    ctaFinalContent.secondaryCtaLabel,
  ],
  ui: [
    'Início',
    'Atendimentos',
    'Abordagem',
    'Sobre',
    'Como funciona',
    'Principal',
    'Abrir menu',
    'Fechar menu',
    'Menu de navegação',
    'Identificação',
    'Navegação',
    'Navegação do rodapé',
    'Informações legais',
    'Legal',
    'Contato',
    'Política de privacidade',
    'Política de cookies',
    'Conteúdo pendente de aprovação legal.',
    'Ir para o conteúdo',
    'Apresentação',
    'Consultar:',
    'Entender como funciona',
    'Ver modalidades de atendimento',
    'Vamos conversar?',
    'O agendamento online ainda não está disponível.',
    'Consentimento de cookies',
    'Este site usa cookies de análise para melhorar a experiência.',
    'Recusar',
    'Aceitar',
    'Idioma',
    'Informações de contato em breve.',
    'Olá, gostaria de agendar uma conversa inicial.',
    'Informações de privacidade do site de Janaína Hollanda.',
    'Informações sobre cookies do site de Janaína Hollanda.',
    siteConfig.metadata.title,
    siteConfig.metadata.description,
  ],
} satisfies Record<string, readonly string[]>;

export type Translation = Record<keyof typeof source, readonly string[]>;
