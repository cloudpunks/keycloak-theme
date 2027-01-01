import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{n as y}from"./iframe-C6VTpDGi.js";import{E,O,T,c,d,f,s}from"./KcPageStory-B4rlcPCG.js";import{Ct as l,St as u,a,f as o,ht as _,i,mt as h,n as g,p,pt as v,t}from"./Template-Bp-PDi7V.js";import{n as b,t as x}from"./checkbox-C8Oabu8R.js";import{n as S,t as C}from"./label-CgmfYYEo.js";import{n as w,t as m}from"./LogoutOtherSessions-DO7q23Fa.js";import{n as e}from"./waitForElementMountedOnDom-BQePfIMO.js";var D,r;function k(){return(k=n((()=>{l(),(D={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]}).node,r=u(D)})))()}var A,j;function M(){return(M=n((()=>{l(),(A={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]}).node,j=u(A)})))()}var N,P;function F(){return(F=n((()=>{l(),(N={name:`printer`,size:24,node:[[`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,key:`143wyd`}],[`path`,{d:`M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`,key:`1itne7`}],[`rect`,{x:`6`,y:`14`,width:`12`,height:`8`,rx:`1`,key:`1ue0tg`}]]}).node,P=u(N)})))()}var I;function L(){return(L=n((()=>{i(),I=y(),s()})))()}function R(){let{kcContext:n}=f();T(n.pageId===`login-recovery-authn-code-config.ftl`);let{recoveryAuthnCodesConfigBean:y,isAppInitiatedAction:E}=n,{msg:O,msgStr:d}=c(),s=`kc-recovery-codes-list`;return function(n){let{olRecoveryCodesListId:y}=n,{msgStr:E,isFetchingTranslations:O}=c(),{insertScriptTags:T}=a({effectId:`LoginRecoveryAuthnCodeConfig`,scriptTags:[{type:`text/javascript`,textContent:()=>`

                    /* copy recovery codes  */
                    function copyRecoveryCodes() {
                        var tmpTextarea = document.createElement("textarea");
                        var codes = document.querySelectorAll("#${y} li");
                        for (i = 0; i < codes.length; i++) {
                            tmpTextarea.value = tmpTextarea.value + codes[i].innerText + "\\n";
                        }
                        document.body.appendChild(tmpTextarea);
                        tmpTextarea.select();
                        document.execCommand("copy");
                        document.body.removeChild(tmpTextarea);
                    }

                    var copyButton = document.getElementById("copyRecoveryCodes");
                    copyButton && copyButton.addEventListener("click", function () {
                        copyRecoveryCodes();
                    });

                    /* download recovery codes  */
                    function formatCurrentDateTime() {
                        var dt = new Date();
                        var options = {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: 'numeric',
                            timeZoneName: 'short'
                        };

                        return dt.toLocaleString('en-US', options);
                    }

                    function parseRecoveryCodeList() {
                        var recoveryCodes = document.querySelectorAll("#${y} li");
                        var recoveryCodeList = "";

                        for (var i = 0; i < recoveryCodes.length; i++) {
                            var recoveryCodeLiElement = recoveryCodes[i].innerText;
                            recoveryCodeList += recoveryCodeLiElement + "\\r\\n";
                        }

                        return recoveryCodeList;
                    }

                    function buildDownloadContent() {
                        var recoveryCodeList = parseRecoveryCodeList();
                        var dt = new Date();
                        var options = {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: 'numeric',
                            timeZoneName: 'short'
                        };

                        return fileBodyContent =
                            ${JSON.stringify(E(`recovery-codes-download-file-header`))} + "\\n\\n" +
                            recoveryCodeList + "\\n" +
                            ${JSON.stringify(E(`recovery-codes-download-file-description`))} + "\\n\\n" +
                            ${JSON.stringify(E(`recovery-codes-download-file-date`))} + " " + formatCurrentDateTime();
                    }

                    function setUpDownloadLinkAndDownload(filename, text) {
                        var el = document.createElement('a');
                        el.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
                        el.setAttribute('download', filename);
                        el.style.display = 'none';
                        document.body.appendChild(el);
                        el.click();
                        document.body.removeChild(el);
                    }

                    function downloadRecoveryCodes() {
                        setUpDownloadLinkAndDownload('kc-download-recovery-codes.txt', buildDownloadContent());
                    }

                    var downloadButton = document.getElementById("downloadRecoveryCodes");
                    downloadButton && downloadButton.addEventListener("click", downloadRecoveryCodes);

                    /* print recovery codes */
                    function buildPrintContent() {
                        var recoveryCodeListHTML = document.getElementById('${y}').innerHTML;
                        var styles =
                            \`@page { size: auto;  margin-top: 0; }
                            body { width: 480px; }
                            div { list-style-type: none; font-family: monospace }
                            p:first-of-type { margin-top: 48px }\`;

                        return printFileContent =
                            "<html><style>" + styles + "</style><body>" +
                            "<title>kc-download-recovery-codes</title>" +
                            "<p>" + ${JSON.stringify(E(`recovery-codes-download-file-header`))} + "</p>" +
                            "<div>" + recoveryCodeListHTML + "</div>" +
                            "<p>" + ${JSON.stringify(E(`recovery-codes-download-file-description`))} + "</p>" +
                            "<p>" + ${JSON.stringify(E(`recovery-codes-download-file-date`))} + " " + formatCurrentDateTime() + "</p>" +
                            "</body></html>";
                    }

                    function printRecoveryCodes() {
                        var w = window.open();
                        w.document.write(buildPrintContent());
                        w.print();
                        w.close();
                    }

                    var printButton = document.getElementById("printRecoveryCodes");
                    printButton && printButton.addEventListener("click", printRecoveryCodes);
                `}]});I.useEffect(()=>{O||(async()=>{await e({elementId:y}),T()})()},[O])}({olRecoveryCodesListId:s}),z.jsx(g,{headerNode:O(`recovery-code-config-header`),children:z.jsxs(`div`,{className:`space-y-6`,children:[z.jsx(v,{variant:`warning`,children:z.jsx(h,{children:z.jsxs(`div`,{className:`space-y-2`,children:[z.jsx(`h4`,{className:`font-medium`,children:O(`recovery-code-config-warning-title`)}),z.jsx(`p`,{className:`text-sm`,children:O(`recovery-code-config-warning-message`)})]})})}),z.jsx(`div`,{className:`bg-muted/50 rounded-lg p-4`,children:z.jsx(`ol`,{id:s,className:`grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-sm`,children:y.generatedRecoveryAuthnCodesList.map((n,y)=>z.jsxs(`li`,{className:`flex items-center space-x-2`,children:[z.jsxs(`span`,{className:`text-muted-foreground min-w-8`,children:[y+1,`:`]}),z.jsxs(`span`,{className:`font-medium`,children:[n.slice(0,4),`-`,n.slice(4,8),`-`,n.slice(8)]})]},y))})}),z.jsxs(`div`,{className:`flex flex-wrap  gap-2`,children:[z.jsxs(o,{id:`printRecoveryCodes`,variant:`outline`,size:`sm`,type:`button`,className:`flex items-center gap-2`,children:[z.jsx(P,{className:`w-4 h-4`}),O(`recovery-codes-print`)]}),z.jsxs(o,{id:`downloadRecoveryCodes`,variant:`outline`,size:`sm`,type:`button`,className:`flex items-center gap-2`,children:[z.jsx(j,{className:`w-4 h-4`}),O(`recovery-codes-download`)]}),z.jsxs(o,{id:`copyRecoveryCodes`,variant:`outline`,size:`sm`,type:`button`,className:`flex items-center gap-2`,children:[z.jsx(r,{className:`w-4 h-4`}),O(`recovery-codes-copy`)]})]}),z.jsxs(`div`,{className:`flex items-center space-x-2`,children:[z.jsx(x,{id:`kcRecoveryCodesConfirmationCheck`,name:`kcRecoveryCodesConfirmationCheck`,onCheckedChange:n=>{let y=document.getElementById(`saveRecoveryAuthnCodesBtn`);y&&(y.disabled=!n)}}),z.jsx(C,{htmlFor:`kcRecoveryCodesConfirmationCheck`,className:`text-sm font-medium cursor-pointer`,children:O(`recovery-codes-confirmation-message`)})]}),z.jsxs(`form`,{action:n.url.loginAction,className:`space-y-4`,id:`kc-recovery-codes-settings-form`,method:`post`,children:[z.jsx(`input`,{type:`hidden`,name:`generatedRecoveryAuthnCodes`,value:y.generatedRecoveryAuthnCodesAsString}),z.jsx(`input`,{type:`hidden`,name:`generatedAt`,value:y.generatedAt}),z.jsx(`input`,{type:`hidden`,id:`userLabel`,name:`userLabel`,value:d(`recovery-codes-label-default`)}),z.jsx(m,{}),E?z.jsxs(`div`,{className:`flex flex-col sm:flex-row gap-3`,children:[z.jsx(o,{type:`submit`,id:`saveRecoveryAuthnCodesBtn`,disabled:!0,className:`sm:flex-1`,children:d(`recovery-codes-action-complete`)}),z.jsx(o,{type:`submit`,variant:`outline`,name:`cancel-aia`,value:`true`,id:`cancelRecoveryAuthnCodesBtn`,className:`sm:flex-1`,children:O(`recovery-codes-action-cancel`)})]}):z.jsx(o,{type:`submit`,className:`w-full`,id:`saveRecoveryAuthnCodesBtn`,disabled:!0,children:d(`recovery-codes-action-complete`)})]})]})})}var z;function B(){return(B=n((()=>{_(),p(),b(),S(),w(),s(),d(),k(),M(),F(),E(),t(),L(),z=O()})))()}var V;function H(){return(H=n((()=>{B(),V=R})))()}H();export{V as default};