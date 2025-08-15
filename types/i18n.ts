// types/i18n.ts
type Messages = typeof import('../app/[locale]/en.json');
declare interface IntlMessages extends Messages {}