import { format, isToday, isYesterday, parseISO } from "date-fns";
import { tr } from "date-fns/locale";
export const formatTimestamp = (isoDate) => {
    const date = parseISO(isoDate);
    if (isToday(date)) {
        return format(date, "HH:mm", { locale: tr });
    }
    if (isYesterday(date)) {
        return `Dün ${format(date, "HH:mm", { locale: tr })}`;
    }
    return format(date, "d MMM HH:mm", { locale: tr });
};
export const formatConversationGroup = (isoDate) => {
    const date = parseISO(isoDate);
    if (isToday(date))
        return "Bugün";
    if (isYesterday(date))
        return "Dün";
    return format(date, "d MMMM yyyy", { locale: tr });
};
