/** The label drawn after a claim a backend marks as not checked (components/chat/markdown/claimMarks.ts). */
const t = (label: string) => ({ 'chat.claimMark.label': label });
export const claimMarkI18n = {
  en: t('(not checked)'),
  de: t('(nicht geprüft)'),
  es: t('(no verificado)'),
  fr: t('(non vérifié)'),
  ja: t('(未確認)'),
  ko: t('(확인 안 됨)'),
  pl: t('(niesprawdzone)'),
  'pt-BR': t('(não verificado)'),
  tr: t('(kontrol edilmedi)'),
  uk: t('(не перевірено)'),
  'zh-CN': t('(未核实)'),
  'zh-TW': t('(未核實)'),
};
