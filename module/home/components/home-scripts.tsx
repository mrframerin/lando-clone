import Script from "next/script";

export function HomeScripts() {
  return (
    <>
      <Script id="transition-rive-guard" strategy="beforeInteractive">
        {`(function(){
          function hideTransition(){
            var root=document.querySelector('.transition-w');
            if(!root)return;
            root.style.display='none';
            root.style.visibility='hidden';
            root.style.pointerEvents='none';
          }
          function isTransitionFailure(value){
            if(typeof value==='string'){
              return value.indexOf('Failed to load Page Transition Rive file:')!==-1 ||
                value.indexOf('Problem loading file; may be corrupt!')!==-1 ||
                value==='[object Object]';
            }
            if(value&&typeof value==='object'){
              var text=String(value);
              return text==='[object Object]';
            }
            return false;
          }
          var originalError=console.error;
          console.error=function(){
            var first=arguments[0];
            if(isTransitionFailure(first)){
              hideTransition();
              return;
            }
            return originalError.apply(this,arguments);
          };
          window.addEventListener('error',function(event){
            if(event&&isTransitionFailure(event.message||event.error)){
              hideTransition();
              event.preventDefault();
            }
          },true);
          window.addEventListener('unhandledrejection',function(event){
            var reason=event&&event.reason;
            if(document.querySelector('.transition-w canvas[data-rive-primary]')&&isTransitionFailure(reason)){
              hideTransition();
              event.preventDefault();
            }
          });
        })();`}
      </Script>
      <Script src="/js/transitions-rive-isolate.js" strategy="beforeInteractive" />
      <Script src="/js/lando.gold-v3.js" strategy="afterInteractive" />
      <Script
        src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=67b5a02dc5d338960b17a7e9"
        strategy="afterInteractive"
        crossOrigin="anonymous"
      />
      <Script src="/js/lando-offbrand.schunk.js" strategy="afterInteractive" crossOrigin="anonymous" />
      <Script src="/js/lando-offbrand.main.js" strategy="afterInteractive" crossOrigin="anonymous" />
      <Script id="remove-edit-mode" strategy="afterInteractive">
        {`(function(){var body=document.body;if(body&&body.hasAttribute("data-edit")){body.removeAttribute("data-edit");}})();`}
      </Script>
    </>
  );
}
