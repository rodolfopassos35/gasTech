// js/load-scripts.js
window.addEventListener('load', function () {
    setTimeout(function () {
        // Carrega o Google Tag Manager
        var gtmScript = document.createElement('script');
        gtmScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-0X987YBY1V';
        gtmScript.async = true;
        document.head.appendChild(gtmScript);

        // Carrega o seu analytics.js
        var anaScript = document.createElement('script');
        anaScript.src = 'js/analytics.min.js';
        document.head.appendChild(anaScript);

        console.log('Scripts de rastreamento carregados com atraso para performance.');
    }, 3500); // 3.5 segundos de atraso
});