import es from './es.json'
import en from './en.json'
export const translate = (keyword: string, language: string):string => {
    if(language === 'es') {
        return es[keyword as keyof typeof es] || keyword;
    }
    return en[keyword as keyof typeof en] || keyword;
}