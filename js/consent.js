/* Oceano Kids — consentimento (LGPD) e Google Tag Manager.
   A medição começa desligada e só liga quando a pessoa aceita no aviso. */
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments)}
(function(){var c=null;try{c=localStorage.getItem('okids-consentimento')}catch(e){}
var g=c==='sim'?'granted':'denied';
gtag('consent','default',{ad_storage:g,ad_user_data:g,ad_personalization:g,analytics_storage:g,functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
/* modo leve: aparelhos com economia de dados ou pouquíssima memória */
document.documentElement.classList.add('js');
var n=navigator,cx=n.connection||{};if(cx.saveData||(n.deviceMemory&&n.deviceMemory<=2))document.documentElement.classList.add('leve');
var GTM='GTM-MWZTS252';
dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var carregar=function(){var j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+GTM;document.head.appendChild(j)};var depois=function(){('requestIdleCallback' in window)?requestIdleCallback(carregar,{timeout:3000}):setTimeout(carregar,1500)};if(document.readyState==='complete')depois();else addEventListener('load',depois)})();
