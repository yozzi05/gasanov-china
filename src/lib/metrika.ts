// Яндекс Метрика: счётчик 115223617 и цели на клики по контактам.
// Код вставлен как есть из задания владельца, подключается один раз в <head> общего layout.
// Цель выбирается по адресу ссылки. Список целей - в README, раздел «Аналитика».

/** Yandex.Metrika counter */
export const METRIKA_COUNTER = `
    (function(m,e,t,r,i,k,a){
        m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
        m[i].l=1*new Date();
        for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
        k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
    })(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=115223617', 'ym');

    ym(115223617, 'init', {ssr:true, webvisor:true, clickmap:true, ecommerce:"dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce:true, trackLinks:true});
`;

/** Запасной пиксель для браузеров без JavaScript */
export const METRIKA_NOSCRIPT = `<div><img src="https://mc.yandex.ru/watch/115223617" style="position:absolute; left:-9999px;" alt="" /></div>`;

/** G17: цели Метрики на клики по контактам */
export const METRIKA_GOALS = String.raw`
    document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a[href]') : null;
        if (!a) return;
        var h = a.href, goal = '';
        try { h = decodeURIComponent(h); } catch (_) {}

        if (/79640015930|udzievmm/i.test(h))      goal = 'fix_rate';
        else if (/Категория:/.test(h))            goal = 'calc_request';
        else if (/wa\.me|whatsapp/i.test(h))      goal = 'click_whatsapp';
        else if (/t\.me\/ZaurG17/i.test(h))       goal = 'click_telegram';
        else if (/^tel:/i.test(h))                goal = 'click_phone';

        if (goal && typeof ym === 'function') ym(115223617, 'reachGoal', goal);
    }, true);
`;
