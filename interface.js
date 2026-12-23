/* Fichier fabriqué par scripts/assembler.py à partir de interface/ : ne pas le modifier directement. */
const STYLE_INTERFACE = ":host{\n  color-scheme:light;\n  --fond:#fff;--creux:#F1F3FB;--encre:#10142B;--encre2:#444A66;--doux:#5F657F;--trait:#DFE2EE;\n  --bleu:#1D3BE0;--bleu-doux:#E3E8FF;--brique:#B53C0C;--orange:#FF7A3D;--peche:#FFE3D4;\n  --champ:#1D3BE0;--champ-doux:#D5DCFF;--champ-pale:#A9B6FF;--champ-aire:#3552EE;\n  --sur-bleu:#fff;--voile:rgba(16,20,43,.42);--dehors:#E9ECF7;\n  --c-cours:#1D3BE0;--c-entretien:#B53C0C;--c-reseau:#7F8FE8;--c-perso:#10142B;--c-echeance:#FF7A3D;--c-examen:#FF7A3D;--c-autre:#8A90A8;\n  --t-cours:#fff;--t-entretien:#fff;--t-reseau:#10142B;--t-perso:#fff;--t-echeance:#10142B;--t-examen:#10142B;--t-autre:#10142B;\n  --haut:env(safe-area-inset-top,0px);--pied:max(0px,calc(env(safe-area-inset-bottom,0px) - 12px));--barre:calc(62px + var(--pied));--clavier:0px;\n}\n:host([data-theme=dark]){\n  color-scheme:dark;\n  --fond:#0B0E1F;--creux:#1A2040;--encre:#EEF0FB;--encre2:#BCC2DC;--doux:#9AA1C2;--trait:#2A3155;\n  --bleu:#93A4FF;--bleu-doux:#232D66;--brique:#FF9A6B;--peche:#47291B;\n  --champ:#1B34BF;--champ-aire:#2C48D8;--sur-bleu:#0B0E1F;--voile:rgba(0,0,0,.6);--dehors:#05070F;\n  --c-cours:#93A4FF;--c-entretien:#FF9A6B;--c-reseau:#6478E4;--c-perso:#3A4270;--c-examen:#FF7A3D;--c-autre:#7C84A6;--t-cours:#0B0E1F;--t-entretien:#0B0E1F;--t-reseau:#0B0E1F;--t-perso:#fff;--t-examen:#0B0E1F;--t-autre:#0B0E1F;\n}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=light]):not([data-theme=dark])){\n  color-scheme:dark;\n  --fond:#0B0E1F;--creux:#1A2040;--encre:#EEF0FB;--encre2:#BCC2DC;--doux:#9AA1C2;--trait:#2A3155;\n  --bleu:#93A4FF;--bleu-doux:#232D66;--brique:#FF9A6B;--peche:#47291B;\n  --champ:#1B34BF;--champ-aire:#2C48D8;--sur-bleu:#0B0E1F;--voile:rgba(0,0,0,.6);--dehors:#05070F;\n  --c-cours:#93A4FF;--c-entretien:#FF9A6B;--c-reseau:#6478E4;--c-perso:#3A4270;--c-examen:#FF7A3D;--c-autre:#7C84A6;--t-cours:#0B0E1F;--t-entretien:#0B0E1F;--t-reseau:#0B0E1F;--t-perso:#fff;--t-examen:#0B0E1F;--t-autre:#0B0E1F;\n}}\n*{box-sizing:border-box;min-width:0;-webkit-tap-highlight-color:transparent}\n:host{position:fixed;inset:0;overflow:hidden;overscroll-behavior:none;background:var(--fond);color:var(--encre);font:400 16px/1.4 Archivo,system-ui,-apple-system,sans-serif;font-variant-numeric:lining-nums tabular-nums;-webkit-text-size-adjust:100%;-webkit-font-smoothing:auto;letter-spacing:normal;text-align:start}\nbutton,input,select,textarea{font:inherit;color:inherit;letter-spacing:inherit}\nbutton{background:none;border:0;padding:0;text-align:start;cursor:pointer;touch-action:manipulation;-webkit-user-select:none;user-select:none}\nh1,h2,h3,p,ol,ul,dl,dd{margin:0;padding:0}ol,ul{list-style:none}\nsvg.p{width:24px;height:24px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\nsmall{font-size:inherit}\n:focus-visible{outline:3px solid var(--bleu);outline-offset:2px;border-radius:6px}\n.bleu :focus-visible,.cal-tete :focus-visible{outline-color:#fff}\n[hidden]{display:none!important}\n.large{font-stretch:112%;font-weight:800;letter-spacing:-.02em}\n\n/* Le téléphone */\n#scene{height:100%;display:flex;justify-content:center;align-items:center;gap:clamp(28px,6vw,88px)}\n#tel{position:relative;width:100%;height:100%;overflow:hidden;overflow:clip;background:var(--fond);isolation:isolate}\n.etat{position:absolute;inset:0 0 auto;height:var(--haut);z-index:30;display:flex;align-items:center;justify-content:space-between;padding:0 10px 0 22px;color:var(--encre);font-weight:700;font-size:15px;background:var(--fond);transition:color .2s,background .2s;pointer-events:none}\n.etat.clair{color:#fff;background:var(--champ)}\n.etat button{pointer-events:auto;height:44px;padding:0 12px;display:flex;align-items:center;gap:4px;font-size:14px;font-weight:600}\n.etat .p{width:16px;height:16px;stroke-width:2.4}\n\n/* Vues et pages */\n#vues{position:absolute;inset:0;transition:transform .38s cubic-bezier(.22,.8,.24,1)}\n#vues.recule{transform:translateX(-24%)}\n#vues::after{content:\"\";position:absolute;inset:0;background:#10142B;opacity:0;pointer-events:none;transition:opacity .38s;z-index:20}\n#vues.recule::after{opacity:.18}\n.vue{position:absolute;inset:0 0 var(--barre);background:var(--fond)}\n.defile{overflow-y:auto;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch}\n.page:focus{outline:0}\n.page{position:absolute;inset:0;background:var(--fond);transform:translateX(100%);transition:transform .38s cubic-bezier(.22,.8,.24,1);z-index:22;display:flex;flex-direction:column;touch-action:pan-y}\n.page.la{transform:none}\n.page.tire{transition:none}\n.page-tete{padding:var(--haut) 8px 0;flex:none;display:flex;align-items:center;justify-content:space-between;min-height:calc(var(--haut) + 48px)}\n.retour{display:flex;align-items:center;gap:2px;height:44px;padding:0 10px 0 4px;color:var(--bleu);font-weight:600}\n.page>.defile{flex:1;padding:4px 20px 40px}\n.titre{font-size:34px;line-height:1.05}\n\n/* Barre du bas */\n.barre{position:absolute;inset:auto 0 0;height:var(--barre);padding-bottom:var(--pied);z-index:10;display:grid;grid-template-columns:repeat(5,1fr);align-items:center;background:var(--fond);border-top:1px solid var(--trait)}\n.barre button{height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:13px;font-weight:600;color:var(--doux);letter-spacing:-.01em}\n.barre button[aria-current=page]{color:var(--bleu)}\n.barre button:active{transform:scale(.94)}\n.barre .plus{justify-self:center;width:56px;height:48px;border-radius:24px;background:var(--orange);color:#10142B}\n.barre .plus .p{width:28px;height:28px;stroke-width:2.4}\n\n/* Accueil */\n.bleu{background:var(--champ);color:#fff;padding:calc(var(--haut) + 10px) 22px 22px}\n.bleu .haut{display:flex;justify-content:space-between;color:var(--champ-doux);font-size:15px;font-weight:600;margin-bottom:12px}\n.bleu h1{font-size:33px;line-height:1.06;text-wrap:balance;margin-bottom:10px}\n.bleu p{color:var(--champ-doux);font-size:16px;margin-bottom:18px}\n.gros{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;padding:8px 18px;border-radius:14px;background:var(--bleu);color:var(--sur-bleu);font-weight:700;font-size:17px;text-align:center;transition:transform .12s}\n.gros:active{transform:scale(.975)}\n.gros:disabled{background:var(--creux);color:var(--doux);transform:none}\n.bleu .gros,.gros.blanc{background:#fff;color:#10142B}\n.gros.vide{background:var(--creux);color:var(--encre)}\n.suite{display:flex;align-items:center;gap:14px;width:calc(100% + 44px);margin:18px -22px -22px;padding:14px 22px;min-height:60px;background:var(--champ-aire);color:#fff;font-weight:600;line-height:1.25}\n.suite time{font-weight:800;font-size:17px}\n.suite small{display:block;font-weight:400;color:#fff;font-size:15px}\n.suite .p{margin-left:auto}\n.suite:active{filter:brightness(1.12)}\n.bloc{padding:32px 20px 0}\n.bloc>h2,.tete2>h2,.h2{font-size:23px;font-weight:800;font-stretch:108%;letter-spacing:-.01em;line-height:1.15}\n.tete2{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:6px}\n.lien{min-height:44px;padding:0 0 0 12px;color:var(--bleu);font-weight:600;font-size:16px;display:inline-flex;align-items:center;gap:2px}\n.lien .p{width:18px;height:18px}\n.trois{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--trait);margin-top:4px}\n.trois button{padding:12px 0 10px;min-height:72px}\n.trois button+button{padding-left:14px;border-left:1px solid var(--trait)}\n.trois small{display:block;color:var(--doux);font-size:14px}\n.trois b{display:block;font-size:20px;font-weight:800;letter-spacing:-.02em}\n.plus-v{color:var(--bleu)}.moins-v{color:var(--brique)}\n\n/* Lignes à toucher */\n.l{display:flex;align-items:center;gap:14px;width:calc(100% + 40px);margin:0 -20px;padding:10px 20px;min-height:58px;line-height:1.28;transition:background .12s}\n.l:active,.ev>button:active,.vide button:active,.sm-l:active{background:var(--creux)}\n.l b{display:block;font-weight:650;font-size:17px}\n.l small{display:block;color:var(--doux);font-size:14px}\n.l .fin{margin-left:auto;text-align:right;color:var(--doux);font-size:15px;flex:none;max-width:45%}\n.l>.p{color:var(--bleu)}\n.l .chev{color:var(--doux);width:18px;height:18px;margin-left:auto}\n.l+.l{box-shadow:inset 20px 0 0 var(--fond),inset -20px 0 0 var(--fond),inset 0 1px 0 var(--trait)}\n.urgent{color:var(--brique)!important;font-weight:600}\n\n/* Cases à cocher : le doigt touche un vrai interrupteur iOS */\n.case{position:relative;flex:none;width:44px;height:44px;margin:-6px -8px -6px -8px;display:grid;place-items:center}\n.case input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}\n.case i{width:26px;height:26px;border-radius:50%;border:2px solid var(--doux);display:grid;place-items:center;color:transparent;transition:background .15s,border-color .15s,transform .2s}\n.case i .p{width:16px;height:16px;stroke-width:3}\n.case input:checked+i{background:var(--bleu);border-color:var(--bleu);color:var(--sur-bleu);transform:scale(1.08)}\n.case input:focus-visible+i{outline:3px solid var(--bleu);outline-offset:2px}\n.fait b{text-decoration:line-through;color:var(--doux);font-weight:500}\n\n/* Calendrier */\n#v-cal{display:flex;flex-direction:column;overflow:hidden}\n.cal-tete{flex:none;background:var(--champ);color:#fff;padding-top:var(--haut);position:relative;z-index:3}\n.rang{display:flex;align-items:center;padding:0 8px 0 20px;height:48px}\n.rang .t{display:flex;align-items:center;gap:6px;height:44px;margin-right:auto;font-size:min(21px,5vw);line-height:1.1;white-space:nowrap}\n.rang .t .p{width:20px;height:20px;stroke-width:2.6;transition:transform .3s}\n.mois .rang .t .p{transform:rotate(180deg)}\n.ic{width:44px;height:44px;display:grid;place-items:center;border-radius:50%}\n.ic:active{background:rgba(255,255,255,.16)}\n.pager{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}\n.pager::-webkit-scrollbar{display:none}\n.pager>*{flex:0 0 100%;scroll-snap-align:start;scroll-snap-stop:always}\n#bande,#mois{transition:height .32s cubic-bezier(.22,.8,.24,1),opacity .2s}\n#bande{height:78px}#mois{height:0;opacity:0;visibility:hidden}\n.mois #bande{height:0;opacity:0;visibility:hidden}.mois #mois{height:286px;opacity:1;visibility:visible}\n.semaine #bande{height:0;opacity:0;visibility:hidden}\n.sem{display:grid;grid-template-columns:repeat(7,1fr);padding:0 10px}\n.j{display:flex;flex-direction:column;align-items:center;gap:1px;height:74px;font-size:13px;font-weight:600;color:var(--champ-doux);padding-top:2px}\n.j b{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:19px;font-weight:700;color:#fff}\n.j u{height:4px;border-radius:2px;background:#fff;text-decoration:none;margin-top:3px;min-width:0}\n.j u.fort{background:var(--orange)}\n.j.auj b{box-shadow:inset 0 0 0 2px #fff}\n.j[aria-pressed=true] b{background:#fff;color:#1D3BE0}\n.j:active b{background:var(--champ-aire)}\n.mg{display:grid;grid-template-columns:repeat(7,1fr);padding:0 10px;align-content:start}\n.mg>span{text-align:center;font-size:13px;font-weight:600;color:var(--champ-doux);height:20px}\n.mg .j{height:52px;padding:0}.mg .j b{font-size:18px}.mg .j u{margin-top:0}\n.mg .j.hors b{color:var(--champ-doux);font-weight:400;opacity:.92}.mg .j:disabled{cursor:default}\n.corps{flex:1;position:relative}\n.corps>.pager{position:absolute;inset:0}\n.jour{height:100%;padding:0 0 20px}\n.jour h2{display:none;padding:14px 20px 0}.mois .jour h2{display:block}\n.resume{padding:12px 20px 6px;color:var(--doux);font-size:15px}\n.mois .resume{padding-top:2px}\n.fil{padding:2px 0 0}\n.ev{position:relative}\n.ev>button,.vide button{display:grid;grid-template-columns:58px 4px minmax(0,1fr) auto;column-gap:12px;width:100%;padding:0 20px;line-height:1.25}\n.ev>button{padding-block:4px}\n.ev time{font-weight:700;font-size:16px;padding-top:7px}\n.ev time small{display:block;font-weight:400;color:var(--doux);font-size:14px}\n.ev i{background:var(--c);border-radius:2px;height:100%}\n.ev .x{padding:7px 0}\n.ev .x b{display:block;font-weight:700;font-size:17px;line-height:1.22}\n.ev .x small{display:block;color:var(--doux);font-size:15px;margin-top:2px}\n.ev .fl{align-self:center;color:var(--doux);width:18px;height:18px}\n.ev.la{background:var(--peche)}.ev.la small{color:var(--encre2)}\n.ev.la>button:active{background:rgba(255,122,61,.2)}\n.ev.passe b,.ev.passe time{color:var(--doux);font-weight:500}.ev.passe i{opacity:.45}\n.vide button{min-height:46px;align-items:center;color:var(--doux);font-size:15px}\n.vide i{height:100%;background:repeating-linear-gradient(var(--trait) 0 4px,transparent 4px 9px);width:2px;margin-left:1px}\n.vide .p{width:20px;height:20px;color:var(--bleu)}\n.vide span:first-child{font-size:14px}\n.mnt{position:absolute;left:0;right:0;height:0;z-index:2;pointer-events:none;text-decoration:none}\n.mnt::before{content:\"\";position:absolute;left:70px;right:0;top:-1px;height:2px;background:var(--orange)}\n.mnt b{position:absolute;left:14px;top:-12px;height:24px;padding:0 7px;border-radius:12px;background:var(--orange);color:#10142B;font-size:14px;line-height:24px;font-weight:700}\n.mnt.seul{position:relative;display:block;margin:16px 0 0;height:18px}\n.replie{width:100%;min-height:46px;padding:0 20px 0 94px;color:var(--doux);font-size:15px;display:flex;align-items:center;gap:6px}\n.replie .p{width:16px;height:16px}\n.fin-j{padding:14px 20px 0}\n.rien{padding:26px 20px 8px}\n.rien b{display:block;font-size:26px;line-height:1.1;margin-bottom:6px}\n.rien p{color:var(--doux);margin-bottom:18px}\n/* Les blocs : jour et semaine */\n.pl{--g:var(--trait)}\n.pl-j,.pl-e,.pl-c{display:grid;grid-template-columns:var(--cols)}\n.sept{padding-right:4px}\n.pl-t{position:sticky;top:0;z-index:12;background:var(--fond);margin-right:-4px}\n.pl-j{background:var(--champ);color:#fff;padding:0 4px 7px 0}\n.pl-j button{display:flex;flex-direction:column;align-items:center;gap:1px;height:50px;font-size:13px;font-weight:600;color:var(--champ-doux)}\n.pl-j b{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:18px;font-weight:700;color:#fff}\n.pl-j .auj b{background:#fff;color:#1D3BE0}\n.pl-e{padding:4px 4px 4px 0;border-bottom:1px solid var(--trait)}\n.pl-e>div{display:flex;flex-direction:column;gap:2px;padding:0 1px}\n.tj{background:var(--c);color:var(--ct);border-radius:5px;padding:3px 4px;min-height:30px;font-size:12.5px;line-height:1.1;font-weight:650;font-stretch:75%}\n.sept .b b{-webkit-hyphenate-limit-before:5;-webkit-hyphenate-limit-after:5;hyphenate-limit-chars:10 5 5}\n.tj span,.pl .b b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;hyphens:auto;-webkit-hyphens:auto;overflow-wrap:anywhere}\n.tj.fini{background:var(--creux);color:var(--doux);text-decoration:line-through}\n.fe{font-size:13px;font-weight:600;color:var(--doux);text-align:center;font-stretch:80%;padding:6px 0}\n.pl-c{position:relative;margin-top:8px;background:repeating-linear-gradient(var(--g) 0 1px,transparent 1px var(--pas)) var(--decal,0) 0;border-bottom:1px solid var(--g)}\n.hs{position:relative;background:var(--fond)}\n.hs span{position:absolute;right:6px;transform:translateY(-50%);font-size:13px;font-stretch:80%;color:var(--doux);white-space:nowrap;line-height:1}\n.hs span:first-child{transform:none}\n.col{position:relative;border-left:1px solid var(--g)}\n.col.auj{background:color-mix(in srgb,var(--bleu-doux) 62%,transparent)}\n.un .col.auj{background:none}\n.col .z{position:absolute;inset:0;width:100%}\n.pl .b{position:absolute;background:var(--c);color:var(--ct);border-radius:6px;overflow:hidden;box-shadow:0 0 0 1px var(--fond);display:flex;align-items:flex-start;-webkit-touch-callout:none;transition:filter .12s}\n.pl .b .x{flex:1;display:block;padding:3px 4px 0}\n.pl .b b{font-size:12.5px;line-height:13.5px;font-weight:650;font-stretch:75%;letter-spacing:0}\n.pl .b.fini{background:color-mix(in srgb,var(--c) 20%,var(--fond));color:var(--encre2)}\n.pl .b:active{filter:brightness(1.15)}\n.un{margin:0 14px 0 0}\n.un .b{border-radius:10px}\n.un .b .x{padding:8px 4px 4px 14px}\n.un .b b{font-size:17px;line-height:20px;font-weight:700;font-stretch:100%;hyphens:manual}\n.un .b small{display:block;white-space:nowrap;font-size:15px;line-height:19px;margin-top:2px;overflow:hidden;text-overflow:ellipsis}\n.un .b .court{display:flex;gap:10px;align-items:baseline;padding-top:4px;white-space:nowrap}\n.un .b .court small{margin:0;flex:none}\n.un .b .court b,.un.mini .b b{display:block;text-overflow:ellipsis}\n.un .b .p{margin:9px 12px 0 0;width:22px;height:22px}\n.pl .ici{position:absolute;left:0;right:0;height:0;z-index:9;pointer-events:none;text-decoration:none}\n.pl .ici::before{content:\"\";position:absolute;left:-1px;right:0;top:-1.5px;height:3px;background:var(--orange)}\n.sept .ici::after{content:\"\";position:absolute;left:-5px;top:-5px;width:10px;height:10px;border-radius:50%;background:var(--orange)}\n.tj-j{padding:10px 14px 2px;display:flex;flex-direction:column;gap:4px}\n.btj{display:flex;align-items:center;background:var(--c);color:var(--ct);border-radius:10px;padding-left:14px;min-height:46px}\n.btj .case{margin:0 2px 0 -10px}.btj .case i{border-color:var(--ct)}.btj .case input:checked+i{background:var(--ct);border-color:var(--ct);color:var(--c)}\n.btj button{flex:1;min-height:46px}.btj b{font-weight:700;font-size:17px}\n.btj.fini{background:var(--creux);color:var(--doux)}.btj.fini b{text-decoration:line-through;font-weight:500}.btj.fini .case i,.btj.fini .case input:checked+i{border-color:var(--doux);background:var(--doux);color:var(--fond)}\n.un .ici b{position:absolute;right:100%;margin-right:4px;top:-12px;height:24px;padding:0 7px;border-radius:12px;background:var(--orange);color:#10142B;font-size:14px;line-height:24px;font-weight:700}\n.pl .fantome{left:1px;right:1px;background:var(--bleu-doux);box-shadow:inset 0 0 0 2px var(--bleu);color:var(--bleu);display:grid;place-items:center;z-index:10}\n.pl .fantome b{padding:0 6px;font-size:17px;line-height:1.1;font-weight:700}\n.pl .b.tire{z-index:11!important;box-shadow:0 0 0 2px var(--fond),0 10px 26px rgba(16,20,43,.34);overflow:visible;transition:none;cursor:grabbing}\n.pl .b .dit{position:absolute;left:0;bottom:100%;margin-bottom:5px;padding:3px 9px;border-radius:12px;background:#10142B;color:#fff;font-size:15px;font-weight:700;line-height:1.25;white-space:nowrap;font-stretch:100%}\n[data-theme=dark] .pl .b .dit{background:#fff;color:#10142B}\n.prise{cursor:grabbing}\n/* Semaine */\n.ech{position:sticky;top:0;z-index:2;background:var(--fond);height:30px;margin:0 20px 0 74px;font-size:13px;color:var(--doux)}\n.ech::before{content:\"\";position:absolute;inset:0 -20px 0 -74px;background:var(--fond)}\n.ech span{position:absolute;top:9px;white-space:nowrap;transform:translateX(-50%)}\n.sj{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr);column-gap:10px;padding:9px 20px 8px;border-top:1px solid var(--trait)}\n.sj.auj{background:var(--bleu-doux)}\n.sj .d{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;font-size:13px;color:var(--doux);font-weight:600;line-height:1.1;min-height:44px;margin:-9px -10px -8px -20px;padding:9px 0 8px 20px}\n.sj .d b{display:block;font-size:25px;color:var(--encre)}\n.fr{position:relative;height:10px;background:var(--creux);border-radius:2px;margin:3px 0 5px}\n.sj.auj .fr{background:var(--fond)}\n.fr i{position:absolute;top:0;bottom:0;background:var(--c);border-radius:2px;box-shadow:0 0 0 1px var(--fond)}\n.fr u{position:absolute;top:-4px;bottom:-4px;width:3px;margin-left:-1px;border-radius:2px;background:var(--orange)}\n.sm-l{display:flex;gap:10px;width:100%;min-height:44px;align-items:center;font-size:15px;line-height:1.2}\n.sm-l time{color:var(--doux);flex:none;width:42px}\n.sm-l span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}\n.sm-l.f{background:var(--peche);border-radius:6px;margin:0 -6px;padding:0 6px;width:calc(100% + 12px)}\n.sj p{color:var(--doux);font-size:15px;min-height:26px;display:flex;align-items:center}\n.pied{padding:16px 20px 0;border-top:1px solid var(--trait)}\n.capsule{flex:none;display:flex;gap:8px;padding:6px 12px;background:var(--fond);border-top:1px solid var(--trait)}\n.capsule .auj{height:44px;padding:0 14px;border-radius:12px;color:var(--bleu);font-weight:700;font-size:15px;background:var(--bleu-doux)}\n.seg{flex:1;display:flex;background:var(--creux);border-radius:12px;padding:3px}\n.seg button{flex:1;height:38px;position:relative;border-radius:10px;text-align:center;font-weight:600;font-size:15px;color:var(--encre2)}\n.seg button::after{content:\"\";position:absolute;inset:-3px 0}\n.seg button[aria-pressed=true]{background:var(--fond);color:var(--encre);box-shadow:0 1px 3px rgba(16,20,43,.18)}\n\n/* Feuille qui monte du bas */\n#voile{position:absolute;inset:0;background:var(--voile);opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s;z-index:40;cursor:pointer}\n#voile.la{opacity:1;visibility:visible;transition:opacity .3s}\n#feuille{overflow:hidden;position:absolute;inset:auto 0 0;z-index:41;max-height:calc(100% - 26px);background:var(--fond);border-radius:24px 24px 0 0;transform:translateY(104%);visibility:hidden;transition:transform .36s cubic-bezier(.22,.85,.24,1),visibility 0s .36s;display:flex;flex-direction:column;padding-bottom:var(--clavier);outline:0}\n#feuille.la{transform:none;visibility:visible;transition:transform .36s cubic-bezier(.22,.85,.24,1)}\n#feuille.tire{transition:none}\n#feuille.haute{height:calc(100% - 14px)}.haute .poignee{height:24px}.haute .pastilles{margin-top:8px;margin-bottom:8px}.haute .f-tete .choix{margin:0}\n.poignee{flex:none;height:32px;display:grid;place-items:center;touch-action:none;cursor:grab}\n.poignee::before{content:\"\";width:40px;height:5px;border-radius:3px;background:var(--trait)}\n.f-tete{flex:none;display:flex;align-items:center;gap:8px;min-height:44px;padding:0 8px 0 20px;touch-action:none}\n.f-tete h2{margin-right:auto}\n.f-tete .ok{height:44px;padding:0 12px;color:var(--bleu);font-weight:700}\n.f-corps{overflow-y:auto;overscroll-behavior:contain;padding:4px 20px 24px;flex:0 1 auto}\n.haute .f-corps{flex:1}\n@media (min-width:560px){.f-corps{padding-bottom:30px}}\n.teinte>.poignee,.teinte>.f-tete,.teinte>.grand{background:var(--c);color:var(--ct)}\n.teinte>.poignee::before{background:currentColor;opacity:.5}\n.teinte>.poignee,.teinte>.f-tete{box-shadow:0 2px 0 var(--c)}\n.teinte>.grand{flex:none;margin:0;padding:6px 20px 18px;position:relative;z-index:1}\n.teinte>.f-corps{padding-top:14px}\ntextarea.grand:focus{box-shadow:inset 0 -3px 0 currentColor}\n.ty{position:relative;display:flex;align-items:center;gap:3px;height:44px;font-weight:600;font-size:16px;margin-right:auto}\n.ty select{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer;font-size:16px}.ty .p{width:16px;height:16px;stroke-width:2.4}\n.ty:focus-within,.gh:focus-within,.jj:focus-within{outline:3px solid var(--bleu);outline-offset:1px;border-radius:8px}.ty:focus-within{outline-color:currentColor}\n.quand{font-weight:700;font-size:16px}\n.hh{display:flex;align-items:center;gap:7px;font-size:30px;line-height:1}\n.hh label{position:relative;min-height:44px;display:flex;align-items:center}.hh>span{color:var(--doux)}\n.hh input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px}\n.jj{margin-left:auto;font-size:17px;font-weight:700;color:var(--bleu)}\n.bande-j{position:relative;height:28px;margin:8px 0 28px;background:var(--creux);border-radius:5px}\n.bande-j i{position:absolute;top:0;bottom:0;background:color-mix(in srgb,var(--doux) 45%,var(--creux));border-radius:4px;box-shadow:0 0 0 1px var(--fond)}\n.bande-j i.lui{background:var(--c);top:-3px;bottom:-3px;z-index:2}\n.bande-j span{position:absolute;top:32px;transform:translateX(-50%);font-size:13px;color:var(--doux);line-height:1}\n.bande-j span:first-of-type{transform:none}\n.carres{display:flex;gap:4px;margin:8px 0 6px}\n.carres i{flex:1 1 0;max-width:24px;aspect-ratio:1;border-radius:5px;box-shadow:inset 0 0 0 2px var(--trait)}\n.carres i.fait{background:var(--bleu);box-shadow:none}.carres i.la{background:var(--peche);box-shadow:inset 0 0 0 3px var(--orange)}.carres i.ex{background:var(--c-examen);box-shadow:none;border-radius:50%}\n.grand{font-size:28px;line-height:1.08;margin:2px 0 6px;text-wrap:balance}\n.pastilles{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}\n.pa{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:44px;padding:0 14px;border-radius:22px;background:var(--creux);font-weight:600;font-size:15px;transition:transform .1s;white-space:nowrap}\n.pa:active{transform:scale(.96)}\n.pa[aria-pressed=true],.pa.compris{background:var(--bleu-doux);color:var(--bleu)}\n.pa i{width:10px;height:10px;border-radius:3px;background:var(--c)}\n.pa select,.pa input,.reg select,.reg input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px}\n.pa:focus-within,.reg:focus-within{outline:3px solid var(--bleu);outline-offset:1px}\n.quatre{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px;margin:12px 0 8px}\n.quatre .pa{padding:0 2px;font-size:min(14.5px,3.6vw)}\n.reg{position:relative;display:flex;align-items:center;gap:12px;min-height:50px;width:100%}.reg>span:first-child{color:var(--doux);width:84px;flex:none}\n.reg>.p:first-child{color:var(--doux);width:22px;height:22px;margin:0 4px 0 0}\n.reg b{font-weight:600}\n.reg .p{width:18px;height:18px;margin-left:auto;color:var(--doux)}\n.reg textarea.txt{padding:14px 0!important;line-height:1.35;resize:none;overflow:hidden}\n.reg .txt{position:static;opacity:1;height:50px;border:0;background:none;outline:0;padding:0;font-weight:600;flex:1;width:auto}\n.alerte{display:flex;align-items:center;gap:10px;color:var(--brique);font-size:15px;line-height:1.3;padding:2px 0 10px}\n.une-l span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.alerte button{margin-left:auto;flex:none;height:44px;padding:0 0 0 10px;font-weight:700;color:var(--bleu)}\n.duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}\n.duo button{min-height:48px;border-radius:14px;background:var(--creux);font-weight:600;text-align:center}\n.duo .sup{color:var(--brique)}\n.choix{display:flex;background:var(--creux);border-radius:14px;padding:4px;margin:12px 0}\n.choix button{flex:1;min-height:44px;border-radius:11px;text-align:center;font-weight:600;font-size:min(15px,3.7vw);line-height:1.15;color:var(--encre2);padding:0 2px}\n.choix button[aria-pressed=true]{background:var(--fond);color:var(--encre);box-shadow:0 1px 3px rgba(16,20,43,.16)}\ntextarea.phrase,.champ{display:block;width:100%;border:0;outline:0;background:none;resize:none;padding:8px 0;font-size:24px;line-height:1.22;font-weight:700;min-height:44px}\ntextarea.phrase{height:46px;overflow:hidden}\n.f-tete .choix{flex:1;margin:4px 0}.f-tete .choix button{flex:1 1 auto;padding:0 7px}.f-tete .choix button{font-size:clamp(13px,3.45vw,14px)}\n.rangee{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:10px -20px;padding:0 20px}.rangee::-webkit-scrollbar{display:none}.rangee>*{flex:none}.rangee .pa{padding:0 12px}.rangee{gap:6px}.rangee .pa:focus-within{outline-offset:-3px}\n.colle{position:sticky;bottom:0;z-index:2;box-shadow:0 0 0 8px var(--fond),0 24px 0 8px var(--fond)}\n::placeholder{color:var(--doux);opacity:1;font-weight:500}\n.boite{width:100%;border:0;border-radius:14px;background:var(--creux);padding:14px;font-size:16px;line-height:1.42;resize:none;outline-color:var(--bleu)}\n.msg{white-space:pre-wrap;background:var(--creux);border-radius:14px;padding:14px;margin:12px 0;-webkit-user-select:text;user-select:text}\n.exs{border-top:1px solid var(--trait);margin-top:6px}\n.etiq{color:var(--doux);font-size:15px;padding:12px 0 2px}\n\n/* Message bref */\n#toast{position:absolute;left:12px;right:12px;bottom:calc(var(--barre) + 8px);z-index:60;background:#10142B;color:#fff;border-radius:16px;min-height:58px;padding:4px 6px 4px 16px;display:flex;align-items:center;gap:10px;font-size:15px;line-height:1.3;transform:translateY(30px);opacity:0;visibility:hidden;transition:transform .25s,opacity .25s,visibility 0s .25s}\n#toast.la{transform:none;opacity:1;visibility:visible;transition:transform .25s,opacity .25s}\n#toast button{margin-left:auto;height:44px;padding:0 12px;font-weight:700;color:#FFB48F}\n#tel:has(#v-cal:not([hidden])) #toast{bottom:calc(var(--barre) + 64px)}\n[data-theme=dark] #toast{background:#33407F}\n\n/* Lecture d'un brief */\n.lu-barre{position:absolute;top:calc(var(--haut) + 45px);left:0;height:3px;width:100%;transform-origin:0 0;transform:scaleX(0);background:var(--orange);z-index:3}\n.brief{font-size:18px;line-height:1.55;padding:0 22px 120px!important;-webkit-user-select:text;user-select:text}\n.brief h1{font-size:33px;line-height:1.06;margin:4px 0 14px;text-wrap:balance}\n.brief h2{font-size:24px;font-weight:800;font-stretch:108%;line-height:1.15;margin:32px 0 8px;scroll-margin-top:16px}\n.brief p{margin-bottom:14px;max-width:64ch}\n.brief .date{color:var(--doux);font-size:15px;margin:0}\n.brief ul{border-top:2px solid var(--encre)}\n.brief ul li{padding:11px 0;border-bottom:1px solid var(--trait);line-height:1.38;font-weight:600}\n.lecture{position:absolute;inset:auto 0 0;display:flex;align-items:center;gap:4px;padding:8px 12px 12px;background:var(--fond);border-top:1px solid var(--trait)}\n.lecture .m{flex:1;height:48px;border-radius:14px;background:var(--creux);font-weight:600;text-align:center;padding:0 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.lecture .ic:active{background:var(--creux)}\n\n/* Marché */\n.grand-t{padding:calc(var(--haut) + 14px) 20px 0}\n.grand-t p{color:var(--doux);font-size:15px;margin-top:4px}\n.co{width:66px;height:28px;flex:none;overflow:visible}\n.co path{fill:none;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}\n.pv{flex:none;min-width:78px;height:34px;border-radius:9px;display:grid;place-items:center;font-weight:700;font-size:15px;background:var(--bleu-doux);color:var(--bleu);padding:0 6px}\n.pv.b{background:var(--peche);color:var(--brique)}\n[data-theme=dark] .pv.b{color:#FFC3A5}\n.px{text-align:right;margin-left:auto;font-weight:600}\n.graph{position:relative;height:200px;margin:12px -20px 4px;touch-action:pan-y}\n.graph svg{width:100%;height:100%;display:block;overflow:visible}\n\n/* Tout */\n.cher{display:flex;align-items:center;gap:10px;width:100%;height:50px;border-radius:14px;background:var(--creux);color:var(--doux);padding:0 14px;margin:14px 0 6px;font-size:17px}\n.cher .p{width:20px;height:20px}\n.cher input{flex:1;border:0;outline:0;background:none;height:48px;color:var(--encre);font-size:17px}\n.muet{color:var(--doux);font-size:15px;padding:10px 0}\n\n/* Une chose à la fois */\n.pile{flex:1;display:flex;flex-direction:column;padding:4px 20px 22px;overflow:hidden}\n.prog{height:4px;border-radius:2px;background:var(--trait);margin:4px 0 0;overflow:hidden}\n.prog i{display:block;height:100%;background:var(--bleu);transition:width .3s}\n.une{flex:1;overflow-y:auto;padding:22px 0;touch-action:pan-y;transition:transform .26s ease-out,opacity .26s;cursor:grab}\n.une.tire{transition:none}\n.une h2{font-size:32px;line-height:1.06;margin:4px 0 8px}\n.une p{margin-bottom:12px}\n.sens{position:absolute;top:calc(var(--haut) + 70px);padding:8px 14px;border-radius:20px;font-weight:700;opacity:0;pointer-events:none;z-index:4}\n.sens.g{right:20px;background:var(--creux)}.sens.d{left:20px;background:var(--bleu);color:var(--sur-bleu)}\n\n/* Ouverture */\n@media (prefers-color-scheme:dark){:host(:not([data-theme=light]):not([data-theme=dark])) .pl .b .dit{background:#fff;color:#10142B}:host(:not([data-theme=light]):not([data-theme=dark])) #toast{background:#33407F}:host(:not([data-theme=light]):not([data-theme=dark])) .pv.b{color:#FFC3A5}}\n/* ---------- montrer au lieu d'écrire ---------- */\n.vign{flex:none;display:block;width:42px;border-radius:2px;overflow:hidden;box-shadow:0 0 0 1px var(--trait)}\n.cv{display:block;width:100%;height:auto;aspect-ratio:1020/1650}\n.vide-v{background:var(--creux)}\n.une-du .vign{box-shadow:none;margin:-2px 0}.une-du{font-size:18px;font-weight:700}\n.chif{display:grid;grid-template-columns:repeat(3,auto);justify-content:space-between;margin:2px 0 18px}\n.chif button{min-height:52px;color:#fff;padding-left:12px;border-left:2px solid var(--champ-pale)}\n.chif small{display:block;font-size:14px;color:var(--champ-doux);line-height:1.2}\n.chif b{display:flex;align-items:center;gap:5px;font-size:20px;font-weight:800;letter-spacing:-.02em;white-space:nowrap}\n.chif .bas b{color:#FFD2BB}.tri{width:11px;height:11px;fill:currentColor;flex:none}\n.bleu h1{font-size:30px}.bleu .gros-h{font-size:22px;color:#fff;margin-bottom:16px}\n.gros.clair{margin-top:10px;background:var(--champ-aire)!important;color:#fff!important}\n.un.mini{margin-right:20px}\n.mini .pl-c{margin-top:6px;border-bottom:0}\n.mini .col .z{cursor:pointer}\n.un.mini .b{border-radius:8px}\n.un.mini .b .x{display:flex;align-items:baseline;gap:8px;padding:4px 12px 0;white-space:nowrap}\n.un.mini .b b{font-size:16px;flex:1;overflow:hidden;text-overflow:ellipsis}\n.un.mini .b time{font-size:14px;font-weight:600}\n.un .b em{position:absolute;right:12px;bottom:7px;font-style:normal;font-weight:700;font-size:15px}\n.un .b.suit{box-shadow:0 0 0 1px var(--fond),0 0 0 4px var(--orange)}\n.lj{min-height:54px;padding-block:5px}.lj+.lj{box-shadow:none}.lj>button{flex:1;min-height:44px}\n.cj{flex:none;width:46px;height:44px;border-radius:8px;background:var(--c);color:var(--ct);display:flex;align-items:baseline;justify-content:center;gap:1px;font-size:14px;font-weight:700;line-height:44px}\n.cj b{display:inline!important;font-size:21px!important}\n.lj .case{margin-left:auto}\n.trois small{margin-bottom:4px}.trois button{padding:12px 0 4px}.trois button+button{padding-left:12px}.trois .co{width:100%!important;margin-bottom:4px}\n.trois b{font-size:18px}\n.co .dep,.phare .dep{stroke:var(--doux);stroke-width:1;stroke-dasharray:2 4;opacity:.7;fill:none}\n.vv{flex:none;min-width:74px;text-align:right;font-size:18px;font-weight:800;letter-spacing:-.02em}\n.phare{display:block;width:100%;padding:6px 0 10px}\n.ph-t{display:flex;align-items:baseline;gap:10px;font-size:17px}\n.ph-t>b:first-child{font-weight:700}.ph-t .px-g{font-size:34px;line-height:1.1;margin-left:auto}.ph-t>b:last-child{font-size:18px;font-weight:800}\n.phare svg{display:block;width:100%;height:118px;margin-top:4px}\n.ph-b{display:flex;justify-content:space-between;color:var(--doux);font-size:14px;margin-top:4px}.ph-b i{font-style:normal}\n.bouge{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:10px 0 0}\n.bouge button{--c:var(--c-cours);display:flex;align-items:center;justify-content:space-between;gap:10px;height:48px;padding:0 14px;border-radius:7px;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 70%,#000) 0 var(--p),var(--c) 0);color:var(--t-cours);font-size:17px;font-weight:700}\n.bouge button.bas{--c:var(--c-entretien);color:var(--t-entretien)}.bouge .large{font-size:21px;white-space:nowrap}\n.bouge p{display:flex;align-items:center;gap:7px;font-size:14px;color:var(--doux);margin-top:2px}\n.bouge i{width:22px;height:12px;border-radius:3px;background:linear-gradient(90deg,color-mix(in srgb,var(--c-entretien) 70%,#000) 50%,color-mix(in srgb,var(--c-cours) 70%,#000) 0)}\n.quatre-c{display:grid;grid-template-columns:1fr 1fr;margin:14px 20px 0;border-top:1px solid var(--trait)}\n.quatre-c button{display:flex;flex-direction:column;justify-content:space-between;min-height:116px;padding:14px 0 12px;border-bottom:1px solid var(--trait)}\n.quatre-c button:nth-child(even){border-left:1px solid var(--trait);padding-left:18px}\n.quatre-c button>span:first-child{display:flex;align-items:center;gap:9px;font-size:17px}.quatre-c .p{color:var(--bleu)}\n.quatre-c .g{display:flex;align-items:baseline;gap:8px;color:var(--doux);font-size:15px}.quatre-c .g b{font-size:36px;line-height:1;color:var(--encre)}.quatre-c .g .p{align-self:center;width:28px;height:28px;stroke-width:2.6}\n.jd{flex:none;width:50px;height:50px;border-radius:8px;background:var(--creux);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:13px;line-height:1.05;color:var(--doux);font-weight:600}\n.jd b{display:block;font-size:21px!important;color:var(--encre)}\n.l-briefs .titre,#p-cours .titre{margin-bottom:14px}\n.une-g{display:grid;grid-template-columns:150px 1fr;gap:18px;align-items:start;margin-bottom:28px}\n.couv{border-radius:3px;overflow:hidden;box-shadow:0 0 0 1px var(--trait),0 8px 22px rgba(16,20,43,.16)}\n.une-g h2{font-size:25px;line-height:1.08;text-wrap:balance}.une-g .muet{padding:0 0 4px}.une-g .gros{margin-top:12px;font-size:16px;line-height:1.2;position:relative}.une-g .gros.vide{margin-top:8px}\n.une-g input{position:absolute;inset:0;width:100%;opacity:0;cursor:pointer}\n.lb{min-height:70px}.neuf{flex:none;width:12px;height:12px;border-radius:50%;background:var(--orange);margin-left:auto}\n.co-c{padding:18px 0 10px;border-top:1px solid var(--trait)}\n.co-c h2{font-size:23px}.jx{text-align:right;color:var(--encre);min-height:44px}.jx b{display:block;font-size:28px;line-height:1}.jx small{color:var(--doux);font-size:14px}\n/* brief */\n.brief{font-size:18px}.brief h1{font-size:30px}\n.brief strong{font-weight:700}\n.tq{margin-bottom:18px}\n.tq button{display:grid;grid-template-columns:128px 1fr;align-items:center;gap:10px;width:100%;min-height:62px;border-top:1px solid var(--trait);font-size:17px;line-height:1.25}\n.tq b{font-size:29px;white-space:nowrap}\n.img{margin:12px 0 18px;font-size:16px}\n.img svg{display:block;width:100%;height:auto;overflow:visible}.img text{font-size:14px;fill:var(--doux)}.img text.f{fill:var(--bleu);font-weight:700}\n.ecart{font-size:32px;line-height:1.05;margin:0 0 10px!important}.ecart i{font-style:normal;color:var(--doux);font-weight:500}.ecart small{display:block;font-size:15px;font-weight:400;font-stretch:100%;letter-spacing:0;color:var(--doux);margin-top:3px}\n.nb{display:flex;gap:5px}.nb i{flex:1;max-width:26px;aspect-ratio:1;border-radius:5px;background:var(--c-cours)}.nb .bas{background:var(--c-entretien)}\n.leg{display:flex;gap:18px;font-size:15px;margin:6px 0 14px!important}\n.bs button{display:grid;grid-template-columns:104px 1fr 74px;align-items:center;gap:8px;width:100%;min-height:44px;font-weight:600}\n.bs i{position:relative;height:26px;border-left:0}.bs i::before{content:\"\";position:absolute;left:50%;top:-6px;bottom:-6px;border-left:1px solid var(--doux)}\n.bs u{position:absolute;left:50%;top:0;bottom:0;background:var(--c-cours);border-radius:0 5px 5px 0}.bs u.bas{left:auto;right:50%;background:var(--c-entretien);border-radius:5px 0 0 5px}\n.bs b{text-align:right;font-weight:800}\n.as{display:flex;gap:14px;align-items:center;padding:7px 0;line-height:1.25}.as b{font-size:17px}.as small{display:block;color:var(--doux);font-size:15px}\n.brief .qe{background:var(--peche);border-radius:10px;padding:14px 16px;margin-top:14px;font-size:17px;line-height:1.4}.qe b{display:block;margin-bottom:3px}\n/* journal */\n.jr{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;outline:0}\n.jr-n{margin-right:16px;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.jr-m{display:none}\n.jr-v{position:relative;flex:1;min-height:0;overflow:auto;background:var(--dehors);touch-action:pan-y;display:grid;scrollbar-width:none;-webkit-user-select:none;user-select:none}\n[data-m=libre] .jr-v{touch-action:pan-x pan-y}.jr-v:focus,.jr-x:focus{outline:0}.jr-x{touch-action:pan-y}\n.jr-v::-webkit-scrollbar{display:none}\n.jr-t{position:relative;overflow:hidden;margin:auto;background:#FBF8F0}\n.jr-p{transform-origin:0 0;position:absolute;left:0;top:0}\n.att .jr-p{opacity:.3}\n[data-m=texte] .jr-v{visibility:hidden}\n.cadre{position:absolute;box-shadow:0 0 0 4000px rgba(251,248,240,.72);pointer-events:none;outline:2px solid #1D3BE0;outline-offset:5px;border-radius:2px}\n.pj{position:relative;width:1020px;height:1650px;background:#FBF8F0;color:#1A1A1A;font-family:Georgia,\"Times New Roman\",serif}\n.pj-t{position:absolute;left:44px;width:932px;top:30px;border-bottom:3px solid #1A1A1A;display:flex;flex-wrap:wrap;justify-content:space-between;font-size:14px;padding-bottom:6px}\n.pj-t b{width:100%;text-align:center;line-height:1.15;letter-spacing:-.02em;white-space:nowrap}.pj-t b:only-child{text-align:left}\n.pj article{position:absolute}.pj h3{line-height:1.08;font-weight:700;letter-spacing:-.01em;overflow:hidden}\n.pj .cols{column-gap:16px;column-fill:auto;font-size:11.5px;line-height:14.5px;text-align:justify;hyphens:auto;-webkit-hyphens:auto;overflow:hidden}\n.pj .cols p+p{text-indent:12px}\n.jr-b{flex:none;display:flex;align-items:center;gap:8px;height:calc(70px + var(--pied));padding:8px 12px calc(10px + var(--pied));background:var(--fond);border-top:1px solid var(--trait)}\n.bt{height:46px;padding:0 14px;border-radius:12px;background:var(--creux);font-weight:700;font-size:16px;display:grid;place-items:center;white-space:nowrap}\n.bt.fort{background:var(--bleu);color:var(--sur-bleu)}.bt:disabled{background:var(--creux);color:var(--doux)}\n.bt[aria-pressed=true]{background:var(--peche)}\n.jr-b .fort{min-width:92px}.jr-b .ic:disabled{opacity:.3}.ic-p{width:46px;padding:0}\n.ou{font-weight:700;font-size:16px;line-height:1.1;white-space:nowrap}.ou small{display:block;font-weight:400;color:var(--doux);font-size:14px}\n.pas-p{flex:1;display:flex;align-items:center;justify-content:center}\n.mini-p{position:relative;width:32px;height:52px;flex:none;box-shadow:0 0 0 1px var(--trait);overflow:hidden;border-radius:2px}\n.mini-p::after{content:\"\";position:absolute;inset:-6px}.mini-p u{position:absolute;background:rgba(29,59,224,.45);box-shadow:0 0 0 1.5px #1D3BE0}\n.jr-b .mini-p+.ou{margin-right:auto}\n.jr-x{position:absolute;inset:0 0 calc(70px + var(--pied));background:var(--fond);padding:0 22px 30px;line-height:1.55;-webkit-user-select:text;user-select:text}\n.jr-x h2{font-size:27px;line-height:1.1;margin:4px 0 12px}.jr-x p{margin-bottom:12px;max-width:62ch}\n.tailles{display:flex;justify-content:flex-end;margin-right:-12px}\n.toutes{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;align-items:start}.toutes button{text-align:center;font-weight:700}.toutes button>span{display:block;border-radius:3px;overflow:hidden;box-shadow:0 0 0 1px var(--trait);margin-bottom:5px}\n.toutes [aria-pressed=true]>span,.jr-m [aria-pressed=true]>span{box-shadow:0 0 0 3px var(--bleu)}\n\n/* ---------- sur ordinateur ---------- */\n#scene.pc{--haut:0px;--barre:0px;--cote:216px;--vol:0px;gap:0;justify-content:flex-start;align-items:flex-start}\n#scene.pc.volet{--vol:368px}\n.pc .sept .b{container-type:inline-size}.b .au,.pl-j i{font-style:normal}\n@container (max-width:112px){.b .au{display:none}.b.juste small{display:none!important}.b.juste b{-webkit-line-clamp:2!important}}\n.volet .fj{display:none}.volet #cal-t{font-size:17px}.volet .rang [data-a=chercher]{display:none}.volet .capsule{right:60px!important}.volet .capsule .auj{font-size:0}.volet .capsule .auj::after{content:\"Auj.\";font-size:15px}.volet .capsule .auj:lang(en)::after{content:\"Today\"}.volet .capsule .auj:lang(it)::after{content:\"Oggi\"}.volet .capsule .auj:lang(zh)::after{content:\"今天\"}.volet .capsule .seg{width:214px!important}\n#scene.pc.reduit{overflow:auto}\n.pc #tel{flex:none;width:100%;height:100%;border-radius:0;box-shadow:none;transform-origin:0 0}\n.pc #vues{inset:0 var(--vol) 0 var(--cote);transform:none!important;transition:none}\n.pc #vues::after{display:none}\n.pc .page{left:var(--cote);right:var(--vol);transition:none;touch-action:auto}\n.pc .barre{inset:0 auto 0 0;width:var(--cote);height:auto;display:flex;flex-direction:column;align-items:stretch;gap:2px;padding:18px 12px 78px;border:0;border-right:1px solid var(--trait);overflow-y:auto}\n.marque{font-size:23px;padding:0 10px 14px}\n.pc .barre button{flex:none;flex-direction:row;justify-content:flex-start;gap:12px;height:42px;padding:0 12px;border-radius:10px;font-size:15px;color:var(--encre2)}\n.pc .barre button[data-a=lieu]{flex:0 1 42px;min-height:32px} /* fenêtre basse : les lignes se serrent, « Réglages » reste visible */\n.pc .barre button:active{transform:none}\n.pc .barre button:hover{background:var(--creux)}\n.pc .barre button[aria-current=page]{background:var(--champ);color:#fff}\n.pc .barre button:disabled{color:var(--doux);background:none;cursor:default}\n.pc .barre .p{width:21px;height:21px}\n.pc .barre em{margin-left:auto;font-style:normal;font-size:14px;font-weight:700}\n.pc .barre .aj{background:var(--orange);color:#10142B;font-weight:700;height:46px}\n.pc .barre .aj:hover{background:#FF8D58}\n.pc .barre .ch-pc{background:var(--creux);margin:6px 0 12px;font-weight:500;color:var(--doux)}\n.barre kbd{margin-left:auto;font:600 13px/20px Archivo,system-ui;min-width:22px;text-align:center;border-radius:5px;border:1px solid currentColor;padding:0 4px;opacity:.75}\n.ecran{display:none}\n.pc .ecran{display:flex}\n.pc .etat,.pc .etat.clair{inset:auto auto 0 0;width:var(--cote);height:auto;background:var(--fond);color:var(--encre);display:grid;grid-template-columns:1fr auto;padding:8px 12px 10px;z-index:30;border-right:1px solid var(--trait);border-top:1px solid var(--trait);pointer-events:auto}\n.pc .etat .ecran{grid-column:1/-1;margin:0}.pc .etat .ecran button{min-height:36px;height:36px;padding:0 2px;display:block;font-size:14px}\n.pc .etat>span{padding-left:10px;align-self:center}\n.pc #voile{display:none}\n.pc #feuille{inset:0 0 0 auto;width:368px;max-height:none;border-radius:0;transform:none;visibility:hidden;transition:none;border-left:1px solid var(--trait);padding-top:14px}\n.pc #feuille.la{visibility:visible}.pc .poignee{display:none}.pc #feuille.haute{height:auto}\n.pc .f-corps{flex:1}\n.pc #toast{left:calc(var(--cote) + 24px);right:auto;bottom:22px;width:auto;min-width:300px;max-width:460px}\n.pc #feuille .f-tete .choix button{font-size:13.5px;letter-spacing:-.01em}\n#tel:has(#v-cal:not([hidden])) #toast{bottom:calc(var(--barre) + 64px)}\n.pc #tel:has(#v-cal:not([hidden])) #toast{bottom:22px}\n/* calendrier */\n.pc #feuille.teinte{padding-top:0}.pc .teinte>.f-tete{padding-top:14px;min-height:58px}\n.pas{display:none}.pc .pas{display:flex;margin-right:2px}.pc .pas .ic{width:38px}\n.pc .cal-tete{padding-top:10px}\n.pc .rang{padding:0 14px 0 8px;height:56px}\n.pc .rang .t{font-size:25px;cursor:default}.pc .rang .t .p{display:none}\n.pc .capsule{position:absolute;top:16px;right:112px;z-index:5;background:none;border:0;padding:0}\n.pc .capsule .seg{background:var(--champ-aire);width:264px}.pc .seg button{color:#fff}.pc .seg button[aria-pressed=true]{background:#fff;color:#10142B}\n.pc .capsule .auj{background:none;color:#fff;box-shadow:inset 0 0 0 1.5px var(--champ-pale)}\n.pc .mois #mois,.pc .mois #bande,.pc .semaine #bande{display:none}\n.pc #bande .sem{padding-right:max(10px,calc(100% - 640px))}\n.pc .pl-j button{flex-direction:row;justify-content:center;gap:8px;height:40px;font-size:15px}.pc .pl-j b{width:34px;height:34px;font-size:19px}\n.pc .hs span{font-size:14px;right:9px;font-stretch:90%}\n.pc .tj{font-size:14px;font-stretch:90%;padding:5px 8px;line-height:1.15}.pc .tj span{-webkit-line-clamp:2}\n.pc .sept .b{border-radius:8px;cursor:grab}\n.pc .sept .b .x{padding:6px 9px 0}\n.pc .sept .b b{font-size:14.5px;line-height:16px;font-weight:700;font-stretch:94%;hyphens:manual}\n.pc .sept .b small{display:block;font-size:13.5px;line-height:16px;margin-top:2px;overflow:hidden;text-overflow:ellipsis}\n.pc .pl .b:hover{filter:brightness(1.12)}\n.pc .b.choisi,.pc .tj.choisi,.pc .ch.choisi{outline:3px solid var(--orange);outline-offset:1px;z-index:8!important}\n.etire{position:absolute;inset:auto 0 0;height:9px;cursor:ns-resize}\n.pc .un{max-width:860px}.pc .tj-j{max-width:874px}\n.pc .pl .z{cursor:copy}\n.pc .jour .pied{max-width:360px;border:0}\n.pc .sept .b.suit{box-shadow:0 0 0 1px var(--fond)}\n/* les autres écrans */\n.pc #v-accueil{display:grid;grid-template-columns:minmax(330px,1fr) minmax(380px,1.35fr) minmax(290px,.9fr);height:100%;overflow:hidden}\n.pc .bleu{padding:26px 26px 0;overflow-y:auto;display:flex;flex-direction:column}.pc .bleu h1{font-size:38px;margin-bottom:22px}\n.pc .bleu .gros{flex:none}.pc .chif{display:block;margin:0 0 22px}\n.pc .chif button{display:flex;align-items:center;justify-content:space-between;width:100%;border:0;border-top:1px solid var(--champ-pale);padding:0;min-height:56px}.pc .chif button:last-child{border-bottom:1px solid var(--champ-pale)}.pc .chif small{font-size:17px}.pc .chif b{font-size:26px;gap:8px}\n.pc .bleu .suite{margin:auto -26px 0;width:calc(100% + 52px);padding:18px 26px;flex:none}.pc .bleu .suite .vign{width:84px}.pc .bleu .suite{gap:18px;font-size:21px;line-height:1.15}.pc .bleu .suite small{margin-top:4px}\n.s-jours{overflow-y:auto;border-right:1px solid var(--trait)}.s-cote{overflow-y:auto}\n.pc .s-jours .pl-j{background:var(--fond);color:var(--encre);padding-top:10px}.pc .s-jours .pl-j button{color:var(--doux)}.pc .s-jours .pl-j b{color:var(--encre)}.pc .s-jours .pl-j .auj b{background:var(--champ);color:#fff}\n.pc .bloc{padding-top:26px}.pc .s-cote .bloc>h2{margin-bottom:10px}\n.pc .grand-t{padding:24px 28px 0;display:flex;align-items:baseline;gap:16px}\n.m-pc{padding:16px 28px 40px;display:grid;grid-template-columns:1fr 1.25fr;gap:26px 40px}.m-pc h2{font-size:23px;font-weight:800;font-stretch:108%}\n.m-pc table{grid-column:1/-1;border-collapse:collapse;width:100%}.m-pc th{text-align:right;font-size:14px;font-weight:600;color:var(--doux);padding:0 12px 8px}.m-pc th:first-child{text-align:left;padding-left:0}\n.m-pc td{border-top:1px solid var(--trait);height:46px;padding:0 12px;text-align:right;font-weight:600}.m-pc td:first-child{text-align:left;padding-left:0;font-size:17px}.m-pc td:first-child button{min-height:44px;font-weight:700}\n.m-pc td,.m-pc th{white-space:nowrap}.volet .m-pc{grid-template-columns:1fr}.volet .m-pc :is(th,td):not(:first-child){padding-inline:7px}.volet .m-pc>section+section,.volet .m-pc tr>:last-child{display:none}\n.m-pc tr{cursor:pointer}.m-pc tbody tr:hover{background:var(--creux)}\n.m-pc .f1{background:color-mix(in srgb,var(--bleu-doux) 45%,transparent)}.m-pc .f2{background:var(--bleu-doux)}.m-pc .f3{background:color-mix(in srgb,var(--bleu) 30%,var(--fond))}\n.m-pc .bas.f1{background:color-mix(in srgb,var(--peche) 45%,transparent)}.m-pc .bas.f2{background:var(--peche)}.m-pc .bas.f3{background:color-mix(in srgb,var(--orange) 45%,var(--fond))}\n.pc .racine .page-tete{display:none}\n.pc .page>.defile{padding:26px 32px 40px}\n.pc .page>.brief{padding:20px max(40px,calc(100% - 720px)) 120px 40px!important}.pc .brief .img svg{max-width:400px}\n.pc .l-briefs{display:grid;grid-template-columns:minmax(420px,1.1fr) 1fr;gap:0 48px;align-content:start}.pc .l-briefs .titre{grid-column:1/-1}\n.pc .une-g{grid-template-columns:260px 1fr}\n.pc .page:has(.file){display:grid;grid-template:auto minmax(0,1fr)/minmax(420px,1.25fr) minmax(300px,1fr);gap:0 48px;padding:26px 40px 26px 32px}.pc .page:has(.file) .titre{grid-column:1/-1;margin:0 0 14px}\n.pc .pile{padding:0;max-height:560px}\n.file .l{min-height:66px}.file .ro{flex:none;width:28px;height:28px;border-radius:50%;box-shadow:inset 0 0 0 2px var(--trait);display:grid;place-items:center;color:var(--bleu)}.file .ro .p{width:18px;height:18px;stroke-width:2.6}.file .la .ro{box-shadow:inset 0 0 0 4px var(--orange)}\n.pc #p-cours{display:grid;grid-template-columns:repeat(3,1fr);gap:0 36px;align-content:start}.pc #p-cours .titre{grid-column:1/-1}.pc .co-c .tete2{min-height:64px;align-items:flex-start}\n.pc .plein{left:0;z-index:31}.pc .plein .page-tete{min-height:52px;border-bottom:1px solid var(--trait)}\n.pc .jr{display:grid;grid-template:minmax(0,1fr) auto/124px minmax(0,1fr)}\n.pc .jr-m{display:block;grid-row:1/3;overflow-y:auto;padding:14px 18px;border-right:1px solid var(--trait)}.jr-m button{display:block;width:100%;text-align:center;font-weight:700;font-size:15px;margin-bottom:12px}.jr-m button>span{display:block;box-shadow:0 0 0 1px var(--trait);margin-bottom:3px}\n.pc .jr-v{scrollbar-width:auto;cursor:grab}.pc .jr-v::-webkit-scrollbar{display:block}\n.pc .jr-x{left:124px;padding:10px max(30px,calc(50% - 330px)) 40px}\n.pc .ic-p{display:none}.pc .pas-p{flex:none;margin-right:12px}\n.zm{display:flex;align-items:center;gap:8px;margin-left:auto}.zm .ic{font-size:26px;font-weight:500}\n.pc .toutes{grid-template-columns:repeat(2,1fr)}\n/* grand mois */\n#gmois{position:absolute;inset:0}\n.gm{display:flex;flex-direction:column;min-height:100%}\n.gm-t{display:grid;grid-template-columns:repeat(7,1fr);background:var(--champ);color:var(--champ-doux);font-weight:600;font-size:15px;text-align:center;padding:2px 0 9px;position:sticky;top:0;z-index:2}\n.gm-c{flex:1;display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:minmax(min-content,1fr)}\n.gj{min-height:116px;position:relative;border:0 solid var(--trait);border-width:0 0 1px 1px;padding:4px 5px 6px;display:flex;flex-direction:column;gap:3px}\n.gj .z{position:absolute;inset:0;width:100%;cursor:copy}\n.gj>*{position:relative}\n.gj .n{align-self:flex-start;width:30px;height:28px;text-align:center;font-weight:700;border-radius:14px}\n.gj.auj .n{background:var(--champ);color:#fff}.gj.hors{background:var(--creux)}.gj.hors .n{color:var(--doux);font-weight:500}\n.gj.vise{box-shadow:inset 0 0 0 3px var(--bleu)}\n.gj .fe{position:absolute;right:8px;top:4px;padding:4px 0}\n.ch{display:flex;gap:6px;align-items:center;height:23px;border-radius:5px;padding:0 7px;background:var(--c);color:var(--ct);font-size:13.5px;font-weight:650;font-stretch:88%;white-space:nowrap;overflow:hidden}\n.ch span{overflow:hidden;text-overflow:ellipsis}.ch time{font-weight:500;flex:none}\n.gj:not(:has(.pl-de)) .ch{height:auto;min-height:23px;align-items:flex-start;padding:3px 7px;line-height:17px;white-space:normal}.gj:not(:has(.pl-de)) .ch span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.volet .ch time{display:none}\n.ch.fini{background:color-mix(in srgb,var(--c) 20%,var(--fond));color:var(--encre2)}\n.pl-de{font-size:13.5px;font-weight:600;color:var(--bleu);padding:0 7px;height:22px}\n@media (max-width:1430px){.volet .page:has(.file){display:flex}.volet .file{display:none}}@media (max-width:1590px){.volet #v-accueil{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);grid-auto-rows:min-content;overflow-y:auto}.volet .s-cote{grid-column:1/-1}.volet #v-accueil .bleu h1{font-size:28px}.volet #v-accueil .bleu .suite{font-size:17px;gap:12px}.volet #v-accueil .bleu .suite .vign{width:60px}}\n.pc .mini .b{cursor:pointer}.mini .etire{display:none}\n/* ouverture */\n\n@media (max-height:480px){:host{--barre:calc(54px + var(--pied))}.cal-tete #bande{height:0;visibility:hidden}.mois #mois{height:150px;overflow-y:auto}}\n@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;animation:none!important;scroll-behavior:auto!important}}\n\n#toast button{flex:none}\ntextarea.grand{display:block;width:100%;border:0;outline:0;resize:none;overflow:hidden}\n#scene:not(.pc) .sept .b .x{padding:3px 2px 0 3px}\n#scene:not(.pc) .sept .b b{font-size:12px;letter-spacing:-.02em}\n.mince .x{writing-mode:vertical-rl;padding:4px 0 0!important;display:grid!important;align-content:center;height:100%}.mince b{display:block!important;white-space:nowrap;text-overflow:ellipsis;height:100%}\n/* ---------- avec de vraies données ---------- */\n:host{--c-cfa:#B9C5FF;--t-cfa:#10142B;--c-salle:#454C72;--t-salle:#fff;--c-pause:#E4E7F3;--t-pause:#4A506C;--c-wow:#FFD9C4;--t-wow:#10142B;\n  --n0:#E4E7F3;--h1:#C9D3FF;--h2:#7F92F5;--h3:#1D3BE0;--b1:#FFDCC8;--b2:#FFA071;--b3:#B53C0C;--tn0:#10142B;--th1:#10142B;--th2:#10142B;--th3:#fff;--tb1:#10142B;--tb2:#10142B;--tb3:#fff}\n:host([data-theme=dark]){--c-cfa:#33407F;--t-cfa:#fff;--c-salle:#525B88;--c-pause:#1F2648;--t-pause:#BCC2DC;--c-wow:#5A3524;--t-wow:#fff;--n0:#242B4E;--h1:#2B3777;--h2:#4C62D9;--h3:#93A4FF;--b1:#4D2D1D;--b2:#A84A1F;--b3:#FF9A6B;--tn0:#fff;--th1:#fff;--th2:#fff;--th3:#0B0E1F;--tb1:#fff;--tb2:#fff;--tb3:#0B0E1F}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=light]):not([data-theme=dark])){--c-cfa:#33407F;--t-cfa:#fff;--c-salle:#525B88;--c-pause:#1F2648;--t-pause:#BCC2DC;--c-wow:#5A3524;--t-wow:#fff;--n0:#242B4E;--h1:#2B3777;--h2:#4C62D9;--h3:#93A4FF;--b1:#4D2D1D;--b2:#A84A1F;--b3:#FF9A6B;--tn0:#fff;--th1:#fff;--th2:#fff;--th3:#0B0E1F;--tb1:#fff;--tb2:#fff;--tb3:#0B0E1F}}\na{color:inherit;text-decoration:none}a.lien{color:var(--bleu)}\n.cv.reel{aspect-ratio:595/842;object-fit:cover}\n.une-du .vign{width:52px}.une-du{line-height:1.2}.une-du small{margin-top:3px}\n.bleu h1{hyphens:manual;-webkit-hyphens:manual}\n.tag{flex:none;margin-left:auto;font-style:normal;font-size:13px;font-weight:650;line-height:1;padding:6px 9px;border-radius:8px;background:var(--bleu-doux);color:var(--bleu);white-space:nowrap}\n.l em{font-style:normal;font-weight:650;color:var(--bleu)}\n.act{gap:10px}.act>button{flex:1;min-height:44px}\n.lo-t b,.lb b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}\n.lj>button small{display:block}\n.une-lg{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.lv .vv{min-width:78px}.lv>span:first-child b{overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-height:1.2}\n/* semaine vide */\n.s-vide{position:absolute;z-index:6;left:calc(var(--cols1,30px) + 14px);right:12px;top:56px;background:var(--bleu-doux);border-radius:14px;padding:14px 16px 6px}\n.s-vide b{display:block;font-size:20px;font-weight:800}\n.s-vide button{display:flex;align-items:center;gap:4px;min-height:46px;width:100%;color:var(--bleu);font-weight:650;line-height:1.25}\n.s-vide .p{width:18px;height:18px;margin-left:auto}\n.pc .s-vide{left:80px;right:auto;width:440px;top:70px}\n/* carte du marché */\n.carte{position:relative;width:100%;margin:4px 0 8px}\n.carte button{position:absolute;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;padding:5px 6px;overflow:hidden;border-radius:4px;box-shadow:inset 0 0 0 1px var(--fond);font-size:var(--t);line-height:1.08;text-align:left}\n.carte b{font-weight:750;font-stretch:88%;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.carte span{font-weight:500;font-size:max(var(--mini,13px),.82em);font-stretch:88%;margin-top:2px;white-space:nowrap}\n.carte .n0{background:var(--n0);color:var(--tn0)}.carte .h1{background:var(--h1);color:var(--th1)}.carte .h2{background:var(--h2);color:var(--th2)}.carte .h3{background:var(--h3);color:var(--th3)}.carte .b1{background:var(--b1);color:var(--tb1)}.carte .b2{background:var(--b2);color:var(--tb2)}.carte .b3{background:var(--b3);color:var(--tb3)}\n.leg2{display:flex;gap:18px;font-size:15px;color:var(--doux);margin-top:8px}.leg2 span{display:flex;align-items:center;gap:7px}.leg2 i{width:22px;border-top:3px solid var(--bleu)}.leg2 i.av{border-top:2px dashed var(--doux)}\n.bloc .ecart{margin:4px 0 0!important}\n/* réseau */\n.r-s{padding-top:26px}.r-s>h2{margin-bottom:6px}\n.etapes button{display:grid;grid-template-columns:116px 1fr 40px;align-items:center;gap:10px;width:100%;min-height:44px;font-weight:600;font-size:16px}\n.etapes i{height:24px;background:none}.etapes u{display:block;height:100%;min-width:4px;background:var(--c-cours);border-radius:0 5px 5px 0}.etapes b{font-size:19px;text-align:right}\n.notes{white-space:pre-wrap;line-height:1.45;overflow-wrap:anywhere}\n.reg.haut{align-items:flex-start;padding:12px 0}.reg.haut b{line-height:1.35}\n.msg{margin:8px 0 10px}.qui{padding-top:10px}\n#off-h .tete2{margin:0}#off-h .muet{white-space:nowrap}\n.pa .p{width:16px;height:16px;stroke-width:2.4}\n.pastilles.rangee{margin-top:8px;margin-bottom:12px}\n#con-s{margin-bottom:0}\n.duo+.lien{margin-top:6px}\n/* ordinateur */\n.tb{display:none}\n.pc .tb{display:grid;align-items:center;gap:18px;min-height:52px;font-size:15px;width:100%;margin:0;padding:6px 10px;border-radius:0}\n.pc .tb+.tb{box-shadow:inset 0 1px 0 var(--trait)}.pc .tb:hover{background:var(--creux)}\n.pc .tb b{font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pc .tb span{color:var(--encre2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.pc .to{grid-template-columns:minmax(0,2.5fr) minmax(0,1.3fr) 84px 76px 96px 98px}.pc .tc{grid-template-columns:minmax(0,1.2fr) minmax(0,1.6fr) minmax(0,1.3fr) 124px 76px}\n.pc .to span:last-child,.pc .tc span:last-child{text-align:right}.pc .to .neuf{display:inline-block}.pc .tb .tag{display:inline-block}\n.volet .to{grid-template-columns:minmax(0,2fr) minmax(0,1fr) 78px 88px!important}.volet .to span:nth-child(4),.volet .to span:nth-child(5){display:none}\n.volet .tc{grid-template-columns:minmax(0,1.2fr) minmax(0,1.2fr) 124px!important}.volet .tc span:nth-child(2),.volet .tc span:last-child{display:none}\n.pc .cher{max-width:520px}.pc #off-h .gros{width:auto;min-width:260px}.pc #off-h .tete2{justify-content:flex-start;gap:18px}.pc #off-f .choix{max-width:520px}\n.pc .page .defile .gros.vide{width:auto;min-width:240px}.pc .une-g .gros{width:100%!important}\n.pc .r-g{display:grid;grid-template-columns:1.15fr 1fr;gap:0 56px}.volet .r-g{grid-template-columns:1fr}\n.pc .bleu .chif button b{font-size:22px}\n.pc .s-jours>.bloc,.pc .s-cote>.bloc{padding-inline:24px}.pc .s-jours .l,.pc .s-cote .l{margin:0 -12px;width:calc(100% + 24px);padding-inline:12px}\n.pc .m-pc .mv .l{margin:0;width:100%;padding-inline:0}.pc .m-pc .l+.l{box-shadow:inset 0 1px 0 var(--trait)}\n.m-pc .tt{grid-column:1/-1;margin-bottom:-14px}.pc .rangee{margin-inline:0;padding-inline:0}\n.pc .une-g .res{grid-column:1/-1;line-height:1.5;color:var(--encre2);margin-top:4px}\n.pc .etat button#b-essais{white-space:nowrap}\n.volet .m-pc>section+section{display:block}\n.volet .m-pc .co{display:none}.volet .m-pc .phare svg{display:block}\n.pc .page:has(.file) .file{overflow-y:auto}\n.une .lien{min-height:44px}\n\n/* un brief en grand texte */\n.jr-x [data-pg]{max-width:640px}\n.jr-x h2{margin:34px 0 8px;padding-top:22px;border-top:3px solid var(--encre)}.jr-x>[data-pg]:first-child>h2:first-child{border:0;padding:0;margin-top:4px}\n.jr-x h3{font-size:max(15px,.84em);font-weight:750;color:var(--bleu);margin:20px 0 3px}\n.jr-x .src{font-size:14px;line-height:1.4;color:var(--doux)}\n.jr-x .pt{position:relative;padding-left:20px}.jr-x .pt::before{content:\"\";position:absolute;left:2px;top:.62em;width:8px;height:8px;background:var(--orange)}\n.nbs{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:14px 18px;margin:18px 0;padding:14px 0;border-block:1px solid var(--trait)}\n.nbs span{font-size:14px;line-height:1.35;color:var(--encre2)}.nbs b{display:block;font-size:26px;line-height:1.1;color:var(--encre)}\n.s-vide{z-index:12}\n.bouge{gap:0}.bouge button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 12px;align-items:baseline;width:100%;height:auto;min-height:58px;padding:9px 0 10px;background:none;border-radius:0;color:var(--encre)}\n.bouge button.bas{color:var(--encre)}.bouge button+button{box-shadow:inset 0 1px 0 var(--trait)}.bouge button .large{color:var(--bleu)}.bouge .bas .large{color:var(--brique)}\n.bouge u{grid-column:1/-1;display:block;height:12px;border-radius:0 4px 4px 0;background:var(--c);overflow:hidden}.bouge u i{display:block;height:100%;width:0;border-radius:0;background:color-mix(in srgb,var(--c) 62%,#000)}\n.bouge p{margin-top:8px}\n\n/* après la relecture */\nh2 .date,td .date{font-style:normal;font-size:14px;font-weight:500;color:var(--doux);letter-spacing:0;white-space:nowrap}\n.leg{flex-wrap:wrap}.leg span{color:var(--doux);font-weight:500}\n.page .defile{touch-action:pan-y}.page .rangee{touch-action:pan-x pan-y}\n.choix button{font-size:clamp(13px,3.7vw,15px)}\n.f-tete .ic{flex:none;width:44px}.f-tete .ic.rev-f{margin-left:-14px}\n.page-tete .rev{padding-right:12px}\n.lc small .urgent{color:var(--brique);font-weight:650}\n.jr-v{scrollbar-gutter:stable}.jr-v::-webkit-scrollbar-corner{background:var(--fond)}\n#scene:not(.pc) .sept .b b{font-size:13px;line-height:14px;font-stretch:75%;letter-spacing:-.015em}\n@media (max-width:359px){.chif button{padding-left:7px}.chif b{font-size:16px;gap:3px}.chif small{font-size:13px}.hh{font-size:23px;gap:4px;letter-spacing:-.03em}.jj{font-size:15px;white-space:nowrap}.quatre-c .g b{font-size:28px}.quatre-c .g{font-size:14px;white-space:nowrap}.quatre .pa{padding:0 4px;letter-spacing:-.02em}.seg button{font-size:14px}.capsule .auj{padding:0 9px;font-size:14px}.capsule{gap:5px;padding-inline:8px}.ph-t .px-g{font-size:24px}}\n/* ordinateur */\n.pc .rangee{flex-wrap:wrap;overflow:visible}\n.pc .page:has(.file){grid-template:auto auto minmax(0,1fr)/minmax(420px,1.25fr) minmax(300px,1fr)}.pc .page:has(.file) .page-tete{grid-column:1/-1}\n.pc .barre .ch-pc kbd{opacity:1;color:var(--encre2)}\n.pl .b.bas .x{padding:0 9px!important}.pl .b.bas b,.pc .sept .b.bas b{font-size:clamp(11.5px,calc(var(--l) - 1px),14px);line-height:var(--l)}.pl .b.bas small,.pl .b.bas>.p{display:none}\n.pc .sept .b b[style*=\"line-clamp:1\"]{display:block;white-space:nowrap;text-overflow:ellipsis}\n.pc .ouverte{background:var(--creux)!important;box-shadow:-7px 0 0 var(--creux),-10px 0 0 var(--bleu)!important}\n.pc .tb.ouverte,.pc .s-jours .l.ouverte,.pc .s-cote .l.ouverte{box-shadow:inset 3px 0 0 var(--bleu)!important}\n.pc .bleu .ouverte small{color:#fff}.pc .bleu .ouverte{background:rgba(255,255,255,.16)!important;box-shadow:-7px 0 0 rgba(255,255,255,.16),-10px 0 0 #fff!important}.pc .bleu .gros.ouverte{background:#fff!important;box-shadow:0 0 0 3px var(--champ),0 0 0 6px #fff!important}\n@media (max-width:1400px){.pc .s-marche .co{display:none}}\n.pc #tel [class*=s-cote] .lv .vv{min-width:70px}\n.reduit .l small,.reduit .muet,.reduit .lien,.reduit .tag{font-size:16px}\n.reduit :is(kbd,.cj,.date,.jd,.hs span,.barre em,.etat button,.etat .ecran button,.ch,.pl-de,.fe,.bouge p,.ph-b i,.m-pc th,.m-pc svg text,.sept .b b,.sept .b small,.sept .b i){font-size:15px!important}\n.jr-b .ic{width:44px;height:44px;flex:none;display:grid;place-items:center}.jr[data-m=texte] .jr-b,.page[data-m=texte] .jr-b{gap:6px}\n@media (max-width:359px){.page[data-m=texte] .jr-b .ou small{display:none}}\n.img text.f{paint-order:stroke;stroke:var(--fond);stroke-width:5px;stroke-linejoin:round}\n.quatre .pa{font-size:13px}@media (min-width:360px){.quatre .pa{font-size:14px}}\n.bande-j span,.lien{white-space:nowrap}.pc .s-marche h2 .date{display:block;margin-top:2px}\n/* grand texte : la rubrique au-dessus d'un titre porte le filet ; tableaux, barres et dates */\n.jr-x .rub{max-width:none;margin:34px 0 5px;padding-top:18px;border-top:3px solid var(--encre);font-size:14px;line-height:1.35;font-weight:700;color:var(--bleu)}\n.jr-x .rub+h2{margin-top:0;padding-top:0;border:0}\n.jr-x .rub.nu{border:0;padding:0;margin:26px 0 2px}\n.jr-x>[data-pg]:first-child>.rub:first-child{border:0;padding:0;margin-top:4px}\n.jr-x h3.inter{font-size:1.18em;line-height:1.25;color:var(--encre);margin:24px 0 6px}.jr-x .rub+h3.inter{margin-top:0}\n.nbs.dates b{font-size:17px;line-height:1.25;margin-bottom:3px}\n.tabl{margin:14px 0 20px;border-bottom:1px solid var(--trait)}.tabl>div{padding:12px 0 2px;border-top:1px solid var(--trait)}.tabl b{overflow-wrap:anywhere}\n.jr-x .tabl p{display:grid;grid-template-columns:minmax(0,10em) minmax(0,1fr);gap:0 16px;margin:4px 0 10px;font-size:max(15px,.88em);line-height:1.45}.tabl i{font-style:normal;color:var(--doux)}.tabl span{grid-column:2}\n@media (max-width:560px){.jr-x .tabl p{grid-template-columns:minmax(0,1fr)}.tabl span{grid-column:1}}\n.figb{margin:14px 0 20px}.jr-x .figb p{display:grid;grid-template-columns:3.4em minmax(0,1fr) auto;gap:12px;align-items:center;margin:8px 0;font-size:15px;line-height:1.3}.figb u{height:18px;background:var(--bleu)}\n.jr-x .src{overflow-wrap:anywhere}\n.jauge{position:absolute!important;left:0;top:0;height:0;width:0!important;visibility:hidden;overflow:hidden;margin:0!important;font-size:100px}.jauge b{display:inline-block;max-width:none!important;overflow:visible}\n.jr-x{overflow-anchor:none}\n@media (max-width:1590px){.volet #v-accueil .s-cote{padding-bottom:45vh}}\n/* ---------- deuxième version : marché rangé, bibliothèque, annuaire, couleurs des offres ---------- */\n:host{--f-pm:#1F4E79;--f-an:#2F6B3A;--f-ri:#B4530A;--f-mo:#6B6862;--f-x:#8A5A8C;--sur-f:#fff}\n:host([data-theme=dark]){--f-pm:#7FB0E0;--f-an:#7CC98A;--f-ri:#EE9F66;--f-mo:#B3AEA3;--f-x:#C79BC9;--sur-f:#0B0E1F}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=light]):not([data-theme=dark])){--f-pm:#7FB0E0;--f-an:#7CC98A;--f-ri:#EE9F66;--f-mo:#B3AEA3;--f-x:#C79BC9;--sur-f:#0B0E1F}}\nmark{background:var(--peche);color:inherit;border-radius:3px;box-shadow:0 0 0 1px var(--peche)}\n.gros.autre{position:relative;margin-top:22px}.gros input[type=file]{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}label.gros{position:relative}\n.gros .p{width:22px;height:22px}\n/* actualiser, et le robot au travail */\n.actu{flex:none;display:inline-flex;align-items:center;gap:7px;height:44px;padding:0 14px 0 11px;border-radius:22px;background:var(--bleu-doux);color:var(--bleu);font-weight:650;font-size:15px}\n.actu .p{width:19px;height:19px;stroke-width:2.2}.actu.tourne .p{animation:tourne 1s linear infinite}@keyframes tourne{to{transform:rotate(360deg)}}\n.rob{position:relative;background:var(--bleu-doux);border-radius:14px;padding:13px 16px 12px;margin:10px 0 6px;color:var(--encre)}\n.rob b{font-weight:700;font-size:17px}.rob>i{display:block;height:8px;border-radius:4px;background:var(--fond);overflow:hidden;margin:9px 0 8px}.rob u{display:block;height:100%;background:var(--bleu);border-radius:4px;transition:width .2s linear}\n.rob p,.grand-t .rob p{margin:0;font-size:15px;line-height:1.35;color:var(--encre2)}.rob.fini{padding-right:52px}.rob.fini span{display:flex;align-items:center;gap:8px;margin-bottom:3px}.rob.fini .p{color:var(--bleu);stroke-width:2.6}.rob .ic{position:absolute;right:4px;top:4px}\n/* marché */\n#m-h .tete2{margin:0}.pc #m-h{display:block}.m-r{padding:0 20px}.m-r .cher{margin:12px 0 4px}\n.ong{position:sticky;top:var(--haut);z-index:6;display:flex;overflow-x:auto;scrollbar-width:none;background:var(--fond);padding:0 12px;border-bottom:1px solid var(--trait);touch-action:pan-x pan-y}.ong::-webkit-scrollbar{display:none}\n.ong button{flex:none;height:48px;padding:0 11px;font-size:16px;font-weight:600;color:var(--doux);white-space:nowrap}.ong button[aria-pressed=true]{color:var(--encre);font-weight:750;box-shadow:inset 0 -3px 0 var(--bleu)}\n#m-c{padding:14px 20px 40px}#m-c>.choix{margin:0 0 12px}#m-c>.rangee{margin-top:0}\n.sous button{flex:1 1 auto;padding:0 5px}\nh3.gt{font-size:18px;font-weight:750;margin:22px 0 2px}#m-c>.choix+h3.gt{margin-top:18px}\n.m-deux section+section{margin-top:32px}.m-deux .h2{margin-bottom:2px}\n#m-c .bs button{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) 72px;font-size:16px;line-height:1.15;min-height:46px}#m-c .bs i{height:24px}\n.gtx{display:grid;gap:3px}.gtx>div{display:grid;grid-template-columns:minmax(78px,92px) repeat(4,minmax(0,1fr));gap:3px;align-items:stretch}\n.gtx [role=columnheader]{text-align:center;font-size:14px;font-weight:600;color:var(--doux);padding-bottom:3px}.gtx [role=rowheader]{align-self:center;font-size:15px;font-weight:650;line-height:1.1;font-stretch:92%}\n.gtx button{min-height:50px;border-radius:5px;text-align:center;font-size:16px;line-height:1.15;font-stretch:92%;letter-spacing:0;font-weight:500}.gtx button b{display:block;font-weight:750}.gtx small{font-size:13px;white-space:nowrap}\n.gtx .n0{background:var(--n0);color:var(--tn0)}.gtx .h1{background:var(--h1);color:var(--th1)}.gtx .h2{background:var(--h2);color:var(--th2)}.gtx .h3{background:var(--h3);color:var(--th3)}.gtx .b1{background:var(--b1);color:var(--tb1)}.gtx .b2{background:var(--b2);color:var(--tb2)}.gtx .b3{background:var(--b3);color:var(--tb3)}\n.gtx .non{background:repeating-linear-gradient(135deg,var(--creux) 0 3px,transparent 3px 8px);border-radius:5px}\n.gtx+.leg{margin-top:12px!important}.gtx+.leg span{display:flex;align-items:center;gap:7px}.gtx+.leg i{width:16px;height:16px;border-radius:4px;background:var(--h2)}.gtx+.leg i.b2{background:var(--b2)}\n.bqs button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;align-items:center;width:100%;padding:12px 0;border-bottom:1px solid var(--trait)}.bqs small{display:block;font-size:15px;color:var(--doux)}.bqs b{font-weight:650;font-size:17px}.bqs b.large{font-size:24px;font-weight:800}.bqs i{grid-column:1/-1;height:12px}.bqs u{display:block;height:100%;background:var(--c-cours);border-radius:0 4px 4px 0}\n.pc .m-r{padding:0 28px}.pc .ong{padding:0 18px}.pc .ong button{font-size:17px;padding:0 14px}.pc .ong button:hover{color:var(--encre)}\n.pc #m-c{padding:18px 28px 48px}.pc #m-c>.choix{max-width:560px}.pc #m-c .m-deux{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:0 48px}.pc .m-deux section+section{margin-top:0}.pc #m-c .bs{max-width:820px}.pc .gtx{max-width:760px}.pc .gtx>div{grid-template-columns:130px repeat(4,minmax(0,1fr))}.pc .gtx [role=rowheader]{font-size:16px}\n.pc #m-c .m-deux .l{margin:0;width:100%;padding-inline:0}.pc #m-c .m-deux .l+.l{box-shadow:inset 0 1px 0 var(--trait)}\n#m-c table{border-collapse:collapse;width:100%}#m-c th{text-align:right;font-size:14px;font-weight:600;color:var(--doux);padding:0 12px 8px}#m-c th:first-child{text-align:left;padding-left:0}#m-c .gt th{font-size:18px;font-weight:750;color:var(--encre);padding:24px 0 8px;text-align:left}#m-c tbody:first-of-type .gt th{padding-top:8px}\n#m-c td{border-top:1px solid var(--trait);height:46px;padding:0 12px;text-align:right;font-weight:600;white-space:nowrap}#m-c td:first-child{text-align:left;padding-left:0;font-size:17px}#m-c td:first-child button{min-height:44px;font-weight:700;white-space:normal;line-height:1.15}\n#m-c tr{cursor:pointer}#m-c .gt,#m-c thead tr{cursor:default}#m-c tbody tr:not(.gt):hover{background:var(--creux)}#m-c td .co{display:inline-block;vertical-align:middle;width:120px;height:30px}\n#m-c .f1{background:color-mix(in srgb,var(--bleu-doux) 45%,transparent)}#m-c .f2{background:var(--bleu-doux)}#m-c .f3{background:color-mix(in srgb,var(--bleu) 30%,var(--fond))}#m-c .bas.f1{background:color-mix(in srgb,var(--peche) 45%,transparent)}#m-c .bas.f2{background:var(--peche)}#m-c .bas.f3{background:color-mix(in srgb,var(--orange) 45%,var(--fond))}\n.volet #m-c .m-deux{grid-template-columns:minmax(0,1fr)}.volet .m-deux section+section{margin-top:32px}.volet #m-c :is(th,td):not(:first-child){padding-inline:7px}.volet #m-c tr:not(.gt)>:last-child{display:none}\n/* briefs */\n.pc .l-briefs{display:block}.pc .l-briefs .une-g{max-width:760px}\n.une-g .couv{display:block;width:100%}.ray{margin-top:26px}.rayon{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 12px;margin-top:10px}.pc .rayon{grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:24px 20px}\n.cou{display:block;text-align:left;line-height:1.25}.cou .couv{display:block;position:relative;margin-bottom:7px}.cou b{display:block;font-size:16px;font-weight:700}.cou small{display:block;font-size:14px;color:var(--doux)}.cou u{position:absolute;inset:auto 0 0;height:6px;background:rgba(16,20,43,.35)}.cou u i{display:block;height:100%;background:var(--orange)}.cou:active{opacity:.75}\n.art{align-items:flex-start;padding-block:13px}.art>span:last-child{flex:1}.art i{display:block;font-style:normal;font-size:14px;font-weight:600;color:var(--bleu);margin-bottom:1px}.art b{line-height:1.22}.l.art small{font-size:15px;line-height:1.4;margin-top:4px;color:var(--encre2)}.art .jd{margin-top:2px}\n.pc .art{max-width:820px}\n.tr{display:contents}\n/* réseau */\n.ini{flex:none;width:44px;height:44px;border-radius:8px;display:grid;place-items:center;font-size:16px;font-weight:750;background:var(--creux);color:var(--encre2)}.ini.e1{background:var(--bleu-doux);color:var(--bleu)}.ini.e2{background:var(--c-cours);color:var(--t-cours)}.ini.e3{color:var(--doux)}.ini.eL{background:none;box-shadow:inset 0 0 0 1.5px var(--trait)}\n.l b i{font-style:normal;font-weight:450}.lc>span:nth-child(2){flex:1}.lc small{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}\n.lt{content-visibility:auto}.lt h3{font-size:16px;font-weight:750;color:var(--bleu);padding:14px 0 4px}\n.page>.azr{position:absolute;z-index:4;right:0;top:calc(var(--haut) + 58px);bottom:18px;width:25px;display:flex;flex-direction:column;justify-content:center;touch-action:none;cursor:pointer}.azr span{flex:0 1 21px;display:grid;place-items:center;font-size:13px;line-height:1;font-weight:650;color:var(--bleu);min-height:0}.azr span.la{background:var(--bleu);color:var(--sur-bleu);border-radius:5px;transform:scale(1.35) translateX(-6px)}\n.avec-az .lt .l{padding-right:34px}.avec-az #re-a .cher{width:calc(100% - 14px)}.avec-az #re-f{margin-right:8px}.racine .page-tete{position:relative;z-index:5}\n.pc .tc{grid-template-columns:44px minmax(0,1.2fr) minmax(0,1.6fr) minmax(0,1.3fr) 124px 104px}.pc .tc .ini{color:var(--encre2)}.pc .tc .ini.e1{color:var(--bleu)}.pc .tc .ini.e2{color:var(--t-cours)}.pc .lt h3{padding-left:10px}.volet .tc{grid-template-columns:44px minmax(0,1.2fr) minmax(0,1.2fr) 124px!important}.volet .tc span:nth-child(2){display:block}.volet .tc span:nth-child(3),.volet .tc span:last-child{display:none}\n#re-v{max-width:420px;margin-top:14px}\n.fi-t{display:flex;align-items:center;gap:14px;padding:2px 0 12px;line-height:1.3}.fi-t .ini,.fi-t .ext{width:56px;height:56px;font-size:20px;border-radius:10px}.fi-t p{font-weight:600;font-size:17px;overflow-wrap:anywhere}.fi-t .muet{padding:2px 0 0;font-weight:400;font-size:16px}\n.trio{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;margin-bottom:8px}.trio>*{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:64px;border-radius:14px;background:var(--creux);font-weight:650;font-size:15px}.trio .p{color:var(--bleu);width:22px;height:22px}\n.filc{border-left:3px solid var(--trait);margin:8px 0 4px 4px}.filc li{position:relative;display:grid;grid-template-columns:62px minmax(0,1fr);gap:10px;padding:7px 0 7px 16px;line-height:1.35}.filc li::before{content:\"\";position:absolute;left:-7px;top:13px;width:11px;height:11px;border-radius:50%;background:var(--c-reseau);box-shadow:0 0 0 3px var(--fond)}.filc li:first-child::before{background:var(--bleu)}.filc time{color:var(--doux);font-size:15px}.filc small{display:block;color:var(--doux);font-size:14px}.filc span{overflow-wrap:anywhere}\n.parc li{padding:7px 0;border-top:1px solid var(--trait);line-height:1.35}.reg b{overflow-wrap:anywhere}\n/* offres */\n.lo{position:relative}.lo::before,.pc .to::before{content:\"\";position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--f)}.lo+.lo::before{top:1px}\n.lo.r3,.pc .to.r3{background:color-mix(in srgb,var(--f) 10%,var(--fond))}.lo.r3+.lo.r3{box-shadow:inset 0 1px 0 var(--fond)}\n.lo.r0 b,.lo.r1 b,.to.r0 b,.to.r1 b{font-weight:500;color:var(--encre2)}.lo.r0::before,.lo.r1::before{width:4px;opacity:.75}\n.lo-t{flex:1}.eto{display:inline-flex;vertical-align:-2px;margin-right:5px;color:var(--f)}.eto .p,.ptoi .p,.tg .p{width:16px;height:16px;fill:currentColor;color:inherit}\n.tg{font-size:18px;font-weight:750;display:flex;align-items:center;gap:7px;margin:24px 0 6px}.tg span{color:var(--doux);font-weight:600}\n.cles{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin:12px 0}.cles button{min-height:54px;padding:6px 2px 5px;border-radius:0 0 8px 8px;border-top:6px solid var(--f);background:color-mix(in srgb,var(--f) 11%,var(--fond));text-align:center;font-size:15px;line-height:1.2;color:var(--encre2)}.cles b{display:block;font-size:clamp(13px,3.5vw,15px);font-weight:700;letter-spacing:-.01em;color:var(--encre)}.cles [aria-pressed=true]{background:var(--f);color:var(--sur-f)}.cles [aria-pressed=true] b{color:var(--sur-f)}\n.duo2{display:grid;grid-auto-flow:column;grid-auto-columns:auto;gap:10px;margin:10px 0 2px}.duo2 .gros{font-size:16px;padding-inline:10px;line-height:1.15}.pc #off-h .duo2{max-width:520px}.pc #off-h .duo2 .gros{min-width:0;width:100%}#off-h .muet{padding:2px 0 4px}.pc #off-h .tete2{gap:18px}\n.mqs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}.mqs span{display:inline-flex;align-items:center;gap:5px;min-height:32px;padding:0 11px;border-radius:8px;background:var(--creux);font-size:15px;font-weight:650}.mqs .met{background:var(--f);color:var(--sur-f)}.mqs .ptoi{background:color-mix(in srgb,var(--f) 14%,var(--fond));color:var(--f)}\n.carteo{border-top:10px solid var(--f);margin-top:14px;padding:16px 18px;border-radius:10px 10px 18px 18px;background:color-mix(in srgb,var(--f) 9%,var(--fond));flex:0 1 auto;min-height:62%}.carteo .mqs span:not(.met){background:var(--fond)}\n.pc .to{position:relative;grid-template-columns:minmax(0,2.5fr) minmax(0,1.3fr) 72px 84px 76px 96px 98px;padding-left:20px}.pc .to .fn{color:var(--f);font-weight:650}.volet .to{grid-template-columns:minmax(0,2fr) minmax(0,1fr) 72px 88px!important}.volet .to span:nth-child(5),.volet .to span:nth-child(6),.volet .to span:nth-child(4){display:none}\n.pc #off-f .cles{max-width:640px}.pc .cles b{font-size:15px}.file .lo{margin:0;width:100%;padding:9px 12px 9px 18px}.pc .pile .duo{margin-top:14px!important}\n/* semaine et mois sur téléphone */\n#scene:not(.pc) .pl-j .auj b{background:none;color:#fff;box-shadow:inset 0 0 0 2px #fff}#scene:not(.pc) .pl-j .sel b{background:#fff;color:#1D3BE0;box-shadow:none}#scene:not(.pc) .pl-j .sel{color:#fff}\n.col.sel{background:color-mix(in srgb,var(--bleu-doux) 62%,transparent)}\n#scene:not(.pc) .sept .b.fini{background:color-mix(in srgb,var(--c) 34%,var(--fond));color:var(--encre)}#scene:not(.pc) .sept .b small{display:block;font-size:12.5px;line-height:15px;font-weight:600;font-stretch:80%;white-space:nowrap}\n.lgd{display:flex;flex-wrap:wrap;gap:6px 14px;padding:12px 20px 0;font-size:14px;color:var(--encre2)}.lgd span{display:flex;align-items:center;gap:6px}.lgd i{width:13px;height:13px;border-radius:4px;background:var(--c)}\n.sj-p{padding:18px 20px 10px}.sj-p .tete2{margin:0}.jour .sj-p h2{display:block;padding:0;font-size:21px;font-stretch:104%}\n.jl{display:grid;grid-template-columns:52px 6px minmax(0,1fr);gap:12px;width:100%;padding:6px 0;line-height:1.25;min-height:54px}.jl time{font-weight:700;font-size:16px;padding-top:5px}.jl time small{display:block;font-weight:400;font-size:14px;color:var(--doux)}.jl i{background:var(--c);border-radius:3px}.jl>span{padding:5px 0}.jl b{display:block;font-size:17px;font-weight:700}.jl>span small{display:block;color:var(--doux);font-size:15px;margin-top:1px}.jl.passe :is(b,time){font-weight:500;color:var(--encre2)}\n.s-rien{padding:26px 20px 4px}.s-rien b{display:block;font-size:26px}.s-rien .lien{padding-left:0}\n#scene:not(.pc) .mois #mois{height:var(--hm,366px);background:var(--fond);color:var(--encre);border-bottom:1px solid var(--trait);padding-top:8px}#scene:not(.pc) #mois .j{color:var(--doux);height:56px;gap:0}#scene:not(.pc) #mois .j b{color:var(--encre);width:36px;height:36px}#scene:not(.pc) #mois .hors b{color:var(--doux)}#scene:not(.pc) #mois .mg>span{color:var(--doux);font-size:14px}\n#scene:not(.pc) #mois .j.auj b{box-shadow:inset 0 0 0 2px var(--bleu)}#scene:not(.pc) #mois .j[aria-pressed=true] b{background:var(--champ);color:#fff}#scene:not(.pc) #mois :focus-visible{outline-color:var(--bleu)}\n.pts{display:flex;gap:2px;justify-content:center;height:6px;margin-top:2px}.pts i{width:9px;height:6px;border-radius:2px;background:var(--c)}\n/* patrimoine */\n.ex{display:inline-block;background:var(--peche);color:var(--encre);border-radius:8px;padding:7px 11px;font-size:15px;line-height:1.3;margin:4px 0 2px}\n.gros-n{font-size:44px;line-height:1.05;margin-top:10px}.cp{display:block;width:100%;height:auto;margin:12px 0 4px;overflow:visible}.cp text{font-size:14px;fill:var(--doux)}\n.p-g>section{padding-top:14px}.p-g>section+section{padding-top:30px}.p-g .h2{margin-bottom:6px}.pc .p-g{columns:2;column-gap:56px;max-width:1120px}.pc .p-g>section{padding-top:22px;break-inside:avoid}.volet .p-g{columns:1}.pc #p-pat .choix{max-width:520px}.pc #p-pat .tete2{justify-content:flex-start;gap:8px}\n.parts{display:flex;gap:2px;height:26px;margin:8px 0 6px}.parts i:first-child{border-radius:6px 0 0 6px}.parts i:last-child{border-radius:0 6px 6px 0}\n.reg.pr{border-top:1px solid var(--trait);min-height:48px}.reg.pr>i{flex:none;width:13px;height:13px;border-radius:4px}.reg.pr>span{width:auto;flex:1;color:var(--encre)}.reg.pr em{font-style:normal;color:var(--doux);width:48px;text-align:right}.reg.pr b{font-weight:700}.parts+.reg.pr{border-top:0}\n.rd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px 12px;align-items:center;margin:10px 0 6px}.rd i{height:22px}.rd u,.cat u{display:block;height:100%;background:var(--c-cours);border-radius:0 5px 5px 0;min-width:3px}.rd u.bas,.cat u{background:var(--c-reseau)}.rd b{text-align:right}\n.cat>div{display:grid;grid-template-columns:minmax(0,118px) minmax(0,1fr) 74px;gap:10px;align-items:center;min-height:40px}.cat i{height:18px}.cat b{text-align:right;font-weight:700}.cat small{display:block;font-size:14px;color:var(--doux)}.cat.pos>div{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) 74px;min-height:58px;line-height:1.25;font-weight:650}.cat.pos small{font-weight:400}.cat.pos>div{padding:7px 0}.cat.pos>div+div{border-top:1px solid var(--trait)}.rd+.gros-n{margin-top:18px}.cat.pos u{background:var(--c-cours)}\n.op>span:nth-child(2){flex:1}.l.op b{white-space:nowrap}.obj{height:16px;border-radius:8px;background:var(--creux);overflow:hidden;margin:6px 0 2px}.obj i{display:block;height:100%;background:var(--c-cours)}\n.p-m{display:flex;align-items:center;justify-content:space-between;max-width:420px;margin-top:4px}.p-m b{font-size:22px}.p-m .ic{color:var(--bleu)}.p-m .ic:disabled{color:var(--trait)}\n.cpt{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 0 16px 18px;border-top:1px solid var(--trait);box-shadow:inset 6px 0 0 var(--c);margin-bottom:8px;line-height:1.3}.cpt:first-child{border-top:0}.cpt b{display:block;font-size:18px}.cpt small{color:var(--doux);font-size:15px}.cpt b.large{font-size:22px;white-space:nowrap}\n/* documents */\n.ext{flex:none;width:44px;height:44px;border-radius:8px;display:grid;place-items:center;font-size:13px;font-weight:750;background:var(--creux);color:var(--encre2)}.x-pdf{background:var(--c-entretien);color:var(--t-entretien)}.x-doc{background:var(--c-cours);color:var(--t-cours)}.x-xls{background:var(--f-an);color:var(--sur-f)}.x-ppt{background:var(--c-examen);color:var(--t-examen)}.fi-t .ext{font-size:16px}\n.ld b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}\n.dos{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.dos button{display:flex;flex-direction:column;justify-content:space-between;min-height:112px;padding:14px;border-radius:14px;background:var(--creux)}.dos button>span:first-child{display:flex;align-items:center;gap:9px;font-size:17px;font-weight:650}.dos .p{color:var(--bleu)}.dos .g{display:flex;align-items:baseline;gap:7px;color:var(--doux);font-size:15px}.dos .g b{font-size:32px;line-height:1;color:var(--encre)}.dos .att1{background:var(--peche)}.dos .att1 .g{color:var(--encre2)}.dos .att1 .p{color:var(--brique)}\n.pc .dos{grid-template-columns:repeat(auto-fill,minmax(200px,1fr))}.pc #p-doc .autre{width:auto;display:inline-flex}.pc #p-doc .l{max-width:860px}\n.fila{display:flex;flex-wrap:wrap;align-items:center;gap:2px 4px;margin:4px 0}.fila button{min-height:44px;color:var(--bleu);font-weight:600}.fila .p{width:16px;height:16px;color:var(--doux)}.fila b{font-weight:700}\n/* réglages */\n.grp{padding-top:22px}.grp .h2{margin-bottom:8px}.grp>div{background:var(--creux);border-radius:16px;overflow:hidden}.grp [data-rob]:empty{display:none}.grp .rob{margin:0;border-radius:0}\n.rgl{position:relative;display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:7px 14px;line-height:1.28;text-align:left}.rgl+.rgl,.grp>div>div+.rgl{box-shadow:inset 14px 0 0 var(--creux),inset 0 1px 0 var(--trait)}.rgl>span{flex:1}.rgl b{font-weight:600;font-size:17px}.rgl small{display:block;color:var(--doux);font-size:14px}.rgl em{font-style:normal;color:var(--encre2);text-align:right}.rgl>.p:first-child{color:var(--bleu)}.rgl .chev,.rgl em+.p{color:var(--doux);width:18px;height:18px}\n.rgl select{position:absolute;inset:0;width:100%;opacity:0;font-size:16px;cursor:pointer}.rgl:focus-within{outline:3px solid var(--bleu);outline-offset:-3px;border-radius:16px}button.rgl:active{background:var(--trait)}.rgl.pleine{padding:4px 6px}.rgl.pleine .choix{flex:1;margin:0}.rgl .choix [aria-pressed=true]{background:var(--champ);color:#fff}\n.sw{appearance:none;-webkit-appearance:none;flex:none;position:relative;width:52px;height:32px;margin:0;border-radius:16px;background:var(--doux);transition:background .2s;cursor:pointer}.sw::before{content:\"\";position:absolute;left:3px;top:3px;width:26px;height:26px;border-radius:50%;background:#fff;transition:transform .2s}.sw:checked{background:var(--champ)}.sw:checked::before{transform:translateX(20px)}\n.pc .grps{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 40px;max-width:1040px}.volet .grps{grid-template-columns:minmax(0,1fr)}\n/* l'app fermée à clé */\n\n#p-pat .choix button{flex:1 1 auto;padding:0 4px}.cpt b.large,.dos .g b,.quatre-c .g b{flex:none;white-space:nowrap}.l em{white-space:nowrap}#m-c .bs span{overflow-wrap:anywhere;hyphens:auto;-webkit-hyphens:auto}\n@media (max-width:380px){.duo2 .gros{font-size:15px;padding-inline:8px;gap:6px}}\n@media (max-width:359px){#scene:not(.pc) .sept .b b{font-size:12.4px;hyphens:manual;-webkit-hyphens:manual;letter-spacing:-.03em}.pl-j button{font-stretch:78%}.cpt{padding-left:14px}.cpt b.large{font-size:19px}.cpt b{font-size:17px}.dos button>span:first-child{font-size:15px;gap:7px}.actu{padding:0 11px 0 8px;font-size:14px;gap:5px}.gros-n{font-size:38px}.gtx small{font-size:12.5px}.gtx>div{grid-template-columns:74px repeat(4,minmax(0,1fr))}.gtx [role=rowheader]{font-size:14px}.sous button{font-size:13px;padding:0 3px}.cat>div{grid-template-columns:minmax(0,104px) minmax(0,1fr) 70px}.dos button{padding:12px}.rayon{gap:16px 9px}.cou small{font-size:13px}}\n.l .fin+.chev{margin-left:0}.nbf{white-space:nowrap}\n.pc .page{border-radius:0}.pc .sept .b small{white-space:nowrap}.reduit .cou small{font-size:15px}\n@media (max-width:359px){.dos .g b.large,.quatre-c .g b{font-size:25px}.dos .g small,.quatre-c .g small{font-size:13px}.dos .g,.quatre-c .g{gap:4px}.dos button>span:first-child{font-size:14px;letter-spacing:-.01em}#scene:not(.pc) #cal-t{font-size:15.5px;letter-spacing:-.02em}}\n@media (max-width:359px){#scene:not(.pc) #b-mois,#scene:not(.pc) #b-mois #cal-t{font-size:15px;font-stretch:108%;letter-spacing:-.02em}}\n\n.lien.plein{width:100%;padding-left:0;justify-content:space-between}.b.bande{opacity:.92}.b.bande .x{display:none}\n/* troisième passage : quatrième onglet fixe, événements cachés, petits téléphones */\n#scene:not(.pc) .page.fixe{bottom:var(--barre);transition:none}#scene:not(.pc) .fixe>.page-tete{min-height:var(--haut)}#scene:not(.pc) .fixe>.page-tete .retour{display:none}#scene:not(.pc) .fixe .defile>.titre,#scene:not(.pc) .fixe #off-h .titre{margin-top:10px}\n#scene:not(.pc):has(.page.fixe:last-child) #vues{transform:none;transition:none}#scene:not(.pc):has(.page.fixe:last-child) #vues::after{opacity:0}\n.cach{padding:2px 20px}.cach .lien{padding-left:0}#jours .cach{position:sticky;top:0;z-index:5;background:var(--fond)}.sj>div .lien{padding-left:0}\n#scene:not(.pc) #mois .j{height:var(--lj,56px)}#scene:not(.pc) #mois .j b{width:min(36px,calc(var(--lj,56px) - 10px));height:min(36px,calc(var(--lj,56px) - 10px))}\n@media (max-width:359px){.lv>span:first-child b{-webkit-line-clamp:4}}\n#scene:not(.pc) .pile>.une.carteo{flex:1;min-height:0}#scene:not(.pc) .pile>.duo{margin-top:14px!important}\n/* mes sites */\n.sites{display:grid;gap:30px;padding:18px 0 4px}.pc .sites{grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:34px 28px;max-width:980px}\n.site .ap{display:grid;place-items:center;aspect-ratio:16/10;border-radius:16px;overflow:hidden;background:var(--creux);box-shadow:0 0 0 1px var(--trait)}.site .ap img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}.site .ap b{font-size:30px;padding:20px;text-align:center}\n.site .lsite{border:0;padding-block:12px 6px}.site .lsite b{font-size:19px}.lsite small{overflow-wrap:anywhere}.site .duo2{grid-auto-columns:minmax(0,1fr)}.pc .page .site .duo2 .gros{min-width:0;width:100%}\n.logo{flex:none;width:44px;height:44px;border-radius:10px;object-fit:contain;background:#fff;box-shadow:0 0 0 1px var(--trait)}.logo.sans{display:grid;place-items:center;font-size:20px;font-weight:800;background:var(--creux);color:var(--encre)}.fi-t .logo{width:56px;height:56px}\n.ligne-c{display:block;margin-top:12px}.ligne-c span{display:block;font-size:15px;color:var(--doux);margin-bottom:6px}.ligne-c input{border:0;width:100%;min-height:52px;padding:0 14px;border-radius:14px;background:var(--creux);font-size:17px;color:var(--encre)}\n/* blocs de marché */\n.blocs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin-top:12px}.bm-g{container-type:inline-size;grid-column:1/-1;border-radius:14px;background:var(--creux);padding:12px}.bm-g h3{font-size:16px;font-weight:700;margin:0 2px 10px}\n.bm-6{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.bm-6 button{display:flex;flex-direction:column;min-height:72px;padding:9px 9px 8px;border-radius:9px;background:var(--fond);line-height:1.15}.bm-6 span{font-size:13.5px;font-weight:600;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;margin-bottom:auto;padding-bottom:5px}.bm-6 b{font-size:16.5px;font-weight:800;letter-spacing:-.02em;white-space:nowrap}.bm-6 small{font-size:13px;color:var(--encre2)}\n.bm-6 .bm-h,.bm-p.bm-h{background:var(--bleu-doux)}.bm-6 .bm-b,.bm-p.bm-b{background:var(--peche)}\n.bm-p{display:flex;flex-direction:column;border-radius:14px;overflow:hidden;background:var(--creux);padding:12px 14px 0;line-height:1.15;min-height:148px}.bm-p.seul{grid-column:1/-1}.bm-p>b{font-size:16px;font-weight:700}.bm-p>.large{font-size:27px;margin:5px 0 3px;white-space:nowrap}.bm-p small{font-size:13px;font-weight:500;color:var(--encre2)}\n.bm-p svg{display:block;width:calc(100% + 28px);height:48px;margin:auto -14px 0}.bm-p path{stroke:none;fill:var(--bleu);opacity:.13}.bm-p path+path{fill:none;stroke:var(--bleu);stroke-width:2.2;stroke-linejoin:round;vector-effect:non-scaling-stroke;opacity:1}.bm-p.bm-b path{fill:var(--brique)}.bm-p.bm-b path+path{fill:none;stroke:var(--brique)}\n#tel .bm-l .lv{margin:0;width:100%;padding-inline:2px;background:none}#tel .bm-l .lv+.lv{box-shadow:inset 0 1px 0 var(--trait)}.bm-l .lv:last-child{border-bottom:0}\n.bm-o li{display:flex;align-items:center;min-height:52px;border-bottom:1px solid var(--trait)}.bm-o li>b{flex:1;font-weight:650;font-size:17px}.bm-o [data-a=blHaut] .p{transform:rotate(180deg)}.bm-o :disabled{opacity:.25}\n.bm-x{position:relative;margin-top:12px}.bm-x>button{position:absolute;inset:0;z-index:2;border-radius:14px;display:flex;justify-content:flex-end;align-items:flex-start;padding:5px}.bm-x>button .p{width:34px;height:34px;padding:7px;border-radius:50%;background:var(--bleu);color:var(--sur-bleu)}\n@container (max-width:305px){.bm-6{grid-template-columns:repeat(2,minmax(0,1fr))}.bm-6.hb{grid-auto-flow:column;grid-template-rows:repeat(3,auto)}.bm-6 button{min-height:62px}.bm-l .co{display:none}}\n@media (max-width:359px){.bm-p{padding:11px 12px 0}.bm-p>.large{font-size:24px}}\n/* logo */\n.logo-h{flex:none;display:block}.pc .marque{display:flex;align-items:center;gap:10px}.marque .logo-h{width:32px;height:32px}\n\n/* calendrier : ce qui s'ajoute à la maquette */\n.reg.en-retrait{padding-left:38px}\n.alerte.calme{color:var(--doux)}\n.gh.lu{font-weight:800}\n.hh:has(.lu)+p{padding-top:10px}\n/* le dernier jour, dans « Du 4 au 8 janvier » : il se touche comme la date, sans rien décaler */\n.au-j label{position:relative;display:inline-block;color:var(--bleu);border-radius:8px}.au-j b{font-weight:700}.au-j label:focus-within{outline:3px solid var(--bleu);outline-offset:1px}\n.au-j input{position:absolute;left:-12px;top:-6px;width:calc(100% + 24px);height:44px;opacity:0;cursor:pointer;font-size:16px}\n\n/* ---------- réseau ---------- */\n.trio.n4,.trio.n5{grid-auto-flow:row;grid-template-columns:repeat(6,1fr)}.trio.n4>*{grid-column:span 3}.trio.n5>*{grid-column:span 2}.trio.n5>:nth-child(n+4){grid-column:span 3}\n.nb-c{margin:0}.avec-az .nb-c{padding-right:26px}.aj-n{color:var(--bleu)}.aj-n .p{width:20px;height:20px}\n.ligne-c textarea,.ligne-c select{border:0;width:100%;min-height:52px;padding:14px;border-radius:14px;background:var(--creux);font:inherit;font-size:17px;color:var(--encre);resize:vertical}\n.sup-c{margin-top:18px;color:var(--brique)!important}\na.gros .p,button.gros .p{flex:none}\n.autre-j{position:relative}.autre-j input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px}.autre-j .p{width:24px;height:24px}\n/* ---------- avant un appel ---------- */\n.ap-ev{margin:10px 0 4px}.ap-ev .l{display:flex}.ap-ev .l>span:not(.ini){flex:1}\n.appel .page-tete{background:var(--champ);color:#fff;border-color:transparent!important}.appel .page-tete .retour{color:#fff}\n.appel>.defile{padding:0 0 24px}\n.ap-h{padding:6px 22px 22px!important}.ap-h h1{font-size:36px!important;margin:0 0 8px!important}.ap-h p{margin:0!important;color:#fff!important;font-size:18px!important;line-height:1.35}.ap-h .ap-l{color:var(--champ-doux)!important;font-size:16px!important;margin-top:4px!important}\n.ap-q{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;margin:0 0 14px;text-align:left;color:var(--champ-doux);font-size:16px;font-weight:600;min-height:44px;align-content:center}.ap-q b{color:#fff;font-size:22px}\n.ap-g{padding:0 20px;font-size:17px}.ap-g .boite{font-size:17px;min-height:112px;overflow:hidden}.ap-g .notes{font-size:17px}\n.ap-g .tete2{margin-bottom:8px}.ap-g .tete2 .muet{padding:0}\n.ap-b{flex:none;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:10px;padding:10px 20px calc(12px + max(var(--pied,0px),var(--clavier,0px)));background:var(--fond);border-top:1px solid var(--trait)}.ap-b:empty{display:none}\n#scene:not(.pc) .ap-g>div{display:contents}#scene:not(.pc) .ap-g{display:flex;flex-direction:column}#scene:not(.pc) .ap-ou{order:1}#scene:not(.pc) .ap-qu{order:2}#scene:not(.pc) .ap-pa{order:3}#scene:not(.pc) .ap-so{order:4}\n.pc .ap-h{padding:22px 40px 26px!important;display:block;overflow:visible}.pc .ap-h h1{font-size:44px!important}\n.pc .appel>.defile{padding:0 0 40px}.pc .ap-g{display:grid;grid-template-columns:1fr 1.15fr;gap:0 64px;padding:0 40px;max-width:1240px}.pc .ap-b{display:flex;padding:12px 40px}.pc .ap-b .gros{width:auto;min-width:200px}\n.volet .ap-g{grid-template-columns:1fr}\n\n/* offres et robots : ce que la maquette n'avait pas (soucis, aide, note) */\n.rob.souci{background:var(--peche)}.rob.souci b{display:block;margin-bottom:3px}.rob.fini.souci .p{color:var(--encre);stroke-width:2.2}\n.rob-b{display:flex;flex-wrap:wrap;gap:0 18px;margin:2px 0 -6px}.rob-b .lien{padding:0;color:var(--encre);text-decoration:underline;text-underline-offset:3px}\n#off-h .rob .lien{min-height:44px}\n.aide-r{list-style:decimal;margin:4px 0 18px;padding-left:22px;line-height:1.45}.aide-r li{margin-bottom:12px}.aide-r a{color:var(--bleu);font-weight:600;text-decoration:underline;text-underline-offset:3px}.aide-r b{overflow-wrap:anywhere}\n\n/* marché : dates sous la courbe d'une valeur, comparaison de deux valeurs, variations inconnues */\n.graph text{font-size:14px;fill:var(--doux);paint-order:stroke;stroke:var(--fond);stroke-width:4px;stroke-linejoin:round}\n#feuille .graph text{stroke:var(--fond)}\n.g-b{align-items:center;min-height:44px;margin:0 0 4px}.g-b .lien{padding:0 12px;font-size:15px}\n.cmp{display:grid;gap:2px;margin:-2px 0 10px}.cmp span{display:flex;align-items:center;gap:9px;min-height:36px;font-size:16px;font-weight:600;line-height:1.2}\n.cmp span>i{flex:none;width:20px;height:0;border-top:3px solid var(--bleu)}.cmp span+span>i{border-color:var(--encre)}\n.cmp span>b{margin-left:auto;font-weight:800;white-space:nowrap}.cmp .ic{margin:0 -10px 0 -6px}.cmp span:first-child{padding-right:37px}\n.pc #m-c>.gros,.pc .s-marche>.muet+.gros{max-width:340px}\n#m-c .nd{color:var(--doux);font-weight:500}\n.chif button[data-k=\"\"]{display:none} /* pas encore de cours */\n@media (min-width:360px){.lv>span:first-child b{-webkit-line-clamp:3}} /* « à 5 ans », « hors US » : la fin du nom compte */\n/* tableau de nuit : la plus forte hausse est la plus bleue, pas la plus grise */\n:host([data-theme=dark]) #m-c .f3:not(.bas){background:color-mix(in srgb,var(--h2) 70%,var(--fond))}\n@media (prefers-color-scheme:dark){:host(:not([data-theme=light]):not([data-theme=dark])) #m-c .f3:not(.bas){background:color-mix(in srgb,var(--h2) 70%,var(--fond))}}\n\n/* ---------- briefs ---------- */\n/* la couverture dessinée, tant que la vraie première page n'est pas prête : la date en grand */\n.dessin rect{fill:var(--creux)}.dessin text{fill:var(--encre);font-family:var(--police,inherit);font-size:74px;font-weight:700}.dessin .n{fill:var(--bleu);font-size:340px;font-weight:800;letter-spacing:-.04em}.dessin path{stroke:var(--trait);stroke-width:18;fill:none}\n.couv .cv{background:var(--creux)}\n.rayon .cou{align-self:start}\n#br-prep:empty,#br-tx:empty,.cou small:empty{display:none}\n#br-prep{padding:0;margin-top:20px}\n.gros.autre.suit{margin-top:10px}.pc .gros.autre+.suit{margin-left:0}\n.dsb{display:contents}\n/* ajouter un brief */\n.aj-b{padding:6px 0 16px}.aj-b>b{display:block;margin-bottom:8px;overflow-wrap:anywhere;line-height:1.3}.aj-b .muet{padding:8px 0 0}.aj-b .pa{display:inline-flex}\n.souci{color:var(--brique);font-weight:600;font-size:15px;line-height:1.35;padding:8px 0}\n#aj-b-etat:empty{display:none}\n/* un brief sans PDF */\n.b-mot{line-height:1.55;max-width:62ch}.b-mot p{margin-bottom:12px}\n/* le titre du brief du jour peut être une longue phrase */\n.une-du [lang]{-webkit-line-clamp:4!important}\n.une-g h2,.une-du [lang]{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:6;overflow:hidden;overflow-wrap:anywhere;hyphens:auto;-webkit-hyphens:auto}\n.pc .l-briefs .gros.autre:not(.haut){display:inline-flex;width:auto;min-width:240px;margin:28px 12px 0 0;vertical-align:top}\nlabel.actu{position:relative;overflow:hidden;cursor:pointer}label.actu input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}label.actu:focus-within{outline:2px solid var(--bleu);outline-offset:2px}\n\n.l-briefs .tete2{display:block;position:relative}.l-briefs .tete2 label.actu{position:absolute;right:0;top:50%;margin:-22px 0 0}\n\n/* documents */\n#doc-h .gros{margin:12px 0 2px}.pc #doc-h .gros{width:auto;min-width:260px}\n.doc-e .alerte{padding:10px 0 0}.d-env{padding:12px 0 2px}.d-env p{font-size:15px;color:var(--encre2);margin-bottom:8px}\n.prog.va i{animation:d-va 1.4s ease-in-out infinite alternate}@keyframes d-va{from{transform:translateX(-40%)}to{transform:translateX(270%)}}\n@media (prefers-reduced-motion:reduce){.prog.va i{animation:none}}\n.d-bas{display:grid;gap:10px;margin-top:22px}.pc .d-bas{display:flex}.pc .d-bas .gros,.pc #p-doc .duo2 .gros{width:auto;min-width:0;padding-inline:22px}.pc #p-doc .duo2{justify-content:start}\n.fila .ic{width:44px;height:44px;margin:0 -10px 0 auto;display:grid;place-items:center}.fila .ic .p{width:22px;height:22px}.pc .fila .ic{margin-left:4px}\n.d-act{margin:14px 0 0}.d-act .sup,.d-act .sup .p{color:var(--brique)}\n.d-choix .cher{margin-top:4px}\n.d-texte{white-space:pre-wrap;overflow-wrap:anywhere;font-family:inherit;line-height:1.55;margin:14px 0 0;max-width:68ch;-webkit-user-select:text;user-select:text}\n/* au téléphone, « Annuler » passe en haut quand une fiche est ouverte : il ne couvre pas ses boutons */\n#scene:not(.pc) #feuille.la:has([data-a^=doc],[data-a^=site])~#toast{top:calc(var(--haut,0px) + 8px);bottom:auto}\n\n/* le tri, un par un */\n.pile>.td-c{display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden;padding:12px 0 6px;transform-origin:50% 100%}\n.td-c .muet{padding:0;margin:0}.td-c h2{font-size:23px;line-height:1.12;margin:12px 0 3px;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;flex:none}\n.td-c>.muet{flex:none}\n.td-ap{flex:1;min-height:90px;margin-top:8px;border-radius:14px;overflow:hidden;background:var(--creux);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:var(--doux);font-size:15px;text-align:center;border:1px solid var(--trait)}\n.td-ap.la{display:block;background:#fff}.td-ap canvas,.td-ap img{display:block;width:100%;height:auto}.td-ap img{height:100%;object-fit:contain;background:var(--creux)}\n.td-ap b{display:block;padding:6px 0;color:var(--bleu);font-size:16px}\n.td-ap pre{margin:0;padding:16px;font:15px/1.5 inherit;font-family:inherit;color:#10142B;white-space:pre-wrap;overflow-wrap:anywhere}.td-ap .ext{width:72px;height:72px;font-size:20px;border-radius:12px}\n.pile.td>.etiq{padding:8px 0 6px;flex:none}\n.td-d{display:grid;grid-template-columns:1fr 1fr;gap:8px;flex:none}\n.td-d button{position:relative;min-height:60px;padding:8px 14px;border-radius:14px;background:var(--creux);line-height:1.18;transition:transform .12s}.td-d button:active,.td-x button:active{transform:scale(.975)}\n.td-d b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-weight:700;font-size:16px;overflow-wrap:anywhere}.td-d small{display:block;font-size:14px;color:var(--doux);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.td-d .fort{background:var(--bleu);color:var(--sur-bleu)}.td-d .fort small{color:inherit;opacity:.86}\n.td-d kbd{position:absolute;right:12px;top:50%;margin-top:-10px;font:600 13px/20px inherit;font-family:inherit;opacity:.6}.pc .td-d button{padding-right:34px}\n.td-x{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:8px;margin-top:8px;flex:none}.td-x button{min-height:48px;border-radius:14px;background:var(--creux);font-weight:600;font-size:15px;text-align:center}.td-x .sup{color:var(--brique)}\n.pc .pile.td{max-height:760px}.pc .td .rien .gros{max-width:360px}\n.td-f .fait{color:var(--doux)}.td-f .fait b{text-decoration:none}.td-f .l b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.td-f .l>span:last-child{min-width:0}\n.pc .td-f .l{width:100%;margin:0;padding-inline:4px}.pc .td-f .l+.l{box-shadow:inset 0 1px 0 var(--trait)}\n.sens.d{max-width:62vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n@media (max-height:700px){#scene:not(.pc) .td-c h2{font-size:20px;-webkit-line-clamp:1}#scene:not(.pc) .td-d button{min-height:52px}#scene:not(.pc) .td{padding-bottom:12px}}\n\n/* mes sites : sans image, une vignette à la couleur du site */\n.site .vig{width:100%;height:100%;display:grid;place-items:center;background:color-mix(in srgb,var(--s,#1D3BE0) 90%,#000)}\n.site .vig b{font-size:92px;line-height:1;color:#fff;padding:0}.site .vig img{width:104px;height:104px;object-fit:contain;border-radius:22px;background:#fff;padding:10px}\n.logo.sans[style]{background:color-mix(in srgb,var(--s) 90%,#000);color:#fff;box-shadow:none}\n.ligne-c .boite{display:block}.si-x{display:block;margin:10px auto 0;padding:0 12px;color:var(--brique)}\n/* une image dans le lecteur : la vignette garde ses proportions */\nimg.cv{object-fit:contain;background:#fff}\n\n/* ---------- patrimoine ---------- */\n.coffre{max-width:520px;padding-top:14px}.coffre .h2{margin-bottom:8px}.coffre p{line-height:1.45}.coffre .alerte{padding:12px 0 0}.coffre form,.f-corps form{margin-top:6px}.coffre .gros,.f-corps form .gros{margin-top:16px}#pat-err:empty{display:none}\n.pat-et{display:flex;align-items:center;gap:10px;min-height:44px}.pat-et .lien{padding:0 4px;font-size:15px}\n.pat-suite{margin-top:12px}.pat-du{padding:0 0 2px}.pc .pat-du{max-width:420px;text-align:center}\n.p-g .gros+.muet{padding-bottom:12px}.p-g .gros+.lien,.coffre .gros+.lien{margin-top:6px}.p-g section>.lien.plein+.lien.plein{border-top:1px solid var(--trait)}\n#p-pat .gros,#feuille .gros{position:relative}#p-pat .gros input[type=file],#feuille .gros input[type=file]{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:0}#p-pat .gros:focus-within{outline:3px solid var(--bleu);outline-offset:2px}\n.pc #p-pat .defile .gros,.pc #p-pat .p-g .gros,.pc #p-pat .coffre .gros{width:100%}\n/* les lignes se touchent */\n.cat>button{display:grid;grid-template-columns:minmax(0,118px) minmax(0,1fr) 74px;gap:10px;align-items:center;width:calc(100% + 16px);margin:0 -8px;padding:4px 8px;min-height:44px;border-radius:8px;line-height:1.2}\n.cat>button:active,.cpt:active,button.reg.pr:active{background:var(--creux)}.cat i{position:relative}.cat u{max-width:100%}.cat u.trop{background:var(--c-entretien)}\n.cat s{position:absolute;top:-4px;bottom:-4px;width:3px;margin-left:-3px;border-radius:2px;background:var(--encre)}.cat b small{font-weight:500;line-height:1.1}\n.cat.pos>button{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) 74px;min-height:58px;line-height:1.25;font-weight:650;padding-block:7px;border-radius:0}.cat.pos>button+button{box-shadow:inset 8px 0 0 var(--fond),inset -8px 0 0 var(--fond),inset 0 1px 0 var(--trait)}\nbutton.cpt{width:100%;text-align:left}.cpt i{font-style:normal}.op>span:nth-child(2){min-width:0}.op>span:nth-child(2) b{overflow-wrap:anywhere}button.reg.pr{text-align:left}.reg.pr .ic{margin-right:-12px;color:var(--doux);flex:none}.reg.pr .p{margin-left:0}.rd i{min-width:0}\n@media (hover:hover){.pc .cat>button:hover,.pc button.cpt:hover,.pc #p-pat button.l:hover{background:var(--creux)}}\n/* les feuilles : un grand montant, puis des lignes */\n.pat-m{display:flex;align-items:center;gap:8px;min-height:64px;margin:6px 0 2px;border-bottom:2px solid var(--trait)}.pat-m:focus-within{border-color:var(--bleu)}\n.pat-m input{flex:1;width:0;border:0;outline:0;background:none;padding:0;font-size:40px;line-height:1.1}.pat-m b{font-size:30px;color:var(--doux)}.pat-m .pa{margin-left:6px;flex:none}\n.pat-regs{margin-top:10px}.pat-regs .reg{border-bottom:1px solid var(--trait);min-height:54px}.pat-regs .reg:last-child{border-bottom:0}.pat-regs .reg>span:first-child{width:92px}.pat-regs .reg b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.pat-regs .pat-b>span:first-child{width:auto;flex:1;color:var(--encre)}.pat-b small{display:block;color:var(--doux);font-size:14px;line-height:1.25;white-space:normal}.pat-b b{white-space:normal!important}\n.reg .sw,.pat-b input.sw{position:relative;inset:auto;width:52px;height:32px;opacity:1}\n.pat-2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.pat-lib{font-size:19px;font-weight:650;line-height:1.25;overflow-wrap:anywhere;padding:4px 0}.duo.une{grid-template-columns:1fr}\n.pat-aide h3{font-size:18px;font-weight:750;margin:14px 0 4px}.pat-aide p{line-height:1.45}\n.rgl input[type=text]{flex:1;border:0;outline:0;background:none;font-size:17px;min-height:44px}.f-corps .grp{padding-top:14px}.f-corps .grp .h2{font-size:19px}\n@media (max-width:359px){.cat>button{grid-template-columns:minmax(0,104px) minmax(0,1fr) 70px}.pat-m input{font-size:34px}}\n\n/* ---------- réglages, tout, état de l'enregistrement, vues d'avant ---------- */\n.rgl em.souci{color:var(--brique)}\n.rgl-b{padding:4px 14px 14px}.rgl-b .gros{font-size:16px}\n#rg-avant>div{display:grid}.pc #rg-avant{max-width:1040px}.pc #rg-avant>div{grid-template-columns:1fr 1fr}.pc #rg-avant .rgl{box-shadow:inset 0 1px 0 var(--trait)}.pc #rg-avant .rgl:nth-child(-n+2){box-shadow:none}\n.volet #rg-avant>div{grid-template-columns:1fr}.volet #rg-avant .rgl:nth-child(2){box-shadow:inset 0 1px 0 var(--trait)}\n.f-txt p{line-height:1.45;padding:6px 0}.f-txt .gros{margin-top:12px}.f-txt a{color:var(--bleu);font-weight:600}\n.pr-edt{margin-top:12px}.pr-edt>span:first-child{width:auto!important;flex:1!important;font-size:15px}.pr-edt .p{margin-left:0}\n/* le réglage trouvé par la recherche se montre un instant */\n.rgl.vise-r,.rgl-b.vise-r{background:var(--peche);border-radius:12px;transition:background .4s}\n/* l'état : un mot qu'on peut toucher */\nbutton.sync{text-align:left}.bleu .haut{align-items:center;gap:12px}.bleu .haut .e:empty{display:none}.bleu .haut>span:first-child{white-space:nowrap}\n.bleu .haut .sync{position:relative;min-height:30px;margin:-6px 0;padding:4px 12px;border-radius:12px;background:var(--champ-aire);font-size:14px;text-align:right}\n.bleu .haut .sync::after{content:\"\";position:absolute;inset:-8px 0} /* la zone à toucher dépasse le dessin */\n.pc .etat .sync{width:auto;height:auto;min-height:44px;justify-content:flex-start;padding:4px 10px;font-size:14px}\n.etat .tourne .p{animation:tour 1s linear infinite}@keyframes tour{to{transform:rotate(360deg)}}\n.invite{width:100%;margin:14px 0 0;padding:10px 20px;background:var(--peche)}.invite small{color:var(--encre2)}.pc .invite{margin:0!important;width:100%!important;padding-inline:24px!important}\n.rien-a .gros{margin-top:8px}\n/* une vue d'avant occupe la page, pas l'écran : l'encoche est déjà comptée autour */\n.ancien ::slotted(.app){padding:0!important}\n#scene:not(.pc) .ancien::before{content:\"\";position:absolute;inset:0 auto 0 0;width:16px;z-index:9;touch-action:pan-y} /* le bord : on y glisse pour revenir */\n#scene:not(.pc) .page>.file,#scene:not(.pc) .page:has(.file)>.titre{display:none}\n/* iPhone à l'horizontale : rien sous l'encoche ; iPad : rien sous l'heure */\n#scene{padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px);background:var(--fond)}\n#scene.pc{padding-top:env(safe-area-inset-top,0px)}\n\n:host(.sans-mvt) *{transition:none!important;animation:none!important}\n/* la bande derrière l'heure et la batterie de l'iPhone */\n.etat{padding:0}\n.pc .etat,.pc .etat.clair{grid-template-columns:1fr auto;align-items:center;padding:8px 12px 12px 22px}\n.pc .etat button{width:44px;padding:0;justify-content:center;border-radius:10px;color:var(--doux)}.pc .etat button:hover{background:var(--creux)}.pc .etat .p{width:20px;height:20px}\n.sync{font-size:14px;font-weight:600;line-height:1.3;color:var(--doux)}.sync.souci{color:var(--brique)}.bleu .sync{color:#fff}.sync:empty{display:none}\n/* une vue d'avant, dans une page */\n.ancien{flex:1;min-height:0;overflow:hidden;position:relative}\n";
/* ===== 00-base.js ===== */
/* ---------- le pont : entre les données de app.js (D, M, GH, sauver…) et l'interface ---------- */
/* Un domaine (calendrier, réseau, offres…) s'inscrit par PONT.ajouter({ donnees, etat, ecrire }) :
   - donnees(R) : ce que l'écran affiche, tiré de D ; rendu une fois par création de l'interface, sans rien modifier ;
   - etat() : la part de S qui vient des données (ce que tu peux changer) ;
   - ecrire : { cle: (avant, apres, S) => … } appelé par garder() quand S[cle] a changé ; il modifie D puis appelle sauver().
   Ainsi « Annuler », qui remet S comme avant, enregistre aussi l'annulation. */
const sansAccents = s => String(s ?? "").replace(/æ/gi, "ae").replace(/œ/gi, "oe").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const PONT = {
  domaines: [], vu: {}, fusions: {}, // fusions : par jeu, comment réunir cet appareil et le dépôt quand la règle générale (fusion, app.js) ne suffit pas
  ajouter: d => { PONT.domaines.push(d); },
  id: p => `${p}-${[...crypto.getRandomValues(new Uint8Array(6))].map(x => "abcdefghijklmnopqrstuvwxyz0123456789"[x % 36]).join("")}`,
  donnees() { const R = {}; for (const d of PONT.domaines) if (d.donnees) Object.assign(R, d.donnees(R)); return R; },
  etat() { return Object.assign({}, ...PONT.domaines.map(d => d.etat?.() || {})); },
  // Préférences d'affichage : rien de personnel, gardées en clair sur cet appareil
  PREFS: ["jour", "sem", "vue", "per", "pv", "taille", "ms", "zs", "ti", "carte", "pays", "pa"],
  prefs() { const p = LS.lire("hub.interface", {}) || {}; return Object.fromEntries(PONT.PREFS.filter(k => p[k] != null).map(k => [k, PONT.CODES[k]?.lire(p[k]) ?? p[k]])); },
  CODES: {}, // une préférence qui porte un nom choisi par toi ne se garde pas en clair : { nom: { lire, ecrire } }
  depart(S) { PONT.vu = {}; for (const d of PONT.domaines) for (const k of Object.keys(d.ecrire || {})) PONT.vu[k] = JSON.stringify(S[k]) ?? "null"; return PONT.vu; },
  // vu : l'état de départ de l'écran qui enregistre. S'il a été refait entre-temps (partage resté ouvert…), seul son propre changement est écrit, et le nouvel écran se relit.
  garder(S, vu = PONT.vu) {
    let n = 0; for (const d of PONT.domaines) for (const [k, f] of Object.entries(d.ecrire || {})) {
      const j = JSON.stringify(S[k]) ?? "null"; if (j === vu[k]) continue;
      const avant = JSON.parse(vu[k]); vu[k] = j; n++; f(avant, JSON.parse(j), S);
    }
    if (vu !== PONT.vu) { if (n) NEUF.relire(); return; }
    LS.ecrire("hub.interface", Object.fromEntries(PONT.PREFS.filter(k => S[k] != null).map(k => [k, PONT.CODES[k]?.ecrire(S[k]) ?? S[k]])));
  },
  ferme: () => document.querySelector("#verrou").classList.contains("vu"),
  // L'état de la synchronisation, en deux mots : { t: texte, k: "ok" | "envoi" | "souci" | "demo", att: les jeux pas encore envoyés }
  // En cas de souci, q dit d'où il vient : "hors" (pas de réseau), "jeton" (refusé ou expiré), "acces" (droits, dépôt introuvable), "github" (le reste)
  synchro() {
    const L = Object.keys(JEUX).filter(n => JEUX[n].prive && M[n]), att = S.demo ? [] : L.filter(n => M[n].attente), n = att.length;
    if (S.demo) return { t: "Exemple, rien n’est enregistré", k: "demo", att };
    if (ACTU.en) return { t: "Mise à jour…", k: "envoi", att };
    const E = L.map(n => M[n].erreur).filter(Boolean), q = navigator.onLine === false ? "hors" : !E.length ? "" : E.some(e => /^Jeton/.test(e)) ? "jeton" : E.every(e => /^Pas de connexion/.test(e)) ? "hors" : E.some(e => /^(Accès|Introuvable)/.test(e)) ? "acces" : "github";
    if (q) return { t: q === "hors" ? n ? "Hors ligne, tes ajouts partiront plus tard" : "Hors ligne" : q === "jeton" ? "Jeton refusé ou expiré" : q === "acces" ? "GitHub refuse l’accès" : n ? "Pas encore enregistré" : "Données pas à jour", k: "souci", q, att };
    return n ? { t: "Enregistrement…", k: "envoi", att } : { t: "Enregistré", k: "ok", att };
  }
};

/* ---------- la nouvelle interface dans la page ---------- */
const NEUF = {
  bleu: false, // la barre de l'iPhone au-dessus d'un aplat bleu
  ui: null, hote: null, enAttente: false, interne: false,
  actif: () => !new URLSearchParams(location.search).has("ancien"), // ?ancien : l'affichage d'avant, en secours
  // Les anciennes adresses (#/bot…) mènent aux nouveaux écrans ; celles sans équivalent s'ouvrent dans une page
  VUES: { accueil: "accueil", calendrier: "cal", marche: "marche", bibliotheque: "briefs", reseau: "reseau", bot: "offres", patrimoine: "patrimoine", documents: "documents", sites: "sites", reglages: "reglages" },
  demarrer() { document.body.classList.add("interface"); NEUF.construire(null); addEventListener("visibilitychange", () => { if (!document.hidden) NEUF.jour(); }); setInterval(() => { NEUF.jour(); if (NEUF.enAttente) NEUF.relire(); }, 1500); },
  construire(reprise) {
    const app = document.querySelector(".app"), h = document.createElement("div"); h.id = "interface"; NEUF.ui?.detruire(); NEUF.date = isoJour(new Date()); NEUF.enAttente = false; S.vue = "";
    const racine = h.attachShadow({ mode: "open" }); app.slot = "ancien"; h.append(app); if (NEUF.hote) NEUF.hote.replaceWith(h); else document.body.prepend(h); NEUF.hote = h;
    try { NEUF.ui = creerInterface(racine, h, PONT.donnees(), reprise); suivreLangue(racine); }
    catch (e) { console.error(e); if (reprise) return NEUF.construire(null); NEUF.secours(); }
  },
  /* Filet de sécurité : si la nouvelle interface ne peut pas s'afficher, celle d'avant prend le relais */
  secours() {
    const app = document.querySelector(".app"); app.removeAttribute("slot"); NEUF.hote.replaceWith(app); NEUF.hote = NEUF.ui = null; NEUF.enPanne = true; document.body.classList.remove("interface");
    aller(vuesVisibles()[0]); toast("Affichage de secours : la nouvelle interface n’a pas pu s’ouvrir");
  },
  /* Les données ont changé (autre appareil, robot, « Actualiser ») : l'interface est refaite au même endroit. Pendant une
     saisie ou une lecture, elle attend. */
  relire() { if (!NEUF.ui) return; if (NEUF.ui.occupe()) { NEUF.enAttente = true; return; } NEUF.construire(NEUF.ui.position()); },
  jour() { if (NEUF.ui && NEUF.date !== isoJour(new Date())) NEUF.relire(); }, // minuit est passé
  barre(bleu) { if (NEUF.bleu !== !!bleu) { NEUF.bleu = !!bleu; if (NEUF.ui) couleurBarre(); } },
  prend(id) {
    if (!NEUF.ui || NEUF.interne || (id && id === S.vue)) return false; // une vue d'avant déjà ouverte se redessine sur place
    const avant = S.vue; if (location.hash) history.replaceState(null, "", location.pathname + location.search); // le même lien doit pouvoir resservir
    NEUF.VUES[id] && !(avant && id === "reglages") ? NEUF.ui.vers(NEUF.VUES[id]) : NEUF.ui.ancienne(id); return true; // d'une vue d'avant, « Réglages » mène à ceux d'avant : elle parle de leurs cartes
  },
  ancien(id) { NEUF.interne = true; if (!S.vue) NEUF.trace = NEUF.empreinte(); try { aller(id); } finally { NEUF.interne = false; } }, // la vue d'avant, dans la page que l'interface vient d'ouvrir
  finAncien() { S.vue = ""; fermerFiche(); univActif(false); if (NEUF.trace !== NEUF.empreinte()) setTimeout(NEUF.relire, 430); }, // elle a changé quelque chose : la nouvelle interface suit, une fois la page partie
  empreinte: () => hache(JSON.stringify([R, MODIFS, Object.keys(JEUX).map(n => M[n]?.source), tab(ARBRE.items).map(x => x.path), PAT.etat, PAT.sha, BOT.donnees?.etat?.last_run, D.market?.derniere_maj])) // ce que ses boutons peuvent changer
};

/* ===== 05-societes.js ===== */
/* ---------- une même société, écrite de plusieurs façons, donne le même nom court ---------- */
/* Sert à relier un contact, une offre et une valeur de marché. Liste générale des grands noms de la finance :
   nom affiché, puis ce qui permet de le reconnaître (sans accent, en minuscules). */
const GRANDS_NOMS = [
  ["Abn Amro", "abn amro"], ["Allianz", "allianz"], ["Amundi", "amundi"], ["Arkéa", "(credit mutuel )?arkea"], ["Aviva", "aviva"], ["AXA", "axa"], ["Bank of America", "bank of america|bofa|merrill lynch"], ["Banque de France", "banque de france"], ["Banque Nationale du Canada", "banque nationale du canada|national bank (of canada|financial|investments)|private banking 1859|financiere banque nationale"], ["Barclays", "barclays"], ["Berenberg", "berenberg"],
  ["BlackRock", "blackrock"], ["BNP Paribas", "bnp"], ["BPCE", "bpce"], ["Bpifrance", "bpi ?france"], ["Bridgepoint", "bridgepoint"], ["Caisse d’Épargne", "caisse d? ?epargne"], ["Caisse des Dépôts", "caisse des depots|cdc"], ["Candriam", "candriam"], ["Carmignac", "carmignac"], ["CDPQ", "cdpq|caisse de depot et placement|^la caisse$"], ["Citi", "citi|citigroup|citibank"], ["CNP Assurances", "cnp"], ["Comgest", "comgest"],
  ["Commerzbank", "commerzbank"], ["Covéa", "covea"], ["CPR AM", "cpr"], ["Crédit Agricole", "credit agricole|ca ?cib"], ["Crédit Mutuel", "credit mutuel(?! arkea)"], ["Deloitte", "deloitte"], ["Deutsche Bank", "deutsche bank"],
  ["Edmond de Rothschild", "edmond de rothschild"], ["Eurazeo", "eurazeo"], ["Euronext", "euronext"], ["EY", "^ey|ernst ?(and |et )?young"], ["Exane", "exane"], ["Fidelity", "fidelity"], ["Generali", "generali"], ["Goldman Sachs", "goldman"], ["Groupama AM", "groupama"],
  ["HSBC", "hsbc"], ["Indosuez", "indosuez"], ["ING", "ing"], ["Intesa Sanpaolo", "intesa"], ["Invesco", "invesco"], ["J.P. Morgan", "j ?p ?morgan\\w*|chase"], ["Janus Henderson", "janus"], ["Jefferies", "jefferies"], ["Julius Baer", "julius (baer|bar)"], ["Kepler Cheuvreux", "kepler"],
  ["KPMG", "kpmg"], ["La Banque Postale", "banque postale|lbp ?am"], ["La Financière de l’Échiquier", "echiquier"], ["Lazard", "lazard"], ["Lombard Odier", "lombard odier"], ["LVMH", "lvmh"], ["Macquarie", "macquarie"], ["Mandarine Gestion", "mandarine"], ["Mazars", "mazars|forvis"], ["Mirabaud", "mirabaud"],
  ["Mizuho", "mizuho"], ["Moody’s", "moodys?"], ["Morgan Stanley", "morgan stanley\\w*"], ["MUFG", "mufg"], ["Natixis", "natixis"], ["Nomura", "nomura"], ["Oddo BHF", "oddo"], ["Ofi Invest", "ofi"], ["Ostrum AM", "ostrum"], ["Pictet", "pictet"], ["Point72", "point ?72|cubist"], ["PwC", "pwc|pricewaterhouse\\w*"],
  ["RBC", "rbc|royal bank of canada"], ["Rothschild & Co", "rothschild"], ["S&P Global", "s p global|standard poors?"], ["Santander", "santander"], ["Schroders", "schroders?"], ["Société Générale", "societe generale|socgen|sg ?cib|^sg"], ["Siemens Energy", "siemens energy"], ["Standard Chartered", "standard chartered"],
  ["State Street", "state street"], ["Swiss Life", "swiss ?life"], ["Tikehau", "tikehau"], ["UBS", "ubs"], ["UniCredit", "unicredit"], ["Union Bancaire Privée", "ubp|union bancaire privee"], ["Vanguard", "vanguard"], ["Wells Fargo", "wells fargo"], ["Zurich", "zurich (insurance|assurance)"]
].map(([n, r]) => ({ n, k: sansAccents(n).replace(/[^a-z0-9]+/g, " ").trim(), r: new RegExp(`\\b(${r})\\b`) }));
const NOM_SOC = Object.fromEntries(GRANDS_NOMS.map(x => [x.k, x.n]));
const SOC_VIDES = new Set("the les la le l de du des d et and of a au aux en sa sas sarl plc inc ltd llp llc ag se nv spa co cie corp group groupe holding company".split(" "));
const SOC_SEULS = new Set("banque bank banco capital finance finances financial financiere credit deutsche morgan da asset fonds fund funds investment investments investissement partners management gestion private wealth global international internationale general generale american americas europe european france french first premier caisse compagnie cabinet conseil consulting advisory universite university ecole school institut institute royal new blue green one air saint st national nationale state swiss union united societe services service digital tech credits city market markets equity real estate family office club association student students business louis paris".split(" ")); // ces mots seuls ne disent pas quelle société
const MAISON = new Map();
function maison(t) {
  if (MAISON.has(t)) return MAISON.get(t);
  const s = sansAccents(t).replace(/\bex[- ].*|\(.*?\)|\ba confirmer\b/g, " ").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim(), g = GRANDS_NOMS.map(x => [s.search(x.r), x]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0])[0]?.[1], m = s.split(" ").filter(x => x && !SOC_VIDES.has(x));
  const k = g ? g.k : !m.length ? "" : !SOC_SEULS.has(m[0]) ? m[0] : m.length > 1 ? `${m[0]} ${m[1]}` : ""; MAISON.set(t, k); return k;
}

/* ===== 06-regles.js ===== */
/* ---------- règles d'affichage validées sur la maquette : offres, réseau, briefs ---------- */
const REGLES = {
  /* --- offres --- */
  decode(t) { t = String(t ?? ""); if (!t.includes("&")) return t; const z = document.createElement("textarea"); z.innerHTML = t; return z.value; }, // « &amp; » : un textarea n'exécute et ne charge rien
  titre(t) { // le titre sans « H/F », sans référence, avec des virgules à la place des barres
    return REGLES.decode(t).replace(/\s*[(\[]\s*r[ée]f(?![\p{L}\d_]).*$/iu, "").replace(/\s*[(\[]?\b(?:H\/F(?:\/[XND])?|F\/H(?:\/[XND])?|M\/F(?:\/[XD])?|F\/M(?:\/[XD])?|M\/W\/D|W\/M)\b[)\]]?/g, "").replace(/\s*\|\s*/g, ", ").trim()
      .replace(/\s*[-–]\s*$|^\s*[-–]\s*|,\s*$/g, "").replace(/\s{2,}/g, " ").replace(/^[ \-–,]+|[ \-–,]+$/g, "");
  },
  ville(l) {
    l = String(l || ""); if (/paris|la d[ée]fense|neuilly-sur-s|courbevoie|puteaux|boulogne-b|levallois|colombes|nanterre|issy-les|montrouge|clichy|saint-ouen|malakoff|[îi]le-de-france/i.test(l)) return "Paris";
    return /londres|london/i.test(l) ? "Londres" : /gen[eè]v/i.test(l) ? "Genève" : l.split(/[,(]/)[0].trim();
  },
  soc: s => sansAccents(s).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).find(w => w.length > 2 && !["banque", "groupe", "group", "the", "les", "asset", "fonds"].includes(w)) || "",
  cle: t => sansAccents(REGLES.decode(t).replace(/\s*[(\[]\s*r[ée]f(?![\p{L}\d_]).*$/iu, "")).replace(/[^a-z0-9]+/g, " ").replace(/\b(f h|h f|m f|f m|w m|m w)\b/g, " ").replace(/\s+/g, " ").trim(),
  annonce: u => /linkedin\.com\/(?:comm\/)?jobs\/view\/(?:[^/?#]*-)?(\d+)/.exec(u || "")?.[1] || "",
  contrat: t => /\b(alternance|alternant|apprenti)/i.test(t) ? "Alternance" : /\b(stages?|stagiaires?|stagiair\(e\)|interns?|internships?|off[- ]?cycle|summer analysts?|summer associates?|seasonal)(?![\p{L}\d_])|^\s*(20\d\d\s+)?placement\b/iu.test(t) ? "Stage" : /\bcdi\b/i.test(t) ? "CDI" : "",
  fonction: t => /g[ée]rant|portfolio|gestion (de portefeuille|d'actifs|privée)|asset manag|\bpm\b/i.test(t) ? "Gestion / PM" : /risk|risque/i.test(t) ? "Risk" : /middle.?office/i.test(t) ? "Middle office" : /analys|research|recherche/i.test(t) ? "Analyste" : "",
  /* Le robot et les alertes LinkedIn dans une seule liste, sans doublon, sans perdre une offre suivie */
  offres(jobs, linkedin, suivi, contacts) {
    const M = new Map(), T = new Map(), parjob = {}; // T : par société et intitulé, pour reconnaître une annonce LinkedIn
    for (const o of jobs) {
      const x = { id: String(o.id), t: REGLES.titre(o.title) || "Offre sans titre", lo: o.location || "", h: String(o.found_at || ""), s: /pertinente|^\?$/i.test(o.company || "") ? "" : o.company || "", v: REGLES.ville(o.city), c: o.contract || "", f: o.function || "", u: o.url || "", d: String(o.found_at || "").slice(0, 10), b: o.source || "", a: o.posted || "", li: 0 };
      const k = `${REGLES.soc(o.company)}|${REGLES.cle(o.title)}`; M.set(x.id, x); T.set(k, x); T.set(`${k}|${x.v}`, x); const j = REGLES.annonce(o.url); if (j) parjob[j] = x;
    }
    for (const o of linkedin) {
      if (!o.titre) continue; const k = `${REGLES.soc(o.entreprise)}|${REGLES.cle(o.titre)}`, z = parjob[REGLES.annonce(o.lien)] || T.get(`${k}|${REGLES.ville(o.lieu)}`) || T.get(k); if (z) { z.li = 1; if (("li:" + o.id) in suivi && !(z.id in suivi)) z.id = "li:" + o.id; continue; } // suivie depuis LinkedIn, puis trouvée par le robot : ton suivi reste dessus
      const x = { id: "li:" + o.id, t: REGLES.titre(o.titre) || "Offre sans titre", lo: o.lieu || "", h: String(o.date || o.vu_le || ""), s: o.entreprise || "", v: REGLES.ville(o.lieu), c: REGLES.contrat(o.titre), f: REGLES.fonction(o.titre), u: o.lien || "", d: String(o.date || o.vu_le || "").slice(0, 10), b: "LinkedIn", a: "", li: 1 }; M.set(x.id, x); T.set(k, x);
    }
    const G = new Map(), note = x => [x.id in suivi, !!x.c, !!x.f, x.b !== "LinkedIn"], mieux = (a, b) => { const p = note(a), q = note(b); for (let i = 0; i < 4; i++) if (p[i] !== q[i]) return p[i]; return false; };
    for (const o of M.values()) { // la même annonce trouvée deux fois : une seule ligne, la plus complète
      const q = maison(o.s) || REGLES.soc(o.s); let k = q ? `${q}|${REGLES.cle(o.t)}|${o.v}` : o.id, z = G.get(k); if (z && z.c && o.c && z.c !== o.c) z = G.get(k += "|" + o.c); // un stage et un CDI de même intitulé sont deux offres
      if (!z) { G.set(k, o); continue; }
      if (z.id in suivi && o.id in suivi) { G.set(o.id, o); continue; }
      const [a, b] = mieux(o, z) ? [o, z] : [z, o]; Object.assign(a, { c: a.c || b.c, f: a.f || b.f, u: a.u || b.u, li: a.li || b.li, d: a.d < b.d ? a.d : b.d }); G.set(k, a);
    }
    const L = [...G.values()], parId = new Map(L.map(o => [o.id, o]));
    for (const [i, s] of Object.entries(suivi)) { // une offre suivie reste, même retirée du site
      let z = parId.get(i); if (!z) { const o = s.offre; if (!o) continue; z = { id: i, t: REGLES.titre(o.title) || "Offre sans titre", lo: "", h: String(o.found_at || s.maj || ""), s: o.company || "", v: REGLES.ville(o.city), c: o.contract || "", f: o.function || "", u: o.url || "", d: String(o.found_at || s.maj || "").slice(0, 10), b: o.source || "", a: "", li: 0, fini: 1 }; L.push(z); }
      z.st = s.statut;
    }
    const parS = new Map(); for (const c of contacts) { const k = maison(c.entreprise); if (k && c.statut !== "Clos") parS.set(k, [...(parS.get(k) || []), c.id]); }
    for (const o of L) { const r = REGLES.rang(o); o.rg = r; o.r = 3 - r[0]; o.sk = maison(o.s); o.co = (o.sk && parS.get(o.sk)) || []; }
    L.sort((a, b) => { for (let i = 0; i < 4; i++) if (a.rg[i] !== b.rg[i]) return a.rg[i] - b.rg[i]; return b.d.localeCompare(a.d); }); L.forEach(o => { delete o.rg; }); return L;
  },
  /* Importance : gestion ou analyse, en stage (3) ; un autre stage (2) ; gestion ou analyse sous un autre contrat (1) ; le reste (0) */
  annee: () => String(new Date().getFullYear() + (new Date().getMonth() > 7 ? 1 : 0)), // les stages cherchés : ceux de l'année prochaine dès septembre
  rang(o) {
    const coeur = o.f === "Gestion / PM" || o.f === "Analyste", p = o.c === "Stage" ? (coeur ? 3 : 2) : coeur ? 1 : 0, suivante = REGLES.annee();
    return [3 - p, new RegExp(`\\b${suivante}\\b`).test(o.t) ? 0 : 1, { "Gestion / PM": 0, Analyste: 1, Risk: 2, "Middle office": 3 }[o.f] ?? 9, o.v === "Paris" ? 0 : o.v === "Genève" ? 1 : 2];
  },
  /* --- réseau --- */
  messages(t) { // plusieurs messages dans une même action : « Nom · Société : » puis le texte
    return String(t || "").trim().split(/\n\s*\n(?=[^\n]+ · [^\n]+ :\n)/).map(x => { const q = /^([^\n]+?) :\n([\s\S]*)/.exec(x); return q ? [q[1], q[2].trim()] : x ? ["", x] : null; }).filter(Boolean);
  },
  villeSure: v => { v = String(v || ""); return /confirmer|vérifier/.test(v) && !/^[\p{L}\d_]+ \(|\?/u.test(v) ? "" : v.replace(/\s*\(.*?\)|\s*\?.*/g, "").trim(); },
  echanges: c => tab(c.evenements).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).map(e => [String(e.date || "").slice(0, 10), e.type || "", String(e.resume || e.extrait || "").trim().slice(0, 260)]).slice(0, 12),
  plus(c, fil) { // ce que la fiche montre en plus : parcours, écoles, échanges
    const rg = c.registre || "", l = c.langue || "", L = v => Array.isArray(v) ? v : v ? [v] : [];
    const d = { ec: L(c.ecole).slice(0, 3), ce: L(c.certifications).slice(0, 4), pa: L(c.parcours).slice(0, 8), ch: tab(c.chronologie).filter(e => e.fait).map(e => [e.date, e.titre, 1]).slice(0, 14), rg: rg.startsWith("Tu") && !rg.includes("Vous") ? "Tu" : rg === "Vous" ? "Vous" : "", lg: l.startsWith("EN") ? "EN" : l.startsWith("FR") ? "FR" : "", pm: c.premier_msg || "", li: fil || [] };
    return Object.fromEntries(Object.entries(d).filter(([, v]) => v.length));
  },
  nomSimple: s => sansAccents(s).replace(/\b(cfa|caia|frm|phd|mba)\b/g, " ").replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim(),
  releve(s, j) { // « le 22/12 à 08 h 00 » devient une vraie date
    j = /^\d{4}-\d\d-\d\d/.exec(j || "")?.[0] || "";
    if (/T.*(Z|[+-]\d\d:\d\d)$/.test(s || "")) { const d = new Date(s); return `${isoJour(d)}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; }
    const q = /(\d\d)\/(\d\d) à (\d\d) ?h ?(\d\d)/.exec(s || ""); return q && j ? `${j.slice(0, 4)}-${q[2]}-${q[1]}T${q[3]}:${q[4]}` : j;
  },
  /* --- briefs --- */
  brief(b, texte) { // un vrai titre (celui de « The big picture », sinon la première phrase du résumé), la suite, la durée de lecture
    const r = String(b.resume || "").replace(/\s+/g, " ").trim(), tx = texte || "", q = /^(.{12,150}?[.!?])(?:\s|$)/.exec(r); let ti = q?.[1] || "", g = "";
    const p = /P ?I ?C ?T ?U ?R ?E\s*\n+([^\n]{20,110})\n([A-Z][^\n]+)/.exec(tx.slice(0, 2500)), t = p?.[1].trim() || ""; if (t && !/[.!?:,;–—-]$/.test(t) && t.length < .8 * p[2].length && r.startsWith(t)) g = t;
    if (!q && r) { const s = r.slice(0, 118), c0 = [...s.matchAll(/,(?= while | but | as | and )|[;:](?=\s)|\s[–—-](?=\s)/g)].find(x => x.index >= (x[0] === "," ? 34 : 56))?.index || Math.max(0, ...[...s.matchAll(/[,;:](?=\s)|\s[–—-](?=\s)/g)].map(x => x.index).filter(i => i >= 34)); ti = c0 ? r.slice(0, c0) : r.length <= 105 ? r : r.slice(0, 105).replace(/ [^ ]*$/, "") + "…"; }
    return { t: (g || ti || b.titre || "").replace(/\.+$/, ""), r: g ? r.slice(g.length).trim() : q ? r.slice(q[0].length).trim() : r, m: REGLES.minutes(tx) };
  },
  minutes(tx) { const q = /(?<!\d)(\d(?:\s?\d)?)\s*[-–]?\s*M\s*I\s*N\s*R\s*E\s*A\s*D/i.exec(String(tx || "").slice(0, 900)); return q ? +q[1].replace(/\s/g, "") : null; } // « 9 MIN READ », imprimé sur la première page
};

/* ===== 10-calendrier.js ===== */
/* ---------- calendrier : data/calendrier.json ⇄ S.ev et S.faits ---------- */
/* Les champs d'origine d'un événement (titre, date, debut, fin, categorie, icone, rappel, repetition, jusqua, lieu, notes)
   gardent leur sens. Ceux-ci s'ajoutent, seulement quand ils servent :
   - sauf : [dates], les séances retirées d'une répétition ; au : le dernier jour, quand il en dure plusieurs ;
   - fait : [dates] cochées ; bilan : { date: texte }, « Comment ça s'est passé ? » ; notes_dates : { date: note d'une seule séance } ;
   - serie : la répétition dont il a été détaché ; contact : la fiche du réseau à relancer ;
   - agenda : l'empreinte de ce qui a été envoyé à l'agenda du téléphone ("" : jamais envoyé ; absent : on ne sait pas).
   Une règle d'écriture ne touche que ce qui a changé à l'écran : tout le reste de l'événement est conservé. */
const PONT_CAL = {
  corbeille: new Map(), brouillon: null, // ce qui vient d'être supprimé (pour « Annuler »), et la saisie laissée en route : en mémoire seulement
  REP: { "Chaque semaine": 1, "Chaque mois": "m", "Chaque année": "a" },
  mn: h => { const m = /^(\d{1,2}):(\d\d)/.exec(h || ""); return m && +m[1] < 24 ? m[1] * 60 + +m[2] : null; },
  hm: m => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`,
  jour: d => /^\d{4}-\d\d-\d\d$/.test(d || ""),
  vide: x => x == null || x === "" || (typeof x === "object" && !Object.keys(x).length),
  L: () => { const c = D.calendrier; if (!Array.isArray(c.evenements)) c.evenements = []; return c.evenements; },
  id: e => /^[\w.:-]+$/.test(e.id ?? "") ? String(e.id) : "z-" + hache(JSON.stringify([e.id, e.titre, e.date, e.debut])).replace("-", "n"), // un événement écrit à la main peut ne pas avoir d'identifiant
  trouver: id => PONT_CAL.L().find(e => PONT_CAL.id(e) === id),
  heures(e) { // fin absente : une heure ; fin avant le début : le lendemain
    const h1 = PONT_CAL.mn(e.debut), f = PONT_CAL.mn(e.fin); if (h1 == null) return { h1: null, h2: null };
    return { h1, h2: f == null || f === h1 ? Math.min(h1 + 60, 1440) : f > h1 ? f : f + 1440 };
  },
  empreinte: e => hache([e.date, e.debut, e.fin, e.rappel, e.repetition, e.jusqua, e.au, ...tab(e.sauf)].join("|")),
  versEcran(e) { // un événement du Hub, comme l'écran le lit : heures en minutes, répétition courte
    const { h1, h2 } = PONT_CAL.heures(e), rep = PONT_CAL.REP[e.repetition] || 0, x = { id: PONT_CAL.id(e), t: String(e.titre || "").trim() || "Sans titre", d: e.date, h1, h2, c: String(e.categorie || "Autre"), l: String(e.lieu || ""), n: String(e.notes || ""), r: RAPPELS[e.rappel] ?? null, rep, fin: rep && PONT_CAL.jour(e.jusqua) ? e.jusqua : null, sauf: tab(e.sauf) };
    if (!rep && PONT_CAL.jour(e.au) && e.au > e.date) x.au = e.au;
    if (!PONT_CAL.vide(e.notes_dates)) x.nd = { ...e.notes_dates }; if (!PONT_CAL.vide(e.bilan)) x.b = { ...e.bilan }; if (e.serie) x.s = String(e.serie); if (e.contact) x.rc = e.contact;
    x.ag = e.agenda == null ? 3 : e.agenda === "" ? 0 : e.agenda === PONT_CAL.empreinte(e) ? 1 : 2; return x;
  },
  poser(e, de, x) { // écrit dans l'événement « e » ce qui diffère entre l'écran d'avant (« de ») et celui d'après (« x ») ; un autre appareil a pu y écrire entre-temps : ses notes et ses séances retirées restent
    const dif = k => JSON.stringify(de[k] ?? null) !== JSON.stringify(x[k] ?? null), ou = (k, v) => { PONT_CAL.vide(v) ? delete e[k] : e[k] = v; };
    for (const [k, c] of [["t", "titre"], ["d", "date"], ["c", "categorie"], ["l", "lieu"]]) if (dif(k)) e[c] = x[k] ?? ""; if (dif("n")) e.notes = fusion(de.n ?? "", x.n ?? "", e.notes ?? "", "notes");
    if (dif("h1") || dif("h2")) {
      const sans = de.h1 != null && !e.fin; e.debut = x.h1 == null ? "" : PONT_CAL.hm(x.h1);
      if (x.h1 == null) e.fin = ""; else if (!sans || PONT_CAL.heures(e).h2 !== x.h2) e.fin = PONT_CAL.hm(Math.min(x.h2, x.h1 + 1439));
    }
    if (dif("r")) e.rappel = Object.keys(RAPPELS).find(k => RAPPELS[k] === (x.r ?? null)) || "Aucun";
    if (dif("rep")) e.repetition = Object.keys(PONT_CAL.REP).find(k => PONT_CAL.REP[k] === x.rep) || "Aucune";
    if (dif("fin") || dif("rep")) e.jusqua = x.rep && x.fin || "";
    if (dif("sauf")) ou("sauf", fusion(tab(de.sauf), tab(x.sauf), tab(e.sauf))); if (dif("au")) ou("au", x.au); if (dif("nd")) ou("notes_dates", fusion(de.nd ?? {}, x.nd ?? {}, e.notes_dates ?? {}, "notes_dates")); if (dif("b")) ou("bilan", fusion(de.b ?? {}, x.b ?? {}, e.bilan ?? {}, "bilan")); if (dif("s")) ou("serie", x.s); if (dif("rc")) ou("contact", x.rc);
    if (x.ag === 1 && de.ag !== 1) e.agenda = PONT_CAL.empreinte(e);
  },
  neuf(x) { // créé à l'écran ; copié ou détaché d'un autre, il en garde le pictogramme et tout ce que l'écran ne montre pas
    const de = PONT_CAL.trouver(x.de || x.s) || PONT_CAL.corbeille.get(x.de || x.s)?.e, e = de ? JSON.parse(JSON.stringify(de)) : { id: "", titre: "", date: "", debut: "", fin: "", categorie: "", icone: "auto", rappel: "Aucun", repetition: "Aucune", jusqua: "", lieu: "", notes: "" };
    for (const k of ["sauf", "au", "fait", "bilan", "notes_dates", "serie", "contact"]) delete e[k]; e.id = x.id; e.agenda = "";
    PONT_CAL.poser(e, de ? PONT_CAL.versEcran(e) : {}, x); return e;
  },
  /* Les examens de la base de cours s'affichent aussi, en lecture seule (sauf si le calendrier en a déjà un ce jour-là, à la même heure ou sans heure) */
  examens() { const pris = x => PONT_CAL.L().some(e => e.categorie === "Examen" && e.date === x.date && (!e.debut || !x.debut || e.debut === x.debut)); return evenementsLies().filter(e => e.lie === "cours" && PONT_CAL.jour(e.date) && !pris(e)).map(e => ({ ...PONT_CAL.versEcran(e), r: null, ag: 1, lie: "cours" })); },
  /* Vers l'agenda de l'appareil : la feuille de partage sur téléphone, un fichier .ics ailleurs. Rend "partage", "fichier" ou "" (annulé). */
  async envoyer(evs, nom) {
    const f = new File([ics(evs)], nom, { type: "text/calendar" });
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [f] })) try { await navigator.share({ files: [f] }); return "partage"; } catch (e) { if (e.name === "AbortError") return ""; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); return "fichier";
  },
  /* « Ajouter » range aussi une note dans un cours, ou un contact dans le réseau. S.aj : ce qui vient d'être ajouté ainsi ; l'annuler l'enlève. */
  ranger(x, oter) {
    if (x.k === "contact") { const n = D.networking; if (!Array.isArray(n.contacts)) n.contacts = []; n.contacts = n.contacts.filter(c => c.id !== x.id); if (!oter) n.contacts.push({ id: x.id, nom: x.t, statut: "À contacter", canal: "LinkedIn", origine: "app", ...(x.d ? { prochaine_relance: x.d } : {}) }); return "networking"; }
    const c = tab(D.courses?.cours).find(c => c.nom === x.c); if (!c) return ""; c.notes = tab(c.notes).filter(n => n.id !== x.id); if (!oter) { c.notes.push({ id: x.id, titre: x.t, origine: "mes notes", date: isoJour(new Date()), tags: [], contenu: x.n }); c.derniere_maj = isoJour(new Date()); } return "courses";
  },
  async noteFichier(texte, titre) { // sans cours : un fichier texte dans tes documents
    const d = new Date(), chemin = await televerser(new File([texte], `${isoJour(d)} ${PONT_CAL.hm(d.getHours() * 60 + d.getMinutes()).replace(":", "h")} ${titre.slice(0, 40).trim()}.txt`, { type: "text/plain" }), "documents/notes");
    if (ARBRE.items && !ARBRE.items.some(x => x.path === chemin)) ARBRE.items.push({ path: chemin }); setTimeout(() => { NEUF.enAttente = true; }, 3000); // le message a eu le temps d'être lu
  }
};
PONT.PREFS.push("masq"); // les catégories masquées : un choix d'affichage, propre à cet appareil
PONT.CODES.masq = { // leur nom peut être personnel : seule son empreinte est gardée en clair
  ecrire: L => tab(L).map(n => /^h:/.test(n) ? n : "h:" + hache(n)),
  lire: L => { const N = new Map([...categories().map(c => c.nom), ...PONT_CAL.L().map(e => String(e.categorie || "Autre"))].map(n => ["h:" + hache(String(n)), n])); return tab(L).map(h => N.get(h) || h); }
};
PONT.ajouter({
  donnees() {
    const E = PONT_CAL.L(), K = categories(), noms = [...new Set([...K.map(c => c.nom), ...E.map(e => e.categorie)].filter(Boolean).map(String))];
    return { ev: E.filter(e => PONT_CAL.jour(e.date)).map(PONT_CAL.versEcran), cats: noms, catCoul: Object.fromEntries(K.filter(c => /^#[0-9a-f]{6}$/i.test(c.couleur || "")).map(c => [c.nom, c.couleur])) };
  },
  etat: () => ({ ev: [...PONT_CAL.L().filter(e => PONT_CAL.jour(e.date)).map(PONT_CAL.versEcran), ...PONT_CAL.examens()], faits: PONT_CAL.L().flatMap(e => tab(e.fait).map(d => `${PONT_CAL.id(e)}|${d}`)), aj: [] }),
  ecrire: {
    ev(avant, apres) {
      const L = PONT_CAL.L(), A = new Map(avant.map(e => [e.id, e])), B = new Map(apres.map(e => [e.id, e]));
      for (const id of A.keys()) if (!B.has(id)) { const i = L.findIndex(e => PONT_CAL.id(e) === id); if (i >= 0) PONT_CAL.corbeille.set(id, { e: L.splice(i, 1)[0], i }); }
      for (const [id, x] of B) {
        const av = A.get(id); if (x.lie || (av && JSON.stringify(av) === JSON.stringify(x))) continue;
        const e = PONT_CAL.trouver(id); if (e) { e.id = id; PONT_CAL.poser(e, av || PONT_CAL.versEcran(PONT_CAL.corbeille.get(id)?.e || e), x); continue; } // supprimé ici mais changé ailleurs, il est déjà revenu : « Annuler » n'y touche pas
        const c = PONT_CAL.corbeille.get(id); if (c) { PONT_CAL.corbeille.delete(id); PONT_CAL.poser(c.e, PONT_CAL.versEcran(c.e), x); L.splice(Math.min(c.i, L.length), 0, c.e); } // « Annuler » : il revient tel qu'il était
        else L.push(PONT_CAL.neuf(x));
      }
      sauver("calendrier");
    },
    faits(avant, apres) { // les coches : « identifiant|date »
      let n = 0; const A = new Set(avant), B = new Set(apres);
      for (const k of new Set([...avant, ...apres])) if (A.has(k) !== B.has(k)) {
        const i = k.lastIndexOf("|"), d = k.slice(i + 1), e = PONT_CAL.trouver(k.slice(0, i)); if (!e) continue;
        const F = tab(e.fait).filter(x => x !== d); if (B.has(k)) F.push(d); F.length ? e.fait = F.sort() : delete e.fait; n++;
      }
      if (n) sauver("calendrier");
    },
    aj(avant, apres) {
      const J = new Set([...avant.filter(x => !apres.some(y => y.id === x.id)).map(x => PONT_CAL.ranger(x, 1)), ...apres.filter(x => !avant.some(y => y.id === x.id)).map(x => PONT_CAL.ranger(x))]);
      J.forEach(j => j && sauver(j)); setTimeout(() => { NEUF.enAttente = true; }, 7000); // les autres écrans le montrent dès que « Annuler » n'est plus proposé
    }
  }
});

/* ===== 20-marche.js ===== */
/* ---------- marché : data/market.json et data/heatmap.json (publics) → valeurs, courbes de taux, cartes ---------- */
/* Une valeur, comme l'écran la lit : k code, n nom, p cours, d décimales, u unité, g et g2 groupes, sg sous-groupe, dt jour du cours,
   v variation en % par période, pb la même en points de base (taux seulement), null quand l'historique ne remonte pas assez loin,
   x « combien de fois son mouvement habituel », de le vrai point de départ quand une clôture manque, sk nom court de la société,
   h l'historique : d0 premier jour, j écarts en jours, c clôtures, r rang du point de départ de chaque période. */
const PONT_MARCHE = {
  GROUPES: { "Indices actions": "Indices", "Taux et obligations": "Taux", Devises: "Devises", "Matières premières": "Matières", Secteurs: "Secteurs", "Styles et facteurs": "Styles", ETF: "ETF", "Volatilité et crypto": "Crypto et VIX" },
  ACTIONS: { "CAC 40": "CAC 40", "Grandes valeurs US": "Actions US", "Euro Stoxx 50": "Euro Stoxx" },
  FAVORIS: ["^FCHI", "^GSPC", "FR10Y-FR", "EURUSD=X", "BZ=F", "GC=F"], // tant qu'on n'a rien choisi
  arr: (x, n) => Math.round(x * 10 ** n) / 10 ** n,
  // Les dates sont comptées en jours : avec des objets Date, relire un an de clôtures pour 300 valeurs prend cent fois plus de temps
  jour: iso => { const [a, m, j] = String(iso).split("-"); return Date.UTC(a, m - 1, j) / 864e5; },
  iso: n => new Date(n * 864e5).toISOString().slice(0, 10),
  moisAvant(n, mois) { // le même jour, un ou douze mois plus tôt ; le 31 devient le dernier jour d'un mois plus court
    const d = new Date(n * 864e5), a = d.getUTCFullYear(), m = d.getUTCMonth() - mois, fin = new Date(Date.UTC(a, m + 1, 0)).getUTCDate();
    return Date.UTC(a, m, Math.min(d.getUTCDate(), fin)) / 864e5;
  },
  /* Les valeurs sont gardées tant que le fichier n'a pas changé : l'interface est refaite souvent, le marché une fois par heure */
  garde: { cle: "", V: [] },
  valeurs() {
    const m = D.market, G = PONT_MARCHE.garde, cle = m?.derniere_maj ? [m.derniere_maj, tab(m.tickers).length, D.heatmap?.derniere_maj].join("|") : "";
    if (!cle || cle !== G.cle) { G.V = PONT_MARCHE.calculer(m); G.cle = cle; }
    return G.V;
  },
  calculer(m) {
    const { arr, jour, iso, moisAvant } = PONT_MARCHE, T = tab(m?.tickers), st = T.find(t => t.symbole === "^STOXX")?.h, V = [], vus = new Set();
    const VEILLE = st?.j?.length > 1 ? jour(st.d0) + st.j.at(-2) : 0, DERJ = st?.j?.length ? jour(st.d0) + st.j.at(-1) : Infinity; // la dernière séance et celle d'avant
    const ZE = new Set(tab(D.heatmap?.indices).filter(i => i.id === "zone-euro").flatMap(i => tab(i.valeurs).map(x => x.symbole)));
    const BORNES = new Map(), bornes = der => { if (!BORNES.has(der)) BORNES.set(der, { "1 semaine": der - 7, "1 mois": moisAvant(der, 1), "1 an": moisAvant(der, 12) }); return BORNES.get(der); };
    for (const t of T) {
      if (t.cours == null || isNaN(t.cours) || !t.symbole || vus.has(t.symbole)) continue; vus.add(t.symbole); // « indisponible » : aucun cours à montrer
      const h = t.h || {}, p = +t.cours, taux = t.devise === "%"; let j = tab(h.j), c = tab(h.c), d0 = h.d0; if (!d0 || j.length !== c.length || [...j, ...c].some(x => !Number.isFinite(x))) { d0 = t.date_cours || String(m.derniere_maj || isoJour(new Date())).slice(0, 10); j = []; c = []; }
      const n0 = jour(d0), dt = t.date_cours || iso(n0 + (j.at(-1) ?? 0)), fin = jour(dt) - n0, veille = j.at(-1) >= fin ? c.at(-2) : c.at(-1);
      if (j.at(-1) >= fin) c = [...c.slice(0, -1), p]; else { j = [...j, fin]; c = [...c, p]; } // la courbe finit sur le cours affiché
      const der = n0 + j.at(-1), B = bornes(der), r = {}, R = { "1 jour": t.cloture_precedente ?? veille }, v = {};
      for (const k in B) { // la dernière clôture à cette date ; un historique trop court d'une semaine au plus est toléré, au-delà la variation n'est pas dite
        const b = B[k] - n0; let i = j.length - 1; while (i >= 0 && j[i] > b) i--; if (i < 0 && j[0] - b <= 7) i = 0;
        r[k] = i >= 0 && i < j.length - 1 ? i : null; R[k] = r[k] == null ? null : c[r[k]];
      }
      let n = String(t.nom || t.symbole).replace(" · taux", ", taux"); if (t.groupe === "Secteurs") n = n.replace(/\s*\((?:X[A-Z]+|[A-Z0-9]{3,4})\)$/, "");
      const x = { k: t.symbole, n, p, v, d: p >= 1000 && !taux ? 0 : p >= 10 || taux ? 2 : t.groupe === "Devises" ? 4 : 3, u: taux ? " %" : "", g: (t.groupe === "Actions" ? PONT_MARCHE.ACTIONS[t.sous_groupe] : PONT_MARCHE.GROUPES[t.groupe]) || t.groupe || "", sg: t.sous_groupe || "", dt, h: { d0, j, r, c } };
      if (t.groupe === "Actions") x.sk = maison(t.nom || ""); if (ZE.has(t.symbole) && x.g !== "Euro Stoxx") x.g2 = "Euro Stoxx";
      if (taux) { x.pb = {}; for (const k in R) { x.pb[k] = R[k] == null ? null : arr((p - R[k]) * 100, 6); v[k] = R[k] == null ? null : x.pb[k] / 100; } } // un taux se compare en points, jamais en pourcentage de lui-même
      else { for (const k in R) v[k] = R[k] ? arr((p / R[k] - 1) * 100, 6) : null; if (Number.isFinite(t.variation_pct)) v["1 jour"] = t.variation_pct; } // celle du robot, calculée avant d'arrondir les cours
      const saute = VEILLE && j.length > 1 && der >= DERJ && n0 + j.at(-2) < VEILLE && !(t.cloture_precedente && Math.abs(t.cloture_precedente / c.at(-2) - 1) > 1e-6);
      if (saute) x.de = iso(n0 + j.at(-2)); // une clôture manque : « 1 jour » part en fait de cette date
      else if (!taux && c.length >= 30 && v["1 jour"] != null) { const med = c.slice(1).reduce((s, b, i) => s + (c[i] ? Math.abs(b / c[i] - 1) * 100 : 0), 0) / (c.length - 1); if (med) x.x = arr(Math.abs(v["1 jour"]) / med, 2); }
      V.push(x);
    }
    return V;
  },
  /* data/marche-perso.json : { favoris: [codes], pages: […] (vue d'avant), blocs: [{ t: "val", k: code } | { t: sorte }] (blocs de l'Accueil),
     sans_favoris: vrai si on a tout retiré exprès } */
  perso: () => D["marche-perso"] ??= { version: 1, favoris: [], pages: [] }
};
PONT.ajouter({
  donnees() {
    const fi = D.market?.fixed_income, K = fi?.courbes || {}, points = L => tab(L).filter(q => q.a > 0 && Number.isFinite(q.a) && Number.isFinite(q.v)).map(q => [q.a, q.v]);
    return { val: PONT_MARCHE.valeurs(),
      courbes: tab(fi?.pays).filter(p => points(K[p.code]?.points).length > 1).map(p => ({ k: p.code, n: p.nom, d: K[p.code].date, dm: K[p.code].date_mois, a: points(K[p.code].points), b: points(K[p.code].points_mois) })),
      cartes: tab(D.heatmap?.indices).map(i => ({ k: i.id, n: i.nom, q: /indicatif/.test(i.note || "") ? "poids indicatifs" : /rincipales/.test(i.note || "") ? "principales valeurs" : "", v: tab(i.valeurs).filter(x => Number.isFinite(x.poids) && x.poids > 0 && Number.isFinite(x.variation_pct)).map(x => [x.symbole, x.nom || x.symbole, x.poids, x.variation_pct, x.secteur || ""]) })).filter(c => c.v.length) };
  },
  etat() { const P = D["marche-perso"], F = tab(P?.favoris); return { fav: F.length || P?.sans_favoris ? [...F] : [...PONT_MARCHE.FAVORIS], wm: Array.isArray(P?.blocs) ? JSON.parse(JSON.stringify(P.blocs)) : null }; },
  ecrire: {
    // Seul ce qui a changé ici est reporté : une étoile posée entre-temps dans la vue d'avant reste
    fav(avant, apres) {
      const P = PONT_MARCHE.perso(), F = tab(P.favoris), base = F.length || P.sans_favoris ? F : avant;
      P.favoris = pareil(base, avant) ? apres : [...base.filter(k => apres.includes(k) || !avant.includes(k)), ...apres.filter(k => !avant.includes(k) && !base.includes(k))];
      if (P.favoris.length) delete P.sans_favoris; else P.sans_favoris = true; sauverMP();
    },
    wm(avant, apres) { const P = PONT_MARCHE.perso(); const B = fusion(avant ?? undefined, apres ?? undefined, P.blocs); if (B) P.blocs = B; else delete P.blocs; sauverMP(); }
  }
});

/* ===== 30-reseau.js ===== */
/* ---------- réseau : data/networking.json (le carnet, tenu chaque matin par la routine Claude), data/linkedin.json
   (lecture seule) et data/annuaire.json (tes ajouts) ⇄ l'écran ---------- */
/* Ce que l'écran peut changer, dans S :
   act { action: 1 } cochée ; resDate { action: jour } reportée ; resNote { action: texte } ;
   stc { contact: statut } ; rl { contact: jour de relance, "" pour aucune } ; resChamps { contact: { champ: valeur } } ;
   resNouv { contact: fiche } ajouté ici ; resSup { contact: 1 } supprimé ; resAnn { contact: tes ajouts } ; resPrep { contact: notes d'appel }.
   Un contact suivi a son id du carnet ; une relation LinkedIn pas encore suivie a « li: » et sa clé dans linkedin.json. */
const PONT_RES = {
  CHAMPS: ["nom", ...["statut", "prochaine_relance", "derniere_interaction", "notes", "canal", "poste", "entreprise", "ville"]], // ce que Claude reporte dans son suivi
  base: {}, notes: new Map(), diff: {}, actes: new Map(), otes: {}, pers: [], alias: new Map(), change: null,
  liste: v => (Array.isArray(v) ? v : v ? [v] : []).map(q => typeof q === "string" ? q : [q?.poste || q?.titre || q?.nom, q?.entreprise, q?.periode].filter(Boolean).join(", ")).filter(Boolean),
  jour: d => { const j = String(d || "").slice(0, 10); return /^\d{4}-\d\d-\d\d$/.test(j) ? j : ""; },
  lienLi: (...L) => L.map(u => urlSure(u)).find(u => /^https:\/\/([a-z]+\.)?linkedin\.com\//.test(u)) || "",
  nomCle: n => REGLES.nomSimple(String(n || "").split(",")[0]), // « Jeanne Roy CFA » et « Jeanne Roy, CFA » sont la même personne
  idRelance: id => "relance-" + id, // le rappel posé dans le calendrier porte l'id du contact : ils restent liés après un rechargement
  /* Une seule fiche par personne : le contact du carnet, sa fiche LinkedIn (id, adresse, puis nom), et les doublons de LinkedIn.
     alias : les autres clés sous lesquelles tes ajouts sur cette personne ont pu être rangés (avant qu'elle soit suivie) */
  personnes() {
    const F = Object.entries(D.linkedin?.contacts || {}).filter(([, f]) => f && typeof f === "object" && f.nom), vus = new Set(), adr = u => (String(u || "").match(/\/in\/([^/?#]+)/) || [])[1]?.toLowerCase() || "";
    const parAdr = new Map(F.map(([k, f]) => [adr(f.linkedin || k), f]).filter(x => x[0])), L = [], ids = new Map(), noms = new Map();
    const range = p => { const k = PONT_RES.nomCle(p.c?.nom || p.f.nom); if (k) noms.set(k, [...(noms.get(k) || []), p]); return p; };
    for (const c of contacts()) { if (!c?.id || !c.nom || ids.has(c.id)) continue; const f = ficheLinkedin(c) || parAdr.get(adr(c.linkedin)) || null; if (f) vus.add(f); const p = range({ cle: c.id, c, f, plus: [] }); ids.set(c.id, p); L.push(p); }
    const maisonP = p => maison(p.c?.entreprise || p.f?.profil?.entreprise);
    for (const [k, f] of F) {
      if (vus.has(f)) continue; const m = maison(f.profil?.entreprise), p = ids.get(f.networking_id) || (noms.get(PONT_RES.nomCle(f.nom)) || []).find(q => m && maisonP(q) === m);
      if (p) { if (p.f) p.plus.push(f); else p.f = f; } else L.push(range({ cle: "li:" + k, c: null, f, plus: [] }));
    }
    const A = D.annuaire || {}, cles = new Set(L.map(p => p.cle)), liDe = new Map(F.map(([k, f]) => [f, "li:" + k])); PONT_RES.alias = new Map(); PONT_RES.pers = L;
    const autre = (p, k) => { if (k && k !== p.cle && !cles.has(k)) PONT_RES.alias.set(p.cle, [...new Set([...(PONT_RES.alias.get(p.cle) || []), k])]); };
    for (const p of L) [p.f, ...p.plus].forEach(f => f && autre(p, liDe.get(f)));
    const pris = new Set([...PONT_RES.alias.values()].flat()); for (const [k, f] of Object.entries(A.fiches || {})) { const q = !cles.has(k) && !pris.has(k) && noms.get(PONT_RES.nomCle(f?.nom)); if (q?.length === 1) autre(q[0], k); }
    return L;
  },
  /* tes ajouts sur une personne, réunis s'ils sont rangés sous plusieurs clés */
  ajouts(cle) {
    const A = D.annuaire || {}, K = [cle, ...(PONT_RES.alias.get(cle) || [])], F = K.map(k => A.fiches?.[k]).filter(Boolean), O = K.map(k => A.coordonnees?.[k]).filter(Boolean), un = k => [...new Set(F.flatMap(f => PONT_RES.liste(f[k])))], mot = (L, k) => L.map(x => x[k]).find(Boolean) || "";
    return F.length || O.length ? { parcours: un("parcours"), ecole: un("ecole"), certifications: un("certifications"), notes: [...new Set(F.map(f => f.notes).filter(Boolean))].join("\n"), telephone: mot(O, "telephone"), email: mot(O, "email") } : null;
  },
  /* Les échanges : la chronologie du carnet, puis LinkedIn. [jour, type, texte, lien] */
  autour(p) {
    const c = p.c || {}, T = [p.f, ...p.plus].filter(Boolean), pr = p.f?.profil || {}, li = [], vu = new Set(), pose = (d, y, t, l) => { d = PONT_RES.jour(d); const k = d + y + (l || t); if (d && !vu.has(k)) { vu.add(k); li.push([d, y, t || "", lienOkLi(l)]); } }, lienOkLi = l => PONT_RES.lienLi(l);
    for (const f of T) { tab(f.evenements).forEach(e => pose(e.date, e.type, e.resume || e.extrait, e.lien)); const m = f.dernier_message; if (m && !tab(f.evenements).some(e => e.lien && e.lien === m.lien && PONT_RES.jour(e.date) === PONT_RES.jour(m.date))) pose(m.date, "message", m.resume || m.extrait, m.lien); }
    const dm = li.filter(e => e[1] === "message").sort((a, b) => a[0] < b[0] ? 1 : -1)[0], pa = PONT_RES.liste(c.parcours), av = pr.precedent;
    if (av?.entreprise && !pa.some(q => sansAccents(q).includes(sansAccents(av.entreprise)))) pa.unshift([av.poste, av.entreprise].filter(Boolean).join(", "));
    return { rg: /^t/i.test(c.registre || "") ? "Tu" : /^v/i.test(c.registre || "") ? "Vous" : "", lg: /^(en|angl)/i.test(c.langue || "") ? "EN" : /^fr/i.test(c.langue || "") ? "FR" : "", ec: PONT_RES.liste(c.ecole), ce: PONT_RES.liste(c.certifications), pa,
      ch: tab(c.chronologie).filter(e => e && e.fait !== false).map(e => [PONT_RES.jour(e.date), String(e.titre || ""), e.note || "", e.categorie || ""]).filter(e => e[0]), li, dm: dm || null, pm: PONT_RES.jour(c.premier_msg), ca: c.canal || "", vu: PONT_RES.jour(pr.vu_le), or: c.origine || "", tel: c.telephone || c.tel || "", mail: c.email || c.mail || "" };
  },
  /* Ce que tu as changé depuis le dernier passage de Claude : { contact: { champ: valeur d'avant } } */
  depuisClaude() {
    const n = D.networking || {}, t0 = Date.parse(n.jour?.genere_at || n.maj || "") || 0, M = {};
    for (const j of tab(n.journal)) if (j?.id && !(Date.parse(j.t) < t0)) { M[j.id] ??= {}; for (const [k, v] of Object.entries(j.avant || {})) if (!(k in M[j.id])) M[j.id][k] = v; }
    return M;
  },
  aReprendre: () => tab(D.networking?.jour?.actions).filter(a => a.fait_app && !a.fait_page).length + tab(D.networking?.journal).length,
  relancesCal: () => new Map(tab(D.calendrier?.evenements).filter(e => String(e.id).startsWith("relance-")).map(e => [String(e.id).slice(8), e.date])),
  /* Un champ d'un contact change. Tout ce qui change dans le même geste fait une seule ligne de journal et un seul envoi. */
  poser(id, champ, v, v0) {
    const c = contacts().find(x => x.id === id); if (!c) return; const B = PONT_RES.base[id] ??= {}; if (!(champ in B)) B[champ] = c[champ];
    let x = v === undefined ? B[champ] : v;
    if (champ === "notes") { const vue = PONT_RES.notes.get(id) ?? ""; x = PONT_RES.lignes(v0 ?? vue, v ?? vue, c.notes); if (x === (B.notes ?? "")) x = B.notes; } // la routine a pu écrire depuis que la fiche est à l'écran : sa note reste
    if ((c[champ] ?? "") === (x ?? "")) return;
    const q = PONT_RES.diff[id] ??= { avant: {}, apres: {} }; if (!(champ in q.avant)) q.avant[champ] = c[champ] ?? ""; q.apres[champ] = x ?? "";
    if (x === undefined) delete c[champ]; else c[champ] = x; PONT_RES.envoyer("networking");
  },
  aEnvoyer: new Set(),
  envoyer(jeu) { if (!PONT_RES.aEnvoyer.size) queueMicrotask(PONT_RES.clore); PONT_RES.aEnvoyer.add(jeu); },
  clore() {
    const Q = PONT_RES.diff, J = [...PONT_RES.aEnvoyer]; PONT_RES.diff = {}; PONT_RES.aEnvoyer.clear();
    for (const [id, { avant, apres }] of Object.entries(Q)) {
      const c = contacts().find(x => x.id === id), K = PONT_RES.CHAMPS.filter(k => k in apres), L = tab(D.networking.journal), d = L.at(-1); if (!c || !K.length) continue;
      if (d?.id === id && d.avant && Object.keys(d.apres || {}).length === K.length && K.every(k => (d.apres[k] ?? "") === (avant[k] ?? "") && (d.avant[k] ?? "") === (apres[k] ?? ""))) { L.pop(); continue; } // défait aussitôt : Claude n'a rien à reporter
      const garde = o => Object.fromEntries(K.map(k => [k, o[k]])); journaliser(c, garde(avant), garde(apres), apres.statut === "Relance faite" ? `relance faite le ${isoJour(new Date())}` : "modifié dans l'app");
    }
    J.forEach(sauver);
  },
  // la même action, même si la liste a changé entre-temps ; celle d'hier, encore à l'écran, est maintenant dans l'historique
  liste1: a => [D.networking?.jour, ...tab(D.networking?.historique)].find(j => tab(j?.actions).includes(a)),
  acte: k => { const q = PONT_RES.actes.get(String(k)), n = D.networking, de = j => tab(j?.actions).find(a => a.rang === q.rang && (a.titre || "") === q.titre); return q && (de(n?.jour) || de(tab(n?.historique).find(j => q.jour && j?.date === q.jour))); },
  /* Deux textes partis du même : les lignes ajoutées ou ôtées ici sont reportées sur l'autre. Une note ne remplace jamais celle d'un autre. */
  lignes(depart, ici, labas) {
    [depart, ici, labas] = [depart, ici, labas].map(t => String(t ?? "")); if (labas === depart) return ici; if (ici === depart || ici === labas) return labas;
    const [A, I, B] = [depart, ici, labas].map(t => t ? t.split("\n") : []), moins = (X, Y) => { const R = [...Y]; return X.filter(x => { const i = R.indexOf(x); if (i < 0) return true; R.splice(i, 1); return false; }); };
    return [...moins(B, moins(A, I)), ...moins(moins(I, A), moins(B, A))].join("\n");
  },
  /* La routine a écrit le carnet pendant que tu le modifiais (ou un autre appareil). La règle générale compare champ par champ, sauf ici :
     la liste du jour est celle de la routine, avec tes coches, tes notes et tes reports remis dessus ; les notes d'un contact s'ajoutent ;
     un contact sans identifiant, ou qui a celui d'un autre, ne se dédouble pas. */
  reunir(depart, ici, labas) {
    const A = { ...depart }, I = { ...ici }, B = { ...labas }, T = [A, I, B], copie = x => JSON.parse(JSON.stringify(x));
    for (const o of T) if (Array.isArray(o.contacts)) { const n = {}; for (const c of o.contacts) n[c?.id] = (n[c?.id] || 0) + 1; o.contacts = o.contacts.map(c => c?.id && n[c.id] === 1 ? c : { id: "\0" + JSON.stringify(c) }); }
    const [cA, cI, cB] = T.map(o => new Map(tab(o.contacts).map(c => [c.id, c]))), N = PONT_RES.notesReunies(cA, cI, cB, "notes");
    if (N.size) {
      for (const o of [I, B]) o.contacts = o.contacts.map(c => N.has(c.id) ? { ...c, notes: N.get(c.id) } : c);
      I.journal = [...tab(I.journal)]; for (const [id, t] of N) { const i = I.journal.findLastIndex(j => j?.id === id && j.apres?.notes === cI.get(id).notes), j = I.journal[i]; if (j) I.journal[i] = { ...j, avant: { ...j.avant, notes: cB.get(id).notes || "" }, apres: { ...j.apres, notes: t } }; } // Claude relit le journal : il y trouve la note entière
    }
    for (const [id, b] of Object.entries(PONT_RES.base)) for (const k in b) if (cA.has(id) && cB.has(id) && !pareil(cA.get(id)[k], cB.get(id)[k])) b[k] = cB.get(id)[k]; // « Annuler » rendra ce que la routine vient d'écrire
    if (estObjet(A.jour) && estObjet(I.jour) && estObjet(B.jour) && !pareil(A.jour, I.jour) && !pareil(A.jour, B.jour)) {
      const J = copie(B.jour), H = copie(tab(B.historique)), hier = H.find(h => h?.date && h.date === I.jour.date), meme = (L, a) => { const M = tab(L).filter(x => (x?.titre || "") === (a.titre || "") && (x?.qui || "") === (a.qui || "")); return M.find(x => x.rang === a.rang) || (M.length === 1 ? M[0] : null); };
      for (const a of tab(I.jour.actions)) {
        const a0 = a && meme(A.jour.actions, a), K = a0 ? ["fait_app", "note", "echeance", "echeance_iso", "reportee"].filter(k => !pareil(a[k], a0[k])) : [], b = K.length && (meme(J.actions, a) || meme(hier?.actions, a)); if (!b) continue;
        for (const k of K) { const x = k === "note" ? fusion(a0.note, a.note, b.note, "note") : a[k]; if (x === undefined) delete b[k]; else b[k] = x; } if (K.includes("fait_app")) b.fait = !!(b.fait_page || b.fait_app);
      }
      for (const j of [J, hier]) if (j && "faits" in j) j.faits = tab(j.actions).filter(x => x?.fait).length;
      I.jour = B.jour = J; if (Array.isArray(B.historique)) I.historique = B.historique = H;
    }
    const r = fusion(A, I, B); if (Array.isArray(r.contacts)) r.contacts = r.contacts.map(c => c.id[0] === "\0" ? JSON.parse(c.id.slice(1)) : c); return r;
  },
  /* les textes changés des deux côtés, réunis : { clé: texte } */
  notesReunies(A, I, B, k) { const R = new Map(), t = x => String(x?.[k] ?? ""); for (const [id, x] of I) { const a = t(A.get(id)), i = t(x), b = t(B.get(id)); if (B.has(id) && i !== a && b !== a && i !== b) R.set(id, PONT_RES.lignes(a, i, b)); } return R; },
  union: (a, b) => new Set([...Object.keys(a || {}), ...Object.keys(b || {})]),
  /* chaque élément qui a changé entre deux états d'une même clé de S */
  chaque: (a, b, f) => { for (const k of PONT_RES.union(a, b)) if (JSON.stringify(a?.[k]) !== JSON.stringify(b?.[k])) f(k, b?.[k], a?.[k]); },
  nomDe: cle => contacts().find(c => c.id === cle)?.nom || D.linkedin?.contacts?.[cle.slice(3)]?.nom || ""
};
/* Un rappel « Relancer … » du calendrier sait de quel contact il parle (rc) */
if (typeof PONT_CAL === "object" && PONT_CAL.versEcran) { const v = PONT_CAL.versEcran; PONT_CAL.versEcran = e => { const x = v(e); if (String(e.id).startsWith("relance-")) x.rc = String(e.id).slice(8); return x; }; }
PONT.fusions.networking = (...V) => PONT_RES.reunir(...V);
PONT.fusions.annuaire = (...V) => { // deux appareils ont écrit sur la même personne : leurs notes s'ajoutent
  V = V.map(o => ({ ...o })); for (const [z, k] of [["fiches", "notes"], ["appels", "texte"]]) {
    const N = PONT_RES.notesReunies(...V.map(o => new Map(Object.entries(o[z] || {}))), k); if (N.size) for (const o of V.slice(1)) { o[z] = { ...o[z] }; for (const [id, t] of N) o[z][id] = { ...o[z][id], [k]: t }; }
  }
  return fusion(...V);
};
PONT.ajouter({
  donnees() {
    const n = D.networking || {}, J = n.jour || {}, auj = isoJour(new Date()), M = PONT_RES.depuisClaude(), C = [], R = [], ids = new Map(), cleF = new Map(Object.entries(D.linkedin?.contacts || {}).map(([k, f]) => [f, k])); PONT_RES.base = {}; PONT_RES.notes = new Map(); PONT_RES.actes = new Map(); PONT_RES.otes = {};
    for (const p of PONT_RES.personnes()) {
      const c = p.c || {}, pr = p.f?.profil || {}, m = M[p.cle] || {}, x = PONT_RES.autour(p), de = p.c ? PONT_RES.lienLi(c.linkedin, p.f?.linkedin) : PONT_RES.lienLi(p.f.linkedin); [p.f, ...p.plus].forEach(f => { if (f) { ids.set(cleF.get(f), p.cle); if (f.linkedin) ids.set(f.linkedin, p.cle); } });
      if (p.c) { PONT_RES.notes.set(p.cle, c.notes || ""); for (const k of ["statut", "prochaine_relance"]) if (k in m) (PONT_RES.base[p.cle] ??= {})[k] = m[k]; } // les deux champs que l'écran montre comme avant ton geste ; « Annuler » rend aux autres leur valeur du moment
      (p.c ? C : R).push([p.cle, c.nom || p.f.nom, c.entreprise || pr.entreprise || "", c.poste || pr.poste || "", REGLES.villeSure(c.ville) || pr.ville || "", p.c ? m.statut || c.statut || "À contacter" : "LinkedIn", PONT_RES.jour(c.derniere_interaction), PONT_RES.jour("prochaine_relance" in m ? m.prochaine_relance : c.prochaine_relance), c.prochaine_action || "", c.notes || "", de, "", "", maison(c.entreprise || pr.entreprise), x]);
    }
    for (const [id] of PONT_RES.relancesCal()) PONT_RES.base[id] = { prochaine_relance: "", ...PONT_RES.base[id] };
    const actions = tab(J.actions).map((a, i) => {
      const q = String(a.qui || "").split(";").map(z => z.trim()).filter(Boolean), titre = a.titre || "", k = PONT_RES.actes.has(String(a.rang ?? i)) ? `${a.rang}-${i}` : String(a.rang ?? i); PONT_RES.actes.set(k, { rang: a.rang, titre, jour: J.date });
      return { k, c: a.categorie || "", t: titre || a.categorie || q[0] || "Action", x: a.texte || "", q, e: a.echeance || "", ei: PONT_RES.jour(a.echeance_iso) || PONT_RES.jour(J.date) || auj, l: a.langue || "", ca: a.canal || "", m: blocsMessages(a.message).map(b => [b.tete || (q.length === 1 ? q[0] : ""), b.corps]), fp: a.fait_page ? 1 : 0, n: a.note || "" };
    });
    return { jourR: PONT_RES.jour(J.date), reseauL: { claude: urlSure(J.lien_claude || n.liens?.projet_claude), page: urlSure(n.liens?.page_checklist) }, compteurs: n.compteurs || {}, statuts: statuts(), modeles: tab(n.modeles).filter(m => m?.texte).map(m => ({ t: m.titre || "Message", x: m.texte })), actions, contacts: C, linkedin: R,
      nouv: tab(D.linkedin?.nouveautes).filter(x => x?.nom).map(x => ({ d: String(x.date || x.ajoute_le || ""), y: x.type, n: x.nom, i: ids.get(x.contact) || x.networking_id || "", r: x.resume || "", l: urlSure(x.lien) })).filter(x => PONT_RES.jour(x.d)).sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : 0) };
  },
  etat() {
    const M = PONT_RES.depuisClaude(), A = D.annuaire || {}, RC = PONT_RES.relancesCal(), act = {}, resNote = {}, stc = {}, rl = {}, resAnn = {}, resPrep = {}, n = {};
    tab(D.networking?.jour?.actions).forEach((a, i) => { const r = String(a.rang ?? i), k = n[r] ? `${a.rang}-${i}` : r; n[r] = 1; if (a.fait) act[k] = 1; if (a.note) resNote[k] = a.note; });
    for (const c of contacts()) { const m = M[c.id]; if (m && "statut" in m && c.statut !== m.statut) stc[c.id] = c.statut; if (m && "prochaine_relance" in m || (RC.has(c.id) && RC.get(c.id) === c.prochaine_relance)) rl[c.id] = PONT_RES.jour(c.prochaine_relance); }
    for (const p of PONT_RES.pers) { const x = PONT_RES.ajouts(p.cle), t = [p.cle, ...(PONT_RES.alias.get(p.cle) || [])].map(k => A.appels?.[k]?.texte).filter(Boolean).join("\n"); if (x) resAnn[p.cle] = x; if (t) resPrep[p.cle] = t; }
    return { act, resDate: {}, resNote, stc, rl, resChamps: {}, resNouv: {}, resSup: {}, resAnn, resPrep };
  },
  ecrire: {
    // les contacts ajoutés d'abord : un statut ou une relance posés dans le même geste trouvent leur fiche
    resNouv: (av, ap) => { PONT_RES.chaque(av, ap, (id, f) => {
      const L = D.networking.contacts = contacts();
      if (f && !L.some(c => c.id === id)) { const { de, ...c } = f; L.push({ id, ...c, origine: "app" }); } else if (!f) D.networking.contacts = L.filter(c => c.id !== id);
      PONT_RES.envoyer("networking"); }); PONT_RES.change?.(); },
    resSup: (av, ap) => { PONT_RES.chaque(av, ap, (id, oui) => {
      const L = contacts(), J = D.networking.journal ??= [];
      if (oui) { const i = L.findIndex(c => c.id === id), c = L[i]; if (!c) return; let j = null; if (c.origine && c.origine !== "app") J.push(j = { t: new Date().toISOString(), id, nom: c.nom, avant: { statut: c.statut }, apres: { statut: "Supprimé dans l'app" }, texte: "supprimé dans l'app" }); PONT_RES.otes[id] = { c, i, j }; D.networking.contacts = L.filter(x => x !== c); }
      else { // il est peut-être déjà revenu, avec ce qu'un autre appareil y a changé ; la ligne « supprimé » du journal, elle, s'en va toujours
        const o = PONT_RES.otes[id]; if (!o) return; if (!L.some(c => c.id === id)) L.splice(o.i, 0, o.c);
        if (o.j) { const d = J.find(x => x.id === id && x.t === o.j.t), r = d && Object.keys(d.apres || {}).filter(k => k !== "statut"); if (r?.length) { delete d.avant?.statut; delete d.apres.statut; d.texte = "modifié dans l'app"; } else D.networking.journal = J.filter(x => x !== d); }
      }
      PONT_RES.envoyer("networking"); }); PONT_RES.change?.(); },
    act: (av, ap) => PONT_RES.chaque(av, ap, (k, oui) => {
      const a = PONT_RES.acte(k), j = PONT_RES.liste1(a); if (!a || a.fait_page || !!a.fait === !!oui) return;
      a.fait_app = !!oui; a.fait = !!(a.fait_page || a.fait_app); j.faits = j.actions.filter(x => x.fait).length; PONT_RES.envoyer("networking"); }),
    resDate: (av, ap) => { PONT_RES.chaque(av, ap, (k, d) => {
      const a = PONT_RES.acte(k); if (!a) return; const B = PONT_RES.base["action " + k] ??= { echeance: a.echeance, echeance_iso: a.echeance_iso, reportee: a.reportee };
      Object.assign(a, d ? { echeance: "reporté au " + deIso(d).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }), echeance_iso: d, reportee: true } : B); PONT_RES.envoyer("networking"); }); PONT_RES.change?.(); },
    resNote: (av, ap) => PONT_RES.chaque(av, ap, (k, t, t0) => { // la note va sur l'action, et dans le journal que Claude relit si l'action parle d'un contact suivi
      const a = PONT_RES.acte(k); if (!a) return; a.note = fusion(t0 ?? "", t ?? "", a.note ?? "", "note"); const q = sansAccents(String(a.qui || "").split(/ · |;/)[0]).trim(), c = contacts().find(x => q && sansAccents(x.nom).trim() === q), J = D.networking.journal ??= [], z = `note sur l'action « ${a.titre || a.categorie} »`, d = J.find(x => x.id === c?.id && x.texte === z);
      if (d) { d.apres.note = a.note; d.t = new Date().toISOString(); if (d.apres.note === d.avant.note) J.splice(J.indexOf(d), 1); } else if (c?.origine && c.origine !== "app") J.push({ t: new Date().toISOString(), id: c.id, nom: c.nom, avant: { note: t0 || "" }, apres: { note: a.note }, texte: z });
      PONT_RES.envoyer("networking"); }),
    stc: (av, ap) => PONT_RES.chaque(av, ap, (id, v) => PONT_RES.poser(id, "statut", v)),
    rl: (av, ap) => PONT_RES.chaque(av, ap, (id, v) => PONT_RES.poser(id, "prochaine_relance", v)),
    resChamps: (av, ap) => { for (const id of PONT_RES.union(av, ap)) PONT_RES.chaque(av?.[id], ap?.[id], (k, v, v0) => PONT_RES.poser(id, k, v, v0)); PONT_RES.change?.(); },
    resAnn: (av, ap) => { PONT_RES.chaque(av, ap, (cle, v, v0) => { // seulement ce que tu viens de changer : le reste, un autre appareil l'a peut-être complété depuis
      const A = annuaire(), F = A.fiches ??= {}, O = A.coordonnees ??= {}, C = PONT_RES.ajouts(cle) || {}, plein = o => Object.fromEntries(Object.entries(o).filter(([, x]) => Array.isArray(x) ? x.length : x)), K = ["parcours", "ecole", "certifications", "notes"], T = ["telephone", "email"], n = {}, cle1 = x => JSON.stringify(x?.length ? x : "");
      for (const k of [...K, ...T]) { const x = v?.[k] ?? "", x0 = v0?.[k] ?? ""; n[k] = cle1(x) === cle1(x0) ? C[k] : k === "notes" ? PONT_RES.lignes(x0, x, C.notes) : Array.isArray(x) && Array.isArray(C[k]) ? fusion(tab(x0), x, C[k]) : x; }
      const range = (Z, L) => { const x = plein(Object.fromEntries(L.map(k => [k, n[k] ?? ""]))), reste = Object.fromEntries(Object.entries(Z[cle] || {}).filter(([k]) => ![...L, "nom", "maj"].includes(k))); if (Object.keys(x).length || Object.keys(reste).length) Z[cle] = { ...reste, ...x, ...(Z === F ? { nom: PONT_RES.nomDe(cle) || Z[cle]?.nom || "" } : {}), maj: isoJour(new Date()) }; else delete Z[cle]; };
      range(F, K); range(O, T); if (!Object.keys(O).length) delete A.coordonnees;
      for (const k of PONT_RES.alias.get(cle) || []) { delete F[k]; delete O[k]; } // tout est maintenant sous une seule clé
      PONT_RES.envoyer("annuaire"); }); PONT_RES.change?.(); },
    resPrep: (av, ap) => PONT_RES.chaque(av, ap, (cle, t, t0) => { const A = annuaire(); t = fusion(t0 ?? "", t ?? "", [cle, ...(PONT_RES.alias.get(cle) || [])].map(k => A.appels?.[k]?.texte).filter(Boolean).join("\n"), "texte"); for (const k of PONT_RES.alias.get(cle) || []) if (A.appels) delete A.appels[k]; if (t?.trim()) (A.appels ??= {})[cle] = { texte: t, maj: isoJour(new Date()) }; else if (A.appels) delete A.appels[cle]; PONT_RES.envoyer("annuaire"); })
  }
});

/* ===== 40-offres.js ===== */
/* ---------- offres : le dépôt du bot (lecture), data/offres.json (ton suivi) ---------- */
/* L'importance (r) et l'ordre sont ceux du bot : REGLES.rang().
   3 : stage en gestion ou en analyse ; 2 : autre stage ; 1 : gestion ou analyse, autre contrat ; 0 : le reste.
   fini : 1, l'annonce n'est plus dans la liste ; 2, on ne sait pas (liste du bot pas lue). */
const PONT_OFFRES = {
  MOTS: { interesse: "garde", candidate: "candidate", ecarte: "ecarte" }, // le statut enregistré, et son nom à l'écran
  relit: false, // « Actualiser » est en cours
  photo: {}, // par offre : son suivi d'avant le dernier changement, pour qu'« Annuler » le remette tel quel
  vues: new Map(), // la liste montrée à l'écran, par id
  guet: 0, montre: "",
  lu: () => !!BOT.donnees && !BOT.donnees.seulLinkedin,
  /* Où en est la liste du bot : lecture, ok, demo, aucun (pas de bot relié), jeton (absent), acces (refusé), panne (hors ligne…) */
  etat() { const e = BOT.erreur; return S.demo ? "demo" : !e ? BOT.donnees ? "ok" : "lecture" : ["aucun", "jeton", "acces"].includes(e) ? e : "panne"; },
  jour(s) { s = String(s || ""); const d = new Date(s); return s.length <= 10 || isNaN(d) ? (/^\d{4}-\d\d-\d\d/.exec(s) || [""])[0] : isoJour(d); }, // le bot écrit en heure universelle
  ville: o => o.city && !/^autres?$/i.test(o.city) ? o.city : String(o.location || "").split(/[,;(|]/)[0].trim().slice(0, 40),
  source: s => String(s || "").replace(/^(.+) \(site\)$/, "le site $1"),
  liste() { // les règles sont celles de la maquette : REGLES.offres (06-regles.js)
    const S2 = Object.fromEntries(Object.entries(D.offres?.suivi || {}).filter(([, s]) => s?.statut || s?.note)), L = tab(BOT.donnees?.offres).filter(o => o && o.active !== false && !String(o.id).startsWith("li:"));
    const X = REGLES.offres(L.map(o => ({ ...o, city: PONT_OFFRES.ville(o) })), tab(D.linkedin?.offres_linkedin).filter(o => o?.id), S2, []);
    PONT_OFFRES.vues = new Map(X.map(o => [o.id, o]));
    return X.map(({ st, co, ...o }) => { const u = urlSure(o.u); return { ...o, u: /^https?:/i.test(u) ? u : "", d: PONT_OFFRES.jour(o.h), rv: REGLES.rang(o)[3], b: PONT_OFFRES.source(o.b), fini: o.fini ? PONT_OFFRES.lu() ? 1 : 2 : 0 }; });
  },
  /* Un changement de statut ou de note, écrit comme l'ancienne vue : { statut, maj, offre (copie, au cas où le bot l'oublie), note } */
  noter(id, quoi) {
    const S2 = suiviOffres(), av = S2[id], v = PONT_OFFRES.vues.get(id), p = PONT_OFFRES.photo[id];
    const o = tab(BOT.donnees?.offres).find(x => String(x.id) === id) || av?.offre || (v && { title: v.t, company: v.s, city: v.v, contract: v.c, function: v.f, url: v.u, found_at: v.h, source: v.b });
    if (quoi.statut != null && p && p.statut === quoi.statut) { // on revient en arrière : la date et la copie d'avant aussi
      delete PONT_OFFRES.photo[id]; const h = JSON.parse(p.entree), s = { ...h, ...av }; for (const k of ["statut", "maj", "offre"]) if (k in h) s[k] = h[k]; else delete s[k]; if (!av?.note) delete s.note; // ta note, et ce qu'un autre appareil a ajouté depuis, restent
      if (s.statut || s.note) S2[id] = s; else delete S2[id]; return;
    }
    if (quoi.statut != null) PONT_OFFRES.photo[id] = { statut: av?.statut || "", entree: JSON.stringify(av || {}) };
    const s = S2[id] = { ...av, ...quoi, maj: AUJ() };
    if (o) s.offre = { ...av?.offre, title: o.title, company: o.company, city: o.city, contract: o.contract, function: o.function, url: o.url, found_at: o.found_at, source: o.source };
    if (!s.statut && !s.note) delete S2[id];
  },
  changees: (a, b) => [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])].filter(id => (a?.[id] || "") !== (b?.[id] || "")),
  /* À l'ouverture, app.js lit le bot après avoir montré l'écran : quand c'est fini, même en échec, l'écran suit */
  guetter() {
    if (PONT_OFFRES.guet) return;
    PONT_OFFRES.guet = setInterval(() => { if (PONT_OFFRES.etat() === "lecture") return; clearInterval(PONT_OFFRES.guet); PONT_OFFRES.guet = 0; if (PONT_OFFRES.montre === "lecture") NEUF.relire(); }, 400);
  },
  /* « Actualiser » : relit la liste du bot (sans le lancer). Rend "neuf", "pareil" ou la raison de l'échec */
  async relire() {
    if (PONT_OFFRES.relit || S.demo) return S.demo ? "demo" : "";
    PONT_OFFRES.relit = true; const avant = BOT.donnees?.etat?.last_run;
    try { await lireBot(true); } finally { PONT_OFFRES.relit = false; }
    NEUF.relire(); const e = PONT_OFFRES.etat(); return e !== "ok" ? e : BOT.donnees.etat?.last_run !== avant ? "neuf" : "pareil";
  }
};
PONT.ajouter({
  donnees() {
    const etat = PONT_OFFRES.montre = PONT_OFFRES.etat(); if (etat === "lecture") PONT_OFFRES.guetter();
    return { offres: PONT_OFFRES.liste(), robot: { etat, lu: PONT_OFFRES.lu(), n: PONT_GEN.nombre(BOT.donnees?.etat?.last_new), passe: !!PONT_GEN.date(BOT.donnees?.etat?.last_run), depot: depotBot(), hors: BOT.erreur === "Pas de connexion" } };
  },
  etat() {
    const of = {}, on = {};
    for (const [id, s] of Object.entries(D.offres?.suivi || {})) { const m = PONT_OFFRES.MOTS[s?.statut]; if (m) of[id] = m; if (s?.note) on[id] = s.note; }
    return { of, on }; // of : ce que tu as décidé ; on : tes notes
  },
  ecrire: {
    of(avant, apres) { const L = PONT_OFFRES.changees(avant, apres), M1 = Object.fromEntries(Object.entries(PONT_OFFRES.MOTS).map(([k, m]) => [m, k])); for (const id of L) PONT_OFFRES.noter(id, { statut: M1[apres[id]] || "" }); if (L.length) sauver("offres"); },
    on(avant, apres) { const L = PONT_OFFRES.changees(avant, apres); for (const id of L) PONT_OFFRES.noter(id, { note: fusion(avant[id] || "", String(apres[id] || "").trim(), D.offres?.suivi?.[id]?.note || "", "note") }); // une note écrite entre-temps sur un autre appareil reste
      if (L.length) sauver("offres"); }
  }
});

/* ===== 45-robots.js ===== */
/* ---------- les robots : lancer un vrai passage sur GitHub Actions, et le suivre ---------- */
/* L'état vit ici, hors de l'interface : il reste quand elle est refaite (NEUF.relire). ui/17-robots.js ne fait que le montrer.
   E[k] : { e, d (début), hab (durée habituelle), nom (étape en cours), n, sur (étapes finies, en tout), coupe (sans réseau), … }
   e : envoi (demande partie), file (GitHub ne l'a pas encore commencé), cours, lecture (fini, on lit le résultat), fini, echec */
const PONT_ROBOTS = {
  // pas : entre deux regards ; max : en minutes, au-delà on n'essaie plus de le retrouver
  R: { marche: { wf: "update.yml", depot: () => depotApp(), pas: 5000, max: 20 }, offres: { wf: "veille.yml", depot: () => depotBot(), pas: 12000, max: 90 } },
  E: {}, voir: null, repris: false,
  actif: k => ["envoi", "file", "cours", "lecture"].includes(PONT_ROBOTS.E[k]?.e),
  api: (k, chemin, o = {}) => GH.api("actions/" + chemin, { ...o, depot: PONT_ROBOTS.R[k].depot(), jeton: jetonRobot() }),
  passages: async k => tab((await (await PONT_ROBOTS.api(k, `workflows/${PONT_ROBOTS.R[k].wf}/runs?per_page=15`)).json()).workflow_runs),
  debut: r => Math.min(Date.now(), Date.parse(r.run_started_at || r.created_at) || Date.now()),
  duree: r => Date.parse(r.updated_at) - Date.parse(r.run_started_at || r.created_at) || 0,
  // la durée du milieu, sur les derniers passages réussis
  habitude(L) { const T = L.filter(r => r.conclusion === "success").map(PONT_ROBOTS.duree).filter(x => x > 5e3 && x < 108e5).sort((a, b) => a - b); return T.length ? T[T.length >> 1] : 0; },
  // l'étape en cours, dans les mots du robot ; ce qui est de la cuisine de GitHub est dit simplement
  mots(nom) {
    const n = String(nom || "").replace(/\s*\(.*?\)/g, "").trim();
    return !n || (/^run /i.test(n) && !/^run actions\//i.test(n)) ? "Le robot travaille" : /^set up job|^run actions\/|^initialize|^pre |install|checkout|d[ée]pendances/i.test(n) ? "Le robot se prépare" : /^post |^complete job/i.test(n) ? "Le robot termine" : n;
  },
  etape(J) { const T = J.flatMap(j => tab(j.steps)), s = T.find(x => x.status === "in_progress") || T.find(x => x.status !== "completed"); return { nom: PONT_ROBOTS.mots(s?.name), n: T.filter(x => x.status === "completed").length, sur: T.length }; },
  // l'heure du lancement, rien d'autre : pour retrouver le passage si l'app est fermée entre-temps
  marque(k, t) { LS.ecrire("hub.robots", { ...(LS.lire("hub.robots", {}) || {}), [k]: t || 0 }); },
  // une demande partie il y a peu, que GitHub ne montre pas encore : l'heure du lancement, sinon 0 (pour ne pas en envoyer une deuxième)
  partie(k, L) { const t = (LS.lire("hub.robots", {}) || {})[k] || 0; return t && Date.now() - t < 12e4 && !L.some(r => PONT_ROBOTS.debut(r) > t - 15e3) ? t : 0; },
  dit(k) {
    const E = PONT_ROBOTS.E[k];
    if (k === "marche") { ROBOT.etat = PONT_ROBOTS.actif(k) ? "en cours" : ""; ROBOT.message = ROBOT.etat ? "Mise à jour en cours." : E?.e === "echec" ? "Le robot n’a pas fini son passage." : ""; majEtatRobot(E?.e === "fini"); } // l'ancienne vue Marché suit aussi
    PONT_ROBOTS.voir?.(k);
  },
  oublier(k) { PONT_ROBOTS.E = { ...PONT_ROBOTS.E, [k]: undefined }; PONT_ROBOTS.voir?.(k); },
  finir(k, e, plus = {}) {
    const E = PONT_ROBOTS.E[k]; Object.assign(E, { e, fin: Date.now(), coupe: 0 }, plus); PONT_ROBOTS.marque(k, 0);
    if (E.auto && plus.pourquoi === "reseau") { ROBOT.etat = ""; return PONT_ROBOTS.oublier(k); } // lancé par l'app, sans réseau : elle réessaiera
    PONT_ROBOTS.dit(k); if (E.auto && e === "fini") PONT_ROBOTS.oublier(k);
  },
  raison: e => ({ pourquoi: !e.status ? "reseau" : e.status === 401 ? "expire" : e.status === 403 || e.status === 404 ? (GH.jetonRobot ? "droit" : "jeton") : e.status === 422 ? "arrete" : "github", code: e.status || 0 }),
  /* auto : lancé par l'app à l'ouverture (réglage « Cours à jour à l'ouverture »), sans déranger si ça ne marche pas faute de réseau */
  async lancer(k, auto = false) {
    const R1 = PONT_ROBOTS.R[k]; if (PONT_ROBOTS.actif(k)) return;
    const manque = S.demo || !GH.pret ? "demo" : !R1.depot() ? "depot" : !jetonRobot() ? "jeton" : ""; if (manque && auto) return;
    const E = PONT_ROBOTS.E[k] = { e: "envoi", d: Date.now(), hab: 0, nom: "", n: 0, sur: 0, auto }; if (manque) return PONT_ROBOTS.finir(k, "echec", { pourquoi: manque });
    if (k === "marche") LS.ecrire("hub.robot.dernier", Date.now()); PONT_ROBOTS.dit(k);
    try {
      const L = await PONT_ROBOTS.passages(k), en = L.find(r => r.status !== "completed" && Date.now() - PONT_ROBOTS.debut(r) < R1.max * 6e4); E.hab = PONT_ROBOTS.habitude(L);
      if (en) Object.assign(E, { id: en.id, d: PONT_ROBOTS.debut(en), e: "file" }); // il tourne déjà : on suit ce passage, sans en lancer un deuxième
      else if (PONT_ROBOTS.partie(k, L)) Object.assign(E, { apres: Math.max(-1, ...L.map(r => r.id)), d: PONT_ROBOTS.partie(k, L), e: "file" });
      else { E.apres = Math.max(-1, ...L.map(r => r.id)); await PONT_ROBOTS.api(k, `workflows/${R1.wf}/dispatches`, { methode: "POST", corps: { ref: "main" } }); E.d = Date.now(); E.e = "file"; }
    } catch (e) { return PONT_ROBOTS.finir(k, "echec", PONT_ROBOTS.raison(e)); }
    PONT_ROBOTS.marque(k, E.d); PONT_ROBOTS.dit(k); PONT_ROBOTS.suivre(k, E);
  },
  async suivre(k, E) {
    const R1 = PONT_ROBOTS.R[k]; let vite = true;
    while (PONT_ROBOTS.E[k] === E && PONT_ROBOTS.actif(k)) {
      if (!vite) await attendre(E.id == null ? Math.min(3000, R1.pas) : R1.pas); vite = false; if (document.hidden || !GH.pret) continue;
      let r = null, J = [];
      try { const L = await PONT_ROBOTS.passages(k); r = L.find(x => E.id != null ? x.id === E.id : x.id > E.apres); E.coupe = 0; }
      catch (e) { // réseau coupé ou GitHub saturé : le robot, lui, continue ; on regardera au tour suivant
        if (e.status === 401) return PONT_ROBOTS.finir(k, "echec", PONT_ROBOTS.raison(e)); if (!e.status) E.coupe = 1;
        if (Date.now() - E.d > R1.max * 12e4) return PONT_ROBOTS.finir(k, "echec", { pourquoi: "perdu" }); continue;
      }
      if (!r) { if (Date.now() - E.d > 18e4) return PONT_ROBOTS.finir(k, "echec", { pourquoi: "absent" }); continue; }
      const fini = r.status === "completed", bien = r.conclusion === "success"; E.id = r.id; E.lien = /^https:/.test(urlSure(r.html_url)) ? r.html_url : "";
      if (r.status === "in_progress" || (fini && !bien)) J = tab((await PONT_ROBOTS.api(k, `runs/${r.id}/jobs`).then(x => x.json()).catch(() => null))?.jobs);
      if (fini && !bien) { const s = J.flatMap(j => tab(j.steps)).find(x => x.conclusion === "failure"); return PONT_ROBOTS.finir(k, "echec", { pourquoi: r.conclusion === "cancelled" ? "annule" : "rate", nom: s ? PONT_ROBOTS.mots(s.name) : "" }); }
      if (fini) { E.duree = PONT_ROBOTS.duree(r); E.e = "lecture"; PONT_ROBOTS.dit(k); return PONT_ROBOTS.recevoir(k, E); }
      const ou = r.status === "in_progress" ? "cours" : "file"; if (ou === "cours") Object.assign(E, PONT_ROBOTS.etape(J)); if (ou !== E.e) { E.e = ou; PONT_ROBOTS.dit(k); }
    }
  },
  /* Le passage est réussi : lire ce qu'il a écrit. Le dépôt met parfois quelques secondes à le montrer. */
  async recevoir(k, E) {
    const date = () => k === "marche" ? D.market?.derniere_maj : BOT.donnees?.etat?.last_run, avant = date(); let lu = false;
    for (let i = 0; i < 4 && date() === avant; i++) {
      if (i) await attendre(4000);
      if (k === "offres") { await lireBot(true); lu = !BOT.erreur; continue; }
      const m = await lireMarcheFrais("market"); if (!m) continue; lu = true;
      if (m.derniere_maj !== avant) { const h = await lireMarcheFrais("heatmap"); D.market = normaliserMarche(m); if (h) D.heatmap = h; }
    }
    const neuf = date() !== avant; if (neuf) NEUF.relire();
    PONT_ROBOTS.finir(k, "fini", { lu, neuf, nb: k === "offres" ? PONT_GEN.nombre(BOT.donnees?.etat?.last_new) : null });
  },
  /* L'app a été fermée ou verrouillée pendant un passage : on le retrouve à la réouverture */
  async reprendre() {
    if (PONT_ROBOTS.repris || !GH.pret || S.demo) return; PONT_ROBOTS.repris = true;
    for (const [k, t] of Object.entries(LS.lire("hub.robots", {}) || {})) {
      const R1 = PONT_ROBOTS.R[k]; if (!t || !R1 || !R1.depot()) continue; if (Date.now() - t > R1.max * 6e4) { PONT_ROBOTS.marque(k, 0); continue; }
      const L = await PONT_ROBOTS.passages(k).catch(() => null), r = L?.find(x => x.status !== "completed"); if (!L || PONT_ROBOTS.E[k]) continue;
      if (!r && PONT_ROBOTS.partie(k, L)) { const E = PONT_ROBOTS.E[k] = { e: "file", apres: Math.max(-1, ...L.map(x => x.id)), d: t, hab: PONT_ROBOTS.habitude(L), nom: "", n: 0, sur: 0 }; PONT_ROBOTS.dit(k); PONT_ROBOTS.suivre(k, E); continue; }
      if (!r) { PONT_ROBOTS.marque(k, 0); continue; } // fini entre-temps : les données viennent d'être lues
      const E = PONT_ROBOTS.E[k] = { e: "file", id: r.id, d: PONT_ROBOTS.debut(r), hab: PONT_ROBOTS.habitude(L), nom: "", n: 0, sur: 0 }; PONT_ROBOTS.dit(k); PONT_ROBOTS.suivre(k, E);
    }
  }
};

/* ===== 50-briefs.js ===== */
/* ---------- briefs : la liste (data/morning-brief.json), les PDF (documents/briefs/, et pdf/ pour les anciens), leur texte
   complet (data/briefs-texte.json, lu seulement quand on cherche) et leur index (data/briefs-articles.json) ----------
   L'index est fabriqué par l'app (ui/26-index-briefs.js) : { version, briefs: { "<chemin du pdf>": {
     s: empreinte du PDF, np: pages, m: minutes de lecture, nt: longueur du texte, couv: première page en image,
     art: [[page, rubrique, titre, début, place dans le texte], …] } } } ; { e: 1 } si le PDF ne se lit pas.
   Où tu en es dans chaque brief va dans le champ « lecture » de data/marche-perso.json : un petit fichier que seule l'app
   écrit, sur une action de ta part. La liste des briefs peut être écrite d'ailleurs, et l'index se réécrit souvent. */
const BRIEFS_APP = {
  frais: {}, textes: {}, // index et textes fabriqués, pas encore enregistrés
  en: false, pause: 0, // la préparation tourne ; pas avant cette heure
  perimes: new Set(), rates: new Set(), // PDF remplacés ; PDF qui n'ont pas pu être lus pendant cette session
  tampons: new Map(), // les derniers PDF ouverts et leur empreinte : les rouvrir est immédiat, même sans réseau, tant que l'app reste ouverte
  mots: new Set(), motsDe: null, // les mots de tes briefs (voir apprendre), et le fichier d'où ils viennent
  index: f => BRIEFS_APP.frais[f] || D["briefs-articles"]?.briefs?.[f] || null,
  liste() { // deux appareils qui ajoutent le brief du jour en même temps en inscrivent deux pour un seul PDF : un seul se montre
    const vus = new Set(); return tab(D["morning-brief"]?.briefs).filter(b => { if (!b || !/^\d{4}-\d\d-\d\d/.test(b.date || "")) return false; const f = b.fichier_pdf && cheminPdf(b); if (f && vus.has(f)) return false; vus.add(f); return true; });
  },
  async pdf(f, garder, frais) { // frais : relu au dépôt, quoi qu'il arrive
    const g = BRIEFS_APP.tampons.get(f), s = BRIEFS_APP.index(f)?.s; let t = !frais && g && (!s || g.s === s || BRIEFS_APP.perimes.has(f)) ? g.t : null; // une autre empreinte dans l'index : un autre appareil a remplacé ce PDF
    if (!t) try { t = await (await GH.api(GH.u(f) + GH.ref(), { brut: true })).arrayBuffer(); if (garder) { BRIEFS_APP.tampons.set(f, { t, s: await BRIEFS_APP.empreinte(t) }); if (BRIEFS_APP.tampons.size > 3) BRIEFS_APP.tampons.delete(BRIEFS_APP.tampons.keys().next().value); } }
    catch (e) { if (frais || !g || e.status !== 0) throw e; t = g.t; } // sans réseau, mieux vaut l'ancien que rien
    return t.slice(0); // une copie : pdf.js garde pour lui ce qu'on lui donne
  },
  empreinte: async t => [...new Uint8Array(await crypto.subtle.digest("SHA-1", t))].slice(0, 5).map(x => x.toString(16).padStart(2, "0")).join(""),
  titre(b, x) { // un vrai titre ; sinon celui que donne le résumé, sinon le premier article, sinon la date. Et le résumé, sans ce titre
    const vrai = b.titre && !/^(morning )?brief\b/i.test(b.titre) ? b.titre : "", res = String(b.resume || "").split(/\n+/).filter(l => l.trim() && !/^brief d'exemple/i.test(l)).join(" "), r1 = res.replace(/\s+/g, " ").trim(), g = tab(x?.art).map(a => String(a[2] || "")).find(t => t.length > 19 && t.length < 111 && r1.startsWith(t + " ") && !/[.!?:,;–—-]$/.test(t)), d = b.date.slice(0, 10);
    const q = g ? { t: g, r: r1.slice(g.length).trim() } : REGLES.brief({ resume: res, titre: "" }, ""); // le titre seul sur sa ligne est aussi celui d'un article
    return vrai ? { t: vrai, r: res } : q.t ? { t: q.t, r: q.r } : { t: x?.art?.[0]?.[2] || `Brief du ${new Date(d + "T12:00:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}`, r: "" };
  },
  fiche(b) { const f = b.fichier_pdf ? cheminPdf(b) : "", x = f && BRIEFS_APP.index(f); return { id: String(b.id || f || b.date), d: b.date.slice(0, 10), f, ...BRIEFS_APP.titre(b, x), x: b.texte_indexe || "", k: tab(b.tickers), m: PONT_GEN.nombre(x?.m) || null, np: PONT_GEN.nombre(x?.np) || 0 }; }
};
const LECTURE = { // où tu en es : envoyé quand tu refermes le brief, quand tu quittes l'app, sinon après 30 s sans rien toucher
  neuf: {}, t: 0,
  lire: () => ({ ...(estObjet(D["marche-perso"]?.lecture) ? D["marche-perso"].lecture : {}), ...LECTURE.neuf }),
  noter(id, v) { LECTURE.neuf[id] = v; clearTimeout(LECTURE.t); LECTURE.t = setTimeout(LECTURE.envoyer, 3e4); },
  envoyer() {
    clearTimeout(LECTURE.t); const d = D["marche-perso"]; if (!GH.pret || !d || !Object.keys(LECTURE.neuf).length) return;
    const avant = JSON.stringify(d.lecture || {}), ids = new Set(BRIEFS_APP.liste().map(b => BRIEFS_APP.fiche(b).id)), L = Object.entries(LECTURE.lire()).filter(([id, v]) => v && (ids.has(id) || !ids.size)); LECTURE.neuf = {};
    d.lecture = Object.fromEntries(L); if (JSON.stringify(d.lecture) !== avant) sauver("marche-perso");
  }
};
document.addEventListener("visibilitychange", () => { if (document.hidden) LECTURE.envoyer(); });
PONT.ajouter({
  donnees: () => ({ briefs: BRIEFS_APP.liste().filter(b => b.fichier_pdf || b.resume || b.texte_indexe).map(BRIEFS_APP.fiche).sort((a, b) => b.d.localeCompare(a.d)), cours: tab(D.courses?.cours).map(c => c.nom) }),
  etat: () => { const L = JSON.parse(JSON.stringify(LECTURE.lire())); for (const v of Object.values(L)) if (estObjet(v)) for (const k of ["p", "c", "n", "y"]) if (v[k] != null && !Number.isFinite(v[k])) delete v[k]; return { jns: L, lus: Object.fromEntries(Object.keys(L).map(k => [k, 1])) }; },
  ecrire: { jns(avant, apres) { for (const id of Object.keys(apres)) if (!pareil(avant[id], apres[id])) { const { r, y, ...g } = apres[id]; LECTURE.noter(id, { ...g, ...(y != null ? { y: +y.toFixed(3) } : {}), ...(r ? { r: [r[0], +r[1].toFixed(2)] } : {}) }); } } }
});

/* ===== 60-documents.js ===== */
/* ---------- documents : les fichiers du dossier documents/ du dépôt privé ---------- */
/* L'écran range tout de suite, l'envoi part en fond. Un document est désigné par le chemin qu'il avait à la dernière lecture (k) :
   - dm : k → chemin voulu (null : supprimé), l'état de l'écran (S.dm) ; « Annuler » le remet comme avant ;
   - ou : k → chemin réel dans le dépôt, quand il a bougé depuis la lecture.
   Ce qui reste à envoyer est l'écart entre les deux : annuler marche donc avant comme après l'envoi. */
const FICHIERS = {
  base: [], dm: {}, ou: {}, vides: [], fiches: {}, // fiches : la ligne d'un cours, gardée quand son fichier s'en va
  etat: "attente", erreur: "", // attente : pas encore lu ; ok ; copie : dernière liste connue ; coupe : rien à montrer
  source: null, attendus: [], relu: false, lecture: false, envoi: false, panne: false, essais: 0, apres: 0, lu: 0, minuterie: 0, calme: 2500, depot: null,
  ecran: null, tenu: null, // donnés par l'interface : prévenir l'écran, savoir si on peut changer la liste sous ses yeux
  voulu: k => k in FICHIERS.dm ? FICHIERS.dm[k] : k,
  reel: k => k in FICHIERS.ou ? FICHIERS.ou[k] : k,
  fiche: k => FICHIERS.base.find(x => x.path === k),
  reste: () => [...new Set([...Object.keys(FICHIERS.dm), ...Object.keys(FICHIERS.ou)])].map(k => ({ k, de: FICHIERS.reel(k), vers: FICHIERS.voulu(k) })).filter(o => o.de !== o.vers),
  dire: o => FICHIERS.ecran?.(o || {}),

  /* Les noms des dossiers techniques, comme dans la vue d'avant : cours, projet, contact */
  noms(ch) {
    const Q = ch.split("/"), maj = s => s ? (s = s.normalize("NFC"), s[0].toUpperCase() + s.slice(1)) : s;
    return Q.map((s, i) => (i === 1 && Q[0] === "cours" && coursTous().find(c => c.id === s)?.nom) || (i === 1 && Q[0] === "projets" && projet(s)?.nom)
      || (i === 2 && Q[0] === "networking" && Q[1] === "calls" && (contacts().find(c => dossierCalls({ c, cle: c.id }).endsWith("/" + s))?.nom || s.replace(/^li-/, "").split("-").map(maj).join(" "))) || maj(s));
  },
  /* Les dossiers qui existent même vides : un par cours, un par projet */
  fixes: () => [...coursTous().map(c => "cours/" + c.id), ...projets().filter(p => p.type !== "outil").map(p => "projets/" + p.id)],
  aTrier: () => { const x = FICHIERS.base.find(x => sansAccents(x.path.split("/")[1]) === "a trier" && x.path.split("/").length > 2); return x ? x.path.split("/")[1] : "à trier"; },
  docs() {
    const B = new Map(tab(D["morning-brief"]?.briefs).filter(b => b.fichier_pdf).map(b => [cheminPdf(b), b.id])), C = new Map(coursTous().flatMap(c => tab(c.documents).filter(d => d.fichier).map(d => [d.fichier, d.date || ""])));
    return FICHIERS.base.map(x => { const r = FICHIERS.reel(x.path) || x.path; return { id: x.path, t: x.size || 0, b: B.get(r) ?? null, j: dateDansNom(r.split("/").pop()) || C.get(r) || "" }; });
  },
  /* Un nom libre à l'arrivée : on ne remplace jamais un fichier sans le dire. Majuscules et façon d'écrire les accents ne
     suffisent pas à distinguer deux noms (un Mac les confond). */
  cle: p => p.normalize("NFC").toLowerCase(),
  libre(chemin, pris) {
    pris ||= new Set(FICHIERS.base.map(x => FICHIERS.voulu(x.path)).filter(Boolean).map(FICHIERS.cle));
    let c = chemin; for (let n = 2; pris.has(FICHIERS.cle(c)); n++) c = chemin.replace(/(\.[^./]+)?$/, ` (${n})$1`); return c;
  },

  /* Lecture : la copie chiffrée de cet appareil d'abord (avec les rangements pas encore partis), puis le dépôt */
  async charger() {
    if (!GH.pret || FICHIERS.lecture) return; FICHIERS.lecture = true;
    try {
      if (!FICHIERS.relu) {
        const c = await cacheLire("hub.cache.documents", null), b = await cacheLire("hub.brouillon.documents", null); FICHIERS.relu = true;
        if (!FICHIERS.base.length) { FICHIERS.vides = tab(b?.vides); FICHIERS.poser(tab(c?.items), tab(b?.ops)); FICHIERS.attendus = tab(b?.ops).filter(o => o.de && !FICHIERS.fiche(o.de)); if (c) FICHIERS.etat = "copie"; FICHIERS.dire({ liste: 1 }); }
      }
      await arbre(); FICHIERS.erreur = ""; FICHIERS.apres = 0;
    } catch (e) { FICHIERS.erreur = e.message; FICHIERS.apres = Date.now() + 3e4; FICHIERS.etat = FICHIERS.base.length ? "copie" : "coupe"; FICHIERS.dire({ coupe: 1 }); }
    FICHIERS.lecture = false; FICHIERS.suivre();
  },
  poser(items, ops) { // la nouvelle liste, et par-dessus ce qui n'est pas encore parti
    const la = new Map(items.map(x => [x.path, x])), fiches = {}; FICHIERS.base = [...items]; FICHIERS.dm = {}; FICHIERS.ou = {};
    for (const o of ops) {
      if (o.de && o.vers === null && o.sha && la.has(o.de) && la.get(o.de).sha !== o.sha) continue; // à supprimer, mais remplacé ailleurs depuis : on garde le nouveau
      if (o.de && la.has(o.de)) { FICHIERS.dm[o.de] = o.vers; if (o.fiche) fiches[o.de] = o.fiche; }
      else if (!o.de && o.vers && !la.has(o.vers)) { FICHIERS.base.push({ path: o.vers, sha: o.sha, size: o.size }); FICHIERS.ou[o.vers] = null; if (o.fiche) fiches[o.vers] = o.fiche; } // supprimé puis remis
    } // sinon il est déjà arrivé, ou il n'existe plus
    FICHIERS.fiches = fiches;
  },
  ops: () => FICHIERS.reste().map(o => { const f = FICHIERS.fiche(o.k); return { de: o.de, vers: o.vers, sha: f?.sha, size: f?.size, fiche: FICHIERS.fiches[o.k] }; }),
  estDoc: x => x.path.startsWith("documents/") && x.path.split("/").pop()[0] !== ".",
  connait(T) { // la liste d'ici dit-elle la même chose que le dépôt ?
    const B = new Map(FICHIERS.base.map(x => [FICHIERS.reel(x.path), x.sha]).filter(x => x[0])), L = T.filter(FICHIERS.estDoc); return L.length === B.size && L.every(x => B.get(x.path) === x.sha);
  },
  recevoir(items) {
    FICHIERS.source = items; FICHIERS.lu = Date.now(); const ops = [...FICHIERS.attendus, ...FICHIERS.ops()]; FICHIERS.attendus = []; FICHIERS.poser(items.filter(FICHIERS.estDoc), ops);
    const V = FICHIERS.vides.filter(v => !FICHIERS.base.some(x => x.path.startsWith(`documents/${v}/`))); FICHIERS.vides = V; FICHIERS.etat = "ok"; FICHIERS.garderCopie(); FICHIERS.noter(); FICHIERS.dire({ liste: 1 });
  },
  garderCopie() { if (GH.pret) cacheEcrire("hub.cache.documents", { t: Date.now(), items: FICHIERS.base.map(x => ({ ...x, path: FICHIERS.reel(x.path) })).filter(x => x.path) }); },
  noter() { // ce qui n'est pas parti survit à la fermeture de l'app (chiffré, comme les brouillons)
    if (!GH.pret || !FICHIERS.relu) return; const ops = [...FICHIERS.attendus, ...FICHIERS.ops()];
    ops.length || FICHIERS.vides.length ? cacheEcrire("hub.brouillon.documents", { t: Date.now(), ops, vides: FICHIERS.vides }) : cacheOter("hub.brouillon.documents");
  },
  /* Appelé régulièrement : relit la liste quand une autre partie de l'app l'a changée, renvoie ce qui attend */
  suivre() {
    if (!GH.pret || FICHIERS.envoi || FICHIERS.depot?.en) return;
    if (ARBRE.items && ARBRE.items !== FICHIERS.source) { if (!FICHIERS.tenu?.()) FICHIERS.recevoir(ARBRE.items); }
    else if (!ARBRE.items && !FICHIERS.lecture && Date.now() >= FICHIERS.apres) FICHIERS.charger();
    if (!FICHIERS.minuterie && FICHIERS.source && Date.now() >= FICHIERS.apres && FICHIERS.reste().length) FICHIERS.envoyer();
  },
  reveil() { FICHIERS.apres = 0; FICHIERS.suivre(); },
  /* À l'ouverture de Documents : un autre appareil a pu ajouter ou ranger des fichiers depuis la dernière lecture */
  async rafraichir() {
    if (!GH.pret || !ARBRE.items || FICHIERS.lecture || FICHIERS.envoi || FICHIERS.depot?.en || Date.now() - FICHIERS.lu < 6e4 || navigator.onLine === false) return;
    FICHIERS.lecture = true; FICHIERS.lu = Date.now(); const avant = ARBRE.items;
    try { const T = await lireArbre(GH.cfg.branche || "main"); if (ARBRE.items === avant && !FICHIERS.envoi && !FICHIERS.depot?.en && !FICHIERS.connait(T)) ARBRE.items = T; } catch {} // pas de réseau : la liste d'ici reste
    FICHIERS.lecture = false; FICHIERS.suivre();
  },

  /* Écriture */
  vouloir(dm) { FICHIERS.dm = dm; FICHIERS.noter(); FICHIERS.programmer(); },
  programmer() { clearTimeout(FICHIERS.minuterie); FICHIERS.minuterie = FICHIERS.reste().length ? setTimeout(() => FICHIERS.envoyer(), FICHIERS.calme) : 0; },
  async envoyer(ajout) { // tout ce qui attend part en un seul enregistrement ; ajout : un ajout de fichiers attend que ce soit fait
    clearTimeout(FICHIERS.minuterie); FICHIERS.minuterie = 0; if (FICHIERS.envoi || (FICHIERS.depot?.en && !ajout) || !GH.pret) return; const R = FICHIERS.reste(); if (!R.length) return;
    FICHIERS.envoi = true; M.documents = { envoi: true }; FICHIERS.dire(); // M.documents : le verrou attend la fin de l'envoi
    const remis = (o, v) => { if (FICHIERS.voulu(o.k) === o.vers) v === o.k ? delete FICHIERS.dm[o.k] : FICHIERS.dm[o.k] = v; }, nom = p => p.split("/").pop();
    let T = [], E = new Map(), faits = [], perdus = [], gardes = [], ailleurs = [];
    const decider = async base => { // refait à chaque essai, sur l'arbre exact du dépôt (voir commitArbre)
      T = await lireArbre(base); E = new Map(); faits = []; perdus = []; gardes = []; ailleurs = [];
      const la = new Map(T.map(x => [x.path, x])), autre = o => { const g = FICHIERS.fiche(o.k); return !!g?.sha && la.get(o.de)?.sha !== g.sha; }, fait = o => o.de && o.vers && autre(o) && la.get(o.vers)?.sha === FICHIERS.fiche(o.k).sha;
      const venus = new Set(R.filter(fait).map(o => o.vers)), change = o => o.vers === null && autre(o) && !venus.has(o.de); // venus : déjà à leur place, l'enregistrement était passé mais sa réponse s'est perdue
      const P = R.filter(o => la.has(o.de) && !change(o) && !fait(o) && !(o.vers === null && venus.has(o.de))), partent = new Set(P.map(o => o.de)), pris = new Set([...la.keys()].filter(p => !partent.has(p)).map(FICHIERS.cle));
      P.forEach(o => E.set(o.de, null));
      for (const o of R) {
        const g = FICHIERS.fiche(o.k), f = fait(o) || (o.vers === null && venus.has(o.de)) ? null : o.de ? la.get(o.de) : g; // remis après suppression : le dépôt garde le contenu dans son historique
        if (!f) { // déjà fait (réponse perdue), rangé ou supprimé par un autre appareil
          let v = o.vers && la.get(o.vers)?.sha === g?.sha ? o.vers : null, ici = 1; if (o.vers && !v) { const I = new Set(FICHIERS.base.map(x => FICHIERS.reel(x.path))), A = T.filter(x => x.sha === g?.sha && FICHIERS.estDoc(x) && !I.has(x.path)); A.length ? (ici = 0, ailleurs.push(v = A[0].path)) : perdus.push(o.k); }
          faits.push({ ...o, vers: v, deja: 1, ici }); continue;
        }
        if (o.de && change(o)) { gardes.push(o.k); faits.push({ ...o, vers: o.de }); continue; } // à supprimer, mais remplacé ailleurs depuis : on garde le nouveau
        if (o.vers) { const v = FICHIERS.libre(o.vers, pris); pris.add(FICHIERS.cle(v)); E.set(v, f); if (v !== o.vers) { remis(o, v); o.vers = v; } }
        faits.push({ ...o });
      }
      return [...E].map(([path, f]) => ({ path, sha: f ? f.sha : null }));
    };
    const titre = () => { const L = faits.filter(o => !o.deja && o.de !== o.vers), ran = L.filter(o => o.vers), un = L.length === 1 && L[0]; return un ? `Hub : ${un.vers ? "déplacement" : "suppression"} de ${nom(un.vers || un.de || un.k)}` : `Hub : ${[ran.length && `rangement de ${ran.length} document${ran.length > 1 ? "s" : ""}`, L.length > ran.length && `suppression de ${L.length - ran.length}`].filter(Boolean).join(", ")}`; };
    try {
      await commitArbre(decider, titre); const memes = FICHIERS.connait(T);
      ARBRE.items = T.filter(x => !E.has(x.path)).concat([...E].filter(x => x[1]).map(([path, f]) => ({ path, sha: f.sha, size: f.size }))); FICHIERS.source = memes ? ARBRE.items : T; DOCS.items = null; // le dépôt a changé par ailleurs : la liste sera refaite (voir suivre)
      faits.forEach(o => { remis(R.find(x => x.k === o.k), o.vers); o.vers === o.k ? delete FICHIERS.ou[o.k] : FICHIERS.ou[o.k] = o.vers; }); FICHIERS.inscrire(faits.filter(o => !o.deja || o.ici)); FICHIERS.panne = false; FICHIERS.essais = 0; FICHIERS.apres = 0; FICHIERS.etat = "ok"; FICHIERS.erreur = "";
      FICHIERS.envoi = M.documents.envoi = false; FICHIERS.garderCopie(); FICHIERS.noter(); FICHIERS.dire({ rangement: 1, perdus, gardes, ailleurs }); FICHIERS.programmer();
    } catch (e) {
      FICHIERS.envoi = M.documents.envoi = false; FICHIERS.apres = Date.now() + 3e4;
      if (e.status === 0 || ((!e.status || e.status >= 500) && ++FICHIERS.essais < 3)) { FICHIERS.panne = true; FICHIERS.dire(); return; } // pas de réseau : gardé, renvoyé plus tard
      R.forEach(o => remis(o, o.de)); FICHIERS.panne = false; FICHIERS.essais = 0; FICHIERS.noter(); FICHIERS.dire({ rangement: 1, echec: e.message, k: R.map(o => o.k) });
    }
  },
  /* Un cours garde la liste de ses fichiers, un brief le chemin de son PDF : ils suivent le déplacement */
  inscrire(L) {
    const auj = isoJour(new Date()); let nc = 0, nb = 0;
    for (const { k, de, vers } of L) {
      if (de === vers) continue;
      if (de) coursTous().forEach(c => { const d = tab(c.documents).find(o => o.fichier === de); if (!d) return; FICHIERS.fiches[k] = { ...d }; c.documents = c.documents.filter(o => o !== d); c.derniere_maj = auj; nc++; });
      const id = vers?.match(/^documents\/cours\/([^/]+)\//)?.[1], c = id && coursTous().find(x => x.id === id), nom = p => sansExt(p.split("/").pop());
      if (c) { const d = { id: uid("d-"), titre: nom(vers), type: typeDoc(vers), origine: origines()[0], date: auj, ...FICHIERS.fiches[k] }; if (d.fichier && d.titre === nom(d.fichier)) d.titre = nom(vers); c.documents = [...tab(c.documents).filter(o => o.fichier !== vers), { ...d, fichier: vers }]; c.derniere_maj = auj; nc++; }
      if (de && vers) tab(D["morning-brief"]?.briefs).forEach(b => { if (b.fichier_pdf && cheminPdf(b) === de) { b.fichier_pdf = vers; nb++; } });
    }
    if (nc) sauver("courses"); if (nb) sauver("morning-brief");
  },
  /* Ajout de fichiers dans un dossier (chemin complet). depot dit où l'envoi en est, puis ce qui n'a pas marché.
     repris : les fichiers d'un envoi qui n'a pas abouti ; ceux qui étaient arrivés quand même ne sont pas ajoutés deux fois. */
  async deposer(fichiers, dossier, repris = []) {
    if (FICHIERS.depot?.en) return; let r = null, echec = "", T = [];
    const U = fichiers.filter(fichierUtile), lourds = U.filter(f => f.size > TAILLE_MAX), X = U.filter(f => f.size <= TAILLE_MAX).map(f => ({ ...repris.find(x => x.f === f), f, veut: `${dossier}/${nomSur(f.name)}` }));
    const souci = lourds.length ? `${lourds.length > 1 ? `${lourds.length} fichiers dépassent` : `« ${lourds[0].name.slice(0, 40)} » dépasse`} 50 Mo.` : "";
    if (!X.length) { FICHIERS.depot = { echec: souci || "Aucun fichier à envoyer." }; return FICHIERS.dire(); }
    FICHIERS.depot = { en: 1, t: Date.now(), n: 0, N: X.length, nom: X[0].f.name }; M.documents = { envoi: true }; FICHIERS.dire();
    const placer = (L, arbreLu) => { // les noms se choisissent au moment d'écrire, contre ce qui est vraiment dans le dépôt et ce qui est encore en route
      T = arbreLu; const pris = new Set([...T.map(x => x.path), ...FICHIERS.base.flatMap(x => [x.path, FICHIERS.voulu(x.path)])].filter(Boolean).map(FICHIERS.cle)), A = L.filter(x => !(x.sha && x.chemin && T.some(t => t.path === x.chemin && t.sha === x.sha)));
      for (const x of A) { x.chemin = FICHIERS.libre(x.veut, pris); pris.add(FICHIERS.cle(x.chemin)); } return A.map(x => ({ path: x.chemin, sha: x.sha }));
    };
    try {
      if (navigator.onLine === false) throw Object.assign(Error("Pas de connexion"), { status: 0 });
      while (FICHIERS.envoi) await attendre(150);
      await FICHIERS.envoyer(true); M.documents.envoi = true; // ce qui devait bouger bouge d'abord
      if (ARBRE.items && !FICHIERS.tenu?.()) FICHIERS.recevoir(ARBRE.items); // un fichier déplacé ou supprimé libère son nom : le prochain du même nom n'est pas pris pour lui
      const pas = n => { FICHIERS.depot.n = n; FICHIERS.depot.t = Date.now(); FICHIERS.dire(); };
      try { await envoyerLot(X, pas, placer); }
      catch (e) { // l'envoi groupé n'a pas abouti : un par un, sans jamais remplacer (GitHub refuse un nom déjà pris)
        if ([0, 401].includes(e.status)) throw e; let n = 0, der = e; X.forEach(x => { x.sha = ""; });
        for (const x of X) {
          try { for (let i = 0; !x.sha; i++) { placer([x], await arbre(true)); try { x.sha = await GH.ecrire(x.chemin, b64(await x.f.arrayBuffer()), undefined, `Hub : ajout de ${x.chemin}`); } catch (y) { if (i > 2 || ![409, 422].includes(y.status)) throw y; } } }
          catch (y) { x.erreur = (der = y).message; } pas(++n);
        }
        if (!X.some(x => x.sha)) throw der;
      }
      const ok = X.filter(x => x.sha), N = ok.map(x => ({ path: x.chemin, sha: x.sha, size: x.f.size })), C = new Set(N.map(x => x.path)), avant = T.filter(x => !C.has(x.path)), memes = FICHIERS.connait(avant); ARBRE.items = avant.concat(N); FICHIERS.source = memes ? ARBRE.items : T; DOCS.items = null;
      FICHIERS.base = FICHIERS.base.filter(x => !C.has(x.path)).concat(N); FICHIERS.etat = "ok"; FICHIERS.erreur = "";
      inscrireCours(ok.map(x => ({ chemin: x.chemin, nom: x.f.name }))); FICHIERS.garderCopie(); r = { ok: N.map(n => n.path), dossier };
      const rates = X.filter(x => !x.sha); echec = [souci, rates.length && `Pas envoyé : ${rates.slice(0, 4).map(x => x.f.name).join(", ")}${rates.length > 4 ? "…" : ""}`].filter(Boolean).join(" "); FICHIERS.depot = echec ? { echec, fichiers: rates.map(x => x.f), dossier, repris: rates } : null;
    } catch (e) { FICHIERS.depot = { echec: `Rien n’a été envoyé. ${e.message}.`, fichiers, dossier, repris: X }; ARBRE.items = null; } // la réponse a pu se perdre après l'écriture : la liste sera relue
    M.documents.envoi = false; FICHIERS.dire({ liste: 1, depose: r }); FICHIERS.programmer();
  },
  /* Contenu d'un fichier, à la demande ; les derniers lus restent en mémoire le temps de la session */
  lus: new Map(),
  octets(k) {
    const f = FICHIERS.fiche(k), cle = f?.sha || k, L = FICHIERS.lus; if (!GH.pret || !f) return Promise.reject(Error("Fichier introuvable"));
    if (!L.has(cle)) { const p = GH.api(GH.u(FICHIERS.reel(k) || k) + GH.ref(), { brut: true }).then(r => r.arrayBuffer()); p.taille = f.size || 0; p.catch(() => L.delete(cle)); L.set(cle, p); }
    else { const p = L.get(cle); L.delete(cle); L.set(cle, p); }
    while (L.size > 1 && (L.size > 8 || [...L.values()].reduce((a, p) => a + p.taille, 0) > 4e7)) L.delete(L.keys().next().value);
    return L.get(cle).then(b => b.slice(0)); // une copie : le lecteur de PDF garde celle qu'on lui donne
  }
};
addEventListener("online", () => FICHIERS.reveil());
document.addEventListener("visibilitychange", () => { if (document.hidden) FICHIERS.envoyer(); else FICHIERS.reveil(); });
/* « Enregistré » compte aussi les rangements et les ajouts de fichiers */
{ const base = PONT.synchro; PONT.synchro = () => { const s = base(), n = FICHIERS.reste().length; return s.k !== "ok" ? s : n && FICHIERS.panne ? { t: "Hors ligne, tes ajouts partiront plus tard", k: "souci" } : n || FICHIERS.depot?.en ? { t: "Enregistrement…", k: "envoi" } : s; }; }

/* ---------- mes sites : les fiches de type « site » de data/projects.json, comme dans la vue d'avant ---------- */
const SITES_OTES = {}; // une fiche retirée, entière, pour « Annuler »
const versSite = p => ({ id: p.id, n: p.nom || "", u: p.liens?.site || "", d: p.liens?.depot || "", o: p.objectif || "", mj: p.derniere_maj || "" });
const ecrireSites = (avant, apres) => {
  const A = new Map(tab(avant).map(s => [s.id, s])), B = new Map(tab(apres).map(s => [s.id, s])), P = D.projects.projets = projets();
  for (const id of A.keys()) if (!B.has(id)) { const i = P.findIndex(p => p.id === id); if (i >= 0) SITES_OTES[id] = { i, p: P.splice(i, 1)[0] }; }
  for (const [id, s] of B) {
    let p = projet(id); const g = SITES_OTES[id], a = A.get(id) || (g ? versSite(g.p) : {}), dif = k => a[k] !== s[k]; if (A.has(id) && p && !["n", "u", "d", "o", "mj"].some(dif)) continue;
    if (!p) { p = g?.p || { id, nom: "", type: "site", statut: "actif", objectif: "", resume: "", decisions: [], points_ouverts: [], prochaines_actions: [], fichiers_cles: [], liens: { projet_claude: "", depot: "", site: "" }, tags: [], liens_projets: [], derniere_maj: "", icone: "auto" }; P.splice(g ? Math.min(g.i, P.length) : P.length, 0, p); }
    delete SITES_OTES[id]; if (dif("n")) p.nom = s.n; if (dif("o")) p.objectif = s.o; if (dif("mj")) p.derniere_maj = s.mj; // seulement ce qui a changé ici : un autre appareil a pu changer le reste
    p.liens = { ...p.liens, ...(dif("u") ? { site: s.u } : {}), ...(dif("d") ? { depot: s.d } : {}) };
  }
  sauver("projects");
};
/* La couleur du site, celle de sa fiche dans la vue d'avant ; rien d'autre qu'un code couleur n'entre dans la page */
const couleurSite = id => { const c = couleurDe(projet(id) || { type: "site" }); return /^#[0-9a-f]{3,8}$/i.test(c) ? c : ""; };
PONT.ajouter({
  donnees() {
    return { docs: FICHIERS.docs(), sites: sitesTous().map(p => ({ id: p.id, r: p.resume || "", st: p.statut || "", f: tab(p.prochaines_actions), tg: tab(p.tags), lo: urlSure(p.logo), im: /^assets\/logos\/[\w-]+\.\w+$/.test(p.logo || "") ? p.logo.replace(/\.\w+$/, "-apercu.jpg") : "" })) };
  },
  etat: () => ({ dm: { ...FICHIERS.dm }, dn: [...FICHIERS.vides], si: sitesTous().map(versSite) }),
  ecrire: { dm: (avant, apres) => FICHIERS.vouloir(apres || {}), dn: (avant, apres) => { FICHIERS.vides = tab(apres); FICHIERS.noter(); }, si: ecrireSites }
});

/* ===== 70-patrimoine.js ===== */
/* ---------- patrimoine : le coffre (PAT, dans app.js) ⇄ l'écran ---------- */
/* Le coffre s'ouvre pendant que l'écran est là : rien ne passe par donnees(), l'écran relit PATRI à chaque dessin. Les calculs
   (total, change, budget, charges fixes) sont ceux de app.js. Une modification passe par PATRI.modifier(f), qui enregistre et
   rend un numéro ; ce numéro va dans S.pver, et « Annuler », qui remet l'ancien, retire cette modification et elle seule. */
const PATRI = {
  v: 0, etapes: {}, change: () => {}, page: () => false, deposer: () => {}, // les trois derniers sont fournis par l'écran
  TYPES: { courant: ["Quotidien", "var(--c-reseau)"], epargne: ["Épargne", "var(--orange)"], courtage: ["Bourse", "var(--c-cours)"], autre: ["Autre", "var(--c-autre)"] },
  cent: x => Math.round(x * 100) / 100,
  auj: () => isoJour(new Date()),
  oublier() { PATRI.etapes = {}; },
  modifier(f) { const avant = JSON.stringify(PAT.d); f(PAT.d); patSauver(); PATRI.etapes = { [PATRI.v]: avant, [PATRI.v + 1]: JSON.stringify(PAT.d) }; return ++PATRI.v; },
  revenir(de, a) { // si un autre appareil a écrit entre-temps, ses ajouts restent
    const A = PATRI.etapes[de], B = PATRI.etapes[a]; if (de === a || !A || !B || !PAT.d) return;
    patRemplacer(patFusion(JSON.parse(A), JSON.parse(B), PAT.d)); PATRI.v = a; PATRI.etapes = {}; patSauver();
  },

  /* ---------- lire ---------- */
  comptes: () => tab(PAT.d?.comptes).map(c => ({ id: c.id, n: c.nom, t: PATRI.TYPES[c.type] ? c.type : "autre", s: c.solde, dv: c.devise || "EUR", d: c.solde_date || "", e: enEuros(c.solde, c.devise), vieux: !!c.solde_date && joursDepuis(c.solde_date) > 35, main: c.source !== "ibkr" })),
  synthese() {
    const net = patTotal(), auj = PATRI.auj(), H = tab(PAT.d.historique).filter(h => h.date < auj && h.total != null).map(h => ({ d: h.date, x: h.total })), C = PATRI.comptes(), il = n => { const j = new Date(); j.setDate(j.getDate() - n); return isoJour(j); };
    const ref = H.findLast(h => h.d <= il(30)) || H[0], par = new Map(); C.forEach(c => { if (c.e != null) par.set(c.t, (par.get(c.t) || 0) + c.e); });
    const de = il(183), k = H.findIndex(h => h.d >= de), T = k < 0 ? H.slice(-1) : H.slice(Math.max(0, k - 1)); T.push({ d: auj, x: net });
    return { net, C, sans: [...new Set(sansTaux().map(c => c.devise))], evo: ref ? { x: net - ref.x, d: ref.d, n: joursDepuis(ref.d) } : null, h: T,
      par: [...par].map(([t, x]) => [PATRI.TYPES[t][0], x, PATRI.TYPES[t][1]]).sort((a, b) => b[1] - a[1]), but: +PAT.d.perso?.objectif || 0, ops: tab(PAT.d.operations).length };
  },
  op: o => ({ id: o.id, n: !o.saisie && nomMarchand(cleMarchand(o.libelle)) || o.libelle || o.categorie, l: o.libelle || "", m: o.montant, dv: o.devise || "EUR", c: o.categorie, d: o.date, cpt: o.compte, main: !!o.saisie, solde: !!o.au_solde }),
  opDe: id => { const o = tab(PAT.d?.operations).find(x => x.id === id); return o ? PATRI.op(o) : null; },
  moisDe: n => decalMois(moisBudget(AUJ()), -n), // n mois avant le mois de budget en cours
  mois(m) {
    const b = budgetMois(m), p = persoPat(), H = b.O.filter(o => p.hors_budget.includes(o.categorie)), C = b.cats.map(([c, x]) => [c, x, p.budgets?.[c] || 0]);
    for (const [c, x] of Object.entries(p.budgets || {})) if (x > 0 && !C.some(q => q[0] === c)) C.push([c, 0, x]);
    const [du, au] = bornesMois(m), cp = comptesBudget(), prem = tab(PAT.d.operations).reduce((a, o) => cp.has(o.compte) && (!a || o.date < a) ? o.date : a, "");
    return { m, R: b.rev, D: b.dep, C, O: b.O.map(PATRI.op).sort((x, y) => y.d.localeCompare(x.d)), pl: -H.reduce((s, o) => s + (enEuros(o.montant, o.devise) ?? 0), 0), place: H.every(o => o.categorie === "Épargne et placements"), du, au, decale: jourDebut() > 1, prem: prem && moisBudget(prem) };
  },
  fixes() { const A = analyseBudget(6); return recurrents(A).filter(r => r.actif).map(r => ({ n: nomMarchand(r.k), x: r.moy, j: +A.ops.filter(q => cleMarchand(q.o.libelle) === r.k).reduce((a, q) => q.o.date > a ? q.o.date : a, "").slice(8) })); },
  moyenne: c => { const A = analyseBudget(6); return A.passes.length > 1 && A.moyCat.has(c) ? A.moyCat.get(c) : null; },
  plafond: c => +persoPat().budgets?.[c] || 0,
  cats: () => catsPat(),
  cle: p => p.compte + "|" + p.symbole,
  suivie(p) { // le cours du marché, quand l'onglet Marché suit cette valeur, dans la même devise, et qu'une part vaut bien son cours
    const t = valeurM(p.symbole); if (t?.cours == null || t.devise !== p.devise || !p.quantite || !p.prix || Math.abs(p.valeur / (p.quantite * p.prix) - 1) > .02) return null; return t;
  },
  places() {
    const L = tab(PAT.d.positions).map(p => { const t = valeurM(p.symbole), s = PATRI.suivie(p); return { k: PATRI.cle(p), s: p.symbole, n: p.nom || p.symbole, t: p.classe || "Autre", dv: p.devise || "EUR", q: p.quantite, p: p.prix, v: p.valeur, e: valPos(p) ?? 0, c: p.cout, g: p.pnl, ge: enEuros(p.pnl, p.devise), d: p.date || "", cpt: p.compte, j: t ? varP(t, "1J") : null, jd: t?.date_cours, neuf: s && s.date_cours > (p.date || "") && s.cours !== p.prix ? s : null }; }).sort((a, b) => b.e - a.e);
    const G = L.filter(p => p.ge != null), par = k => [...L.reduce((M, p) => M.set(p[k], (M.get(p[k]) || 0) + p.e), new Map())].sort((a, b) => b[1] - a[1]);
    const g = G.reduce((s, p) => s + p.ge, 0), mise = G.reduce((s, p) => s + p.e - p.ge, 0); return { L, T: L.reduce((s, p) => s + p.e, 0), g: G.length ? g : null, pc: mise > 0 ? g / mise * 100 : null, dv: par("dv"), ty: par("t"), d: L.reduce((a, p) => p.d && (!a || p.d < a) ? p.d : a, ""), neufs: L.filter(p => p.neuf) };
  },

  /* ---------- écrire (à l'intérieur de PATRI.modifier) ---------- */
  compte: (d, id) => d.comptes.find(c => c.id === id),
  bouger(d, id, x, date) { const c = PATRI.compte(d, id); if (!c || !x) return; c.solde = PATRI.cent((c.solde || 0) + x); if (date && date > (c.solde_date || "")) c.solde_date = date; },
  creerCompte(d, q) { const c = { id: PONT.id("c"), nom: q.nom, type: q.type || "courant", devise: q.devise || "EUR", solde: q.solde ?? null, solde_date: q.date || PATRI.auj(), source: q.source || "manuel" }; d.comptes.push(c); return c; },
  oterCompte(d, id) { d.comptes = d.comptes.filter(c => c.id !== id); d.operations = d.operations.filter(o => o.compte !== id); d.positions = d.positions.filter(p => p.compte !== id); if (Array.isArray(d.perso?.comptes_budget)) d.perso.comptes_budget = d.perso.comptes_budget.filter(i => i !== id); },
  creerOp(d, q) { d.operations.push({ id: PONT.id("o"), compte: q.compte, date: q.date, libelle: nettoyerLib(q.n) || q.c, montant: q.m, devise: PATRI.compte(d, q.compte).devise, categorie: q.c, saisie: true, ...(q.solde ? { au_solde: true } : {}) }); if (q.solde) PATRI.bouger(d, q.compte, q.m, q.date); },
  changerOp(d, id, ch) {
    const o = d.operations.find(x => x.id === id); if (!o) return; if (o.au_solde) PATRI.bouger(d, o.compte, -o.montant);
    if ("n" in ch) o.libelle = nettoyerLib(ch.n) || o.libelle; if ("m" in ch) o.montant = ch.m; if ("d" in ch) o.date = ch.d; if ("c" in ch) o.categorie = ch.c; if ("cpt" in ch) { o.compte = ch.cpt; o.devise = PATRI.compte(d, ch.cpt).devise; } if ("solde" in ch) ch.solde ? o.au_solde = true : delete o.au_solde;
    if (o.au_solde) PATRI.bouger(d, o.compte, o.montant, o.date);
  },
  oterOp(d, id) { const o = d.operations.find(x => x.id === id); if (o?.au_solde) PATRI.bouger(d, o.compte, -o.montant); d.operations = d.operations.filter(x => x !== o); },
  /* « Monoprix Paris » : les mots qui reconnaissent les opérations semblables, et ces opérations */
  motDe(n) { const M = motsLib(n).trim().split(" ").filter(m => m.length > 2 && !MOTS_VIDES_LIB.test(m) && !/^\d+$/.test(m)), m2 = M.slice(0, 2).join(" "); return m2 && motsLib(n).includes(motsLib(m2)) ? m2 : M[0] || ""; },
  semblables: (id, c) => { const o = tab(PAT.d.operations).find(x => x.id === id), mot = o && PATRI.motDe(o.libelle); return mot ? { mot, n: PAT.d.operations.filter(x => x.id !== id && x.categorie !== c && motsLib(x.libelle).includes(motsLib(mot))).length } : { mot: "", n: 0 }; },
  regle(d, mot, categorie) { d.regles = [{ mot, categorie }, ...tab(d.regles).filter(r => r.mot !== mot)]; d.operations.forEach(o => { if (motsLib(o.libelle).includes(motsLib(mot))) o.categorie = categorie; }); },
  perso(d, ch) { d.perso = { ...(d.perso || {}), ...ch }; },
  plafonner(d, c, x) { const b = { ...(d.perso?.budgets || {}) }; x > 0 ? b[c] = PATRI.cent(x) : delete b[c]; PATRI.perso(d, { budgets: b }); },
  part: p => p.quantite && p.prix && Math.abs(p.valeur / (p.quantite * p.prix) - 1) > .02 ? p.valeur / (p.quantite * p.prix) : 1, // une option vaut cent fois son cours
  valoriser(p, part = 1) { p.valeur = PATRI.cent((p.quantite || 0) * (p.prix || 0) * part); if (p.cout != null) p.pnl = PATRI.cent(p.valeur - p.cout); else delete p.pnl; },
  enDevise: (x, de, vers) => { const e = enEuros(x, de), t = taux(vers); return e == null || t == null ? 0 : e * t; },
  creerPos(d, q) { // la même valeur dans le même compte : les parts s'ajoutent
    const p = { compte: q.compte, symbole: q.s, nom: q.n, classe: q.t || "Actions", devise: q.dv, quantite: q.q, prix: q.p, cout: q.c ?? null, date: q.d || PATRI.auj(), saisie: true }, x = d.positions.find(y => PATRI.cle(y) === PATRI.cle(p)); let avant = 0;
    if (x) { avant = x.valeur || 0; p.quantite = PATRI.arr(p.quantite + (x.quantite || 0)); p.cout = p.cout != null && x.cout != null ? p.cout + x.cout : null; Object.assign(x, p, { nom: x.nom || p.nom, classe: x.classe || p.classe }); PATRI.valoriser(x); } else { PATRI.valoriser(p); d.positions.push(p); }
    if (q.solde) PATRI.bouger(d, q.compte, PATRI.enDevise((x || p).valeur - avant, q.dv, PATRI.compte(d, q.compte).devise), PATRI.auj());
  },
  arr: x => Math.round(x * 1e8) / 1e8,
  changerPos(d, k, ch, solde) {
    const p = d.positions.find(x => PATRI.cle(x) === k); if (!p) return; const v = p.valeur || 0, part = PATRI.part(p); if ("q" in ch) { if (p.cout != null && p.quantite) p.cout = PATRI.cent(p.cout / p.quantite * ch.q); p.quantite = ch.q; } if ("p" in ch) { p.prix = ch.p; p.date = ch.d || PATRI.auj(); } if ("r" in ch) p.cout = ch.r == null ? null : PATRI.cent(ch.r * (p.quantite || 0)); // r : le prix payé par part
    PATRI.valoriser(p, part); if (solde) PATRI.bouger(d, p.compte, PATRI.enDevise(p.valeur - v, p.devise, PATRI.compte(d, p.compte)?.devise), PATRI.auj());
  },
  oterPos(d, k) { d.positions = d.positions.filter(p => PATRI.cle(p) !== k); },
  auxCours(d) { // les lignes que le Marché suit passent à son dernier cours, et le solde du compte suit
    for (const p of d.positions) { const t = PATRI.suivie(p); if (!t || !(t.date_cours > (p.date || "")) || t.cours === p.prix) continue; const v = p.valeur, g = p.pnl; p.prix = t.cours; p.valeur = PATRI.cent(p.quantite * t.cours); if (p.cout != null) p.pnl = PATRI.cent(p.valeur - p.cout); else if (g != null) p.pnl = PATRI.cent(g + p.valeur - v); p.date = t.date_cours; PATRI.bouger(d, p.compte, PATRI.enDevise(p.valeur - v, p.devise, PATRI.compte(d, p.compte)?.devise), t.date_cours); }
  },

  /* ---------- relevés : lus ici, dans le navigateur ; app.js sait lire les CSV, les OFX et les relevés Interactive Brokers ---------- */
  async lire(f) {
    const txt = await lireTexte(f), e = ext(f.name), I = { nom: f.name };
    if (["ofx", "qfx"].includes(e) || /<OFX>/i.test(txt.slice(0, 2000))) return { ...I, sorte: "releve", source: "ofx", R: lireOFX(txt) };
    if (/^\ufeff?"?Statement"?,"?Header/m.test(txt.slice(0, 400)) || /^Open Positions,Header/m.test(txt)) return { ...I, sorte: "ibkr", I: lireIBKR(txt) };
    if (!["csv", "txt"].includes(e)) return null; const P = analyserReleve(lireCSV(txt)); return { ...I, sorte: "releve", source: "csv", P, R: opsReleve(P) };
  },
  relire: q => { q.R = opsReleve(q.P); },
  soldeDepasse(q, id) { // un vieux relevé : le compte a déjà un solde plus récent, on ne propose pas de revenir en arrière
    const c = PATRI.compte(PAT.d, id), j = q.R.soldeDate; if (!c || c.solde == null || !j) return false; const O = PAT.d.operations.filter(o => o.compte === id);
    return O.some(o => !o.saisie && o.date > j) || ((c.solde_date || "") > j && !O.some(o => o.au_solde && o.date === c.solde_date)); // une opération tapée avance la date du solde sans le rendre plus sûr
  },
  entetes: P => P.iE >= 0 ? P.L[P.iE].map((h, i) => h || `Colonne ${i + 1}`) : (P.L[0] || []).map((_, i) => `Colonne ${i + 1}`),
  compteDe(q) { // le compte le plus probable
    const C = tab(PAT.d.comptes); if (q.sorte === "ibkr") return C.find(c => c.type === "courtage" && /interactive|ibkr/i.test(c.nom))?.id || "";
    const L = C.filter(c => c.type !== "courtage"); return L.find(c => norm(q.nom).includes(norm(c.nom).split(" ")[0]))?.id || (L.length === 1 ? L[0].id : "");
  },
  cles: L => { const n = new Map(); return L.map(o => { const k = cleOp(o), i = (n.get(k) || 0) + 1; n.set(k, i); return k + "#" + i; }); },
  neuves: (ops, id) => { const deja = new Set(PATRI.cles(tab(PAT.d.operations).filter(o => o.compte === id))); return PATRI.cles(ops).filter(k => !deja.has(k)).length; },
  importer(d, q, id, nom, type, solde) {
    const R = q.R, c = PATRI.compte(d, id) || PATRI.creerCompte(d, { nom, type, devise: R.devise, source: q.source }), avant = new Set(d.operations);
    ajouterOps(c, R.ops); const A = d.operations.filter(o => !avant.has(o)), pris = new Set(); let reunies = 0;
    for (const m of d.operations.filter(o => o.saisie && o.compte === c.id)) { // tapée à la main, puis lue dans le relevé : une seule reste, avec ta catégorie
      const o = A.find(x => !pris.has(x) && x.montant === m.montant && Math.abs(deIso(x.date) - deIso(m.date)) < 4 * 864e5); if (!o) continue; pris.add(o); o.categorie = m.categorie; d.operations.splice(d.operations.indexOf(m), 1); reunies++;
    }
    if (solde != null) { // celui du relevé vaut à sa date : les opérations tapées ensuite s'y ajoutent ; un solde tapé est celui d'aujourd'hui
      const lu = R.solde != null && Math.abs(solde - R.solde) < .005 && R.soldeDate; c.solde = solde; c.solde_date = lu || PATRI.auj();
      if (lu) d.operations.filter(o => o.compte === c.id && o.au_solde && o.date > lu).forEach(o => PATRI.bouger(d, c.id, o.montant, o.date));
    }
    c.source = q.source; c.import = PATRI.auj(); return { n: A.length, reunies };
  },
  importerIbkr(d, q, id, nom) {
    const I = q.I, base = I.base || "EUR", j = I.date || PATRI.auj(), c = PATRI.compte(d, id) || PATRI.creerCompte(d, { nom, type: "courtage" }); c.devise = base; c.type = "courtage";
    d.positions = d.positions.filter(p => p.compte !== c.id).concat(I.positions.map(p => ({ ...p, compte: c.id, date: j })), I.liquidites.filter(l => l.montant).map(l => ({ compte: c.id, symbole: l.devise, nom: "Liquidités " + l.devise, classe: "Liquidités", devise: l.devise, quantite: null, prix: null, valeur: l.montant, date: j })));
    const nav = PATRI.navIbkr(I); if (nav != null) { c.solde = nav; c.solde_date = j; } c.source = "ibkr"; c.import = PATRI.auj();
  },
  navIbkr: I => I.nav ?? (I.cash != null ? I.cash + I.positions.reduce((a, p) => a + (p.devise === (I.base || "EUR") ? p.valeur : PATRI.enDevise(p.valeur, p.devise, I.base || "EUR")), 0) : null),
  cherche(q) { const s = sansAccents(q).trim(); return s.length < 2 ? [] : tab(D.market?.tickers).filter(t => t.cours != null && ["Actions", "ETF", "Secteurs", "Styles et facteurs"].includes(t.groupe) && (sansAccents(t.nom).split(/[\s(]+/).some(m => m.startsWith(s)) || sansAccents(t.symbole).startsWith(s))).slice(0, 4).map(t => ({ s: t.symbole, n: String(t.nom).replace(/\s*\([A-Z0-9.]{2,6}\)$/, ""), p: t.cours, dv: t.devise, d: t.date_cours, t: t.groupe === "Actions" ? "Actions" : "ETF" })); }
};
PONT.ajouter({
  etat: () => ({ pver: PATRI.v, mm: R.patMasque ? 1 : 0 }),
  ecrire: { pver: (avant, apres) => { if (apres !== PATRI.v) PATRI.revenir(avant, apres); }, mm: (avant, apres) => { R.patMasque = !!apres; sauverReglages(); } }
});
{ // au bas du menu et sur l'Accueil : l'enregistrement du coffre compte aussi
  const autres = PONT.synchro; PONT.synchro = () => {
    const s = autres(), e = PAT.erreur || ""; if (PAT.etat !== "ouvert" || !(PAT.attente || PAT.autreCode)) return s; const att = PAT.attente ? [...s.att, "patrimoine"] : s.att;
    if (s.q || ACTU.en) return { ...s, att, t: s.q === "hors" && att.length ? "Hors ligne, tes ajouts partiront plus tard" : s.t };
    if (PAT.autreCode) return { t: "Patrimoine : tape ton nouveau code", k: "souci", q: "code", att };
    if (!e) return { t: "Enregistrement…", k: "envoi", att };
    return /^Jeton/.test(e) ? { t: "Jeton refusé ou expiré", k: "souci", q: "jeton", att } : /^(Accès|Introuvable)/.test(e) ? { t: "GitHub refuse l’accès", k: "souci", q: "acces", att } : { t: "Patrimoine pas encore envoyé", k: "souci", q: /^Pas de connexion/.test(e) ? "hors" : "github", att };
  };
}

/* ===== 80-general.js ===== */
/* ---------- profil, réglages, connexion, copie des données ---------- */
/* Où va chaque réglage : le thème, le verrouillage, la langue et les cours à l'ouverture dans R (hub.reglages, partagés avec
   l'ancienne vue) ; le quatrième onglet dans les préférences de l'interface ; le profil dans data/profil.json (dépôt privé). */
const PONT_GEN = {
  THEMES: { light: "clair", dark: "nuit", auto: "auto" }, EDT: "SKEMA (page My Calendar)", occupe: false, coffre: null,
  ouverte: () => S.vue, // la vue d'avant affichée, s'il y en a une (dans l'interface, S est autre chose)
  masquees: () => tab(R.masquees), // les vues que les réglages d'avant ont masquées
  jeux: () => Object.keys(JEUX).filter(n => JEUX[n].prive && M[n]),
  nomJeu: n => ({ projects: "Projets et sites", networking: "Réseau", courses: "Cours", calendrier: "Calendrier", "morning-brief": "Briefs", offres: "Offres", "marche-perso": "Marché", profil: "Profil", annuaire: "Annuaire", patrimoine: "Patrimoine" })[n] || JEUX[n].nom,
  nombre: x => Number.isFinite(x) ? x : null, // un champ attendu en nombre et qui n'en est pas un ne passe pas à l'écran
  date(s) { const d = s ? new Date(s) : null; return d && !isNaN(d) ? `${isoJour(d)}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}` : /^\d{4}-\d\d-\d\d(T\d\d:\d\d)?/.exec(s || "")?.[0] || ""; }, // une date illisible ne passe pas telle quelle à l'écran
  /* Ce qui n'est pas parti (réseau coupé, GitHub en panne) repart tout seul, et ce qui n'a pas pu être lu est relu */
  async reprendre() {
    if (S.demo || !GH.pret || PONT_GEN.occupe || ACTU.en || navigator.onLine === false) return;
    const L = PONT_GEN.jeux().filter(n => M[n].erreur && !M[n].envoi && !/^Jeton/.test(M[n].erreur)); if (!L.length) return; // un jeton refusé le restera : on ne frappe pas à la porte toutes les minutes
    PONT_GEN.occupe = true; try { await Promise.all(L.map(n => M[n].attente ? envoyer(n) : chargerJeu(n))); } finally { PONT_GEN.occupe = false; }
    rendreNav(); if (L.some(n => !M[n].erreur)) NEUF.relire();
  },
  /* « Actualiser » : ce qui attend part d'abord, puis tout est relu */
  async actualiser() {
    if (S.demo) return toast("C'est un exemple : il n'y a rien à relire"); if (ACTU.en || PONT_GEN.occupe) return;
    if (navigator.onLine === false) return toast("Pas de connexion. Tu vois la dernière copie gardée ici.");
    PONT_GEN.occupe = true; try { await Promise.all(PONT_GEN.jeux().filter(n => M[n].attente && !M[n].envoi).map(n => envoyer(n))); } finally { PONT_GEN.occupe = false; }
    if (PAT.etat === "ouvert") PAT.attente ? patEnvoyer() : patRelire().then(x => PATRI.change(x)); // le coffre aussi
    await actualiserTout();
  },
  /* Un jeton expire. Le remplacer sur place garde tout : la copie, ce qui attend, le code de protection. */
  async changerJeton(jeton, code) {
    try { await dechiffrer(GH.cfg.jetonChiffre, code); } catch { throw new Error("Ce n’est pas ton code de protection."); }
    try { await (await GH.api("", { jeton })).json(); await GH.api("contents/data" + GH.ref(), { jeton }).catch(e => { if (e.status !== 404) throw e; }); } // 404 : dépôt encore vide
    catch (e) { throw new Error(e.status === 401 ? "GitHub refuse ce jeton. Vérifie qu’il est copié en entier." : e.status === 404 || e.status === 403 ? `Ce jeton n’a pas accès à ${GH.cfg.proprietaire}/${GH.cfg.depot}.` : "Pas de connexion. Réessaie quand tu as du réseau."); }
    GH.cfg = { ...GH.cfg, jetonChiffre: await chiffrer({ jeton }, code), code_v: 2 }; GH.jeton = jeton; LS.ecrire("hub.depot", GH.cfg); PONT_GEN.actualiser();
  },
  /* Verrouiller : attend la fin d'un envoi en cours, sinon verrouiller() ne ferait rien sans le dire */
  async verrouiller() { for (let i = 0; i < 40 && Object.values(M).some(m => m?.envoi); i++) await attendre(250); return verrouiller(); },
  /* La copie : toutes les données lisibles, plus le patrimoine tel qu'il est au dépôt (il reste chiffré) */
  preparerCopie() {
    const ici = () => { const c = LS.lire("hub.cache.patrimoine", null); return estChiffre(c) ? c : c?.brouillon; }; // pas de réponse, ou plus d'accès au dépôt : la copie gardée ici
    PONT_GEN.coffre = Promise.race([GH.lire(PAT_FICHIER).then(r => r ? JSON.parse(r.texte) : ici()), attendre(6000).then(ici)]).catch(ici);
  },
  async copie() {
    const coffre = await PONT_GEN.coffre; // sa lecture peut durer plus que la feuille : sans attendre, la copie partirait sans lui
    const donnees = Object.fromEntries(PONT_GEN.jeux().map(n => [n, D[n]])), nom = `hub-copie-${isoJour(new Date())}.json`;
    const f = new File([JSON.stringify({ hub_copie: 1, le: new Date().toISOString(), donnees, ...(estChiffre(coffre) ? { patrimoine_chiffre: coffre } : {}) }, null, 1)], nom, { type: "application/json" });
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [f] })) try { await navigator.share({ files: [f] }); return "partage"; } catch (e) { if (e.name === "AbortError") return ""; }
    telecharger(nom, await f.text()); return "fichier";
  }
};
PONT.PREFS.push("b4"); // le quatrième onglet : un choix d'affichage, propre à cet appareil
addEventListener("online", () => PONT_GEN.reprendre());
addEventListener("offline", () => { if (NEUF.ui) rendreNav(); });
document.addEventListener("visibilitychange", () => { if (!document.hidden) PONT_GEN.reprendre(); });
setInterval(() => { if (!document.hidden) PONT_GEN.reprendre(); }, 60000);
PONT.ajouter({
  donnees(R) {
    const date = PONT_GEN.date;
    return { maj: { marche: date(D.market?.derniere_maj), offres: date(BOT.donnees?.etat?.last_run) || isoJour(new Date()), reseau: REGLES.releve(D.networking?.jour?.genere_at || D.networking?.maj, D.networking?.jour?.date), brief: R.briefs?.[0]?.d || "" }, profil: { p: PROFIL().prenom || "", e: PROFIL().ecole || "" } };
  },
  etat: () => ({
    th: Object.keys(PONT_GEN.THEMES).find(k => PONT_GEN.THEMES[k] === R.theme) || "auto", mm: R.patMasque ? 1 : 0, bilan: [],
    rg: { am: R.marche.auto === false ? 0 : 1, v: R.verrouMin || 15, l: LANGUE() },
    pr: { p: PROFIL().prenom || "", e: PROFIL().ecole || "", edt: importSkema() ? 1 : 0, bot: PROFIL().depot_bot || "" }
  }),
  ecrire: {
    th(avant, apres) { R.theme = PONT_GEN.THEMES[apres] || "auto"; sauverReglages(); appliquerTheme(); },
    rg(avant, apres) {
      if (apres.v !== avant.v) { R.verrouMin = apres.v; activite(); }
      if (!!apres.am !== !!avant.am) R.marche.auto = !!apres.am;
      if (apres.l !== avant.l) R.langue = apres.l;
      sauverReglages();
    },
    pr(avant, apres) {
      const P = D.profil = { ...PROFIL(), version: 1 }, mis = (k, v) => { P[k] = v; };
      if (apres.p !== avant.p) mis("prenom", apres.p); if (apres.e !== avant.e) mis("ecole", apres.e); if (apres.edt !== avant.edt) mis("import_edt", apres.edt ? "skema" : "");
      if (apres.bot !== avant.bot) { mis("depot_bot", apres.bot); BOT.erreur = ""; if (GH.pret) lireBot(true).then(() => NEUF.relire()).catch(() => {}); }
      sauver("profil"); appliquerProfil();
    }
  }
});

function creerInterface(racine, HOTE, R0, reprise) {
/* ===== 00-entree.js ===== */
/* ---------- la page ---------- */
/* racine : l'arbre isolé où vit l'interface ; HOTE : l'élément qui le porte ; R0 : les données (voir pont/) ; reprise : où l'on en était. */
const FIN = new AbortController(); // à la fin de cette interface (données relues), tout ce qu'elle écoute s'arrête
const addEventListener = (t, f, o) => window.addEventListener(t, f, { ...(typeof o === "object" ? o : { capture: !!o }), signal: FIN.signal });
const removeEventListener = (t, f, o) => window.removeEventListener(t, f, o);
const setInterval = (f, ms) => { const i = window.setInterval(f, ms); FIN.signal.addEventListener("abort", () => window.clearInterval(i)); return i; };
const cible = e => e.composedPath?.()[0] || e.target; // vu de la fenêtre, un événement ne dit que « HOTE » : voici le vrai élément
racine.innerHTML = `<style>${STYLE_INTERFACE}</style><div id="scene"><div id="tel">
  <div class="etat clair" id="etat"></div>
  <div id="vues"><main id="v-accueil" class="vue defile"></main><main id="v-cal" class="vue" hidden></main><main id="v-marche" class="vue defile" hidden></main><main id="v-tout" class="vue defile" hidden></main></div>
  <nav class="barre" id="barre" aria-label="Navigation"></nav><div id="pages"></div><div id="voile" data-a="fermer"></div>
  <div id="feuille" role="dialog" aria-modal="true" aria-label="Détail" tabindex="-1"></div><div id="toast" role="status"></div>
</div></div>`;

/* ===== 01-outils.js ===== */
/* ---------- outils ---------- */
const $ = (s, r = racine) => r.querySelector(s), $$ = (s, r = racine) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]).replace(/ (?=[?!:;»%])/g, "\u00a0").replace(/« /g, "«\u00a0");
const pad = n => String(n).padStart(2, "0"), borne = (x, a, b) => Math.max(a, Math.min(b, x));
const J = i => { const [a, m, j] = i.split("-").map(Number); return new Date(a, m - 1, j, 12); };
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const plus = (i, n) => { const d = J(i); d.setDate(d.getDate() + n); return iso(d); };
const ecart = (a, b) => Math.round((J(b) - J(a)) / 864e5);
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const maj1 = s => s[0].toUpperCase() + s.slice(1);
const num = i => { const n = J(i).getDate(); return n === 1 ? "1er" : String(n); };
const long = i => `${JOURS[J(i).getDay()]} ${num(i)} ${MOIS[J(i).getMonth()]}`;
const MC = ["janv.", "févr.", "mars", "avril", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const court = i => `${JOURS[J(i).getDay()].slice(0, 3)}. ${num(i)} ${MC[J(i).getMonth()]}`;
const hm = m => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
const duree = m => m < 60 ? `${m}\u00a0min` : `${Math.floor(m / 60)}\u00a0h${m % 60 ? "\u00a0" + pad(m % 60) : ""}`;
const sans = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const pl = (n, s, p = s + "s") => `${n} ${n > 1 ? p : s}`;
const prixf = (x, d = 2) => x.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }).replace(/\u202f/g, "\u00a0");
const P = n => `<svg class="p" viewBox="0 0 24 24" aria-hidden="true">${{
  sites: '<rect x="3" y="4.500" width="18" height="15" rx="2.500"/><path d="M3 9.500h18M6.200 7h.01M8.800 7h.01"/>', code: '<path d="M8.500 7.500 4 12l4.500 4.500M15.500 7.500 20 12l-4.500 4.500"/>',
  actu: '<path d="M20 11a8 8 0 0 0-14.6-3.5L4 9.500M4 5v4.500h4.500M4 13a8 8 0 0 0 14.6 3.500L20 14.500M20 19v-4.500h-4.5"/>', robot: '<rect x="4.5" y="8.5" width="15" height="11" rx="3"/><path d="M12 8.500V5M9 13v1.500M15 13v1.500M2.5 13v3M21.5 13v3"/><circle cx="12" cy="3.8" r="1.2"/>',
  cadenas: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.5"/>', visage: '<path d="M4 8.500V6.500A2.5 2.5 0 0 1 6.5 4h2M15.5 4h2A2.5 2.5 0 0 1 20 6.500v2M20 15.500v2a2.5 2.5 0 0 1-2.5 2.500h-2M8.5 20h-2A2.5 2.5 0 0 1 4 17.500v-2M9 9v1.500M15 9v1.500M12 9v4h-1M9 15.500c1.8 1.4 4.2 1.4 6 0"/>',
  copie: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 5.500V5A1.5 1.5 0 0 0 14 3.500H5A1.5 1.5 0 0 0 3.5 5v9A1.5 1.5 0 0 0 5 15.500h.5"/>', contact: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><circle cx="12" cy="10" r="2.6"/><path d="M7.5 17c.5-2 2.3-3.2 4.5-3.200s4 1.2 4.5 3.2"/>', envoi: '<path d="M12 15.500V4M7.5 8 12 3.5 16.5 8M4.5 14v4.500a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V14"/>',
  oeil: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>', oeilx: '<path d="M4 4l16 16M9.5 5.800A9.5 9.5 0 0 1 12 5.500c6 0 9.5 6.5 9.5 6.500a17 17 0 0 1-3 3.800M6 7.500A17 17 0 0 0 2.5 12S6 18.5 12 18.500a9.5 9.5 0 0 0 4-.9"/>',
  accueil: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h4.5v-5.5h4V20h4.5V9.5"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  marche: '<path d="M3.5 20h17"/><path d="m4.5 15.5 4.5-4.5 3.5 3 7-7.5"/><path d="M15 6.5h4.5V11"/>',
  tout: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>', plus: '<path d="M12 5v14M5 12h14"/>',
  bas: '<path d="m6 9 6 6 6-6"/>', droite: '<path d="m9 6 6 6-6 6"/>', gauche: '<path d="m15 6-6 6 6 6"/>',
  loupe: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>', points: '<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>',
  ok: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', croix: '<path d="M6 6l12 12M18 6 6 18"/>',
  cours: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v5c3.2 2.4 7.8 2.4 11 0v-5"/>',
  reseau: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 20c0-3.4 2.7-5.8 6-5.8s6 2.4 6 5.8"/><circle cx="17.2" cy="9.5" r="2.4"/><path d="M16.5 14.4c2.8.1 4.5 2.1 4.5 4.8"/>',
  offres: '<rect x="3.5" y="7.5" width="17" height="12.5" rx="2.2"/><path d="M9 7.5V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8v1.7M3.5 12.5h17"/>',
  patrimoine: '<path d="M4.5 7.5h14a2 2 0 0 1 2 2v8.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2H17"/><path d="M20.5 11h-4a2.75 2.75 0 0 0 0 5.5h4"/>',
  briefs: '<path d="M4.5 4.5h4v15h-4zM10.5 4.5h4v15h-4z"/><path d="m16.2 5.6 3.4-.9 3.1 14.1-3.4.9z"/>',
  dossier: '<path d="M3.5 6.5h6.5l2 2h8.5v10.5h-17z"/>', reglages: '<path d="M4 6.5h9M17 6.5h3M4 12h3M11 12h9M4 17.5h11M19 17.5h1"/><circle cx="15" cy="6.5" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  salle: '<path d="M3 9.5v5M6 7v10M18 7v10M21 9.5v5M6 12h12"/>', perso: '<path d="M5 9h11v6.5a3.5 3.5 0 0 1-3.5 3.5h-4A3.5 3.5 0 0 1 5 15.5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2M11.5 3.5v2"/>', drapeau: '<path d="M5.5 21V4M5.5 5h12.5l-2.5 4 2.5 4H5.5"/>',
  lieu: '<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>', crayon: '<path d="M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19z"/>', muette: '<path d="M6 16v-5a6 6 0 0 1 9.5-4.9M18 11v5l2 2H8M10 20.5a2 2 0 0 0 4 0M4 4l16 16"/>', pages: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
  cloche: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>', etoile: '<path d="m12 4 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>'
}[n]}</svg>`;

/* ===== 02-etat.js ===== */
/* ---------- données (préparées par pont/) ---------- */
const AUJ = iso(new Date()), DEBUT = plus(AUJ, -((J(AUJ).getDay() + 6) % 7) - 7 * 26), SEMAINES = 80, NJ = SEMAINES * 7, MAJ = R0.maj, JOUR_BOT = MAJ.offres.slice(0, 10);
const CLE_C = { Cours: "cours", Entretien: "entretien", Networking: "reseau", Perso: "perso", "Échéance": "echeance", Examen: "examen", CFA: "cfa", Salle: "salle", Pause: "pause", WoW: "wow", "Événement": "autre" };
const CATS = Object.fromEntries(R0.cats.map(c => [c, CLE_C[c] || R0.catCoul?.[c] || "autre"])); // une catégorie ajoutée garde la couleur choisie (#rrggbb)
const encreSur = h => { const [r, v, b] = [1, 3, 5].map(i => { const x = parseInt(h.slice(i, i + 2), 16) / 255; return x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; }), l = .2126 * r + .7152 * v + .0722 * b; return 1.05 / (l + .05) >= (l + .05) / .0573 ? "#fff" : "#10142B"; }; // blanc ou bleu nuit, le plus lisible des deux
const coul = c => { const k = CATS[c] || "autre"; return k[0] === "#" ? `--c:${k};--ct:${encreSur(k)}` : `--c:var(--c-${k});--ct:var(--t-${k})`; };
const fort = e => ["Examen", "Échéance", "Entretien"].includes(e.c);
const FIN_CAL = plus(DEBUT, NJ - 1), FERIE = {}; // jours fériés en France : les fixes, et ceux qui suivent Pâques
for (let a = +DEBUT.slice(0, 4); a <= +FIN_CAL.slice(0, 4); a++) {
  const b = a % 19, c = Math.floor(a / 100), d = a % 100, h = (19 * b + c - (c >> 2) - Math.floor((8 * c + 13) / 25) + 15) % 30, l = (32 + 2 * (c % 4) + 2 * (d >> 2) - h - d % 4) % 7, m = Math.floor((b + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114; // calcul grégorien
  const P = `${a}-${pad(Math.floor(n / 31))}-${pad(n % 31 + 1)}`; for (const [k, t] of [[1, "Lundi de Pâques"], [39, "Ascension"], [50, "Lundi de Pentecôte"]]) FERIE[plus(P, k)] = t;
  for (const [j, t] of [["01-01", "Jour de l’an"], ["05-01", "Fête du Travail"], ["05-08", "Victoire 1945"], ["07-14", "Fête nationale"], ["08-15", "Assomption"], ["11-01", "Toussaint"], ["11-11", "Armistice"], ["12-25", "Noël"]]) FERIE[`${a}-${j}`] ??= t;
}
const nouvelId = p => PONT.id(p);
const E0 = R0.ev, VAL = R0.val, PERIODES = ["1 jour", "1 semaine", "1 mois", "1 an"], COURBES = R0.courbes, CARTES = R0.cartes, BRIEFS = R0.briefs, ACTIONS = R0.actions, NOUV = R0.nouv;
const motsR = s => sans(s).replace(/['’‘`.]/g, "").replace(/[-/]/g, " "); // « d’affaires », « J.P. Morgan » : la ponctuation ne compte pas
const personne = ([id, n, e, p, v, s, di, rl, pa, no, k, , , sk, x]) => ({ id, n, e, p, v, s, di, rl, pa, no, k, sk, x: x || {}, z: motsR([n, e, p, v].join(" ")) }), CONTACTS = R0.contacts.map(personne), RELATIONS = R0.linkedin.map(personne);
const OFFRES = R0.offres.map(o => ({ ...o, z: motsR([o.t, o.s, o.v, o.c, o.f].join(" ")) }));
const COURS = R0.cours.map(t => ({ t }));

/* ---------- état ---------- */
const neuf = () => ({ ev: JSON.parse(JSON.stringify(E0)), masq: [], jour: "grille", sem: "blocs", ouvre: "accueil", faits: [], fav: ["^FCHI", "^GSPC", "FR10Y-FR", "EURUSD=X", "BZ=F", "GC=F"], per: 0, pv: 2, taille: 18, bilan: [], act: {}, of: {}, fo: { t: "imp", v: "voir", c: "", m: "", l: "", q: "" }, jns: {}, lus: {}, mo: "resume", ms: { actions: "indices", taux: "courbe", matieres: "energie" }, zs: "Europe", ti: "CAC 40", carte: "cac40", pays: "FR", stc: {}, rl: {}, re: "jour", dm: {}, pa: "synthese", pm: 0, mm: 0, th: "auto", b4: "marche", rg: { am: 1, di: 1, v: 15, l: "fr" } });
/* S : ce que montre l’écran. garder() le confie au pont, qui compare avec l’état d’avant et enregistre ce qui a changé. */
let S = { ...neuf(), ...PONT.prefs(), ...(reprise?.S || {}), ...PONT.etat() };
const DEPART_S = PONT.depart(S), garder = () => PONT.garder(S, DEPART_S);
let t0 = Date.now();
const mn = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };

/* ===== 03-agenda.js ===== */
/* ---------- agenda ---------- */
const tombe = (e, d) => e.d === d || (d > e.d && ((e.au && d <= e.au) || (!!e.rep && (!e.fin || d <= e.fin) && (e.rep === "m" ? d.slice(8) === e.d.slice(8) : e.rep === "a" ? d.slice(5) === e.d.slice(5) : ecart(e.d, d) % 7 === 0)))); // rep : 1 chaque semaine, "m" chaque mois, "a" chaque année ; sans fin, elle continue
const occ = (d, tout) => S.ev.filter(e => (tout || !S.masq.includes(e.c)) && tombe(e, d) && !(e.sauf || []).includes(d))
  .sort((a, b) => (a.h1 ?? -1) - (b.h1 ?? -1) || (a.h2 ?? 0) - (b.h2 ?? 0));
const aFaire = d => occ(d).filter(e => !S.faits.includes(e.id + "|" + d));
const noteDe = (e, d) => e.nd?.[d] ?? e.n, lies = (e, des = "") => S.ev.filter(x => x.s === e.id && !x.rep && x.d >= des);
const famille = id => { const I = new Set([id]); for (let n = 0; n !== I.size;) { n = I.size; S.ev.forEach(e => I.has(e.s) && I.add(e.id)); } return S.ev.filter(e => I.has(e.id)); };
const ev = id => S.ev.find(e => e.id === id);
const seances = e => { const L = []; for (let d = e.d; d <= (e.fin || FIN_CAL); d = plus(d, e.rep === 1 ? 7 : 1)) if (tombe(e, d) && !(e.sauf || []).includes(d)) L.push(d); return L; };
const ouLien = e => /^https?:/.test(e.l || ""), ouAdresse = e => /^\d+\s.*\b(rue|avenue|av|boulevard|bd|place|quai)\b/i.test(e.l || "");
const lieu = e => ouLien(e) ? "Visio" : (e.l || "").replace(/^[A-ZÀ-Ý][\wÀ-ÿ-]* Room\s+/, "Salle ");
const libres = (d, a = 540, b = 1140, min = 45) => { // trous de la journée, entre a et b
  if (d === AUJ) a = Math.max(a, Math.ceil(mn() / 30) * 30);
  const L = []; let c = a;
  for (const e of occ(d, 1)) { if (e.h1 == null) continue; if (e.h1 - c >= min) L.push([c, Math.min(e.h1, b)]); c = Math.max(c, e.h2); if (c >= b) break; }
  if (b - c >= min) L.push([c, b]);
  return L.filter(([x, y]) => y - x >= min);
};
const phraseJour = d => {
  const L = occ(d).filter(e => e.h1 != null); if (!L.length) return "";
  const auj = d === AUJ, reste = auj ? L.filter(e => e.h2 > mn()) : L, fin = Math.max(...L.map(e => e.h2));
  if (auj && !reste.length) { const n = occ(d).filter(e => e.h1 == null && e.c === "Échéance" && !S.faits.includes(e.id + "|" + d)).length; return n ? `Plus de rendez-vous, encore ${pl(n, "échéance")}.` : caches([d]) ? "Plus rien d’affiché." : "Journée finie."; }
  if (d < AUJ) return pl(L.length, "rendez-vous", "rendez-vous");
  const h0 = L[0].h1, avant = h0 >= 720 && (!auj || h0 > mn());
  return `${pl(reste.length, "rendez-vous", "rendez-vous")}${auj && reste.length < L.length ? (reste.length > 1 ? " restants" : " restant") : ""}${caches([d]) ? "" : avant ? `, libre jusqu’à ${hm(h0)}` : fin < 1440 ? `, libre dès ${hm(fin)}` : ""}`;
};

/* ---------- comprendre une phrase ---------- */
const finDemain = (h1, h2) => h2 <= 360 || (h1 >= 1080 && h2 <= 720); // une fin plus tôt que le début : le lendemain, pour une soirée ou un train de nuit
const lire = (txt, base) => {
  let r = txt.replace(/\u00a0/g, " ");
  const o = { d: null, h1: null, h2: null, c: null, l: "", rep: 0, doute: null };
  const prend = (re, f) => { const m = r.match(re); if (m) { const q = f(m); if (q !== false) r = r.slice(0, m.index) + " " + r.slice(m.index + m[0].length); } return !!m; };
  prend(/https?:\/\/\S+/i, m => { o.l = m[0].replace(/[.,;)]+$/, ""); });
  const NJS = "lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche", D = "(?:^|[\\s,(])", F = "(?=$|[\\s,.;:!?)])";
  r = r.replace(/(^|[\s,(])(lun|mar|mer|jeu|ven|sam|dim)(\.?)(?=\s+(?:(?:matin|midi|soir|apr[eè]s-midi)(?:$|[\s,.])|(?:(?:à|a|vers|d[èe]s|de|entre)\s+)?\d{1,2}(?:er)?\s*(?:$|[h:/,]|\d{1,2}\s*[h:]|janv|f[ée]v|mars|avr|mai|juin|juil|ao[uû]t|sept|oct|nov|d[ée]c)))/gi, (m, a, j, p, i, t) => (i && !p && j !== j.toLowerCase()) || /\b(?:en|la)$/i.test(t.slice(0, i)) ? m : a + JOURS.find(x => x.startsWith(j.toLowerCase())));
  const suivant = n => { const k = (JOURS.indexOf(n.toLowerCase()) - J(AUJ).getDay() + 7) % 7; return plus(AUJ, k || 7); };
  prend(new RegExp(D + "(?:tous les|chaque|les(?=\\s+(?:" + NJS + ")s(?:\\s*$|\\s*,|\\s+(?:et|de|à|d[èe]s|vers|matin|soir|\\d))))\\s+((?:" + NJS + ")s?(?:(?:\\s*,\\s*|\\s+et\\s+)(?:(?:les|chaque)\\s+)?(?:" + NJS + ")s?)*)" + F, "i"), m => { o.rep = 1; o.js = m[1].toLowerCase().match(new RegExp(NJS, "g")).map(suivant).sort(); o.d = o.js[0]; });
  prend(new RegExp(D + "(?:chaque semaine|toutes les semaines)" + F, "i"), () => { o.rep = 1; });
  prend(new RegExp(D + "(?:tous les\\s+(\\d{1,2})(?:er)?\\s+du mois|le\\s+(\\d{1,2})(?:er)?\\s+de chaque mois)" + F, "i"), m => { for (let i = 0; i < 62; i++) if (J(plus(AUJ, i)).getDate() === +(m[1] || m[2])) { o.d = plus(AUJ, i); return void (o.rep = "m"); } return false; });
  prend(new RegExp(D + "(?:chaque mois|tous les mois)" + F, "i"), () => { o.rep = "m"; }); prend(new RegExp(D + "(?:chaque ann[ée]e|tous les ans)" + F, "i"), () => { o.rep = "a"; });
  const H = "(\\d{1,2})\\s*(?:heures?|h|:(?=[0-5]\\d))\\s*([0-5]\\d)?", h = (a, b) => +a < 24 ? a * 60 + +(b || 0) : +a === 24 && !+b ? 1440 : null;
  r = r.replace(/(^|[\s,(])(?:(?:de|entre)\s+(\d{1,2})\s*(?:à|a|et|-|–)\s*|(\d{1,2})\s*[-–]\s*)(?=\d{1,2}\s*(?:h|:))/i, (m, a, b, c, i, t) => +(b || c) < 24 && !/(?:salle|amphi|bureau|quai|voie)\s*$/i.test(t.slice(0, i + a.length)) ? `${a}${b || c}h-` : m);
  const plage = prend(new RegExp(D + "(?:de\\s+|entre\\s+)?" + H + "\\s*(?:-|–|à|a|et|jusqu['’]à)\\s*" + H + F, "i"), m => { o.h1 = h(m[1], m[2]); o.h2 = h(m[3], m[4]); if (o.h1 > 1439) o.h1 = 0; });
  const moisN = "janvier|janv?\\.?|f[ée]vrier|f[ée]vr?\\.?|mars|avril|avr\\.?|mai|juin|juillet|juil\\.?|ao[uû]t|septembre|sept?\\.?|octobre|oct\\.?|novembre|nov\\.?|d[ée]cembre|d[ée]c\\.?", noM = x => MOIS.findIndex(y => sans(y).startsWith(sans(x).replace(".", ""))) + 1;
  const date = (j, m, a) => { for (const n of a ? [+a] : [-1, 0, 1].map(k => +AUJ.slice(0, 4) + k)) { const d = `${n}-${pad(m)}-${pad(j)}`; if (J(d).getDate() === +j && (a || d >= plus(AUJ, -60))) return d; } return null; }; // sans année : la plus proche, sans remonter à plus de deux mois
  const JN = "(?:(?:" + NJS + ")\\s+)?", periode = (a, b) => { if (!a || !b || a >= b) return false; o.d = a; o.au = b; };
  const debut = (j, m, b) => { for (let i = 0; b && i < (m ? 12 : 2); i++) { const x = J(b.slice(0, 8) + "01"); x.setMonth(x.getMonth() - i); const d = iso(x).slice(0, 8) + pad(j); if ((!m || x.getMonth() + 1 === m) && J(d).getDate() === +j && d < b) return d; } return null; }; // le début d'une période, d'après sa fin : « du 28 au 3 janvier » part de décembre
  prend(new RegExp(D + "du\\s+" + JN + "(\\d{1,2})(?:er)?(?:\\s+(" + moisN + "))?\\s+au\\s+" + JN + "(\\d{1,2})(?:er)?\\s+(" + moisN + ")(?:\\s+(20\\d\\d))?" + F, "i"), m => { const b = date(m[3], noM(m[4]), m[5]); return periode(debut(m[1], m[2] && noM(m[2]), b), b); });
  if (!o.au) prend(new RegExp(D + "du\\s+" + JN + "(\\d{1,2})(?:/(\\d{1,2})(?:/(?:20)?(\\d\\d))?)?\\s+au\\s+" + JN + "(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?" + F, "i"), m => { const jma = (j, n, a) => +n >= 1 && +n <= 12 && date(j, n, a && "20" + a), b = jma(m[4], m[5], m[6]); return periode(m[3] ? jma(m[1], m[2], m[3]) : debut(m[1], +m[2], b), b); });
  if (!o.au) prend(new RegExp(D + "du\\s+" + JN + "(\\d{1,2})(?:er)?(?:\\s+(" + moisN + "))?\\s+au\\s+" + JN + "(\\d{1,2})(?:er)?(?=$|[\\s,.;!?)])(?!\\s*(?:h|:\\d|/|(?:" + moisN + ")" + F + "))", "i"), m => { const le = (j, d) => { for (let i = 0; i < 62; i++) if (J(plus(d, i)).getDate() === +j) return plus(d, i); return null; }, a = m[2] ? date(m[1], noM(m[2])) : le(m[1], AUJ); return periode(a, a && le(m[3], a)); });
  if (!o.au) { // un message collé peut citer plusieurs dates : on garde la première qui est encore à venir
    const dates = () => [...r.matchAll(new RegExp(D + "(?:le\\s+)?(?:(?:" + NJS + ")\\s+)?(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?" + F, "gi"))].map(m => [m, +m[2] >= 1 && +m[2] <= 12 && date(m[1], m[2], m[3] && "20" + m[3])]).concat([...r.matchAll(new RegExp(D + "(?:le\\s+|du\\s+)?(?:(?:" + NJS + ")\\s+)?(\\d{1,2})(?:er)?\\s+(" + moisN + ")(?:\\s+(20\\d\\d))?" + F, "gi"))].map(m => [m, date(m[1], noM(m[2]), m[3])])).filter(x => x[1]).sort((a, b) => a[0].index - b[0].index); let X = dates(); const u = o.rep && X.find(x => /jusqu['’]au\s*$/i.test(r.slice(0, x[0].index)));
    if (u) { o.fin = u[1] < AUJ && !/\d{4}|\/\d+\//.test(u[0][0]) ? u[1].slice(0, 4) - -1 + u[1].slice(4) : u[1]; r = r.slice(0, u[0].index).replace(/\s*jusqu['’]au\s*$/i, " ") + r.slice(u[0].index + u[0][0].length); X = dates(); }
    const Y = X.filter(x => !o.rep || !/\bsauf\s*$/i.test(r.slice(0, x[0].index))), k = Y.find(x => x[1] >= AUJ && x[1] <= FIN_CAL) || Y[0];
    if (k) { o.d = k[1]; if (o.js) { o.js = o.js.map(d => plus(k[1], (ecart(k[1], d) % 7 + 7) % 7)).sort(); o.d = o.js[0]; } o.des = 1; r = r.slice(0, k[0].index) + " " + r.slice(k[0].index + k[0][0].length); }
  }
  if (!o.d) prend(new RegExp(D + "(?:le\\s+)?(" + NJS + ")\\s+(\\d{1,2})(?:er)?(?=$|[\\s,.;:!?)])(?!\\s*(?:h|:\\d|/|min|mn|pers|places?|km|euros?|€|(?:" + moisN + ")" + F + "))", "i"), m => { for (let i = 0; i < 70; i++) { const d = plus(AUJ, i); if (J(d).getDate() === +m[2] && JOURS[J(d).getDay()] === m[1].toLowerCase()) return void (o.d = d); } return false; });
  if (!o.d) prend(new RegExp(D + "(avant[- ]hier|hier)(\\s+(?:matin|midi(?:\\s+et\\s+demie?)?|soir|apr[eè]s-midi))?" + F, "i"), m => { o.d = plus(AUJ, /^avant/i.test(m[1]) ? -2 : -1); o.mom = m[2]; });
  if (!o.d) prend(new RegExp(D + "(?:apr[eè]s[- ]demain)" + F, "i"), () => { o.d = plus(AUJ, 2); });
  if (!o.d) prend(new RegExp(D + "(?:demain)(\\s+(?:matin|midi(?:\\s+et\\s+demie?)?|soir|apr[eè]s-midi))?" + F, "i"), m => { o.d = plus(AUJ, 1); o.mom = m[1]; });
  if (!o.d) prend(new RegExp(D + "(?:aujourd['’]hui|ce soir|cet apr[eè]s-midi|ce midi)" + F, "i"), m => { o.d = AUJ; o.mom = m[0]; });
  if (!o.d) prend(new RegExp(D + "dans\\s+(\\d{1,2})\\s+(jours?|semaines?)" + F, "i"), m => { o.d = plus(AUJ, m[1] * (m[2][0] === "s" ? 7 : 1)); });
  if (!o.d) prend(new RegExp(D + "(?:ce\\s+|le\\s+)?(" + NJS + ")(\\s+prochain)?(\\s+(?:matin|midi(?:\\s+et\\s+demie?)?|soir|apr[eè]s-midi))?" + F, "i"), m => { o.d = suivant(m[1]); o.mom = m[3]; o.sem = 1; });
  prend(new RegExp(D + "(?:pendant\\s+|dur[ée]e\\s+)?(\\d{1,3})\\s*(?:min|mn|minutes?)" + F, "i"), m => { o.du = +m[1]; });
  prend(new RegExp(D + "(?:pendant|dur[ée]e)\\s+(\\d{1,2})\\s*h(?:eures?)?\\s*(\\d\\d)?" + F, "i"), m => { o.du = m[1] * 60 + +(m[2] || 0); });
  prend(new RegExp(D + "(?:du matin|du soir|de l['’]apr[eè]s-midi)" + F, "i"), m => { o.moment = m[0]; });
  if (!plage) {
    const hs = [...r.matchAll(new RegExp(D + "(à\\s+|a\\s+|vers\\s+|d[èe]s\\s+)?" + H + F, "gi"))], q = hs[0]; // « révision 2h demain à 14h » : la première est une durée
    if (!o.du && hs.length > 1 && !q[1] && +q[2] < 6) { o.du = q[2] * 60 + +(q[3] || 0); r = r.slice(0, q.index) + " " + r.slice(q.index + q[0].length); }
    if (!o.du && (r.match(new RegExp(H, "gi")) || []).length > 1) prend(new RegExp(D + "(?:de|d['’])\\s*([1-5])\\s*h(?:eures?)?\\s*(\\d\\d)?" + F, "i"), m => { o.du = m[1] * 60 + +(m[2] || 0); });
    prend(new RegExp(D + "(?:à\\s+|a\\s+|vers\\s+|d[èe]s\\s+)?" + H + F, "i"), m => { const x = h(m[1], m[2]); if (x == null || x > 1439) return false; o.h1 = x; });
    if (o.h1 == null) prend(new RegExp(D + "(?:à\\s+|a\\s+)?midi(\\s+et\\s+demie?)?" + F, "i"), m => { o.h1 = m[1] ? 750 : 720; });
    if (o.h1 != null && !o.du) prend(new RegExp(D + H + F, "i"), m => { const x = m[1] * 60 + +(m[2] || 0); if (x < 360) o.du = x; else if (x > o.h1) o.h2 = x; else return false; });
  }
  if (o.h1 != null && o.h1 < 720 && /soir|apr/i.test((o.moment || "") + (o.mom || ""))) { if (o.h2 != null && o.h2 <= 720 && o.h2 > o.h1) o.h2 += 720; o.h1 += 720; }
  if (o.h2 != null && o.h2 <= o.h1) o.h2 = finDemain(o.h1, o.h2) ? o.h2 + 1440 : null;
  if (o.h1 == null && o.mom && /soir/i.test(o.mom)) o.h1 = 1200;
  if (o.h1 == null && /matin/i.test(o.mom || "")) o.h1 = 540;
  if (o.h1 == null && /apr/i.test(o.mom || "")) o.h1 = 840;
  if (!o.d) prend(new RegExp(D + "le\\s+(\\d{1,2})(?:er)?" + F, "i"), m => { for (let i = 1; i < 32; i++) if (J(plus(AUJ, i)).getDate() === +m[1]) return void (o.d = plus(AUJ, i)); return false; });
  if (o.h1 == null && o.mom && /midi/i.test(o.mom) && !/apr/i.test(o.mom)) o.h1 = 750;
  const s = sans(txt); if (o.h1 != null && (o.h1 < 480 || (o.h1 < 720 && /\b(diner|soiree|apero)/.test(s))) && !/matin/.test(s)) o.doute = o.h1 + 720;
  if (o.js && !o.des && o.h1 > mn()) { o.js = o.js.map(d => d === plus(AUJ, 7) ? AUJ : d).sort(); o.d = o.js[0]; } // « tous les mardis à 17 h », dit un mardi matin : dès ce soir
  const mots = [["Examen", /\b(examen|partiel)/], ["Entretien", /\bentretien/], ["Échéance", /\b(rendre|rendu|deadline|echeance|remettre)/], ["Networking", /\b(call|cafe|networking|coffee|afterwork|appel)\b/], ["Salle", /\b(salle de sport|sport|muscu)/], ["CFA", /\bcfa\b/], ["Cours", /\b(cours|td|seminaire|revis|amphi)/], ["Perso", /\b(dejeuner|diner|medecin|dentiste|train|anniversaire|famille|coiffeur)/]];
  o.c = (mots.find(m => m[1].test(s) && m[0] in CATS) || [])[0] || null; // seulement parmi tes catégories
  if (o.l) r = r.replace(/\b(?:lien|visio|teams|zoom)\s*:?\s*$/i, " ");
  else prend(/\s(?:@\s*|chez\s+|(?:à|au)\s+(?:la\s+|l['’])?(?=\p{Lu}))([^,.;]+)\s*$/u, m => { const a = m[0].trim(); o.l = maj1(a.replace(/^(@\s*|à\s+(la\s+|l['’])?|au\s+)/, "")); });
  let t = r.replace(/\s+/g, " ").replace(/\s+à partir(?:\s+d[eu])?(?=$|\s|,)/i, "").replace(/\s+([,.;])/g, "$1").replace(/^[\s,;:.\-–]+|[\s,;:\-–]+$/g, "").replace(/\s+(le|à|de|du|pour|vers|et|ou|arrivée|jusqu['’]au|,)$/i, "").replace(/[\s,]+$/, "").trim();
  if (txt.length > 90 || /\n/.test(txt)) { o.n = txt.trim(); const l = t.split(".")[0]; t = o.c === "Networking" ? "Appel" : o.c || (l.length > 60 ? l.slice(0, 60).replace(/\s+\S*$/, "").replace(/\s+(?:le|la|les|à|au|aux|de|du|des|pour|vers|et)$/i, "") : l); } // un message collé : on garde le motif, pas la politesse
  o.t = t ? maj1(t) : ""; o.faux = (!o.d || !!o.sem) && (RegExp(D + "\\d{1,2}(?:er)?\\s+(?:" + moisN + ")" + F, "i").test(r) || /(?:^|\s)\d{1,2}\/(?:0?[1-9]|1[0-2])(?=\s|$)/.test(r)); o.dit = !!o.d; o.d = o.d || base;
  if (o.h1 != null) o.h2 = o.h2 ?? Math.min(o.h1 + (o.du || ({ Entretien: 45, Networking: 30, Cours: 120, Examen: 180 })[o.c] || 60), 1800);
  return o;
};

const doigt = matchMedia("(pointer:coarse)").matches;
let fige = 0, touche = null; // un double appui ne doit pas agir sur ce qui vient de s'ouvrir ; on retient aussi le bouton touché, pour y revenir
const figer = () => { fige = performance.now() + 350; };
const revenir = b => setTimeout(() => { if (F.classList.contains("la")) return; if (pc && PAGES.at(-1)?.prendre) return PAGES.at(-1).prendre(); if (!b) return; const c = b.isConnected ? b : $(["a", "id", "d", "k"].filter(x => b.dataset?.[x] != null).map(x => `[data-${x}="${CSS.escape(b.dataset[x])}"]`).join("") || "#rien", $("#tel")); c?.focus?.({ preventScroll: true }); }, 0);

/* ===== 04-cadre.js ===== */
/* ---------- message bref, avec retour en arrière ---------- */
let tm;
const dire = (t, avant) => {
  const b = $("#toast"); b.innerHTML = `<span>${esc(t)}</span>${avant ? '<button type="button" data-a="annuler">Annuler</button>' : ""}`; b.classList.add("la"); dire.avant = avant || null;
  clearTimeout(tm); tm = setTimeout(() => b.classList.remove("la"), avant ? 6000 : 2800);
};
const photo = () => JSON.stringify(S);
const copier = async (t, ok) => { try { await navigator.clipboard.writeText(t); dire(ok); return true; } catch { dire("La copie est bloquée ici. Garde le doigt sur le texte pour le copier."); return false; } };

/* ---------- onglets : chacun garde sa position ---------- */
const ONG = [["accueil", "Accueil"], ["cal", "Calendrier"], ["plus", "Ajouter"], ["marche", "Marché"], ["tout", "Tout"]];
let ong = "accueil";
const COTE = [["accueil", "Accueil", "accueil"], ["cal", "Calendrier", "cal"], ["marche", "Marché", "marche"], ["briefs", "Briefs", "briefs"], ["reseau", "Réseau", "reseau"], ["offres", "Offres", "offres"], ["patrimoine", "Patrimoine", "patrimoine"], ["documents", "Documents", "dossier"], ["sites", "Mes sites", "sites"], ["reglages", "Réglages", "reglages"]];
let place = "accueil"; // ce qui est ouvert, vu du menu de l'ordinateur
const barre = () => { $("#barre").innerHTML = pc ? `<b class="marque large">${LOGO()}My Hub</b><button type="button" class="aj" data-a="plus">${P("plus")}<span>Ajouter</span><kbd>N</kbd></button><button type="button" class="ch-pc" data-a="chercher" data-k="tout">${P("loupe")}<span>Chercher</span><kbd>/</kbd></button>${COTE.map(([k, n, i]) => `<button type="button" ${k ? `data-a="lieu" data-k="${k}"` : "disabled"} ${k && k === place ? 'aria-current="page"' : ""}>${i[0] === "<" ? i : P(i)}<span>${n}</span>${k ? `<em>${compte(k)}</em>` : ""}</button>`).join("")}` : ONG.map(([k, n]) => k === "plus" ? `<button type="button" class="plus" data-a="plus" aria-label="Ajouter">${P("plus")}</button>` : `<button type="button" data-a="onglet" data-k="${k}" ${(ONG.some(o => o[0] === (PAGES.at(-1)?.dataset.ong || ong)) ? PAGES.at(-1)?.dataset.ong || ong : "tout") === k ? 'aria-current="page"' : ""}>${P(k)}<span>${n}</span></button>`).join(""); };
const aller = k => {
  if (k === ong) { if (k === "cal") allerJour(AUJ, 1); else $("#v-" + k).scrollTo({ top: 0, behavior: "smooth" }); return; }
  const v = $("#v-" + ong), y = v.scrollTop; v.dataset.y = y; v.hidden = true; ong = k;
  const n = $("#v-" + k); n.hidden = false; place = k; RENDU[k](); n.scrollTop = +n.dataset.y || 0; barre(); teinte();
  if (k === "cal") caler();
};
const teinte = () => { const p = PAGES.at(-1); $("#etat").classList.toggle("clair", clos() || (!p && (ong === "cal" || (ong === "accueil" && $("#v-accueil").scrollTop < ($("#v-accueil .bleu")?.offsetHeight || 0) - 40)))); NEUF.barre(!pc && $("#etat").classList.contains("clair")); };

/* ---------- pages qui entrent par la droite ---------- */
const PAGES = [], clos = () => PONT.ferme();
const fond = () => { const n = PAGES.length; $("#vues").classList.toggle("recule", !!n); $("#vues").inert = !!n || clos(); $("#barre").inert = pc || PAGES.at(-1)?.dataset.ong ? clos() : $("#vues").inert; $("#etat").inert = clos(); PAGES.forEach((p, i) => p.inert = i < n - 1); teinte(); };
const pousser = (retour, corps, droite = "", nom = "") => {
  const p = document.createElement("section"); p.className = "page"; p.setAttribute("aria-label", nom); p.tabIndex = -1;
  p.innerHTML = `<header class="page-tete"><button type="button" class="retour" data-a="retour">${P("gauche")}${esc(retour)}</button>${droite}</header>${corps}`;
  $("#pages").append(p); p.offsetWidth; p.classList.add("la"); p.source = touche; figer(); PAGES.push(p); fond(); p.focus({ preventScroll: true }); return p;
};
const GARDE = {}; // le quatrième onglet retrouve sa place et sa recherche
const retour = () => { const p = PAGES.pop(); if (!p) return; p.parti?.(); if (p.dataset.ong) GARDE[p.dataset.ong] = { y: $(".defile", p)?.scrollTop || 0, f: { ...p.f }, n: p.n, re: S.re }; if (!pc) PAGES.at(-1)?.rendre?.(); PAGES.at(-1)?.redessine?.(); p.classList.remove("la", "tire"); p.style.transform = ""; if (p.dataset.ong) p.remove(); else setTimeout(() => p.remove(), 400); fond(); RENDU[ong](); if (!pc) barre(); revenir(p.source); };
{ // revenir en glissant vers la droite
  let g = null; const z = $("#pages");
  z.addEventListener("pointerdown", e => { const p = PAGES.at(-1); g = p && !p.dataset.ong && !(p.ancien && e.clientX - p.getBoundingClientRect().left > 30) && !e.target.closest(".une,.graph,.jr,.rangee,.azr,input:not([type=checkbox]),textarea") && e.pointerType !== "mouse" ? { x: e.clientX, y: e.clientY, p, t: e.timeStamp } : null; });
  z.addEventListener("pointermove", e => { if (!g) return; const dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.ok) { if (Math.abs(dy) > 10 && Math.abs(dy) > dx) return void (g = null); if (dx < 12) return; g.ok = 1; g.p.classList.add("tire"); } g.dx = Math.max(0, dx); g.p.style.transform = `translateX(${g.dx}px)`; });
  const fin = e => { if (g?.ok) { g.p.classList.remove("tire"); if (e.type === "pointerup" && (g.dx > 130 || g.dx / (e.timeStamp - g.t) > .5)) retour(); else g.p.style.transform = ""; } g = null; };
  z.addEventListener("pointerup", fin); z.addEventListener("pointercancel", fin);
}

/* ---------- feuille qui monte du bas ---------- */
const F = $("#feuille"); let fSource = null, fFerme = null, fCible = "", dansF = false;
["pointerdown", "click", "keydown"].forEach(q => racine.addEventListener(q, e => { dansF = F.contains(e.target) && (q !== "keydown" || /^(Enter| )$/.test(e.key)); }, true));
const FP = []; let REFAIRE = null, dernierF = null; // les fiches d'où l'on vient, et de quoi redessiner celle qui est ouverte
racine.addEventListener("click", e => { dernierF = e.target.closest?.("#feuille [data-a][data-k]"); }, true);
const empiler = () => { if (dansF && F.classList.contains("la")) FP.push({ n: [...F.childNodes], y: $(".f-corps", F)?.scrollTop || 0, c: F.className, s: F.style.cssText, l: F.getAttribute("aria-label"), f: fFerme, W, MSG, r: REFAIRE, b: dernierF ? `[data-a="${dernierF.dataset.a}"][data-k="${CSS.escape(dernierF.dataset.k)}"]` : "" }); };
const refaire = (r, y) => { dansF = true; r(); const z = $(".f-corps", F); if (z) z.scrollTop = y; }; // la même fiche, avec ce qui a changé depuis
const depiler = () => { const q = FP.pop(); if (!q) return fermer(); F.replaceChildren(...q.n); F.className = q.c; F.style.cssText = q.s; F.setAttribute("aria-label", q.l); fFerme = q.f; W = q.W; MSG = q.MSG; REFAIRE = q.r; const z = $(".f-corps", F); if (q.r) refaire(q.r, q.y); else if (z) z.scrollTop = q.y; ((pc && q.b && $(q.b, F)) || F).focus({ preventScroll: true }); };
const tenir = (el, fn) => { // la largeur ou la liste change : la ligne touchée reste sous la souris, même redessinée
  const c = el?.dataset, cle = c?.k != null ? `[data-a="${c.a}"][data-k="${CSS.escape(c.k)}"]` : "", sorte = x => x.tagName + x.className.replace(/\b(ouverte|[nhb]\d)\b|\s/g, ""), so = el && sorte(el);
  const la = () => el?.isConnected ? el : cle ? $$(cle, $("#tel")).find(x => !F.contains(x) && sorte(x) === so) : null, y = la()?.getBoundingClientRect().top; fn(); const b = la(); if (y == null || !b) return;
  for (let p = b.parentElement; p; p = p.parentElement) { const d = b.getBoundingClientRect().top - y; if (Math.abs(d) < 1) return; if (/auto|scroll/.test(getComputedStyle(p).overflowY)) p.scrollTop += d / (p.getBoundingClientRect().height / p.offsetHeight || 1); }
};
const feuille = (html, { haute, nom = "Détail", ferme, teinte: tt } = {}) => {
  if (!dansF) { FP.length = 0; const c = touche?.dataset; fCible = c && ["offre", "contact", "val", "action"].includes(c.a) ? `[data-a="${c.a}"][data-k="${CSS.escape(c.k)}"]:not(td>button)` : ""; } REFAIRE = null; if (!F.classList.contains("la")) { fSource = touche; figer(); }
  F.className = "la" + (haute ? " haute" : "") + (tt ? " teinte" : ""); F.style.cssText = tt ? coul(tt) : ""; F.setAttribute("aria-label", nom); F.style.transform = ""; fFerme = ferme || null;
  F.innerHTML = `<div class="poignee"></div>${html}`; if (FP.length) $(".f-tete", F)?.insertAdjacentHTML("afterbegin", `<button type="button" class="ic rev-f" data-a="fRetour" aria-label="Revenir">${P("gauche")}</button>`); if (pc) { if (!$("#scene").classList.contains("volet")) { tenir(touche, () => { $("#scene").classList.add("volet"); peindreCarte(); }); caler(); } $("#scene").scrollLeft = 1e4; } else { $("#voile").classList.add("la"); $("#vues").inert = $("#pages").inert = $("#barre").inert = true; }
  if (!F.contains(racine.activeElement)) F.focus({ preventScroll: true });
  marquer();
};
const fermer = () => {
  if (!F.classList.contains("la")) return; FP.length = 0; REFAIRE = null; racine.activeElement?.blur?.(); $$("[data-change]", F).forEach(i => { delete i.dataset.change; CH[i.dataset.c]?.(i); }); F.classList.remove("la", "tire"); F.style.transform = ""; $("#voile").classList.remove("la"); $("#pages").inert = false; if ($("#scene").classList.contains("volet")) { tenir(fSource, () => { $("#scene").classList.remove("volet"); peindreCarte(); }); $("#scene").scrollLeft = 0; caler(); } fond();
  const f = fFerme; fFerme = null; f?.(); $$(".fantome,.gj.vise").forEach(x => x.classList.contains("gj") ? x.classList.remove("vise") : x.remove()); marquer(); revenir(fSource);
};
{ // on la tire vers le bas pour la fermer
  let g = null;
  F.addEventListener("pointerdown", e => { if (e.target.closest(".poignee,.f-tete") && !e.target.closest("button,input,select")) { g = { y: e.clientY, t: e.timeStamp, dy: 0 }; F.setPointerCapture(e.pointerId); F.classList.add("tire"); } });
  F.addEventListener("pointermove", e => { if (!g) return; g.dy = Math.max(0, e.clientY - g.y); F.style.transform = `translateY(${g.dy}px)`; });
  const fin = e => { if (!g) return; const q = g; g = null; F.classList.remove("tire"); if (e.type === "pointerup" && (q.dy > 110 || (q.dy > 24 && q.dy / (e.timeStamp - q.t) > .55))) fermer(); else F.style.transform = ""; };
  F.addEventListener("pointerup", fin); F.addEventListener("pointercancel", fin);
}
$("#tel").addEventListener("scroll", () => { $("#tel").scrollTop = 0; }); // un champ qui prend le focus ne doit pas décaler tout l'écran
if (window.visualViewport) { // le clavier de l'iPhone ne doit rien cacher
  const k = () => { const h = Math.max(0, innerHeight - visualViewport.height - visualViewport.offsetTop); HOTE.style.setProperty("--clavier", h > 90 ? h + "px" : "0px"); };
  visualViewport.addEventListener("resize", k); visualViewport.addEventListener("scroll", k);
}

const marquer = () => { $$(".choisi").forEach(x => x.classList.remove("choisi")); $$(".ouverte").forEach(x => x.classList.remove("ouverte")); if (pc && fCible && F.classList.contains("la")) $$(fCible, $("#tel")).forEach(x => { if (!F.contains(x)) x.classList.add("ouverte"); }); if (pc && V && F.classList.contains("la") && $("#ev-n")) $$(`[data-a=ev][data-id="${V.id}"][data-d="${V.d}"]`, $("#v-cal")).forEach(x => x.classList.add("choisi")); };

/* ---------- balayer à la souris comme au doigt ---------- */
const souris = el => {
  let g = null, bloque = false;
  el.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && !e.button && !pc && !e.target.closest(".pl-c .b[data-id]")) g = { x: e.clientX, s: el.scrollLeft, i: Math.round(el.scrollLeft / el.clientWidth) }; });
  addEventListener("pointermove", e => { if (!g) return; const dx = e.clientX - g.x; if (!g.ok && Math.abs(dx) < 8) return; g.ok = 1; el.style.scrollSnapType = "none"; el.scrollLeft = g.s - dx; });
  addEventListener("pointerup", e => { if (!g) return; const q = g; g = null; if (!q.ok) return; bloque = true; setTimeout(() => bloque = false, 50); const dx = e.clientX - q.x, i = q.i + (dx < -60 ? 1 : dx > 60 ? -1 : 0); el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" }); setTimeout(() => el.style.scrollSnapType = "", 420); });
  el.addEventListener("click", e => { if (bloque) { e.stopPropagation(); e.preventDefault(); } }, true);
};
const RENDU = {}, ACT = {}, CH = {};
let pc = false; // la même app, posée sur un écran d'ordinateur

/* ===== 05-calendrier.js ===== */
/* ---------- calendrier ---------- */
const jourN = i => plus(DEBUT, i), rang = d => borne(ecart(DEBUT, d), 0, NJ - 1), lundiDe = d => plus(d, -((J(d).getDay() + 6) % 7));
const C = { d: AUJ, vue: "jour", m: 1, deplie: {}, peint: new Set() };
const MO = []; for (let d = DEBUT.slice(0, 8) + "01"; d <= FIN_CAL; d = plus(d, 32).slice(0, 8) + "01") MO.push({ d, a: lundiDe(d), n: J(d).getMonth() }); // les mois que touche la fenêtre
const anDe = d => d.slice(0, 4) === AUJ.slice(0, 4) ? "" : " " + d.slice(0, 4); // l’année ne se dit que si ce n’est pas celle en cours
const dansCal = d => d >= DEBUT && d <= FIN_CAL;
const charge = d => { const L = occ(d), s = L.reduce((x, e) => x + (e.h1 == null ? 30 : e.h2 - e.h1), 0); return L.length ? `<u class="${L.some(fort) ? "fort" : ""}" style="width:${borne(Math.round(s / 480 * 30), 7, 30)}px"></u>` : "<u></u>"; };
const boutonJ = (d, hors) => { const L = occ(d); return `<button type="button" ${dansCal(d) ? "" : "disabled"} class="j ${d === AUJ ? "auj" : ""} ${hors ? "hors" : ""}" data-a="jour" data-d="${d}" aria-pressed="${d === C.d}" aria-label="${long(d)}, ${L.length ? pl(L.length, "événement") : caches([d]) ? "rien d’affiché" : "rien"}">${hors === undefined ? "LMMJVSD"[(J(d).getDay() + 6) % 7] : ""}<b>${J(d).getDate()}</b>${hors === undefined ? charge(d) : points(d)}</button>`; };
const lie = (d, L) => { // un seul événement est mis en avant : celui en cours, sinon le prochain du jour
  if (d !== AUJ) return null; const m = mn(), R = L.filter(e => e.h1 != null && e.h2 > m); return (R.find(e => e.h1 <= m) || R[0])?.id;
};
const sousTitre = (e, d, L) => {
  const g = L.find(x => x !== e && x.h1 != null && x.h1 <= e.h1 && x.h2 > e.h1 && L.indexOf(x) < L.indexOf(e)), s = [];
  if (g) s.push(`<span class="urgent">En même temps que ${esc(g.t)}</span>`);
  if (lieu(e)) s.push(esc(lieu(e)));
  return s.length ? `<small>${s.join("<br>")}</small>` : "";
};
const ligneEv = (e, d, L, la) => {
  const du = e.h2 - e.h1, H = borne(Math.round(du * .74), 58, 136), m = mn(), a = d === AUJ && e.h1 <= m && e.h2 > m;
  return `<li class="ev ${la ? "la" : ""} ${d < AUJ || (d === AUJ && e.h2 <= m) ? "passe" : ""}" style="${coul(e.c)}"><button type="button" data-a="ev" data-id="${esc(e.id)}" data-d="${d}" style="min-height:${H}px"><time>${hm(e.h1)}<small>${hm(e.h2)}</small></time><i></i><span class="x"><b>${esc(e.t)}</b>${sousTitre(e, d, L)}</span>${P("droite").replace('class="p"', 'class="p fl"')}</button>${a ? `<u class="mnt" style="top:${(m - e.h1) / du * 100}%"><b>${hm(m)}</b></u>` : ""}</li>`;
};
const coche = (e, d) => e.lie ? "" : `<label class="case"><input type="checkbox" switch data-a="faite" data-id="${esc(e.id)}|${d}" ${S.faits.includes(e.id + "|" + d) ? "checked" : ""} aria-label="${esc(e.t)}, fait"><i>${P("ok")}</i></label>`;
const ligneTJ = (e, d) => `<div class="l ${S.faits.includes(e.id + "|" + d) ? "fait" : ""}">${coche(e, d)}<button type="button" data-a="ev" data-id="${esc(e.id)}" data-d="${d}" style="flex:1"><b>${esc(e.t)}</b><small>${d === AUJ ? "Aujourd’hui" : maj1(long(d))}${e.h1 == null ? ", sans heure" : " à " + hm(e.h1)}</small></button></div>`;
const blocTJ = (e, d) => `<div class="btj ${S.faits.includes(e.id + "|" + d) ? "fini" : ""}" style="${coul(e.c)}">${coche(e, d)}<button type="button" data-a="ev" data-id="${esc(e.id)}" data-d="${d}"><b>${esc(e.t)}</b></button></div>`;
const filJour = (d, accueil) => {
  const T = occ(d), L = T.filter(e => e.h1 != null), m = d === AUJ ? mn() : -1, la = lie(d, L), passes = L.filter(e => e.h2 <= m);
  const plie = d === AUJ && passes.length > 1 && !C.deplie[d]; let h = "", fin = null, mis = d !== AUJ;
  const trait = () => { mis = true; return `<li class="mnt seul"><b>${hm(m)}</b></li>`; };
  if (plie) h += `<li><button type="button" class="replie" data-a="deplier" data-d="${d}">${pl(passes.length, "terminé")}${P("bas")}</button></li>`;
  for (const e of L) {
    if (plie && e.h2 <= m) { fin = Math.max(fin ?? 0, e.h2); continue; }
    if (fin != null && e.h1 - fin >= 45) {
      const a = d === AUJ && m > fin && m < e.h1 ? Math.min(Math.ceil(m / 15) * 15, e.h1) : fin;
      if (!mis && m < e.h1 && m >= fin) h += trait();
      if (d >= AUJ) for (const [x, y] of libres(d, a, e.h1)) h += `<li class="vide"><button type="button" data-a="creneau" data-d="${d}" data-m="${x}" aria-label="Libre ${duree(y - x)}, ajouter à ${hm(x)}"><span>${hm(x)}</span><i></i><span>Libre ${duree(y - x)}</span>${P("plus")}</button></li>`;
    } else if (!mis && m < e.h1) h += trait();
    h += ligneEv(e, d, L, e.id === la); if (e.h1 <= m && e.h2 > m) mis = true;
    fin = Math.max(fin ?? 0, e.h2);
  }
  if (!mis && L.length && !accueil) h += trait();
  return h ? `<ol class="fil">${h}</ol>` : "";
};
/* ---------- les blocs : une colonne par jour, la même planche pour le jour et la semaine ---------- */
const ICO = { Cours: "cours", Entretien: "offres", Networking: "reseau", Perso: "perso", CFA: "briefs", Salle: "salle", Pause: "perso", WoW: "etoile", "App Hub": "reglages", "Échéance": "drapeau", Examen: "etoile", "Événement": "cal" };
const bref = (e, lig = 9) => { let t = e.t.split(/\s*[,:(]/)[0].trim() || e.t; t = t.replace(/^(?:cours(?: de| d’)?|point)\s+/i, "") || t; if (lig < 3) t = t.replace(/ (?:avec|de|du|des|d’|le|la|les|en)(?= )/g, ""); return maj1(t); }; // la couleur dit déjà « cours »
const cesure = s => s.replace(/\p{L}{6,}/gu, m => m.replace(/(?<=\p{L}{2}[aeiouyéèê])(?=[bcdfgjklmpqstvwz][aeiouyéèêlr]\p{L})|(?<=\p{L}[aeiouyéèê][bcdfgklmnprstvz])(?=[bcdfgjmpqstvwz][aeiouyéèê]\p{L})/giu, "\u00AD")); // un mot long se coupe entre deux syllabes
const voies = L => { // les chevauchements : décalés si l'on voit encore le titre du premier, côte à côte sinon
  const Q = L.map(e => ({ e, h1: e.h1, h2: Math.min(e.h2, 1440) })); let gr = [], fin = -1, col = [];
  const pose = () => gr.forEach(q => { q.n = Math.max(...gr.map(x => x.k)) + 1; q.serre = gr.some(x => gr.some(y => x !== y && Math.abs(x.h1 - y.h1) < 30)); q.vu = Math.min(q.h2, ...gr.filter(x => x.k > q.k && x.h1 > q.h1).map(x => x.h1)) - q.h1; });
  for (const q of Q) { if (q.h1 >= fin) { pose(); gr = []; col = []; } let k = col.findIndex(f => f <= q.h1); if (k < 0) k = col.length; col[k] = q.h2; q.k = k; gr.push(q); fin = Math.max(fin, q.h2); } pose(); Q.forEach(q => { q.lib = Math.min(1440, ...Q.filter(x => x.h1 >= q.h2).map(x => x.h1)) - q.h1; }); return Q;
};
const bloc = (q, d, A, B, H, jour, mini) => {
  if (q.h1 < A) q = { ...q, h1: A }; const e = q.e, suit = jour && lie(d, occ(d).filter(x => x.h1 != null)) === e.id, bientot = suit && e.h1 > mn() ? dans(d, e.h1) : "", h = (q.h2 - q.h1) * H - 2, cote = q.n > 1 && !q.large && (jour || q.serre || q.bande), g = q.n < 2 || q.large ? 0 : q.bande ? .81 : cote ? q.k / q.n : q.k * .16, l = q.n < 2 ? 1 : q.large ? .8 : q.bande ? .19 : cote ? 1 / q.n : 1 - g, fini = d < AUJ || (d === AUJ && q.h2 <= mn()) || S.faits.includes(e.id + "|" + d), v = (cote || q.n < 2 || q.large ? h : q.vu * H - 2), temps = pc && v > 42, tps = q.tel && !cote && v > 64, lig = Math.max(1, Math.floor((v - (pc ? (temps ? 25 : 7) : tps ? 20 : 4)) / (pc ? 16 : 15)));
  const ht = Math.max(h, Math.min(jour ? 28 : 18, Math.max(11, (q.lib ?? 99) * H - 2))), bas = (jour || pc) && ht < 26;
  const quand = `${hm(q.e.h1)} – ${hm(q.e.h2)}`, ou = lieu(e) ? esc(lieu(e)) : "";
  const x = jour && mini ? `<span class="x"><b>${esc(q.n > 1 || h < 40 ? bref(e) : e.t)}</b>${q.n > 1 && bref(e).length > 10 ? "" : `<time>${hm(e.h1)}</time>`}</span>${bientot && h > 50 ? `<em>${bientot.toLowerCase()}</em>` : ""}` : jour ? `<span class="x ${h < 52 ? "court" : ""}"><b style="-webkit-line-clamp:${Math.max(1, Math.floor((h - 10 - (ou && q.n < 2 && h >= 74 ? 40 : 21)) / 20))}">${esc(!pc && (q.n > 1 || h < 52) ? bref(e, q.n > 1 ? 2 : 9) : e.t)}</b><small>${h < 52 && q.n > 1 && !pc ? (q.n > 2 ? "" : hm(e.h1)) : quand}${ou && q.n < 2 && h >= 52 ? (h < 74 ? ", " : "<br>") + ou : ""}</small></span>${q.n < 2 && h >= 30 ? P(ICO[e.c] || "cal") : ""}${bientot && h > 74 ? `<em>${bientot.toLowerCase()}</em>` : ""}`
    : q.bande || (q.tel && ht < 14) ? "" : q.suite ? `<span class="x"><small>${hm(q.e.h1)}</small></span>` : `<span class="x">${tps ? `<small>${hm(q.e.h1)}</small>` : ""}<b style="-webkit-line-clamp:${Math.min(lig, 5)}${lig < 3 ? ";hyphens:manual;-webkit-hyphens:manual" : ""}">${cesure(esc(pc && lig > 1 ? e.t : bref(e, lig)))}</b>${temps ? `<small>${hm(q.e.h1)}<i class="au"> – ${hm(q.e.h2)}${v > 78 && ou ? "<br>" + ou : ""}</i></small>` : ""}</span>`;
  return `<button type="button" class="b ${q.bande ? "bande" : cote && !jour && !pc ? "mince" : ""} ${fini ? "fini" : ""} ${suit ? "suit" : ""} ${temps && lig < 2 ? "juste" : ""} ${bas ? "bas" : ""}" data-a="ev" data-id="${esc(e.id)}" data-d="${d}" style="${coul(e.c)};top:${(q.h1 - A) / (B - A) * 100}%;height:${ht}px;${bas ? `--l:${ht.toFixed(1)}px;` : ""}left:calc(${g * 100}% + 1px);width:calc(${l * 100}% - 3px);z-index:${q.k + 1}" aria-label="${esc(e.t)}, ${long(d)}, de ${hm(e.h1)} à ${hm(e.h2)}${ou ? ", " + ou : ""}">${x}${pc ? '<i class="etire"></i>' : ""}</button>`;
};
const echelle = jour => { const h = $(jour ? "#jours" : "#semaines").clientHeight || 560; return jour ? borne((h - 30) / 720, 1, 1.3) : borne((h - 110) / 780, .74, 1.2); }; // de 8 h à 21 h sans trop faire défiler
const planche = (D, jour, o = {}) => { // o : version réduite de l'accueil, à partir d'une heure donnée
  const X = D.map(d => ({ d, T: occ(d).filter(e => !o.de || pc || d !== AUJ || e.h1 == null || e.h2 > mn()) })), hs = X.flatMap(x => x.T.filter(e => e.h1 != null)), m = mn();
  let A = o.de ?? Math.min(480, ...hs.map(e => Math.floor(e.h1 / 60) * 60)), B = Math.max(o.de != null ? A + 120 : 1260, ...hs.map(e => Math.min(1440, Math.ceil(e.h2 / 60) * 60)));
  if (o.tel) { A = Math.min(1440, ...hs.map(e => Math.floor(e.h1 / 60) * 60)); B = Math.max(0, ...hs.map(e => Math.min(1440, Math.ceil(e.h2 / 60) * 60))); if (!hs.length) { A = 480; B = 960; } while (B - A < 540) { if (B < 1200) B += 60; else A -= 60; } }
  const H = o.tel ? borne((($("#semaines").clientHeight || 640) * .68 - 60) / (B - A), .56, 1) : o.H || echelle(jour); // sur téléphone, seulement les heures utiles, toutes à l’écran
  const cols = `--cols:${jour ? 62 : pc ? 52 : 30}px ${X.map(x => !jour && !pc && [0, 6].includes(J(x.d).getDay()) && !x.T.length ? ".52fr" : "1fr").join(" ")}`;
  let h = `<div class="pl ${jour ? "un" : "sept"} ${o.H ? "mini" : ""}" style="${cols}">`;
  if (!jour) {
    h += `<div class="pl-t"><div class="pl-j"><span></span>${X.map(({ d }) => `<button type="button" class="${d === AUJ ? "auj" : ""} ${d === o.sel ? "sel" : ""}" data-a="${o.sel ? "selJ" : "versJour"}" data-d="${d}" aria-label="${long(d)}, voir le jour"><span>${JOURS[J(d).getDay()].slice(0, 3)}${pc ? `<i class="fj">${JOURS[J(d).getDay()].slice(3)}</i>` : ""}</span><b>${J(d).getDate()}</b></button>`).join("")}</div>`;
    if (X.some(x => FERIE[x.d] || x.T.some(e => e.h1 == null))) h += `<div class="pl-e"><span></span>${X.map(({ d, T }) => `<div>${FERIE[d] ? `<span class="fe">${FERIE[d]}</span>` : ""}${T.filter(e => e.h1 == null).map(e => `<button type="button" class="tj ${S.faits.includes(e.id + "|" + d) ? "fini" : ""}" style="${coul(e.c)}" data-a="ev" data-id="${esc(e.id)}" data-d="${d}" aria-label="${esc(e.t)}, ${long(d)}, sans heure"><span>${esc(e.t)}</span></button>`).join("")}</div>`).join("")}</div>`;
    h += "</div>";
  }
  if (o.tete) return h + "</div>";
  h += `<div class="pl-c" data-de="${A}" data-fin="${B}" style="height:${(B - A) * H}px;--pas:${60 * H}px"><div class="hs">`;
  for (let x = A; x < B; x += 60) h += `<span style="top:${(x - A) * H}px">${(o.H && jour && x % 120) || (jour && D[0] === AUJ && Math.abs(x - m) < 26) ? "" : x / 60 + " h"}</span>`;
  if (o.vide) h = h.replace('<div class="hs">', o.vide + '<div class="hs">');
  h += `</div>${X.map(({ d, T }) => `<div class="col ${d === AUJ ? "auj" : ""} ${d === o.sel ? "sel" : ""}" data-d="${d}"><button type="button" class="z" data-a="vide" data-d="${d}" aria-label="${long(d)}, ajouter à une heure libre"></button>${voies(T.filter(e => e.h1 != null)).map((q, i, Q) => { if (o.tel) { q.tel = 1; q.suite = Q.some(x => x !== q && x.e.t === q.e.t && x.e.c === q.e.c && q.h1 >= x.h2 && q.h1 - x.h2 <= 45); const U = Q.filter(x => x !== q && x.h1 < q.h2 && q.h1 < x.h2), du = x => x.h2 - x.h1, petit = (x, y) => du(x) <= 30 && (du(x) < du(y) || (du(x) === du(y) && x.k > y.k)); if (q.n === 2 && U.length) { if (U.every(x => petit(q, x))) q.bande = 1; else if (U.every(x => petit(x, q))) q.large = 1; } } return bloc(q, d, A, B, H, jour, o.H); }).join("")}${d === AUJ && m >= A && m < B ? `<u class="ici" style="top:${(m - A) / (B - A) * 100}%">${jour ? `<b>${hm(m)}</b>` : ""}</u>` : ""}</div>`).join("")}</div></div>`;
  return h;
};
const prochain = d => { for (let x = plus(d, 1); x <= FIN_CAL; x = plus(x, 1)) { const L = aFaire(x); if (L.length) return [x, L[0]]; } };
const peindre = (i, force) => {
  if (i < 0 || i >= NJ || (!force && C.peint.has(i))) return; const el = $("#jours").children[i]; if (!el) return; C.peint.add(i);
  const d = jourN(i), T = occ(d), L = T.filter(e => e.h1 != null), tj = T.filter(e => e.h1 == null), b = BRIEFS.find(b => b.d === d), y = el.scrollTop;
  let h = `<h2 class="h2">${maj1(long(d))}</h2>`;
  const brief = b ? `<button type="button" class="l" data-a="brief" data-k="${esc(b.id)}">${P("briefs")}<span><b lang="en">${esc(b.t)}</b><small>Ton brief${b.m ? `, ${b.m} min` : ""}</small></span>${P("droite").replace('"p"', '"p chev"')}</button>` : "";
  if (!T.length) {
    const p = prochain(d);
    h += `<div class="rien"><b class="large">${FERIE[d] || (caches([d]) ? "Rien d’affiché" : "Rien ce jour-là")}</b><p>${p ? `Ensuite : ${esc(p[1].t)}, ${long(p[0])}${p[1].h1 != null ? " à " + hm(p[1].h1) : ""}.` : caches(Array.from({ length: Math.max(0, ecart(d, FIN_CAL)) }, (_, k) => plus(d, k + 1))) ? "Ensuite, seulement des événements cachés." : "Rien ensuite non plus."}</p>${bCaches([d])}${d >= AUJ ? `<button type="button" class="gros vide" data-a="creneau" data-d="${d}" data-m="600">${P("plus")}Ajouter ce jour-là</button>` : ""}</div>`;
  } else {
    const enBas = C.vue === "mois" && !pc, ca = caches([d]) ? `<div class="cach">${bCaches([d])}</div>` : ""; if (!enBas) h += ca; // sous le mois, les rendez-vous d’abord
    if (S.jour === "fil" || !L.length) h += L.length ? `<p class="resume">${maj1(phraseJour(d))}</p>` : `<p class="resume">Aucune heure prise</p>`;
    if (tj.length) h += `<div class="tj-j">${tj.map(e => blocTJ(e, d)).join("")}</div>`;
    if (L.length) h += C.vue === "mois" && !pc ? `<div class="sj-p">${lignesJour(d, L)}</div>` : S.jour === "grille" ? planche([d], 1) : filJour(d);
    if (enBas) h += ca;
    if (S.jour === "fil" && i < NJ - 1) { const n = plus(d, 1), N = occ(n).filter(e => e.h1 != null); h += `<div class="fin-j"><button type="button" class="l" data-a="jour" data-d="${n}"><span><b>${n === plus(AUJ, 1) ? "Demain" : maj1(long(n))}</b><small>${N.length ? `${pl(N.length, "rendez-vous", "rendez-vous")}, dès ${hm(N[0].h1)}` : esc(occ(n)[0]?.t || (caches([n]) ? "Rien d’affiché" : "Rien de prévu"))}</small></span>${P("droite").replace('"p"', '"p chev"')}</button></div>`; }
  }
  if (brief) h += `<div style="padding:0 20px">${brief}</div>`;
  el.innerHTML = h; if (S.jour === "grille" && L.length && !el.dataset.vu && el.clientHeight) { el.dataset.vu = 1; const c = $(".pl-c", el), a = c ? +c.dataset.de : 0; if (c) el.scrollTop = Math.max(0, ((d === AUJ ? mn() - 50 : L[0].h1 - 50) - a) / (c.dataset.fin - a) * c.offsetHeight); } else el.scrollTop = y;
};
const semVide = l => { // une semaine vide dit où regarder
  let a = null, b = null; for (let i = 1; i < 70 && !(a && b); i++) { const x = plus(l, -i), y = plus(l, 6 + i); if (!a && x >= DEBUT && occ(x).length) a = x; if (!b && aFaire(y).length) b = [y, aFaire(y)[0]]; }
  return `<div class="s-vide"><b>${caches(Array.from({ length: 7 }, (_, i) => plus(l, i))) ? "Rien d’affiché" : "Rien cette semaine"}</b>${bCaches(Array.from({ length: 7 }, (_, i) => plus(l, i)))}${b ? `<button type="button" data-a="versJ" data-d="${b[0]}">Ensuite : ${esc(b[1].t)}, ${court(b[0])}${P("droite")}</button>` : ""}${a ? `<button type="button" data-a="versJ" data-d="${a}">Avant : semaine du ${jm(plus(a, -((J(a).getDay() + 6) % 7)))}${P("droite")}</button>` : ""}</div>`;
};
const semaine = k => {
  if (!pc && S.sem !== "liste") return semTel(k);
  if (S.sem !== "liste") { const l = plus(DEBUT, k * 7); const J7 = Array.from({ length: 7 }, (_, i) => plus(l, i)); return (caches(J7) && J7.some(d => occ(d).length) ? `<div class="cach">${bCaches(J7)}</div>` : "") + planche(J7, 0, { vide: J7.some(d => occ(d).length) ? "" : semVide(l) }) + (plus(l, 6) >= AUJ ? `<div class="pied"><button type="button" class="gros vide" data-a="dispos" data-d="${l}">Proposer mes créneaux libres</button></div>` : ""); }
  const lun = plus(DEBUT, k * 7), A = 480, B = 1260, p = x => borne((x - A) / (B - A), 0, 1) * 100; let h = `<div class="ech">${[8, 12, 16, 20].map(x => `<span style="left:${p(x * 60)}%">${x} h</span>`).join("")}</div>`;
  for (let i = 0; i < 7; i++) {
    const d = plus(lun, i), T = occ(d), L = T.filter(e => e.h1 != null);
    h += `<div class="sj ${d === AUJ ? "auj" : ""}"><button type="button" class="d" data-a="versJour" data-d="${d}" aria-label="${long(d)}">${JOURS[J(d).getDay()].slice(0, 3)}.<b class="large">${J(d).getDate()}</b></button><div>`;
    if (T.length) h += `<div class="fr" aria-hidden="true">${L.map(e => `<i style="${coul(e.c)};left:${p(e.h1)}%;width:${Math.max(p(e.h2) - p(e.h1), 1.5)}%"></i>`).join("")}${d === AUJ ? `<u style="left:${p(mn())}%"></u>` : ""}</div>` + T.slice(0, T.length > 4 ? 3 : 4).map(e => `<button type="button" class="sm-l ${e.h1 == null || e.c === "Examen" ? "f" : ""}" data-a="ev" data-id="${esc(e.id)}" data-d="${d}"><time>${e.h1 == null ? "Jour" : hm(e.h1)}</time><span>${esc(e.t)}</span></button>`).join("") + (T.length > 4 ? `<button type="button" class="sm-l" data-a="versJour" data-d="${d}"><time></time><span class="urgent" style="color:var(--bleu)!important">et ${T.length - 3} autres</span></button>` : "") + bCaches([d]);
    else h += `<p>${[FERIE[d], bCaches([d])].filter(Boolean).join(" ") || "Libre"}</p>`;
    h += "</div></div>";
  }
  return h + (plus(lun, 6) >= AUJ ? `<div class="pied"><button type="button" class="gros" data-a="dispos" data-d="${lun}">Proposer mes créneaux libres</button></div>` : "");
};
const titreCal = () => {
  const i = rang(C.d), s = Math.floor(i / 7); // seuls le jour et la semaine affichés répondent (doigt et VoiceOver)
  [["#jours", i], ["#bande", s], ["#semaines", s]].forEach(([q, n]) => [...$(q).children].forEach((x, k) => { if (x.inert !== (k !== n)) x.inert = k !== n; }));
  const d = C.d; let t = anDe(d) && !pc ? maj1(court(d)) + anDe(d) : maj1(long(d)) + anDe(d);
  if (C.vue === "mois") { const o = MO[C.m]; const nl = cases(o) / 7, lj = borne(Math.floor((($("#v-cal").clientHeight || 700) - 289) / nl), 36, 56); $("#mois").style.setProperty("--lj", lj + "px"); $("#mois").style.setProperty("--hm", nl * lj + 30 + "px"); /* sur un petit écran, le jour touché reste visible */ t = `${maj1(MOIS[o.n])} ${o.d.slice(0, 4)}`; }
  if (C.vue === "semaine") { const a = lundiDe(d), b = plus(a, 6); t = (J(a).getMonth() === J(b).getMonth() ? `${num(a)} – ${num(b)} ${(anDe(b) && !pc ? MC : MOIS)[J(b).getMonth()]}` : `${num(a)} ${MC[J(a).getMonth()]}${anDe(a) === anDe(b) ? "" : anDe(a)} – ${num(b)} ${MC[J(b).getMonth()]}`) + anDe(b); }
  $("#cal-t").textContent = t; $("#b-mois").setAttribute("aria-label", t + (C.vue === "mois" ? ", fermer le mois" : ", ouvrir le mois"));
  $("#cal-auj").hidden = C.vue === "mois" ? d === AUJ && C.m === moisDe(AUJ) : C.vue === "semaine" ? Math.floor(rang(d) / 7) === Math.floor(rang(AUJ) / 7) : d === AUJ;
};
const choisir = d => { // le jour affiché change : on ne touche qu'aux pastilles et aux voisins
  C.d = d; $$('#bande [aria-pressed=true],#mois [aria-pressed=true]').forEach(b => b.setAttribute("aria-pressed", "false"));
  $$(`#bande [data-d="${d}"],#mois [data-d="${d}"]`).forEach(b => b.setAttribute("aria-pressed", "true"));
  const i = rang(d); [i, i - 1, i + 1, i - 2, i + 2].forEach(k => peindre(k)); peindreHaut(); titreCal();
};
const largeurP = el => el.scrollWidth / el.childElementCount || el.clientWidth; // la largeur exacte d’une case : un demi-pixel d’erreur, répété 500 fois, changerait de jour
const placer = (el, i, doux) => { const l = largeurP(el), x = i * l; if (Math.abs(el.scrollLeft - x) > 1) { el.pose = Date.now(); el.scrollTo({ left: x, behavior: doux && Math.abs(el.scrollLeft - x) < l * 1.5 ? "smooth" : "auto" }); } };
const caler = doux => { if (ong !== "cal") return; const i = rang(C.d); if (C.vue === "semaine") placer($("#semaines"), Math.floor(i / 7), doux); else placer($("#jours"), i, doux); placer($("#bande"), Math.floor(i / 7), doux); placer($("#mois"), C.m, doux); };
const moisDe = d => { const k = MO.findIndex(o => o.d.slice(0, 7) === d.slice(0, 7)); return k < 0 ? (d < DEBUT ? 0 : MO.length - 1) : k; };
const jourMois = k => MO[k].d.slice(0, 7) === AUJ.slice(0, 7) ? AUJ : MO[k].d < DEBUT ? DEBUT : MO[k].d; // le jour montré quand on arrive sur un mois
const allerJour = (d, doux) => { d = jourN(rang(d)); C.m = moisDe(d); choisir(d); caler(doux); peindreSem(); };
const vueCal = v => {
  if ((C.vue === "mois") !== (v === "mois")) { C.peint.clear(); $$("#jours > div").forEach(x => delete x.dataset.vu); }
  C.vue = v; $("#v-cal").className = "vue " + (v === "jour" ? "" : v); $("#semaines").hidden = v !== "semaine"; $("#jours").hidden = v === "semaine" || (pc && v === "mois"); $("#gmois").hidden = !pc || v !== "mois"; if (v === "mois") { C.m = moisDe(C.d); peindreHaut(); }
  $$("#cal-seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)); peindreSem(); titreCal(); caler(); $("#mois").inert = v !== "mois"; $("#bande").inert = v !== "jour"; const n = rang(C.d); [n, n - 1, n + 1].forEach(i => peindre(i));
};
const cases = o => J(plus(o.a, 35)).getMonth() === o.n ? 42 : 35; // certains mois débordent sur six semaines
const grandMois = () => { // sur ordinateur, le mois a la place de montrer les blocs
  const o = MO[C.m]; let h = `<div class="gm"><div class="gm-t">${[1, 2, 3, 4, 5, 6, 0].map(i => `<span>${JOURS[i]}</span>`).join("")}</div><div class="gm-c">`;
  for (let i = 0; i < cases(o); i++) { const d = plus(o.a, i), T = occ(d), n = T.length > 4 ? 3 : 4; if (!dansCal(d)) { h += `<div class="gj hors"><span class="n">${J(d).getDate()}</span></div>`; continue; } h += `<div class="gj ${d === AUJ ? "auj" : ""} ${J(d).getMonth() !== o.n ? "hors" : ""}"><button type="button" class="z" data-a="jourPlus" data-d="${d}" aria-label="Ajouter ${long(d)}"></button><button type="button" class="n" data-a="versJour" data-d="${d}" aria-label="${long(d)}, voir le jour">${J(d).getDate()}</button>${FERIE[d] ? `<span class="fe">${FERIE[d]}</span>` : ""}${T.slice(0, n).map(e => `<button type="button" class="ch ${d < AUJ || S.faits.includes(e.id + "|" + d) ? "fini" : ""}" style="${coul(e.c)}" data-a="ev" data-id="${esc(e.id)}" data-d="${d}">${e.h1 != null ? `<time>${hm(e.h1)}</time>` : ""}<span>${esc(bref(e))}</span></button>`).join("")}${T.length > n ? `<button type="button" class="pl-de" data-a="versJour" data-d="${d}">et ${T.length - n} autres</button>` : ""}</div>`; }
  const K = Array.from({ length: cases(o) }, (_, i) => plus(o.a, i)).filter(d => J(d).getMonth() === o.n); $("#gmois").innerHTML = (caches(K) ? `<div class="cach">${bCaches(K)}</div>` : "") + h + "</div></div>";
};
const peindreSem = () => { if (C.vue === "mois" && pc) return grandMois(); if (C.vue !== "semaine") return; const k = Math.floor(rang(C.d) / 7); [k, k - 1, k + 1].forEach(i => { const el = $("#semaines").children[i]; if (el) { const y = el.scrollTop; el.innerHTML = semaine(i); el.scrollTop = y; const t = $(".ici", el); if (t && !el.dataset.vu && el.clientHeight) { el.dataset.vu = 1; const dy = t.getBoundingClientRect().top - el.getBoundingClientRect().top; if (dy > el.clientHeight - 60) el.scrollTop += dy - el.clientHeight * .45; } } }); };
/* les pastilles du haut : seules la semaine et le mois affichés, et leurs voisins, sont dessinés */
const HAUT = { sem: new Set(), mois: new Set() };
const peindreBande = k => { const el = $("#bande").children[k]; if (!el || HAUT.sem.has(k)) return; HAUT.sem.add(k); el.innerHTML = Array.from({ length: 7 }, (_, i) => boutonJ(plus(DEBUT, k * 7 + i))).join(""); };
const peindreMois = k => { const el = $("#mois").children[k]; if (!el || pc || HAUT.mois.has(k)) return; HAUT.mois.add(k); el.innerHTML = "LMMJVSD".split("").map(x => `<span>${x}</span>`).join("") + Array.from({ length: cases(MO[k]) }, (_, i) => { const d = plus(MO[k].a, i); return boutonJ(d, J(d).getMonth() !== MO[k].n); }).join(""); };
const peindreHaut = tout => { if (tout) { HAUT.sem.clear(); HAUT.mois.clear(); } const s = Math.floor(rang(C.d) / 7); [s, s - 1, s + 1].forEach(peindreBande); [C.m, C.m - 1, C.m + 1].forEach(peindreMois); };
const batirCal = () => {
  $("#v-cal").innerHTML = `<header class="cal-tete"><div class="rang"><span class="pas"><button type="button" class="ic" data-a="calPas" data-k="-1" aria-label="Avant">${P("gauche")}</button><button type="button" class="ic" data-a="calPas" data-k="1" aria-label="Après">${P("droite")}</button></span><button type="button" class="t large" data-a="calMois" id="b-mois"><span id="cal-t"></span>${P("bas")}</button><button type="button" class="ic" data-a="chercher" data-k="cal" aria-label="Chercher">${P("loupe")}</button><button type="button" class="ic" data-a="calPlus" aria-label="Autres actions">${P("points")}</button></div>
  <div id="bande" class="pager">${'<div class="sem"></div>'.repeat(SEMAINES)}</div><div id="mois" class="pager">${'<div class="mg"></div>'.repeat(MO.length)}</div></header>
  <div class="corps"><div id="jours" class="pager">${'<div class="jour defile"></div>'.repeat(NJ)}</div><div id="semaines" class="pager" hidden>${'<div class="jour defile"></div>'.repeat(SEMAINES)}</div><div id="gmois" class="defile" hidden></div>
  </div><div class="capsule"><button type="button" class="auj" id="cal-auj" data-a="auj">Aujourd’hui</button><div class="seg" id="cal-seg">${[["jour", "Jour"], ["semaine", "Semaine"], ["mois", "Mois"]].map(([k, n]) => `<button type="button" data-a="calVue" data-v="${k}" aria-pressed="false">${n}</button>`).join("")}</div></div>`;
  C.m = moisDe(C.d); peindreHaut();
  const suivre = (id, f) => { const el = $(id); let t; const fin = () => { if (Date.now() - (el.pose || 0) < 450) return void (t = setTimeout(fin, 120)); if (!el.clientWidth || el.hidden || ong !== "cal") return; f(Math.round(el.scrollLeft / largeurP(el))); }; souris(el); el.addEventListener("scroll", () => { if (ong === "cal" && el.clientWidth) { const i = Math.round(el.scrollLeft / largeurP(el)); if (id === "#bande" || id === "#mois") [i, i - 1, i + 1].forEach(id === "#bande" ? peindreBande : peindreMois); else if (id === "#jours") [i, i - 1, i + 1].forEach(k => peindre(k)); else if (id === "#semaines") [i, i - 1, i + 1].forEach(k => { const x = el.children[k]; if (x && !x.firstChild) x.innerHTML = semaine(k); }); } clearTimeout(t); t = setTimeout(fin, 70); }, { passive: true }); };
  suivre("#jours", i => { const d = jourN(i); if (d !== C.d && C.vue !== "semaine") { choisir(d); placer($("#bande"), Math.floor(i / 7), 1); if (C.vue === "mois") { C.m = moisDe(d); peindreHaut(); placer($("#mois"), C.m, 1); titreCal(); } } });
  suivre("#bande", k => { const i = rang(C.d); if (C.vue === "jour" && Math.floor(i / 7) !== k && Date.now() - ($("#bande").pose || 0) > 500) allerJour(jourN(k * 7 + i % 7), 0); });
  suivre("#mois", k => { if (C.vue === "mois" && k !== C.m && Date.now() - ($("#mois").pose || 0) > 500) { C.m = k; const d = jourMois(k); choisir(d); placer($("#jours"), rang(d)); } });
  suivre("#semaines", k => { const i = rang(C.d); if (C.vue === "semaine" && Math.floor(i / 7) !== k) { C.d = jourN(k * 7 + i % 7); choisir(C.d); C.m = moisDe(C.d); peindreSem(); titreCal(); } });
};
RENDU.cal = () => { peindreHaut(1); C.peint.clear(); const i = rang(C.d); [i, i - 1, i + 1, i - 2, i + 2].forEach(k => peindre(k, 1)); peindreSem(); titreCal(); };
Object.assign(ACT, {
  jour: b => allerJour(b.dataset.d, 1),
  versJour: b => { if (ong !== "cal") aller("cal"); C.d = b.dataset.d; vueCal("jour"); allerJour(C.d); },
  auj: () => { allerJour(AUJ, 1); if (C.vue === "semaine") peindreSem(); },
  calPas: b => { const s = +b.dataset.k; if (C.vue === "mois") { const m = borne(C.m + s, 0, MO.length - 1); if (m !== C.m) { C.m = m; choisir(jourMois(m)); caler(1); if (pc) grandMois(); } } else allerJour(plus(C.d, C.vue === "semaine" ? 7 * s : s), 1); },
  jourPlus: b => ajouter({ d: b.dataset.d }),
  calMois: () => vueCal(C.vue === "mois" ? S.vue || "semaine" : "mois"),
  calVue: b => { const v = b.dataset.v; if (v !== "mois") { S.vue = v; garder(); } vueCal(v); },
  deplier: b => { C.deplie[b.dataset.d] = 1; RENDU[ong](); },
  creneau: b => ajouter({ d: b.dataset.d, h1: +b.dataset.m, h2: +b.dataset.f || null }),
  vide: (b, e) => { // premier toucher : un bloc provisoire ; deuxième : on ajoute
    if (b.closest(".mini")) { const c = b.parentElement, z = c.parentElement, r = c.getBoundingClientRect(); ajouter({ d: b.dataset.d, h1: e.detail ? Math.floor((+z.dataset.de + (e.clientY - r.top) / r.height * (z.dataset.fin - z.dataset.de)) / 30) * 30 : 600 }); return; } // au clavier, le clic n'a pas de position
    if (pc && !doigt && e.pointerType !== "touch") { if (!e.detail) ajouter({ d: b.dataset.d, h1: 600 }); return; } // à la souris, c'est 6-gestes.js
    const pr = e.detail && $$(".b[data-id]", b.parentElement).map(x => { const q = x.getBoundingClientRect(); return { x, h: q.height, d: Math.max(q.top - e.clientY, e.clientY - q.bottom), l: e.clientX > q.left - 6 && e.clientX < q.right + 6 }; }).filter(q => q.h < 34 && q.l && q.d < 12).sort((x, y) => x.d - y.d)[0]; if (pr) { touche = pr.x; return ACT.ev(pr.x); } // à côté d’un petit bloc, c’est lui qu’on vise
    const c = b.parentElement, z = c.parentElement, A = +z.dataset.de, B = +z.dataset.fin, r = c.getBoundingClientRect(), m = e.detail ? borne(Math.floor((A + (e.clientY - r.top) / r.height * (B - A)) / 30) * 30, A, B - 30) : 600; fantome(c, m, m + 60);
  }
});

/* ---------- la semaine sur téléphone : les blocs tiennent à l'écran, le jour choisi se lit dessous ---------- */
const groupes = L => { const G = []; for (const e of L) { const g = G.at(-1); if (g && e.h1 != null && g.h2 != null && g.e.t === e.t && g.e.c === e.c && e.h1 - g.h2 <= 45) { g.h2 = Math.max(g.h2, e.h2); g.n++; } else G.push({ e, h1: e.h1, h2: e.h2, n: 1 }); } return G; }; // deux séances du même cours qui se suivent : une seule ligne
const lignesJour = (d, L = occ(d)) => groupes(L).map(({ e, h1, h2, n }) => { const fini = d < AUJ || (d === AUJ && h2 != null && h2 <= mn()) || S.faits.includes(e.id + "|" + d), s = [n > 1 ? pl(n, "séance") : "", lieu(e) ? esc(lieu(e)) : ""].filter(Boolean).join(", "); return `<button type="button" class="jl ${fini ? "passe" : ""}" style="${coul(e.c)}" data-a="${n > 1 ? "versJour" : "ev"}" data-id="${esc(e.id)}" data-d="${d}"><time>${h1 == null ? "Jour" : `${hm(h1)}<small>${hm(h2)}</small>`}</time><i></i><span><b>${esc(e.t)}</b>${s ? `<small>${s}</small>` : ""}</span></button>`; }).join("");
const legende = L => { // une couleur, un seul carré, même si deux catégories la partagent
  const M = new Map(); L.forEach(e => { const k = (CATS[e.c] || "autre").replace("examen", "echeance"); M.set(k, [...new Set([...(M.get(k) || []), e.c])]); }); const dit = (c, i) => i && /^\p{Lu}\p{Ll}+$/u.test(c) ? c.toLowerCase() : c;
  return M.size ? `<div class="lgd" aria-label="Couleurs">${[...M.values()].map(C => `<span style="${coul(C[0])}"><i></i>${esc(C.map(dit).join(", "))}</span>`).join("")}</div>` : "";
};
/* une catégorie masquée ne doit pas faire croire à une journée vide */
const caches = D => D.reduce((n, d) => n + occ(d, 1).length - occ(d).length, 0);
const bCaches = D => { const n = caches(D); return n ? `<button type="button" class="lien" data-a="calPlus">${pl(n, "événement caché", "événements cachés")}, afficher</button>` : ""; };
const suiteDe = (l, n = 5) => { const R = []; for (let i = 0; i < 70 && R.length < n; i++) { const d = plus(l, i); for (const g of groupes(aFaire(d))) if (g.e.c !== "Pause" && R.length < n && !R.some(r => r[1].e.t === g.e.t)) R.push([d, g]); } return R; };
const semTel = k => {
  const l = plus(DEBUT, k * 7), J7 = Array.from({ length: 7 }, (_, i) => plus(l, i)), L = J7.flatMap(d => occ(d)), sel = plus(l, rang(C.d) % 7), fin = plus(l, 6);
  if (!L.length) { const R = suiteDe(plus(l, 7)); let a = null; for (let i = 1; i < 60 && !a; i++) { const x = plus(l, -i); if (x < DEBUT) break; if (occ(x).length) a = x; } return `${planche(J7, 0, { tete: 1, sel })}<div class="s-rien"><b class="large">${caches(J7) ? "Rien d’affiché" : "Rien cette semaine"}</b>${bCaches(J7)}${a ? `<button type="button" class="lien" data-a="versJ" data-d="${a}">Revoir la semaine du ${jm(plus(a, -((J(a).getDay() + 6) % 7)))}${P("droite")}</button>` : ""}</div>${R.length ? `<section class="sj-p"><h2 class="h2">Ensuite</h2>${R.map(([d, g]) => `<button type="button" class="l lj" data-a="versJ" data-d="${d}">${carreJ(g.e, d).replace(/<b class="large">.*$/, `<b class="large">${num(d).replace(/\D/g, "")}</b></span>`)}<span><b>${esc(g.e.t)}</b><small>${maj1(court(d))}${g.h1 != null ? `, ${hm(g.h1)}` : ""}</small></span>${chev}</button>`).join("")}</section>` : ""}`; }
  const T = lignesJour(sel);
  return `${planche(J7, 0, { tel: 1, sel })}${legende(L)}<section class="sj-p"><div class="tete2"><h2 class="h2">${sel === AUJ ? "Aujourd’hui" : maj1(long(sel))}</h2><button type="button" class="lien" data-a="versJour" data-d="${sel}">Jour${P("droite")}</button></div>${T || `<p class="muet">${FERIE[sel] || (caches([sel]) ? "Rien d’affiché" : "Rien de prévu")}</p>`}${bCaches([sel])}</section>${fin >= AUJ ? `<div class="pied"><button type="button" class="gros vide" data-a="dispos" data-d="${l}">Proposer mes créneaux libres</button></div>` : ""}`;
};
const points = d => { const G = groupes(occ(d)).filter(g => g.e.c !== "Pause"); const K = G.map(g => g.e.c); return `<span class="pts">${(K.length > 4 ? [...new Set(K)] : K).slice(0, 4).map(c => `<i style="${coul(c)}"></i>`).join("")}</span>`; };
Object.assign(ACT, { selJ: b => { const d = b.dataset.d; if (d === C.d) return ACT.versJour(b); choisir(d); peindreSem(); } });

/* ---------- la feuille d'un événement : tout se change sur place ---------- */
let V = null; // { id, d, p } : l'événement ouvert, sa date et la portée des changements
const jourAn = d => `${num(d)} ${MOIS[J(d).getMonth()]}${anDe(d)}`, passee = (e, d) => d < AUJ || (d === AUJ && e.h2 != null && e.h2 <= mn());
const REPS = [[0, "Une seule fois"], [1, "Chaque semaine"], ["m", "Chaque mois"], ["a", "Chaque année"]], repDe = v => v === "0" ? 0 : v === "1" ? 1 : v;
const texteRep = (rep, d) => rep === 1 ? `Chaque ${JOURS[J(d).getDay()]}` : rep === "m" ? `Chaque mois, le ${num(d)}` : rep === "a" ? `Chaque année, le ${num(d)} ${MOIS[J(d).getMonth()]}` : "Ne se répète pas";
const rapDe = e => e.h1 == null && e.r < 1440 ? null : e.r ?? null; // sans heure, seul un rappel la veille ou avant a un sens
const nomRap = r => RAP.find(x => x[0] === r)?.[1] || (r % 10080 === 0 ? pl(r / 10080, "semaine") : r % 1440 === 0 ? pl(r / 1440, "jour") : r % 60 === 0 ? `${r / 60} h` : `${r} min`) + " avant";
const optsRap = e => { const r = rapDe(e), L = RAP.filter(x => e.h1 != null || x[0] === "" || x[0] >= 1440); return opts(r != null && !L.some(x => x[0] === r) ? [...L, [r, nomRap(r)]] : L, r); }; // un rappel choisi ailleurs reste proposé
const optsCat = c => opts([...new Set([...Object.keys(CATS), c])].map(k => [esc(k), esc(k)]), esc(c));
const lienPlan = a => /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? `<a class="gros" href="maps://?q=${encodeURIComponent(a)}">Y aller</a>` : '<button type="button" class="gros" data-a="copieLieu">Copier l’adresse</button>'; // l'adresse passe à l'app Plans, sans site entre les deux
/* un examen de la base de cours : il se lit ici, il se change là-bas */
const ouvrirLie = (e, d) => {
  const j = ecart(AUJ, d); feuille(`<div class="f-tete"><span class="ty">${esc(e.c)}</span><span class="quand">${j > 1 ? `J-${j}` : j === 1 ? "Demain" : j === 0 ? "Aujourd’hui" : "Passé"}</span><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><h2 class="grand large">${esc(e.t)}</h2>
  <div class="f-corps"><div class="hh"><span class="gh large lu">${e.h1 == null ? "Sans heure" : hm(e.h1)}</span><span class="jj">${maj1(court(d))}</span></div>${e.n ? `<p>${esc(e.n)}</p>` : ""}
  ${j > 1 ? '<button type="button" class="gros" style="margin-top:14px" data-a="reviser">Caler mes révisions</button>' : ""}<p class="muet">La date vient de ta base de cours.</p><button type="button" class="gros vide" data-a="coursLie">Ouvrir mes cours</button></div>`, { nom: e.t, teinte: e.c });
};
const RAP = [["", "Aucun"], [0, "À l’heure"], [10, "10 min avant"], [30, "30 min avant"], [60, "1 h avant"], [1440, "La veille"]];
const opts = (L, v) => L.map(([k, n]) => `<option value="${k}" ${String(k) === String(v ?? "") ? "selected" : ""}>${n}</option>`).join("");
const dans = (d, h1) => { const m = Math.ceil((J(d).setHours(0, h1, 0, 0) - Date.now()) / 6e4); /* par les dates : juste aussi la nuit du changement d’heure */ return m <= 0 ? null : m < 90 ? `Dans ${m} min` : m < 720 ? `Dans ${duree(m)}` : null; };
const ouvrirEv = () => {
  const e = ev(V.id); if (!e) return fermer(); if (e.lie) return ouvrirLie(e, V.d); const y = F.classList.contains("la") && $("#ev-n") ? $(".f-corps", F).scrollTop : 0, d = V.d, j = ecart(AUJ, d), cl = e.id + "|" + d, fait = S.faits.includes(cl);
  const quand = e.h1 != null && d === AUJ && e.h1 <= mn() && e.h2 > mn() ? "En ce moment" : e.h1 != null && dans(d, e.h1) || (j > 1 ? `J-${j}` : j === 1 ? "Demain" : j === 0 ? "Aujourd’hui" : "Passé");
  const L0 = e.rep && e.fin ? seances(e) : null, L = L0 && L0.length <= 30 ? L0 : null, heure = (k, v) => `<label class="gh large">${v == null ? "Heure" : hm(v)}<input type="time" id="ev-${k}" data-c="evH" data-k="${k}" value="${v == null ? "" : hm(v)}" aria-label="${k === "h1" ? "Début" : "Fin"}"></label>`;
  const bt = (a, n) => `<button type="button" class="gros" data-a="${a}">${n}</button>`, action = ouLien(e) && urlSure(e.l) ? `<a class="gros" href="${esc(urlSure(e.l))}" target="_blank" rel="noopener noreferrer">Rejoindre la visio</a>` : e.c === "Examen" && j > 1 ? bt("reviser", "Caler mes révisions") : e.c === "Échéance" ? bt("evFait", fait ? "Remettre à faire" : "C’est fait") : ouAdresse(e) ? lienPlan(e.l) : "";
  const r = rapDe(e), inutile = r == null || (!e.rep && j * 1440 + (e.h1 ?? 0) - r <= mn()), alerte = inutile || e.ag === 1 ? "" : `<p class="alerte ${e.ag === 3 ? "calme" : ""}">${e.ag === 2 ? "L’agenda de l’iPhone a l’ancienne version." : e.ag === 3 ? "Sonne s’il est dans l’agenda de l’iPhone." : "Ne sonnera pas encore."}<button type="button" data-a="agenda">${e.ag === 2 ? "La renvoyer" : e.ag === 3 ? "L’envoyer" : "L’envoyer à l’agenda"}</button></p>`, compte1 = e.b?.[d], racont = compte1 != null || (["Entretien", "Networking"].includes(e.c) && passee(e, d));
  const X = e.h1 == null ? [] : occ(d, 1).filter(x => x !== e && x.h1 != null), heurte = X.filter(x => x.h1 < e.h2 && x.h2 > e.h1), a0 = Math.min(480, ...X.map(x => x.h1), e.h1 ?? 480), b0 = Math.max(1260, Math.min(1440, ...[Math.max(...X.map(x => x.h2), e.h2 ?? 0)])), pr = x => (borne(x, a0, b0) - a0) / (b0 - a0) * 100;
  const bande = e.h1 == null ? "" : `<div class="bande-j" aria-hidden="true">${X.map(x => `<i style="left:${pr(x.h1)}%;width:${pr(x.h2) - pr(x.h1)}%"></i>`).join("")}<i class="lui" style="${coul(e.c)};left:${pr(e.h1)}%;width:${pr(e.h2) - pr(e.h1)}%"></i>${[8, 12, 16, 20].map(h => `<span style="left:${pr(h * 60)}%">${h} h</span>`).join("")}</div>${heurte.map(x => `<p class="alerte" style="padding:0 0 6px">En même temps : ${esc(bref(x))}, ${hm(x.h1)}</p>`).join("")}`;
  feuille(`<div class="f-tete"><label class="ty">${esc(e.c)}${P("bas")}<select id="ev-c" data-c="evC" aria-label="Type">${optsCat(e.c)}</select></label><span class="quand">${quand}</span><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><textarea class="grand large" id="ev-t" data-c="evT" data-k="t" rows="1" aria-label="Titre" enterkeyhint="done" autocomplete="off">${esc(e.t)}</textarea>
  <div class="f-corps">
  <div class="hh">${heure("h1", e.h1)}${e.h1 != null ? `<span>–</span>${heure("h2", e.h2)}` : ""}<label class="jj">${maj1(court(d))}<input type="date" id="ev-d" data-c="evD" value="${d}" min="${DEBUT}" max="${FIN_CAL}" aria-label="Date"></label></div>${e.au ? `<p class="muet au-j" style="padding:0 0 6px">Du ${num(e.d)}${J(e.d).getMonth() !== J(e.au).getMonth() ? " " + MOIS[J(e.d).getMonth()] : ""} au <label><b>${num(e.au)} ${MOIS[J(e.au).getMonth()]}</b><input type="date" id="ev-a" data-c="evA" value="${e.au}" min="${e.d}" max="${FIN_CAL}" aria-label="Dernier jour"></label></p>` : ""}${bande}
  ${L ? `<div class="carres" role="img" aria-label="${texteRep(e.rep, e.d)}, ${L.includes(d) ? `séance ${L.indexOf(d) + 1} sur ${L.length}` : pl(L.length, "séance")}">${carres(L, d, null, e.h2 ?? 1440)}</div>` : ""}${e.rep ? `<div class="choix" role="group" aria-label="Changer">${[["une", "Cette séance"], ["suite", "Les suivantes"], ["tout", "Toutes"]].map(([k, n]) => `<button type="button" data-a="evPortee" data-k="${k}" aria-pressed="${V.p === k}">${n}</button>`).join("")}</div>` : ""}
  ${action}${typeof appelEv === "function" ? appelEv(e, d) : ""}${racont ? `${compte1 ? '<p class="etiq">Comment ça s’est passé</p>' : ""}<label class="reg">${P("ok")}<textarea class="txt" id="ev-b" data-c="evB" rows="1" placeholder="Comment ça s’est passé ?" aria-label="Comment ça s’est passé">${esc(compte1 || "")}</textarea></label>` : ""}
  <div class="quatre">${(e.h1 != null ? [["30", "+30 min"], ["60", "+1 h"]] : []).concat([["d1", d <= AUJ ? "Demain" : "+1 jour"], ["d7", "+1 sem."]]).map(([k, n]) => `<button type="button" class="pa" data-a="evBouge" data-k="${k}">${n}</button>`).join("")}</div>
  <label class="reg">${P("lieu")}<input class="txt" id="ev-l" data-c="evT" data-k="l" value="${esc(e.l)}" placeholder="Ajouter un lieu ou un lien" aria-label="Lieu" autocomplete="off"></label>
  <label class="reg">${P(r == null || (!inutile && e.ag !== 1 && e.ag !== 3) ? "muette" : "cloche")}<b>${r == null ? "Pas de rappel" : nomRap(r)}</b>${P("bas")}<select id="ev-r" data-c="evR" aria-label="Rappel">${optsRap(e)}</select></label>${alerte}
  ${e.au ? "" : `<label class="reg">${P("actu")}<b>${texteRep(e.rep, e.d)}</b>${P("bas")}<select id="ev-p" data-c="evP" aria-label="Répétition">${opts(REPS, e.rep)}</select></label>`}${e.rep ? `<label class="reg en-retrait"><b>${e.fin ? `Jusqu’au ${jourAn(e.fin)}` : "Sans date de fin"}</b>${P("bas")}<input type="date" id="ev-j" data-c="evJ" value="${e.fin || ""}" min="${e.d}" aria-label="Dernier jour"></label>` : ""}
  <label class="reg">${P("crayon")}<textarea class="txt" id="ev-n" data-c="evT" data-k="n" rows="1" placeholder="Ajouter une note" aria-label="Notes">${esc(noteDe(e, d))}</textarea></label>
  <div class="duo"><button type="button" data-a="evDouble">Dupliquer</button><button type="button" class="sup" data-a="evSup">Supprimer</button></div></div>`, { nom: e.t, teinte: e.c }); haut($("#ev-n")); haut($("#ev-t")); if ($("#ev-b")) haut($("#ev-b")); $(".f-corps", F).scrollTop = y; marquer();
};
const carres = (L, d, x, h2 = 1440) => L.map(k => `<i class="${k === d ? "la" : k < AUJ || (k === AUJ && h2 <= mn()) ? "fait" : ""}"></i>`).join("") + (x ? '<i class="ex"></i>' : "");
const haut = t => { t.style.height = "auto"; t.style.height = t.scrollHeight + "px"; };
const horsCal = () => `Le calendrier va du ${num(DEBUT)} ${MOIS[J(DEBUT).getMonth()]} ${DEBUT.slice(0, 4)} au ${num(FIN_CAL)} ${MOIS[J(FIN_CAL).getMonth()]} ${FIN_CAL.slice(0, 4)}.`;
/* Un changement, sur une séance, les suivantes ou toute la série */
const porte = (a, n, ok, k) => { // les coches et les comptes rendus suivent les séances déplacées (de « a » vers « n », de k jours)
  S.faits = S.faits.map(x => { const [i, d] = x.split("|"); return i === a.id && ok(d) ? `${n.id}|${plus(d, k)}` : x; }); if (!a.b) return;
  const va = {}, reste = {}; for (const [d, t] of Object.entries(a.b)) if (ok(d)) va[plus(d, k)] = t; else reste[d] = t; if (a === n) a.b = { ...reste, ...va }; else { a.b = reste; if (Object.keys(va).length) n.b = va; }
};
const changer = (ch, texte, muet) => {
  const av = photo(), e = ev(V.id), d0 = V.d, nd = ch.d ?? V.d, k = ecart(V.d, nd); if (!dansCal(nd)) { if (F.classList.contains("la")) ouvrirEv(); else maj(); return dire(horsCal()); }
  if (e.rep && V.p === "une" && Object.keys(ch).join() === "n") { (e.nd ||= {})[V.d] = ch.n; return maj(); }
  const vieux = { ...e }, cale = o => o && Object.fromEntries(Object.entries(o).filter(([x]) => !("n" in ch && x === V.d)).map(([x, n]) => [plus(x, k), n])), suivent = (L, n) => L.forEach(x => { if (n) x.s = n.id; for (const q of ["t", "c", "l", "r", "n"]) if (q in ch && x[q] === vieux[q]) x[q] = ch[q]; if (x.h1 === vieux.h1 && x.h2 === vieux.h2) { x.h1 = ch.h1 ?? x.h1; x.h2 = ch.h2 ?? x.h2; } });
  if (e.au && k) { e.d = plus(e.d, k); e.au = plus(e.au, k); ch = { ...ch }; delete ch.d; }
  const envoye = e.ag === 1, agenda = k || ["h1", "h2", "r", "rep", "fin"].some(q => q in ch);
  if (!e.rep) { if (V.avt) V.avt.ch = { ...V.avt.ch, ...ch }; /* « Toutes », choisi ensuite, reprend aussi ce champ */ Object.assign(e, ch); if (k) porte(e, e, () => true, k); }
  else if (V.p === "une") { (e.sauf ||= []).push(V.d); const n = { ...e, n: noteDe(e, V.d), nd: undefined, b: undefined, ...ch, id: nouvelId("e"), s: e.id, de: e.id, ag: 0, d: nd, rep: 0, fin: null, sauf: [] }; porte(e, n, d => d === d0, k); if (envoye) e.ag = 2; S.ev.push(n); V = { id: n.id, d: nd, p: "une", avt: muet && { av, id: e.id, d: V.d, ch } }; }
  else if (V.p === "suite") { const n = { ...e, nd: cale(e.nd), b: undefined, fin: e.fin && plus(e.fin, k), ...ch, id: nouvelId("e"), s: e.s || e.id, de: e.id, ag: 0, d: nd, sauf: (e.sauf || []).filter(x => x >= V.d).map(x => plus(x, k)) }; porte(e, n, d => d >= d0, k); if (envoye) e.ag = 2; e.fin = plus(V.d, -1); if (e.fin < e.d) S.ev.splice(S.ev.indexOf(e), 1); suivent(lies(e, V.d), n); S.ev.push(n); V = { id: n.id, d: nd, p: "suite" }; }
  else { suivent(lies(e)); if (k) porte(e, e, () => true, k); Object.assign(e, { fin: e.fin && plus(e.fin, k) }, ch, { nd: cale(e.nd), d: plus(e.d, k), sauf: (e.sauf || []).map(x => plus(x, k)) }); }
  V.d = nd; const x = ev(V.id); if (x.rc && S.rl?.[x.rc]) S.rl[x.rc] = nd; if (x.ag === 1 && agenda) x.ag = 2;
  maj(); if (muet && dire.avant && $("#toast").classList.contains("la")) dire(texte, av); if (muet) return void setTimeout(() => { if (V && F.classList.contains("la") && $("#ev-n") && !racine.activeElement?.matches?.("input,textarea,select")) ouvrirEv(); }, 400); // un champ quitté : on ne redessine pas sous le doigt
  if (F.classList.contains("la")) ouvrirEv(); dire(texte, av);
};
const maj = () => { garder(); RENDU[ong](); if (ong !== "cal") { C.peint.clear(); } PAGES.at(-1)?.redessine?.(); };
Object.assign(ACT, {
  ev: b => { $$(".fantome").forEach(x => x.remove()); V = { id: b.dataset.id, d: b.dataset.d, p: "une" }; if (F.classList.contains("la")) $(".f-corps", F).scrollTop = 0; ouvrirEv(); },
  evPortee: b => { const q = V.avt; if (q && b.dataset.k !== "une") { S = JSON.parse(q.av); V = { id: q.id, d: q.d, p: b.dataset.k }; changer(q.ch, "Enregistré", 1); } V.p = b.dataset.k; $$("[data-a=evPortee]", F).forEach(x => x.setAttribute("aria-pressed", x === b)); },
  evBouge: b => {
    const e = ev(V.id), k = b.dataset.k;
    if (k[0] === "d") { const d = k === "d1" ? (V.d < AUJ ? plus(AUJ, 1) : plus(V.d, 1)) : plus(V.d, 7); changer({ d }, `Déplacé au ${long(d)}`); }
    else { let h1 = e.h1 + +k, h2 = e.h2 + +k; if (h1 < 1440) changer({ h1, h2 }, `Décalé à ${hm(h1)}`); else { h1 -= 1440; h2 -= 1440; const d = plus(V.d, 1); changer({ d, h1, h2 }, `Décalé au ${long(d)} à ${hm(h1)}`); } }
  },
  evDouble: () => { const av = photo(), e = ev(V.id); let d = plus(V.d, 7); if (occ(d, 1).includes(e) || !dansCal(d)) d = plus(V.d, 1); if (!dansCal(d)) d = V.d; if (e.au) d = plus(e.d, ecart(V.d, d)); const n = { ...e, n: noteDe(e, V.d), nd: undefined, b: undefined, s: undefined, rc: undefined, de: e.id, id: nouvelId("e"), d, rep: 0, fin: null, sauf: [], ag: 0, au: e.au ? plus(d, ecart(e.d, e.au)) : undefined }; S.ev.push(n); V = { id: n.id, d, p: "une" }; maj(); ouvrirEv(); dire(`Copié au ${long(d)}`, av); },
  evSup: () => {
    const av = photo(), e = ev(V.id); let t = "Supprimé"; if (e.rc) delete S.rl?.[e.rc]; /* le rappel et la relance de Réseau vont ensemble */
    if (e.ag === 1) e.ag = 2; if (e.rep && V.p === "une") { (e.sauf ||= []).push(V.d); t = "Séance supprimée"; if (e.fin && !seances(e).length) S.ev = S.ev.filter(x => x !== e); } else if (e.rep && V.p === "suite" && V.d > e.d) { S.ev = S.ev.filter(x => !lies(e, V.d).includes(x)); e.fin = plus(V.d, -1); t = "Séances suivantes supprimées"; } else S.ev = S.ev.filter(x => x !== e && !(e.rep && lies(e).includes(x)));
    fermer(); maj(); dire(t, av);
  },
  evFait: () => { const c = V.id + "|" + V.d, i = S.faits.indexOf(c); i < 0 ? S.faits.push(c) : S.faits.splice(i, 1); fermer(); maj(); dire(i < 0 ? "C’est fait" : "Remis à faire"); },
  copieLieu: () => copier(ev(V.id).l, "Adresse copiée"), coursLie: () => { fermer(); pageAncienne("cours"); },
  agenda: async () => { const e = ev(V.id); if (await versTel([e], `${nomSur(e.t).slice(0, 40)}.ics`) && F.classList.contains("la") && V.id === e.id) ouvrirEv(); },
  annuler: () => { const av = dire.avant; if (!av) return; const re = F.classList.contains("la") && REFAIRE, y = $(".f-corps", F)?.scrollTop || 0; if (!re) fermer(); { const V = {}; for (const k of ["ecran", "vue", "sem", "jour", "per", "pv", "mo", "ms", "zs", "ti", "carte", "pays", "taille", "fo", "jns", "lus", "re", "pa", "pm", "mm", "th", "b4", "rg"]) if (k in S) V[k] = S[k]; S = { ...JSON.parse(av), ...V }; } dire.avant = null; $("#toast").classList.remove("la"); maj(); barre(); if (re) refaire(re, y); }
});
const finirLe = (d, texte) => { const av = photo(), e = ev(V.id); e.fin = d; if (e.ag === 1) e.ag = 2; if (d && V.d > d) V.d = seances(e).at(-1) || e.d; maj(); ouvrirEv(); dire(texte, av); };
/* vers l'agenda de l'appareil : c'est lui qui sonne, une app fermée ne le peut pas */
const versTel = async (L, nom, plus1 = []) => {
  const q = await PONT_CAL.envoyer([...L.map(e => PONT_CAL.trouver(e.id)).filter(Boolean), ...plus1], nom); if (!q) return false; const I = new Set(L.map(e => e.id));
  S.ev.forEach(e => { if (I.has(e.id)) e.ag = 1; }); maj(); dire(q === "partage" ? "Envoyé à l’agenda" : "Fichier d’agenda créé. Ouvre-le pour l’ajouter."); return true;
};
/* un texte en cours est enregistré avant qu'un bouton ne redessine la fiche, et quand l'app passe à l'arrière-plan */
const poserTexte = (Q = /^ev[TB]$/) => { const i = racine.activeElement; if (i && F.contains(i) && Q.test(i.dataset?.c)) CH[i.dataset.c](i); };
racine.addEventListener("click", e => { if (e.target.closest?.("#feuille [data-a]")) poserTexte(); }, true);
addEventListener("visibilitychange", () => { if (document.hidden) poserTexte(/^(ev[TB]|actN|offN)$/); }); // la note d'une action ou d'une offre aussi
racine.addEventListener("input", e => { if (e.target.id === "ev-b") haut(e.target); });
racine.addEventListener("focusout", e => { // une heure effacée : l'événement n'a plus d'heure
  const i = e.target; if (i.dataset?.c !== "evH" || i.dataset.k !== "h1" || !i.dataset.change || i.value || i.validity?.badInput) return; delete i.dataset.change; const x = ev(V.id); if (x?.h1 != null) changer({ h1: null, h2: null }, "Sans heure");
});
const lireH = v => { const m = /^(\d\d):(\d\d)/.exec(v || ""); return m ? m[1] * 60 + +m[2] : null; };
Object.assign(CH, {
  evD: i => { if (i.value && i.value !== V.d) changer({ d: i.value }, `Déplacé au ${long(i.value)}`); },
  evH: i => { const e = ev(V.id); let v = lireH(i.value); if (v == null) return; if (i.dataset.k === "h2" && v < e.h1 && finDemain(e.h1, v)) v += 1440; if (i.dataset.k === "h1") { if (v !== e.h1) changer({ h1: v, h2: v + ((e.h2 ?? 60) - (e.h1 ?? 0)) }, `Décalé à ${hm(v)}`); } else if (v > e.h1) { if (v !== e.h2) changer({ h2: v }, `Fin à ${hm(v)}`); } else { ouvrirEv(); dire(`La fin doit venir après ${hm(e.h1)}.`); } },
  evT: i => { const e = ev(V.id), q = i.dataset.k, w = q === "t" ? i.value.replace(/\s+/g, " ").trim() : i.value; if (q === "t" && !w) return ouvrirEv(); if (((q === "n" ? noteDe(e, V.d) : e[q]) || "") !== w) changer({ [q]: w }, "Enregistré", 1); },
  evR: i => changer({ r: i.value === "" ? null : +i.value }, "Rappel changé"),
  evB: i => { const e = ev(V.id), w = i.value.trim(); if ((e.b?.[V.d] || "") !== w) { (e.b ||= {})[V.d] = w; maj(); } },
  evP: i => { // changer la répétition vaut à partir de la séance ouverte ; ce qui est passé reste
    const e = ev(V.id), v = repDe(i.value); if (v === e.rep) return;
    if (e.rep && !v && V.d > e.d) return finirLe(V.d, "Dernière séance : " + long(V.d));
    if (e.rep) V.p = V.d > e.d ? "suite" : "tout"; changer(v ? { rep: v, ...(e.rep ? {} : { fin: null }) } : { rep: 0, fin: null }, v ? texteRep(v, V.d) : "Une seule fois");
  },
  evJ: i => { const e = ev(V.id), v = i.value || null; if (v === e.fin) return; if (v && v < e.d) { ouvrirEv(); return dire(`La fin doit venir après le ${jourAn(e.d)}.`); } finirLe(v, v ? `Jusqu’au ${jourAn(v)}` : "Sans date de fin"); },
  evA: i => { // le dernier jour d'un événement qui en dure plusieurs
    const e = ev(V.id), v = i.value; if (!v || v === e.au) return ouvrirEv(); if (v < e.d || !dansCal(v)) { ouvrirEv(); return dire(v < e.d ? `La fin doit venir après le ${jourAn(e.d)}.` : horsCal()); }
    const av = photo(); e.au = v > e.d ? v : undefined; if (e.ag === 1) e.ag = 2; if (V.d > v) V.d = v; maj(); ouvrirEv(); dire(e.au ? `Jusqu’au ${jourAn(v)}` : `Seulement le ${jourAn(v)}`, av);
  },
  evC: i => changer({ c: i.value }, `Type : ${i.value}`)
});

/* ---------- ajouter : une phrase suffit ---------- */
let N = null;
const EXEMPLES = [["Call Camille demain 18h15", "Call Camille demain 18h15"], ["Anglais tous les jeudis 17h-18h", "Anglais tous les jeudis 17h-18h"], ["Dîner samedi 7h", "Dîner samedi 7h"], ["Un message de recruteur collé en entier", "Bonjour, merci pour votre candidature. Je vous propose un entretien le jeudi " + (d => `${num(d)} ${MOIS[J(d).getMonth()]}`)(plus(lundiDe(AUJ), 17)) + " à 14h30, pendant 45 min. Voici le lien : https://visio.example/rh-stage. Bonne journée."]];
const TYPES = [["ev", "Événement"], ["note", "Note"], ["contact", "Contact"], ["pdf", "PDF"]];
/* Ce qui est écrit dans « Ajouter » n'est jamais perdu : fermée sans enregistrer, la feuille le retrouve à la réouverture */
const ecritN = n => n && !n.ok && [EXEMPLES.some(x => x[1] === n.txt) ? "" : n.txt, n.note, n.nom].some(t => t.trim());
const retenir = () => { PONT_CAL.brouillon = ecritN(N) ? JSON.parse(JSON.stringify({ ...N, o: null })) : null; };
const quitter = () => { retenir(); if (PONT_CAL.brouillon) dire("Ta saisie t’attend dans « Ajouter »"); };
const repriseN = () => N.repris ? '<p class="alerte calme">Ta saisie de tout à l’heure<button type="button" data-a="ajVide">Effacer</button></p>' : "";
const ajouter = (o = {}) => {
  const ouverte = F.classList.contains("la") && F.getAttribute("aria-label") === "Ajouter", B = ouverte ? N : PONT_CAL.brouillon, txt = B?.txt.trim() || "", c0 = B?.f?.c;
  N = { k: o.d ? "ev" : B?.k || "ev", note: B?.note || "", nom: B?.nom || "", ou: B?.ou, rel: B?.rel ?? 14, txt, repris: ouverte ? 0 : !!B, base: o.d || (txt && B.base) || (ong === "cal" ? C.d : AUJ), h: o.h1 ?? null, f: txt && !o.d ? { ...B.f } : { ...(txt && o.d ? { d: o.d } : {}), ...(txt && o.h1 != null ? { h1: o.h1 } : {}), ...(txt && c0 ? { c: c0 } : {}), ...(o.h2 ? { du: o.h2 - o.h1 } : {}) } };
  if (txt && !o.d) N.h = B.h; dessineAjout(); const z = $("#phrase") || $("#note-t") || $("#contact-t"); if (z) { z.focus({ preventScroll: true }); z.setSelectionRange?.(z.value.length, z.value.length); }
};
const compris = () => {
  const o = lire(N.txt, N.base); if (o.h1 == null && N.h != null) { o.h1 = N.h; o.h2 = N.h + (o.du || 60); }
  const f = N.f; for (const k of ["d", "c", "r", "rep", "fin"]) if (k in f) o[k] = f[k]; if ("rep" in f) o.js = null; if ("h1" in f) { const du = o.h2 != null ? o.h2 - o.h1 : 60; o.h1 = f.h1; o.h2 = f.h1 == null ? null : f.h1 + du; o.doute = null; } if ("du" in f && o.h1 != null) o.h2 = o.h1 + f.du;
  o.c0 = o.c; o.c = o.c || ("Événement" in CATS ? "Événement" : Object.keys(CATS)[0] || "Autre"); if (!("r" in f)) o.r = o.h1 == null ? null : 30; return o;
};
const RELS = [[14, "Dans 2 semaines"], [7, "Dans 1 semaine"], [30, "Dans 1 mois"], ["", "Pas de relance"]], ouNote = () => COURS.some(c => c.t === N.ou) || N.ou === "Sans cours" ? N.ou : COURS[0]?.t || "Sans cours";
const dessineAjout = () => {
  const types = `<div class="choix" role="group" aria-label="Type d’ajout">${TYPES.map(([k, n]) => `<button type="button" data-a="ajType" data-k="${k}" aria-pressed="${N.k === k}">${n}</button>`).join("")}</div>`;
  const tete = `<div class="f-tete" style="padding-left:14px">${types}<button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div>`;
  const corps = {
    ev: `<textarea class="phrase" id="phrase" data-i="phrase" rows="1" placeholder="Déjeuner jeudi 12h30" aria-label="Décris l’événement en une phrase" enterkeyhint="done" autocomplete="off">${esc(N.txt)}</textarea><div id="lecture"></div><button type="button" class="gros colle" id="aj-ok" data-a="ajOk" hidden></button>`,
    note: `${repriseN()}<textarea class="boite" id="note-t" data-i="petit" rows="5" placeholder="Ta note" aria-label="Ta note">${esc(N.note)}</textarea><div class="pastilles"><label class="pa compris"><span id="note-ou">${esc(ouNote())}</span><select data-c="noteOu" aria-label="Ranger dans">${opts(COURS.map(c => [esc(c.t), esc(c.t)]).concat([["Sans cours", "Sans cours"]]), esc(ouNote()))}</select></label></div><button type="button" class="gros" id="petit-ok" data-a="petitOk" ${N.note.trim() ? "" : "disabled"}>Ranger la note</button>`,
    contact: `${repriseN()}<input class="champ" id="contact-t" data-i="petit" value="${esc(N.nom)}" placeholder="Prénom et nom" aria-label="Prénom et nom" autocomplete="off"><label class="reg"><span>Relancer</span><b id="rel-t">${RELS.find(r => String(r[0]) === String(N.rel))[1]}</b>${P("bas")}<select data-c="relance" aria-label="Relancer">${opts(RELS, N.rel)}</select></label><button type="button" class="gros" id="petit-ok" data-a="petitOk" style="margin-top:14px" ${N.nom.trim() ? "" : "disabled"}>Ajouter le contact</button>`,
    pdf: `${BRIEFS[0] ? `<button type="button" class="l" data-a="brief" data-k="${esc(BRIEFS[0].id)}"><span class="vign">${couverture(BRIEFS[0].id)}</span><span><b lang="en">${esc(BRIEFS[0].t)}</b><small>Ton brief du ${jm(BRIEFS[0].d)}</small></span>${P("droite").replace('"p"', '"p chev"')}</button>` : ""}<label class="gros" style="position:relative;margin-top:14px">Choisir un de tes PDF<input type="file" accept="application/pdf,.pdf" data-c="pdf" style="position:absolute;inset:0;opacity:0;width:100%"></label><p class="muet">Il s’ouvre ici sans quitter ton appareil.</p>`
  }[N.k];
  feuille(`${tete}<div class="f-corps">${corps}</div>`, { nom: "Ajouter", haute: doigt && !pc, ferme: quitter }); if (N.k === "ev") relire();
};
const apercu = o => { // sur ordinateur, le bloc se pose dans le calendrier pendant qu'on écrit
  if (!pc || ong !== "cal") return; $$(".gj.vise").forEach(x => x.classList.remove("vise"));
  if (C.vue === "mois") { $(`#gmois .z[data-d="${o.d}"]`)?.parentElement.classList.add("vise"); return; }
  if (o.d !== C.d && Math.floor(rang(o.d) / 7) !== Math.floor(rang(C.d) / 7) || (C.vue === "jour" && o.d !== C.d)) allerJour(o.d);
  const c = o.h1 == null ? null : $(`${C.vue === "jour" ? "#jours" : "#semaines"} > div:not([inert]) .col[data-d="${o.d}"]`); const f = fantome(c, o.h1, Math.min(o.h2, 1440)); if (f && o.t) $("b", f).textContent = o.t;
};
const relire = () => {
  const z = $("#lecture"); if (!z) return; haut($("#phrase")); retenir();
  const k = $("#aj-ok"); k.hidden = !N.txt.trim(); // le bouton ne se redessine jamais : l'iPhone corrige un mot au moment même où on le touche
  if (!N.txt.trim()) {
    z.innerHTML = `${N.h != null ? `<div class="pastilles"><span class="pa compris">${maj1(court(N.base))}</span><span class="pa compris">${hm(N.h)}${N.f.du ? " – " + hm(N.h + N.f.du) : ""}</span></div>` : ""}<p class="etiq">Essaie avec un exemple</p><div class="exs">${EXEMPLES.map(([n], i) => `<button type="button" class="l" data-a="exemple" data-i="${i}"><span><b>${esc(n)}</b></span></button>`).join("")}</div>`; return;
  }
  const o = N.o = compris(), L = o.h1 == null ? [] : occ(o.d, 1).filter(e => e.h1 != null && e.h1 < o.h2 && e.h2 > o.h1), du = o.h1 != null ? o.h2 - o.h1 : null;
  const pa = (t, ok, ctl, st = "") => `<label class="pa ${ok ? "compris" : ""}" ${st}>${t}${ctl}</label>`;
  const D = [15, 30, 45, 60, 90, 120, 180, 240]; if (du && !D.includes(du)) D.push(du);
  const jour = o.rep === "m" || o.rep === "a" ? texteRep(o.rep, o.d).toLowerCase() : o.rep ? `chaque ${(o.js && !("d" in N.f) ? [...o.js].sort((a, b) => (J(a).getDay() + 6) % 7 - (J(b).getDay() + 6) % 7) : [o.d]).map(d => JOURS[J(d).getDay()]).join(", ").replace(/, ([^,]+)$/, " et $1")}` : ecart(AUJ, o.d) === 0 ? "aujourd’hui" : ecart(AUJ, o.d) === 1 ? "demain" : ecart(AUJ, o.d) > 1 && ecart(AUJ, o.d) < 7 ? JOURS[J(o.d).getDay()] : `le ${num(o.d)} ${MOIS[J(o.d).getMonth()]}${ecart(AUJ, o.d) > 300 ? anDe(o.d) : ""}`;
  z.innerHTML = `${repriseN()}${o.t && (N.txt.length > 60 || o.t !== N.txt.trim()) ? `<p style="line-height:1.3"><span style="color:var(--doux)">Titre : </span><b>${esc(o.t)}</b></p>` : ""}<div class="pastilles rangee">
  ${pa(maj1(court(o.d)), o.dit || "d" in N.f || N.h != null, `<input type="date" id="aj-d" data-c="ajD" value="${o.d}" min="${DEBUT}" max="${FIN_CAL}" aria-label="Date">`)}
  ${pa(o.h1 == null ? "Sans heure" : hm(o.h1), o.h1 != null, `<input type="time" id="aj-h" data-c="ajH" value="${o.h1 == null ? "" : hm(o.h1)}" aria-label="Heure">`)}
  ${du ? pa(duree(du), 1, `<select id="aj-du" data-c="ajDu" aria-label="Durée">${opts(D.sort((a, b) => a - b).map(x => [x, duree(x)]), du)}</select>`) : ""}
  ${o.rep ? pa(REPS.find(r => r[0] === o.rep)[1], 1, `<select id="aj-p" data-c="ajP" aria-label="Répétition">${opts(REPS, o.rep)}</select>`) + pa(o.fin ? `Jusqu’au ${num(o.fin)} ${MC[J(o.fin).getMonth()]}${anDe(o.fin)}` : "Sans date de fin", !!o.fin, `<input type="date" id="aj-j" data-c="ajJ" value="${o.fin || ""}" min="${o.d}" aria-label="Dernier jour">`) : ""}${o.au && !o.rep && !("d" in N.f) ? `<span class="pa compris">Jusqu’au ${num(o.au)} ${MC[J(o.au).getMonth()]}</span>` : ""}
  ${pa(`<i></i>${esc(o.c)}`, o.c0, `<select id="aj-c" data-c="ajC" aria-label="Type">${optsCat(o.c)}</select>`, `style="${coul(o.c)}"`)}
  ${o.l ? `<span class="pa compris">${esc(/^http/.test(o.l) ? "Lien de visio" : o.l)}</span>` : ""}</div>
  ${o.faux && !("d" in N.f) ? `<p class="alerte">Cette date n’existe pas. Choisis le jour au-dessus.</p>` : !dansCal(o.d) ? `<p class="alerte">${horsCal()}</p>` : o.doute ? `<p class="alerte">${hm(o.h1)}, c’est tôt.<button type="button" data-a="soir">Plutôt ${hm(o.doute)}</button></p>` : !o.rep && (o.d < AUJ || (o.d === AUJ && o.h1 != null && o.h1 < mn())) ? `<p class="alerte">C’est déjà passé.</p>` : L.length ? `<p class="alerte une-l"><span>Déjà prévu à ${hm(L[0].h1)} : ${esc(L[0].t)}</span></p>` : ""}`;
  if (dansCal(o.d)) apercu(o);
  const faux = o.faux && !("d" in N.f); k.disabled = !o.t || faux || !dansCal(o.d); k.textContent = o.t && faux ? "Choisis d’abord le jour" : o.t ? `Ajouter ${jour}${o.h1 != null ? " à " + hm(o.h1) : ", sans heure"}` : "Écris ce que c’est";
};
Object.assign(ACT, {
  plus: () => ajouter(),
  ajType: b => { N.txt = $("#phrase")?.value ?? N.txt; N.k = b.dataset.k; dessineAjout(); }, ajVide: () => { Object.assign(N, { txt: "", note: "", nom: "", f: {}, h: null, repris: 0 }); retenir(); dessineAjout(); ($("#phrase") || $("#note-t") || $("#contact-t"))?.focus({ preventScroll: true }); },
  exemple: b => { N.f = {}; N.txt = EXEMPLES[b.dataset.i][1]; $("#phrase").value = N.txt; relire(); },
  soir: () => { N.f.h1 = N.o.doute; relire(); },
  ajOk: () => {
    const o = N.o; if (!o?.t || (o.faux && !("d" in N.f)) || !dansCal(o.d)) return; const av = photo(), L0 = o.js && !("d" in N.f) ? o.js : [o.d], L1 = o.fin ? L0.filter(d => d <= o.fin) : L0, L = L1.length ? L1 : [L0[0]]; let n; for (const d of L) S.ev.push(n = { id: nouvelId("e"), t: o.t, d, h1: o.h1, h2: o.h2, c: o.c, l: o.l, n: o.n || "", r: o.r, rep: o.rep, fin: o.rep && o.fin ? (o.fin < d ? d : o.fin) : null, au: "d" in N.f || o.rep ? undefined : o.au, sauf: [] });
    n = S.ev.at(-L.length); N.ok = 1; fermer(); if (S.masq.includes(n.c)) S.masq = S.masq.filter(x => x !== n.c); if (ong === "cal") { C.m = moisDe(n.d); C.d = jourN(rang(n.d)); } maj(); if (ong === "cal") caler(); dire(`${n.t}, ${court(n.d)}${n.h1 != null ? " à " + hm(n.h1) : ""}`, av);
  },
  petitOk: async b => {
    const av = photo(), contact = N.k === "contact", t = (contact ? N.nom : N.note.trim().split("\n")[0].slice(0, 60)).replace(/\s+/g, " ").trim(); if (!t) return;
    if (contact) {
      if (CONTACTS.some(c => sans(c.n) === sans(t))) return dire(`${t} est déjà dans ton réseau`);
      let d = N.rel === "" ? "" : plus(AUJ, +N.rel); while (d && ([0, 6].includes(J(d).getDay()) || FERIE[d])) d = plus(d, 1);
      S.aj.push({ k: "contact", id: nouvelId("c"), t, d }); N.ok = 1; garder(); fermer(); return dire(d ? `${t}, à relancer ${court(d)}` : `${t} est dans ton réseau`, av);
    }
    const c = ouNote(); if (c !== "Sans cours") { S.aj.push({ k: "note", id: nouvelId("n"), c, t, n: N.note.trim() }); N.ok = 1; garder(); fermer(); return dire(`Note rangée dans ${c}`, av); }
    if (PONT.synchro().k === "demo") return dire("Exemple : rien n’est enregistré");
    b.disabled = true; try { await PONT_CAL.noteFichier(N.note.trim(), t); N.ok = 1; fermer(); dire("Note rangée dans Documents, dossier notes"); } catch { b.disabled = false; dire("Pas de connexion. Ta note reste ici, réessaie plus tard."); }
  }
});
Object.assign(CH, {
  ajD: i => { if (i.value) { N.f.d = i.value; relire(); } }, ajH: i => { N.f.h1 = lireH(i.value); relire(); }, ajDu: i => { N.f.du = +i.value; relire(); }, ajC: i => { N.f.c = i.value; relire(); },
  ajP: i => { N.f.rep = repDe(i.value); if (!N.f.rep) N.f.fin = null; relire(); }, ajJ: i => { N.f.fin = i.value && i.value >= N.o.d ? i.value : null; relire(); },
  noteOu: i => { N.ou = i.value; $("#note-ou").textContent = i.value; }, relance: i => { N.rel = i.value; $("#rel-t").textContent = i.selectedOptions[0].textContent; }, pdf: i => { const f = i.files?.[0]; if (f) { ouvrirPdf(f); i.value = ""; } }
});

racine.addEventListener("input", e => { const k = { "note-t": "note", "contact-t": "nom" }[e.target.id]; if (!k || !N) return; N[k] = e.target.value; retenir(); }); // la note écrite sur la fiche d'un contact n'en fait pas partie

/* ---------- mes créneaux libres ---------- */
let Z = null;
const dessineDispos = () => {
  const J5 = []; for (let i = 0; i < 7; i++) { const d = plus(Z.lun, i), w = J(d).getDay(); if ((d > AUJ || (d === AUJ && mn() <= 1080)) && w && w < 6 && !FERIE[d]) J5.push([d, libres(d)]); }
  const M = { fr: J5, en: J5 }, pris = []; J5.forEach(([d, L]) => L.forEach(([a, b]) => { if (Z.s.has(d + a)) pris.push([d, a, b]); }));
  const h = m => m % 60 ? `${Math.floor(m / 60)}h${pad(m % 60)}` : `${m / 60}h`, he = m => `${(Math.floor(m / 60) + 11) % 12 + 1}${m % 60 ? ":" + pad(m % 60) : ""} ${m < 720 ? "am" : "pm"}`;
  const joint = (A, ou) => A.length < 2 ? A.join("") : A.slice(0, -1).join(", ") + ou + A.at(-1), par = [...new Set(pris.map(p => p[0]))];
  const EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], EM = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  Z.m = !pris.length ? "" : Z.l === "fr" ? `Bonjour,\nje suis disponible ${joint(par.map(d => `${long(d)} ${joint(pris.filter(p => p[0] === d).map(p => `de ${h(p[1])} à ${h(p[2])}`), " ou ")}`), ", ou ")}. Dites-moi ce qui vous arrange.` : `Hello,\nI am available on ${joint(par.map(d => `${EN[J(d).getDay()]} ${EM[J(d).getMonth()]} ${J(d).getDate()}, ${joint(pris.filter(p => p[0] === d).map(p => `${he(p[1])} to ${he(p[2])}`), " or ")}`), ", or ")}. Please let me know what suits you best.`;
  const y = $(".f-corps", F)?.scrollTop || 0;
  feuille(`<div class="f-tete"><h2 class="h2">Mes créneaux libres</h2><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><div class="f-corps"><p class="muet" style="padding:0">Touche ceux que tu veux proposer, entre 9 h et 19 h.</p>
  ${J5.map(([d, L]) => `<p class="etiq">${maj1(long(d))}</p><div class="pastilles" style="margin:4px 0">${L.length ? L.map(([a, b]) => `<button type="button" class="pa" data-a="dispo" data-k="${d + a}" aria-pressed="${Z.s.has(d + a)}">${hm(a)} – ${hm(b)}</button>`).join("") : '<span class="muet">Complet</span>'}</div>`).join("") || '<p class="muet">Cette semaine est passée.</p>'}
  ${Z.m ? `<div class="choix" role="group" aria-label="Langue"><button type="button" data-a="dispoL" data-k="fr" aria-pressed="${Z.l === "fr"}">Français</button><button type="button" data-a="dispoL" data-k="en" aria-pressed="${Z.l === "en"}">Anglais</button></div><div class="msg">${esc(Z.m)}</div>` : ""}
  <button type="button" class="gros" data-a="dispoOk" style="margin-top:14px" ${Z.m ? "" : "disabled"}>${Z.m ? "Copier le message" : "Choisis au moins un créneau"}</button></div>`, { nom: "Mes créneaux libres" });
  $(".f-corps", F).scrollTop = y;
};
Object.assign(ACT, {
  dispos: b => { let l = b.dataset.d || plus(C.d, -((J(C.d).getDay() + 6) % 7)); if (plus(l, 4) < AUJ) l = plus(AUJ, -((J(AUJ).getDay() + 6) % 7)); Z = { lun: l, s: new Set(), l: "fr" }; dessineDispos(); },
  dispo: b => { const k = b.dataset.k; Z.s.has(k) ? Z.s.delete(k) : Z.s.add(k); dessineDispos(); },
  dispoL: b => { Z.l = b.dataset.k; dessineDispos(); }, dispoOk: () => copier(Z.m, "Message copié, prêt à coller")
});

/* ---------- caler des révisions avant un examen ---------- */
let R = null;
const dessineRev = () => {
  feuille(`<div class="f-tete"><h2 class="h2">Caler mes révisions</h2><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><div class="f-corps"><p class="muet" style="padding:0 0 8px">${esc(R.e.t)}, ${long(R.e.d)}. ${pl(R.L.length, "séance")} de 1\u00a0h\u00a030 dans tes trous libres.</p>
  ${R.L.map((x, i) => `<div class="l"><label class="case"><input type="checkbox" switch data-a="revOui" data-i="${i}" ${x.oui ? "checked" : ""} aria-label="${long(x.d)} à ${hm(x.h)}"><i>${P("ok")}</i></label><span><b>${maj1(long(x.d))}</b><small>${hm(x.h)} – ${hm(x.h + 90)}</small></span></div>`).join("")}
  <button type="button" class="gros" data-a="revOk" style="margin-top:14px" ${R.L.some(x => x.oui) ? "" : "disabled"}>${R.L.some(x => x.oui) ? `Ajouter ${pl(R.L.filter(x => x.oui).length, "séance")}` : "Choisis au moins une séance"}</button></div>`, { nom: "Caler mes révisions" });
};
Object.assign(ACT, {
  reviser: () => { const e = ev(V.id), n = ecart(AUJ, V.d), L = []; let dern = -9; const pas = Math.max(2, Math.floor(n / 6)); for (let i = Math.max(1, n - pas * 5); i < n && L.length < 5; i++) { const d = plus(AUJ, i), w = J(d).getDay(); if (i - dern < pas || w === 0 || FERIE[d] || FERIE[plus(d, 1)]) continue; const t = libres(d, 600, 1140, 90)[0]; if (t) { L.push({ d, h: Math.max(t[0], t[1] >= 930 && t[0] <= 840 ? 840 : t[0]), oui: 1 }); dern = i; } } R = { e: { ...e, d: V.d }, L }; dessineRev(); },
  revOui: b => { R.L[b.dataset.i].oui = b.checked; setTimeout(dessineRev, 160); },
  revOk: () => { const av = photo(), L = R.L.filter(x => x.oui); L.forEach(x => S.ev.push({ id: nouvelId("e"), t: "Révisions " + R.e.t.replace(/^Examen\s*:?\s*/, ""), d: x.d, h1: x.h, h2: x.h + 90, c: ["Révisions", "Cours"].find(c => c in CATS) || R.e.c, l: "", n: "", r: 30 })); fermer(); maj(); dire(`${pl(L.length, "séance ajoutée", "séances ajoutées")}`, av); }
});

/* ---------- autres actions du calendrier, recherche ---------- */
const aSonner = () => S.ev.filter(e => !e.lie && (e.rep ? !e.fin || e.fin >= AUJ : (e.au || e.d) >= AUJ) && (e.ag === 2 || (rapDe(e) != null && e.ag !== 1)));
const menuCal = () => feuille(`<div class="f-tete"><h2 class="h2">Calendrier</h2><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><div class="f-corps">
  <button type="button" class="l" data-a="dispos">${P("cal")}<span><b>Proposer mes créneaux libres</b><small>Un message prêt à coller, en français ou en anglais</small></span></button>
  <button type="button" class="l" data-a="toutAgenda">${P("cloche")}<span><b>Faire sonner mes rendez-vous</b><small>${(n => n ? `${pl(n, "événement")} à envoyer à l’agenda de l’iPhone` : S.ev.some(e => !e.lie && e.d >= AUJ && rapDe(e) != null) ? "Tout est dans l’agenda de l’iPhone" : "Aucun rappel à venir")(aSonner().length)}</small></span></button>
  <button type="button" class="l" data-a="exportCal">${P("envoi")}<span><b>Envoyer tout le calendrier</b><small>Un fichier .ics, pour une autre app d’agenda</small></span></button>
  <button type="button" class="l" data-a="ancienCal">${P("crayon")}<span><b>Catégories et import</b><small>Créer une catégorie, importer un emploi du temps</small></span></button>
  <p class="etiq">Jour et semaine</p><div class="choix" style="margin-top:4px" role="group" aria-label="Affichage">${[["blocs", "En blocs"], ["liste", "En liste"]].map(([k, n]) => `<button type="button" data-a="affCal" data-k="${k}" aria-pressed="${S.sem === k}">${n}</button>`).join("")}</div>
  <p class="etiq">Afficher</p><div class="pastilles" style="margin-top:4px">${Object.keys(CATS).map(c => `<button type="button" class="pa" style="${coul(c)}" data-a="masquer" data-k="${esc(c)}" aria-pressed="${!S.masq.includes(c)}"><i></i>${esc(c)}</button>`).join("")}</div></div>`, { nom: "Calendrier" });
let Q = "cal", RV = null;
const resultats = q => {
  const dq = dateQ(q), m = sans(dq ? dq.r : q).split(/\s+/).filter(Boolean); if (!m.length && !dq) return `<p class="muet">${Q === "cal" ? "Un titre, un lieu, une note." : "Un rendez-vous, une personne, un brief, une valeur, une offre."}</p>`;
  const ok = (...t) => { const s = sans(t.join(" ")); return m.every(x => mot(s, x)); }, bloc = (n, L) => L.length ? `<p class="etiq">${n}</p>${L.join("")}` : "";
  const brut = dq && /\d\/\d/.test(q) ? sans(q).split(/\s+/).filter(Boolean) : null; // « bloc 1/2 » peut être un titre, pas une date
  const A = []; for (let i = 0; i < NJ; i++) { const d = jourN(i), j = !dq || leJour(dq, d); if (!j && !brut) continue; occ(d, 1).forEach(e => (!e.au || e.d === d) && ((j && ok(e.t, e.l || "", lieu(e) || "", noteDe(e, d) || "", e.b?.[d] || "", e.c, long(d))) || (brut && brut.every(x => sans([e.t, e.l || "", noteDe(e, d) || ""].join(" ")).includes(x)))) && A.push([d, e])); }
  const lg = ([d, e]) => `<button type="button" class="l" data-a="trouve" data-id="${esc(e.id)}" data-d="${d}"><span><b>${esc(e.t)}</b><small>${maj1(long(d))}${e.h1 != null ? ", " + hm(e.h1) : ""}</small></span></button>`;
  const suite = (n, L, k) => { const tout = RV === q || L.length <= k || new Set(L.map(x => x[0])).size < 3; return bloc(L.length > k ? `${n}, ${L.length}` : n, [...(tout ? L : L.slice(0, k)).map(lg), ...(tout ? [] : [`<button type="button" class="lien plein" data-a="voirR">Voir les ${L.length}${P("droite")}</button>`])]); }; // rien n’est coupé en silence
  let h = suite("À venir", A.filter(x => x[0] >= AUJ), 8);
  if (Q === "tout") h += (() => { // cinq de chaque, et la liste entière d'un geste
    const part = (n, k, A, un, s = "s") => bloc(pl(A.length, n, n + s), [...A.slice(0, 5).map(un), ...(A.length > 5 ? [`<button type="button" class="lien plein" data-a="voirT" data-k="${k}" data-q="${esc(q)}">Voir les ${nbf(A.length)}${P("droite")}</button>`] : [])]), { A, c } = dq ? { A: [] } : trouveArt(q);
    return part("contact", "contacts", filtreC({ q, s: "", e: "", v: "" }), ligneC) + part("offre", "offres", parImp(filtreO({ v: "voir", q })), ligneO) + part("valeur", "marche", motsEntiers(q, chercheV(q)), v => ligneVal(v)) + part("article", "briefs", A, a => ligneArt(a, c, q)) + part("document", "documents", chercheD(q), d => ligneD(d, 1)) + part("site", "sites", chercheS(q), ligneS) + ecransR(q, bloc);
  })();
  h += suite("Passés", A.filter(x => x[0] < AUJ).sort((a, b) => a[0] < b[0] ? 1 : a[0] > b[0] ? -1 : 0), 5); return h || `<p class="muet">Rien pour « ${esc(q)} ».</p>`;
};
Object.assign(ACT, {
  voirR: b => { const la = b === racine.activeElement, a = b.previousElementSibling.dataset; RV = $("#rech").value; $("#trouves").innerHTML = resultats(RV); if (la) $$("#trouves [data-a=trouve]").find(x => x.dataset.id === a.id && x.dataset.d === a.d)?.nextElementSibling?.focus(); }, calPlus: menuCal, affCal: b => { S.sem = b.dataset.k; S.jour = S.sem === "liste" ? "fil" : "grille"; $$("#jours > div").forEach(x => delete x.dataset.vu); fermer(); maj(); },
  masquer: b => { oublier(); const k = b.dataset.k, i = S.masq.indexOf(k); i < 0 ? S.masq.push(k) : S.masq.splice(i, 1); b.setAttribute("aria-pressed", i >= 0); maj(); },
  toutAgenda: async () => { const L = aSonner(); if (!L.length) return dire("Rien à envoyer"); if (await versTel(L, "rappels-hub.ics") && $("[data-a=toutAgenda]", F)) menuCal(); },
  exportCal: async () => { const X = evenementsLies().filter(e => e.date >= AUJ); await versTel(S.ev.filter(e => !e.lie && (e.rep || (e.au || e.d) >= AUJ)), "calendrier-hub.ics", X); },
  ancienCal: () => { fermer(); const p = pageAncienne("calendrier"), f = p.parti; p.parti = () => { f(); NEUF.enAttente = true; }; }, // au retour, ce qui a changé là-bas se voit ici
  chercher: b => { Q = b.dataset.k || "tout"; feuille(`<div class="f-tete"><div class="cher" style="margin:0">${P("loupe")}<input id="rech" data-i="rech" type="text" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="${Q === "cal" ? "Chercher un rendez-vous" : "Chercher partout"}" aria-label="Chercher" autocomplete="off"></div><button type="button" class="ok" data-a="fermer">Fermer</button></div><div class="f-corps" id="trouves">${resultats("")}</div>`, { haute: 1, nom: "Chercher" }); REFAIRE = () => { $("#trouves").innerHTML = resultats($("#rech").value); }; $("#rech").focus({ preventScroll: true }); },
  trouve: b => { const { id, d } = b.dataset; fermer(); while (PAGES.length) retour(); if (ong !== "cal") aller("cal"); else { place = "cal"; barre(); } if (C.vue === "semaine") vueCal("jour"); allerJour(d); V = { id, d, p: "une" }; setTimeout(ouvrirEv, 380); }
});

/* ===== 06-communs.js ===== */
/* ---------- petits outils des écrans ---------- */
const chev = P("droite").replace('"p"', '"p chev"');
const tri = x => `<svg class="tri" viewBox="0 0 10 10" aria-hidden="true"><path d="${x >= 0 ? "M5 .5 9.7 9H.3z" : "M5 9.5.3 1h9.4z"}"/></svg>`;
const pct = x => { const r = Math.round(Math.abs(x) * 100) / 100; return `${!r ? "" : x > 0 ? "+" : "−"}${prixf(r)} %`; };
const pbT = q => { const n = Math.round(Math.abs(q)); return `${n ? q > 0 ? "+" : "−" : ""}${n} pb`; };
const varT = (v, per) => v.v[per] == null ? "n.d." : v.pb ? pbT(v.pb[per]) : pct(v.v[per]); // un taux se compte en points de base ; un historique trop court ne donne pas de variation
const cls = x => x == null ? "" : x >= 0 ? "plus-v" : "moins-v";
const ilya = d => { const n = ecart(d, AUJ); return n <= 0 ? "aujourd’hui" : n === 1 ? "hier" : n < 14 ? `il y a ${n} jours` : n < 60 ? `il y a ${Math.round(n / 7)} semaines` : `il y a ${Math.round(n / 30)} mois`; };
const jm = d => `${num(d)} ${MC[J(d).getMonth()]}${d.slice(0, 4) !== AUJ.slice(0, 4) && Math.abs(ecart(d, AUJ)) > 90 ? " " + d.slice(0, 4) : ""}`; // loin d’aujourd’hui, l’année se dit
const lienOk = u => /^https:\/\//.test(u || "") ? u : "";
const fTete = (t, plus = "") => `<div class="f-tete"><h2 class="h2">${esc(t)}</h2>${plus}<button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div>`;
const parK = (L, k = "k") => new Map(L.map(x => [String(x[k]), x]));
const VK = parK(VAL), OK_ = parK(OFFRES, "id"), CK = new Map([...CONTACTS, ...RELATIONS].map(c => [c.id, c]));
const vieux = v => v.dt < DERNIER ? `au ${jm(v.dt)}` : ""; // un cours qui n'est pas du dernier jour le dit
const depuis = (v, per = "1 jour") => per === "1 jour" && v.de ? `depuis ${JOURS[J(v.de).getDay()]} ${num(v.de)}` : ""; // une clôture manque : on dit d’où part la variation
const jourDe = d => { const n = ecart(d, AUJ); return n <= 0 ? "" : n === 1 ? "hier" : n < 7 ? JOURS[J(d).getDay()] : jm(d); };
const oublier = () => { dire.avant = null; $("#toast").classList.remove("la"); }; // on n'annule que la dernière chose faite
const quandM = s => !/^\d{4}-\d\d-\d\d/.test(s) ? esc(s) : `${ecart(s.slice(0, 10), AUJ) === 0 ? "Aujourd’hui" : ecart(s.slice(0, 10), AUJ) === 1 ? "Hier" : maj1(court(s.slice(0, 10)))}${s.length > 10 ? ", " + esc(s.slice(11)) : ""}`;

/* ===== 07-accueil.js ===== */
/* ---------- réseau : tes actions du jour ---------- */
const faite = a => !!S.act[a.k];
const quandA = a => a.ei < AUJ ? `<span class="urgent">En retard de ${pl(ecart(a.ei, AUJ), "jour")}</span>` : a.ei === AUJ ? "Aujourd’hui" : maj1(court(a.ei));
const quandF = a => faite(a) ? "Fait" : quandA(a);
const ligneAct = a => `<div class="l act ${faite(a) ? "fait" : ""}"><label class="case"><input type="checkbox" switch data-a="actFaite" data-k="${esc(a.k)}" ${faite(a) ? "checked" : ""} aria-label="${esc(a.t)}, fait"><i>${P("ok")}</i></label><button type="button" data-a="action" data-k="${esc(a.k)}"><b>${esc(a.t)}</b><small>${quandF(a)}${a.m.length && !faite(a) ? `, ${pl(a.m.length, "message prêt", "messages prêts")}` : ""}</small></button></div>`;
const contactDe = t => { const n = sans(t.split(" · ")[0]).trim(); return CONTACTS.find(c => sans(c.n) === n) || CONTACTS.find(c => sans(c.n).includes(n) && n.length > 5); };
const AQUI = new Map(); const quiA = a => { if (!AQUI.has(a.k)) AQUI.set(a.k, new Set(a.q.map(contactDe))); return AQUI.get(a.k); };
const suiviFait = c => (S.stc[c.id] && STATUTS.indexOf(S.stc[c.id]) > STATUTS.indexOf(c.s)) || ACTIONS.some(a => faite(a) && quiA(a).has(c)); // coché, ou statut avancé : ce que le suivi demandait est fait
const messageDe = c => { if (suiviFait(c)) return ""; for (const a of ACTIONS) for (const m of a.m) if (contactDe(m[0]) === c) return m[1]; return ""; };

/* ---------- offres ---------- */
const stO = o => S.of[o.id] ?? o.st ?? "";
const NEUVES = OFFRES.filter(o => o.d === JOUR_BOT);
const neuve = o => o.d === JOUR_BOT && !stO(o);
const societe = o => o.s || "Société non précisée";
const amis = o => { const n = chezS(o.sk).length; return n ? `<em>${pl(n, "contact")}</em>` : ""; };
const marqueO = o => { const s = stO(o); return s === "candidate" ? '<i class="tag">Candidaté</i>' : s === "garde" ? '<i class="tag">Gardée</i>' : neuve(o) ? '<i class="neuf" role="img" aria-label="Nouvelle"></i>' : ""; };

/* ---------- accueil ---------- */
const carreJ = (e, d) => { const n = ecart(AUJ, d); return `<span class="cj" style="${coul(e.c)}">${n ? `<b class="large">${n}</b>j` : "auj."}</span>`; };
const suivants = n => { const L = []; for (let i = 0; i < 69 && L.length < n; i++) { const d = plus(AUJ, i); for (const e of aFaire(d)) if (!L.some(x => x[0].t === e.t) && e.c !== "Pause" && (i || e.h1 == null || e.h2 > mn()) && L.length < n) L.push([e, d]); } return L; };
const aVenir = (n = 4) => { const X = suivants(n); return X.length ? `<section class="bloc s-venir"><h2>À venir</h2>${X.map(([e, d]) => `<div class="l lj">${carreJ(e, d)}<button type="button" data-a="ev" data-id="${esc(e.id)}" data-d="${d}"><b>${esc(e.t)}</b><small>${maj1(court(d))}${e.h1 != null ? ", " + hm(e.h1) : ""}</small></button></div>`).join("")}</section>` : ""; };
const petitMarche = () => blocsM();
const exempleA = () => exemple() ? `<button type="button" class="l invite" data-a="connecter"><span><b>Connecter mon dépôt</b><small>Tu regardes un exemple, rien n’est enregistré</small></span>${chev}</button>` : "";
const rienA = () => { // une échéance sans heure, ou un événement caché, ne doit pas passer pour « rien »
  const D = [AUJ, plus(AUJ, 1)], L = D.flatMap(d => aFaire(d).filter(e => d > AUJ || e.h1 == null || e.h2 > mn()).map(e => `${d === AUJ ? "Aujourd’hui" : "Demain"} : ${esc(e.t)}.`)), n = bCaches(D);
  return `<section class="bloc rien-a"><h2>${L.length ? "Aucune heure prise" : n ? "Rien d’affiché" : "Rien de prévu"}</h2>${L.length || !n ? `<p class="muet">${L.join("<br>") || "Ni aujourd’hui, ni demain."}</p>` : ""}${n ? `<p>${n}</p>` : ""}<button type="button" class="gros vide" data-a="plus">${P("plus")}Ajouter</button></section>`;
};
const petitReseau = (sauf = 0) => { const A = ACTIONS.filter(a => !faite(a)).slice(sauf); return A.length ? `<section class="bloc s-res"><div class="tete2"><h2>${sauf ? "Ensuite" : R0.jourR && R0.jourR < AUJ ? `Réseau du ${jm(R0.jourR)}` : "Ton réseau aujourd’hui"}</h2><button type="button" class="lien" data-a="page" data-k="reseau">Réseau${P("droite")}</button></div>${A.map(ligneAct).join("")}</section>` : ""; };
const petitOffres = n => { const A = parImp(NEUVES.filter(o => !stO(o))).slice(0, n); return A.length ? `<section class="bloc s-off"><div class="tete2"><h2>${titreNeuves()}</h2><button type="button" class="lien" data-a="page" data-k="offres">Tout voir${P("droite")}</button></div>${A.map(ligneO).join("")}</section>` : ""; };
const bandeBrief = () => { const b = BRIEFS[0]; if (!b) return ""; const g = S.jns[b.id]; return `<button type="button" class="suite une-du" data-a="brief" data-k="${esc(b.id)}"><span class="vign">${couverture(b.id)}</span><span><span lang="en">${esc(b.t)}</span><small>${g?.p ? `Reprendre page ${g.p + 1}${b.d === AUJ ? "" : `, brief du ${jm(b.d)}`}` : `Ton brief du ${jm(b.d)}${b.m ? `, ${b.m} min` : ""}`}</small></span>${P("droite")}</button>`; };
RENDU.accueil = () => {
  const el = $("#v-accueil"), m = mn(), L = occ(AUJ, 1).filter(e => e.h1 != null && e.c !== "Pause"), reste = L.filter(e => e.h2 > m), cur = reste[0], tot = cur && cur.h1 - m <= 60 ? cur : null, dm = plus(AUJ, 1), D = occ(dm, 1).filter(e => e.h1 != null);
  const a = ACTIONS.find(a => !faite(a)), no = NEUVES.filter(o => !stO(o)).length, na = ACTIONS.filter(a => !faite(a)).length, px = [VK.get(S.fav[0]), ...VAL].find(v => v?.v["1 jour"] != null) || { k: "", n: "", v: { "1 jour": 0 }, dt: AUJ }, x = px.v["1 jour"];
  let h = `<header class="bleu"><div class="haut"><span>${maj1(long(AUJ))}</span></div>`;
  if (tot) h += `<h1 class="large">${esc(tot.t)}</h1><p class="gros-h large">${tot.h1 > m ? `Dans ${tot.h1 - m} min` : `Jusqu’à ${hm(tot.h2)}`}</p>`;
  else if (a) h += `<h1 class="large">${esc(a.t)}</h1>`;
  else if (cur) h += `<h1 class="large">${esc(cur.t)}</h1><p class="gros-h large">${dans(AUJ, cur.h1) || "Aujourd’hui"}, ${hm(cur.h1)}</p>`;
  else h += `<h1 class="large">${no ? `${pl(no, "offre")} à trier` : "Tout est à jour"}</h1>`;
  h += `<div class="chif"><button type="button" data-a="page" data-k="reseau"><small>Réseau</small><b>${na ? `${na} à faire` : "à jour"}</b></button><button type="button" data-a="page" data-k="offres"><small>Offres</small><b>${no ? pl(no, "nouvelle") : motOffres()}</b></button><button type="button" data-a="val" data-k="${esc(px.k)}" class="${x < 0 ? "bas" : ""}"><small>${esc(px.n)}${jourDe(px.dt) ? `, ${jourDe(px.dt)}` : ""}</small><b>${tri(x)}${px.pb ? varT(px, "1 jour") : (x > 0 ? "+" : "−") + prixf(Math.abs(x), 1) + " %"}</b></button></div>`;
  h += tot ? `<button type="button" class="gros" data-a="ev" data-id="${esc(tot.id)}" data-d="${AUJ}">${esc(lieu(tot) || "Voir le détail")}</button>` : a ? `<button type="button" class="gros" data-a="action" data-k="${esc(a.k)}">${a.m.length ? "Voir le message prêt" : "Voir quoi faire"}</button>` : no ? `<button type="button" class="gros" data-a="trierNeuves">Trier</button>` : `<button type="button" class="gros" data-a="versSem">Voir ma semaine</button>`;
  if (typeof appelAccueil === "function") h += appelAccueil(L, m); // la fiche à relire avant un appel (26-appel.js)
  h += bandeBrief() + "</header>";
  const B = [AUJ, plus(AUJ, -1)].flatMap(d => occ(d, 1).filter(e => ["Entretien", "Networking"].includes(e.c) && e.h1 != null && passee(e, d) && e.b?.[d] == null)); // aujourd’hui et hier : le soir, on n’a pas toujours le temps
  const bilan = B.length ? `<button type="button" class="l" style="background:var(--peche);width:100%;margin:14px 0 0;padding:10px 20px" data-a="bilan" data-id="${esc(B[0].id)}"><span><b>Comment ça s’est passé ?</b><small style="color:var(--encre2)">${esc(B[0].t)}</small></span>${chev}</button>` : "";
  const agenda = reste.length || D.length, saute = !tot && a ? 1 : 0;
  if (pc) h += agenda ? `<section class="s-jours">${planche([AUJ, dm], 0, { H: Math.max(.72, (innerHeight - 110) / 780), de: Math.min(480, ...[AUJ, dm].flatMap(d => occ(d)).filter(e => e.h1 != null).map(e => Math.floor(e.h1 / 60) * 60)) /* un rendez-vous de 7 h 30 ne se dessine pas à 8 h */ })}${caches([AUJ, dm]) ? `<div class="cach">${bCaches([AUJ, dm])}</div>` : ""}</section><div class="s-cote">${exempleA()}${bilan}${petitReseau(saute)}${petitOffres(4)}${aVenir()}${petitMarche()}</div>` : `<div class="s-jours">${exempleA()}${bilan}${petitReseau(saute) + petitOffres(6) || rienA()}</div><div class="s-cote">${aVenir()}${petitMarche()}</div>`;
  else {
    const jourP = reste.length ? AUJ : D.length ? dm : null, de = jourP === AUJ ? Math.floor(Math.min(m, reste[0].h1) / 60) * 60 : D[0] && Math.floor(D[0].h1 / 60) * 60;
    h += exempleA() + bilan + (jourP ? `<section class="s-jour"><div class="tete2" style="padding:22px 20px 0"><h2>${jourP === AUJ ? "Ta journée" : "Demain"}</h2><button type="button" class="lien" data-a="versSem">Semaine${P("droite")}</button></div>${planche([jourP], 1, { H: .66, de })}${caches([jourP]) ? `<div class="cach">${bCaches([jourP])}</div>` : ""}</section>` : "") + (petitReseau(saute) + petitOffres(3) + aVenir() || (jourP ? "" : rienA())) + petitMarche();
  }
  el.innerHTML = h; if (!px.k) $(".chif [data-a=val]", el).remove(); teinte(); marquer(); peindreEtat(); // sans aucun cours, pas de case vide
};

/* ===== 08-courbes.js ===== */
/* ---------- marché : de vraies clôtures, une par jour ---------- */
const serieD = (v, per) => { const i = v.h.r[per === "1 jour" ? "1 mois" : per] ?? 0; return { y: v.h.c.slice(i), i }; }; // une journée se lit sur un mois de courbe ; un historique trop court se montre en entier
const trait2 = v => v.h.c.length > 1; // de quoi tracer une courbe
const serie = (v, per) => serieD(v, per).y;
const dateDe = (v, i) => plus(v.h.d0, v.h.j[i]);
const trace = (S1, L, H, m = 2) => { const a = Math.min(...S1), b = Math.max(...S1); return S1.map((y, i) => [i / (S1.length - 1 || 1) * L, H - m - (y - a) / (b - a || 1) * (H - 2 * m)]); };
const chemin = pts => "M" + pts.map(p => p.map(x => x.toFixed(1)).join(" ")).join("L");
const ton = (v, per) => per === "1 jour" || v.v[per] == null ? "doux" : v.v[per] >= 0 ? "bleu" : "brique"; // la courbe d'un mois ne prend pas la couleur du jour
const etincelle = (v, per, L, H) => { if (!trait2(v)) return `<span class="co" style="width:${L}px;height:${H}px"></span>`; let s = serie(v, per); const pas = Math.ceil(s.length / 60); s = s.filter((_, i) => i % pas === 0 || i === s.length - 1); const p = trace(s, L, H, 3), y0 = p[0][1].toFixed(1); return `<svg class="co" style="width:${L}px;height:${H}px" viewBox="0 0 ${L} ${H}" aria-hidden="true">${per === "1 jour" ? "" : `<path class="dep" d="M0 ${y0}H${L}"/>`}<path d="${chemin(p)}" stroke="var(--${ton(v, per)})"/></svg>`; };
const signe = (v, per) => { const x = (v.pb || v.v)[per]; return x == null ? null : Math.round(x * (v.pb ? 1 : 100)) || null; }; // « 0 pb » n’est ni une hausse ni une baisse
const ligneVal = (v, per = PERIODES[S.per], nom = v.n) => `<button type="button" class="l lv" data-a="val" data-k="${esc(v.k)}"><span style="flex:1"><b>${esc(nom)}</b><small>${prixf(v.p, v.d)}${v.u || ""}${[vieux(v), depuis(v, per)].filter(Boolean).map(x => ", " + x).join("")}</small></span>${etincelle(v, per, 84, 34)}<span class="vv ${cls(signe(v, per))}">${varT(v, per)}</span></button>`;
const jmA = (d, per) => per === "1 an" ? `${MC[J(d).getMonth()]} ${d.slice(0, 4)}` : jm(d);
const grande = v => { const per = PERIODES[S.per], L = 362, H = 118, q = serieD(v, per), p = trace(q.y, L, H, 6), y0 = p[0][1].toFixed(1), x = signe(v, per), c = ton(v, per); return `<button type="button" class="phare" data-a="val" data-k="${esc(v.k)}"><span class="ph-t"><b>${esc(v.n)}</b><b class="large px-g">${prixf(v.p, v.d)}${v.u || ""}</b><b class="${cls(x)}">${varT(v, per)}</b></span>${!trait2(v) ? "" : `<svg viewBox="0 0 ${L} ${H}" preserveAspectRatio="none" aria-hidden="true"><path d="${chemin(p)}L${L} ${c === "doux" ? H : y0}L0 ${c === "doux" ? H : y0}Z" fill="var(--${c === "doux" ? "creux" : c === "bleu" ? "bleu-doux" : "peche"})"/>${c === "doux" ? "" : `<path class="dep" d="M0 ${y0}H${L}"/>`}<path d="${chemin(p)}" fill="none" stroke="var(--${c === "doux" ? "encre2" : c})" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg><span class="ph-b"><i>${jmA(dateDe(v, q.i), per)}</i><i>${jmA(dateDe(v, v.h.j.length - 1), per)}</i></span>`}</button>`; };
/* la dernière séance : les cryptomonnaies cotent aussi le week-end, elles ne disent pas que la Bourse est ouverte */
const JMAJ = MAJ.marche.slice(0, 10), deBourse = d => J(d).getDay() % 6 > 0, DERNIER = VAL.map(v => v.dt).filter(d => d <= JMAJ && deBourse(d)).sort().at(-1) || JMAJ;
const FERME = !!JMAJ && DERNIER < JMAJ; // relevé un jour sans séance
const retardM = () => { let n = 0; if (JMAJ) for (let d = plus(JMAJ, 1); d < AUJ && n < 9; d = plus(d, 1)) if (deBourse(d)) n++; return n; }; // jours de Bourse passés sans que les cours soient relus
/* « Ce qui bouge » se lit sur un même jour : le lundi matin, tant que l'Europe n'a pas ouvert, c'est encore vendredi */
const REMUE = VAL.filter(v => v.x && deBourse(v.dt) && v.dt <= JMAJ && !["ETF", "Styles", "Taux"].includes(v.g)), JB = [...new Set(REMUE.map(v => v.dt))].sort().reverse().find((d, i, T) => REMUE.filter(v => v.dt === d).length > 40 || i === T.length - 1);
const BOUGE = REMUE.filter(v => v.dt === JB).sort((a, b) => b.x - a.x).slice(0, 6).sort((a, b) => Math.abs(b.v["1 jour"]) - Math.abs(a.v["1 jour"])); // les six plus inhabituelles, de la plus forte à la plus faible
const barresB = () => { if (!BOUGE.length) return `<p class="muet">Il faut un peu plus d’historique pour le dire.</p>`; const mx = Math.max(...BOUGE.map(v => Math.abs(v.v["1 jour"]))) || 1; return `<div class="bouge">${BOUGE.map(v => { const x = v.v["1 jour"]; return `<button type="button" class="${x < 0 ? "bas" : ""}" data-a="val" data-k="${esc(v.k)}" aria-label="${esc(v.n)}, ${pct(x)}, ${prixf(v.x, 1)} fois son mouvement habituel"><b>${esc(v.n)}</b><b class="large">${pct(x)}</b><u style="width:${(Math.abs(x) / mx * 100).toFixed(1)}%"><i style="width:${Math.min(100, 100 / v.x).toFixed(1)}%"></i></u></button>`; }).join("")}<p><i></i>Partie foncée : un jour habituel. Hors taux et ETF.</p></div>`; };
/* la carte : la taille dit le poids, la couleur dit la variation */
const carreaux = (A, L, H) => {
  const K = L * H / A.reduce((s, a) => s + a[2], 0), R = []; let x = 0, y = 0, l = L, h = H, i = 0;
  while (i < A.length) {
    const c = Math.min(l, h); let G = [], s = 0, pire = 1e9;
    while (i < A.length) { const a = A[i][2] * K, t = s + a, T = [...G.map(g => g.a), a], r = Math.max(c * c * Math.max(...T) / (t * t), t * t / (c * c * Math.min(...T))); if (G.length && r > pire) break; G.push({ v: A[i], a }); s = t; pire = r; i++; }
    const e = s / c; let o = 0; for (const g of G) { const w = g.a / e; R.push(l >= h ? { v: g.v, x, y: y + o, l: e, h: w } : { v: g.v, x: x + o, y, l: w, h: e }); o += w; } if (l >= h) { x += e; l -= e; } else { y += e; h -= e; }
  }
  return R;
};
const force = x => { const a = Math.abs(x); return a < .25 ? "n0" : (x > 0 ? "h" : "b") + (a < 1 ? 1 : a < 2.2 ? 2 : 3); };
const laCarte = () => CARTES.find(c => c.k === S.carte) || CARTES[0];
const carte = () => {
  const c = laCarte(); if (!c) return `<p class="muet">Pas encore de carte.</p>`; const n = s => c.v.filter(a => (Math.abs(a[3]) < .005 ? 0 : Math.sign(a[3])) === s).length, st = n(0);
  return `<div class="pastilles rangee" role="group" aria-label="Indice">${CARTES.map(q => `<button type="button" class="pa" data-a="carte" data-k="${esc(q.k)}" aria-pressed="${q === c}">${esc(q.n)}</button>`).join("")}</div>
  <div class="carte" id="carte-z"></div><p class="leg"><span>Sur 1 jour</span><b class="plus-v">${n(1)} en hausse</b><b class="moins-v">${n(-1)} en baisse</b>${st ? `<span>${st} stable${st > 1 ? "s" : ""}</span>` : ""}${c.q ? `<span>${c.q === "poids indicatifs" ? "Poids indicatifs" : `${c.v.length} ${c.q}`}</span>` : ""}</p>`;
};
const PASSE = /^(banco|deutsche|credit|air|la|le|the|groupe|bank|general|american|united|union|intl|international|charles|johnson|advanced|applied|texas|new|saint|societe|generale|liquide|company|corp|group|holding)$/;
const LARG = {}; // la vraie largeur de chaque nom, mesurée une fois dans la police de la carte
const mesureN = T => { const M = [...new Set(T)].filter(s => !(s in LARG)); if (!M.length) return; const d = document.createElement("div"); d.className = "carte jauge"; d.innerHTML = M.map(s => `<b${/%$/.test(s) ? ' style="font-weight:500"' : ""}>${esc(s)}</b>`).join(""); racine.append(d); /* hors de la vue, qui peut être encore cachée, mais avec son style */ [...d.children].forEach((b, i) => { if (b.offsetWidth) LARG[M[i]] = b.offsetWidth / 100; }); d.remove(); };
document.fonts?.addEventListener?.("loadingdone", () => { for (const k in LARG) delete LARG[k]; peindreCarte(); }, { signal: FIN.signal });
const peindreCarte = () => { // à la vraie largeur : un nom ne s'écrit que s'il tient
  const z = $("#carte-z"), c = laCarte(); if (!z || !c) return; const L = z.clientWidth || ($("#vues").clientWidth || 402) - 40, H = Math.round(pc ? borne(L * .56, 300, 420) : L * 1.05), A = [...c.v].sort((a, b) => b[2] - a[2]), larg = (s, t) => LARG[s] * t + .5, mini = 13 / (z.getBoundingClientRect().width / z.offsetWidth || 1), sig = k => k.replace(/\..*$/, ""), deux = new Set(A.map(a => sig(a[0])).filter((s, i, T) => T.indexOf(s) !== i)); z.dataset.l = L; z.style.height = H + "px"; z.style.setProperty("--mini", mini.toFixed(1) + "px");
  const nomsDe = (k, n) => [n, ...n.split(/[\s-]+/).filter(m => (m.length > 3 || /^[A-Z]{3}$/.test(m)) && !PASSE.test(sans(m))).slice(0, 1), deux.has(sig(k)) ? n.slice(0, 5) + "." : sig(k)]; mesureN(A.flatMap(([k, n, , x]) => [...nomsDe(k, n), pct(x)]));
  z.innerHTML = carreaux(A, L, H).map(r => { const [k, n, , x] = r.v, dl = r.l - 13, t = borne(Math.min(r.l / 6.4, r.h / 3.1, 21), mini, 21), tp = Math.max(mini, t * .82), noms = nomsDe(k, n), nom = noms.find(m => larg(m, t) <= dl) || "", dit = nom && r.h >= t + 11, p = pct(x), avec = dit && larg(p, tp) <= dl && r.h >= t + tp * 1.1 + 13;
    return `<button type="button" class="${force(x)}" data-a="carreau" data-k="${esc(k)}" style="left:${r.x / L * 100}%;top:${r.y / H * 100}%;width:${r.l / L * 100}%;height:${r.h / H * 100}%;--t:${t.toFixed(1)}px" aria-label="${esc(n)}, ${p}" title="${esc(n)}, ${p}">${dit ? `<b>${esc(nom)}</b>${avec ? `<span>${p}</span>` : ""}` : ""}</button>`; }).join("");
};
/* la courbe des taux, aujourd'hui et il y a un mois */
const paysC = () => COURBES.find(c => c.k === S.pays) || COURBES[0];
const courbeTaux = () => {
  const c = paysC(); if (!c) return `<p class="muet">Pas encore de courbe des taux.</p>`; const pb = n => `${n < 0 ? "−" : ""}${Math.abs(n)}`, L = pc ? 560 : 362, H = pc ? 260 : 190, X = a => 14 + Math.log(1 + a) / Math.log(31) * (L - 30), T = [...c.a, ...c.b].map(q => q[1]), lo = Math.min(...T), hi = Math.max(...T), Y = v => H - 34 - (v - lo) / (hi - lo || 1) * (H - 70), li = A => chemin(A.map(([a, v]) => [X(a), Y(v)]));
  const en = (A, a) => A.find(q => q[0] === a)?.[1], e = en(c.a, 10) != null && en(c.a, 2) != null ? Math.round((en(c.a, 10) - en(c.a, 2)) * 100) : null, f = en(c.b, 10) != null && en(c.b, 2) != null ? Math.round((en(c.b, 10) - en(c.b, 2)) * 100) : null, M = [2, 5, 10, 30].filter(a => en(c.a, a) != null);
  return `<div class="pastilles rangee" role="group" aria-label="Pays">${COURBES.map(q => `<button type="button" class="pa" data-a="pays" data-k="${esc(q.k)}" aria-pressed="${q === c}">${esc(q.n)}</button>`).join("")}</div>
  ${e != null ? `<p class="ecart large">${f != null ? `${pb(f)} <i>→</i> ` : ""}${pb(e)} pb<small>entre 2 ans et 10 ans${f != null ? ", en un mois" : ""}</small></p>` : ""}<div class="img"><svg viewBox="0 0 ${L} ${H}" role="img" aria-label="Courbe des taux, ${esc(c.n)} : ${M.map(a => `${a} ans ${prixf(en(c.a, a))} %`).join(", ")}">${c.b.length ? `<path d="${li(c.b)}" fill="none" stroke="var(--doux)" stroke-width="2" stroke-dasharray="4 5"/>` : ""}<path d="${li(c.a)}" fill="none" stroke="var(--bleu)" stroke-width="3" stroke-linejoin="round"/>${M.map(a => { const v = en(c.a, a), bas = c.b.length && (en(c.b, a) ?? v) > v && Y(v) + 21 < H - 24; return `<circle cx="${X(a)}" cy="${Y(v).toFixed(1)}" r="4.5" fill="var(--bleu)"/><text class="f" x="${a === 30 ? L : X(a)}" y="${(Y(v) + (bas ? 21 : -11)).toFixed(1)}" text-anchor="${a === 30 ? "end" : "middle"}">${prixf(v)}</text><text x="${a === 30 ? L : X(a)}" y="${H - 2}" text-anchor="${a === 30 ? "end" : "middle"}">${a} ans</text>`; }).join("")}</svg><p class="leg2"><span><i></i>${jm(c.d || DERNIER)}</span>${c.b.length ? `<span><i class="av"></i>${jm(c.dm)}</span>` : ""}</p></div>`;
};
const choixPer = () => `<div class="choix" role="group" aria-label="Période">${PERIODES.map((p, i) => `<button type="button" data-a="per" data-k="${i}" aria-pressed="${S.per === i}">${p}</button>`).join("")}</div>`;
new ResizeObserver(() => { const z = $("#carte-z"); if (z?.clientWidth && Math.abs(z.clientWidth - z.dataset.l) > 2) peindreCarte(); }).observe($("#v-marche"));
let W = null;
const chezEux = k => k ? [chezS(k), OFFRES.filter(o => o.sk === k && stO(o) !== "ecarte" && !o.fini)] : [[], []]; // sk : le nom court de la société, le même partout
const toutChez = c => { const e = maisonC(c), n = filtreC({ q: "", s: "", e, v: "" }).filter(x => stC(x) === "Clos").length; return `<button type="button" class="lien plein" data-a="page" data-k="contacts" data-e="${esc(e)}">Tous chez ${esc(e)}${n ? `, dont ${n} clos` : ""}${P("droite")}</button>`; }; // le compte des offres laisse les « Clos » de côté : l’écart est dit
const lignesChez = (k, sauf) => { let [A, B] = chezEux(k); const m = B.length > 4 && B.map(o => o.s).sort((a, b) => a.length - b.length)[0], tous = m && B.every(o => motsR(m).split(/\s+/).every(x => o.z.includes(x))) && filtreO({ v: "voir", q: m }).length === B.length; A = A.filter(c => c !== sauf); B = B.filter(o => o !== sauf); return (A.length ? `<p class="etiq">${A.length > 1 ? `${A.length} contacts` : "Un contact"} dans la maison</p>${A.slice(0, 4).map(ligneC).join("")}${A.length > 4 ? toutChez(A[0]) : ""}` : "") + (B.length ? `<p class="etiq">${B.length > 1 ? `${B.length} offres ouvertes` : "Une offre ouverte"}</p>${B.slice(0, tous ? 4 : 99).map(ligneO).join("")}${tous ? `<button type="button" class="lien plein" data-a="voirT" data-k="offres" data-q="${esc(m)}">Voir les ${B.length} offres${P("droite")}</button>` : ""}` : ""); };
const surPer = (v, per) => v.v[per] == null ? `Pas encore ${per} d’historique` : `${varT(v, per)} sur ${per}`;
const jourCours = v => { const d = JMAJ && v.dt > JMAJ ? JMAJ : v.dt; return d === AUJ ? "Aujourd’hui" : maj1(long(d)); }; // l'Asie a déjà un jour d'avance : on garde celui du relevé
const legC = () => `<div class="cmp"><span><i></i>${esc(W.v.n)}<b id="g-1"></b></span><span><i></i>${esc(W.c.n)}<b id="g-2"></b><button type="button" class="ic" data-a="cmpOte" aria-label="Retirer ${esc(W.c.n)}">${P("croix")}</button></span></div>`;
const dessineVal = () => {
  const v = W.v, per = PERIODES[S.pv], x = signe(v, per), trace1 = trait2(v), q = serieD(v, per), AR = v.sk ? dansBriefs(v.n) : "", BR = AR ? [] : BRIEFS.filter(b => b.k.includes(v.k)).slice(0, 2), fav = S.fav.includes(v.k);
  feuille(`<div class="f-tete"><h2 class="h2">${esc(v.n)}</h2><button type="button" class="ic" data-a="fav" aria-pressed="${fav}" aria-label="Garder dans mes valeurs"><span style="color:var(--bleu);display:grid">${P("etoile").replace("<path", fav ? '<path fill="currentColor"' : "<path")}</span></button><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div>
  <div class="f-corps"><div aria-live="polite"><b class="large" id="g-p" style="font-size:42px;line-height:1.05;display:block">${prixf(v.p, v.d)}${v.u || ""}</b>${trace1 ? `<span id="g-t" class="${cls(x)}" style="font-weight:700;font-size:19px">${surPer(v, per)}</span>` : ""}</div>
  ${trace1 ? `<div class="graph" id="graph" tabindex="0" role="img" aria-label="Courbe sur ${per}, de ${prixf(q.y[0], v.d)} à ${prixf(v.p, v.d)}. Flèches gauche et droite pour lire un point."></div>
  <div class="ph-b g-b"><i>${jmA(dateDe(v, q.i), per)}</i>${W.c ? "" : `<button type="button" class="lien" data-a="cmp">Comparer</button>`}<i>${jmA(dateDe(v, v.h.j.length - 1), per)}</i></div>${W.c ? legC() : ""}
  <div class="choix" role="group" aria-label="Période">${PERIODES.slice(1).map((p, i) => `<button type="button" data-a="perVal" data-k="${i + 1}" aria-pressed="${S.pv === i + 1}">${p}</button>`).join("")}</div>` : `<p class="muet">Pas encore d’historique pour cette valeur.</p>`}
  <div class="reg"><span style="width:auto">${v.de ? maj1(depuis(v)) : jourCours(v)}</span><b class="${cls(signe(v, "1 jour"))}" style="margin-left:auto;font-size:18px;font-weight:800">${varT(v, "1 jour")}</b></div>
  <button type="button" class="gros vide" style="margin-top:12px" data-a="blV" data-k="${esc(v.k)}">${BL().some(b => b.k === v.k) ? "Retirer de l’Accueil" : "Mettre sur l’Accueil"}</button>
  ${BR.length ? `<p class="etiq">Dans tes briefs</p>${BR.map(b => `<button type="button" class="l" data-a="brief" data-k="${esc(b.id)}">${blocDate(b.d)}<span><b lang="en">${esc(b.t)}</b></span></button>`).join("")}` : ""}${AR}${v.sk ? lignesChez(v.sk) : ""}</div>`, { nom: v.n });
  courbe(); REFAIRE = dessineVal;
};
/* l'autre valeur, lue aux mêmes dates : sa dernière clôture connue ce jour-là */
const memesDates = (v, i, c) => { const n = PONT_MARCHE.jour(v.h.d0) - PONT_MARCHE.jour(c.h.d0); let k = -1; return v.h.j.slice(i).map(j => { while (k < c.h.j.length - 1 && c.h.j[k + 1] <= j + n) k++; return k < 0 ? null : c.h.c[k]; }); };
const courbe = () => {
  const z = $("#graph"); if (!z || !W) return; const v = W.v, c = W.c, per = PERIODES[S.pv], q = serieD(v, per), s = q.y, N1 = s.length - 1, L = z.clientWidth, H = z.clientHeight;
  // seule, une valeur se lit dans ses prix ; à deux, chacune part de zéro
  const ec = T => { const y0 = T.find(y => y != null); return T.map(y => y == null ? null : v.pb ? (y - y0) * 100 : (y / y0 - 1) * 100); }, dit = v.pb ? pbT : pct, E = ec(s), E2 = c && ec(memesDates(v, q.i, c)), A = c ? E : s;
  const T = c ? [...A, ...E2.filter(y => y != null)] : A, a = Math.min(...T), b = Math.max(...T), Y = y => H - 18 - (y - a) / (b - a || 1) * (H - 36), points = S1 => S1.map((y, i) => y == null ? null : [i / N1 * L, Y(y)]).filter(Boolean), pt = points(A), cl = c || E[N1] >= 0 ? "bleu" : "brique", bord = y => c ? dit(y) : prixf(y, v.d);
  z.innerHTML = `<svg viewBox="0 0 ${L} ${H}" aria-hidden="true"><line x1="0" x2="${L}" y1="${pt[0][1]}" y2="${pt[0][1]}" stroke="var(--doux)" stroke-opacity=".6" stroke-dasharray="3 5"/>${c ? `<path d="${chemin(points(E2))}" fill="none" stroke="var(--encre)" stroke-width="2" stroke-linejoin="round"/>` : ""}<path d="${chemin(pt)}" fill="none" stroke="var(--${cl})" stroke-width="2.5" stroke-linejoin="round"/><g id="g-c" visibility="hidden"><line y1="0" y2="${H}" stroke="var(--doux)"/><circle r="6" fill="var(--${cl})" stroke="var(--fond)" stroke-width="2"/></g><text x="20" y="12">Haut ${bord(b)}</text><text x="20" y="${H - 1}">Bas ${bord(a)}</text></svg>`;
  const legende = k => { if (c) [["#g-1", E[k]], ["#g-2", E2[k]]].forEach(([i, e]) => { const b = $(i); if (b) { b.textContent = e == null ? "n.d." : dit(e); b.className = cls(e); } }); };
  let k = N1; const mont = i => { k = borne(i, 0, N1); const g = $("#g-c"); g.setAttribute("visibility", "visible"); g.setAttribute("transform", `translate(${pt[k][0]},0)`); $("circle", g).setAttribute("cy", pt[k][1]); $("#g-p").textContent = prixf(s[k], v.d) + (v.u || ""); $("#g-t").className = cls(E[k]); $("#g-t").textContent = `${dit(E[k])}, ${long(dateDe(v, q.i + k))}${per === "1 an" ? " " + dateDe(v, q.i + k).slice(0, 4) : ""}`; legende(k); };
  const fin = () => { $("#g-c")?.setAttribute("visibility", "hidden"); if (!$("#g-p")) return; $("#g-p").textContent = prixf(v.p, v.d) + (v.u || ""); $("#g-t").className = cls(signe(v, per)); $("#g-t").textContent = surPer(v, per); k = N1; legende(k); };
  legende(N1); z.onpointerdown = z.onpointermove = e => mont(Math.round((e.clientX - z.getBoundingClientRect().left) / z.getBoundingClientRect().width * N1));
  z.onpointerup = e => { if (e.pointerType !== "mouse") fin(); }; z.onpointerleave = z.onpointercancel = z.onblur = fin;
  z.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); mont(k + d); } };
};

/* ===== 09-tout.js ===== */
/* ---------- tout ---------- */
RENDU.tout = () => {
  const cas = (ic, n, gros, mot, k) => `<button type="button" data-a="page" data-k="${k}"><span>${P(ic)}<b>${n}</b></span><span class="g">${gros ? `<b class="large">${gros}</b>` : P("ok")}${mot}</span></button>`, na = compte("reseau"), no = compte("offres"), at = compte("documents");
  $("#v-tout").innerHTML = `<header class="grand-t"><h1 class="titre large">Tout</h1><button type="button" class="cher" data-a="chercher" data-k="tout">${P("loupe")}Chercher partout</button></header>
  <div class="quatre-c">${cas("offres", "Offres", no, no ? quandBot() : motOffres(), "offres")}${cas("reseau", "Réseau", na, na ? "à faire" : "à jour", "reseau")}${cas("briefs", "Briefs", ...nbB(), "briefs")}${cas("contact", "Annuaire", nbf(TOUSC.length), "", "contacts")}</div>
  <section class="bloc" style="padding-top:8px;padding-bottom:28px">${[...(ONG.some(o => o[0] === "marche") ? [] : [["marche", "Marché", "marche", ""]]), ["patrimoine", "Patrimoine", "patrimoine", ""], ["dossier", "Documents", "documents", at ? `${at} à ranger` : ""], ["sites", "Mes sites", "sites", String(tousS().length || "")], ...AVANT.slice(0, 3).filter(([k]) => vueLa(k)).map(([k, n]) => [icoV(k), n, "@" + k, ""]), ["reglages", "Réglages", "reglages", ""]].map(([ic, n, k, s]) => `<button type="button" class="l" data-a="page" data-k="${k}">${ic[0] === "<" ? ic : P(ic)}<b>${n}</b>${s ? `<span class="fin">${s}</span>` : ""}${chev}</button>`).join("")}</section>`;
};

/* ---------- briefs : tes vrais PDF ---------- */
const blocDate = d => `<span class="jd">${JOURS[J(d).getDay()].slice(0, 3)}.<b class="large">${J(d).getDate()}</b></span>`;
const nomRetour = () => PAGES.length ? "Retour" : (ONG.find(o => o[0] === ong) || [, "Retour"])[1];
/* ---------- ce que font les boutons ---------- */
const PAGE = {}; // chaque écran s'y inscrit
const redessine = () => { if (PAGES.at(-1)?.redessine) PAGES.at(-1).redessine(); RENDU[ong](); barre(); marquer(); };
let B1 = null;
Object.assign(ACT, {
  versCal: b => { aller("cal"); if (C.vue !== "jour") vueCal("jour"); allerJour(b.dataset.d); },
  onglet: b => { // le quatrième onglet se comporte comme les autres : la barre reste, sans bouton de retour
    const k = b.dataset.k; if (PAGES.at(-1)?.dataset.ong === k) return $(".defile", PAGES.at(-1))?.scrollTo({ top: 0, behavior: "smooth" }); const n = PAGES.length; while (PAGES.length) { PAGES.at(-1).source = null; retour(); }
    if (RENDU[k]) return n && k === ong ? undefined : aller(k); const m = b.garde ? null : GARDE[k]; if (k === "reseau" && !b.garde) S.re = m?.re || "jour"; PAGE[k](b); const p = PAGES.at(-1); p.dataset.ong = k; p.classList.add("fixe");
    if (m) { if (p.f) { Object.assign(p.f, m.f); const i = $("[data-f]", p); if (i) i.value = p.f.q || ""; } if (m.n) p.n = m.n; p.redessine(); $(".defile", p).scrollTop = m.y; } fond(); barre();
  }, retour, fermer,
  versSem: () => { if (ong !== "cal") aller("cal"); vueCal("semaine"); allerJour(AUJ); },
  fRetour: () => depiler(),
  versJ: b => { if (ong !== "cal") aller("cal"); vueCal("semaine"); allerJour(b.dataset.d); },
  page: b => { fermer(); const k = b.dataset.k; if (k === "contacts") { S.re = "annuaire"; Object.assign(FC, { q: b.dataset.q || "", s: b.dataset.s || "", e: b.dataset.e || "", v: "" }); } if (pc) return ACT.lieu({ dataset: { k: k === "contacts" ? "reseau" : k } }); if (RENDU[k]) return aller(k); if (k === "reseau") S.re = "jour"; const p = PAGES.at(-1); if (p?.getAttribute("aria-label") === "Réseau" && /reseau|contacts/.test(k)) { $("[data-f]", p).value = k === "contacts" ? FC.q : ""; $("#p-res", p).scrollTop = 0; return p.redessine(); } PAGE[k](b); },
  voirT: b => { const { k, q } = b.dataset; if (k === "offres") { S.fo = { t: S.fo.t, v: "voir", c: "", m: "", l: "", q }; garder(); } if (k === "marche") { MQ = q; MTT = 0; } ACT.page(b); if (k === "marche") { const i = $("[data-f=marche]"); if (i) i.value = q; return RENDU.marche(); } if (k === "contacts") return; const p = PAGES.at(-1), i = $("[data-f]", p); if (i) i.value = q; if (p.f) p.f.q = q; p.redessine(); }, // de la recherche générale à la liste complète
  brief: b => { fermer(); lireBrief(b.dataset.k); },
  per: b => { S.per = +b.dataset.k; garder(); peindreM(); }, perVal: b => { S.pv = +b.dataset.k; garder(); dessineVal(); },
  carte: b => { S.carte = b.dataset.k; garder(); peindreM(); }, pays: b => { S.pays = b.dataset.k; garder(); peindreM(); },
  carreau: b => { if (VK.has(b.dataset.k)) ACT.val(b); else dire(b.getAttribute("aria-label")); },
  val: b => { empiler(); W = { v: VK.get(b.dataset.k) }; if (W.v) dessineVal(); },
  fav: () => { const k = W.v.k, i = S.fav.indexOf(k); i < 0 ? S.fav.push(k) : S.fav.splice(i, 1); garder(); dessineVal(); if (ong === "marche" || ong === "accueil") tenir(fSource, RENDU[ong]); dire(i < 0 ? "Ajouté à mes valeurs" : "Retiré de mes valeurs"); },
  action: b => { empiler(); ouvrirAction(b.dataset.k); }, contact: b => { empiler(); ouvrirContact(b.dataset.k); }, offre: b => { empiler(); ouvrirOffre(b.dataset.k); },
  actFaite: i => { oublier(); const k = i.dataset.k; i.checked ? S.act[k] = 1 : delete S.act[k]; garder(); setTimeout(() => { redessine(); const f = F.classList.contains("la") && REFAIRE; if (f) refaire(f, $(".f-corps", F)?.scrollTop || 0); }, 280); }, // la fiche ouverte à côté suit
  actOk: b => { const k = b.dataset.k, av = photo(); S.act[k] ? delete S.act[k] : S.act[k] = 1; garder(); fermer(); redessine(); dire(S.act[k] ? "C’est fait" : "Remis à faire", av); },
  copieM: b => copier(MSG[+b.dataset.i], "Message copié, prêt à coller"),
  nouv: b => { const x = NOUV[+b.dataset.i], c = CK.get(x.i) || CONTACTS.find(c => sans(c.n) === sans(x.n)) || RELATIONS.find(c => sans(c.n) === sans(x.n)); if (c) return ouvrirContact(c.id); feuille(`${fTete(x.n)}<div class="f-corps"><p>${esc(x.r)}</p>${lienOk(x.l) ? `<a class="gros" style="margin-top:14px" href="${esc(x.l)}" target="_blank" rel="noopener noreferrer">Ouvrir LinkedIn</a>` : ""}</div>`, { nom: x.n }); },
  relances: b => { const { d, r } = b.dataset, L = relancesPar().filter(q => r ? q[0] <= AUJ : q[0] === d).flatMap(q => q[1]); feuille(`${fTete(r ? "À suivre maintenant" : maj1(long(d)))}<div class="f-corps">${L.map(ligneR).join("")}</div>`, { nom: "Relances" }); REFAIRE = () => ACT.relances({ dataset: { d, r } }); },
  foV: b => { S.fo.v = b.dataset.k; PAGES.at(-1).n = 40; garder(); PAGES.at(-1).redessine(); }, offPlus: () => { const p = PAGES.at(-1); p.n += 80; p.redessine(); },
  offSt: b => { const { id, k } = b.dataset, o = OK_.get(id), av = photo(), avant = stO(o); S.of[id] = avant === k ? "" : k; garder(); redessine(); ouvrirOffre(id); dire(avant === k ? "Suivi retiré" : { garde: "Offre gardée", candidate: "Candidature notée", ecarte: "Offre écartée" }[k], av); },
  trierNeuves: () => { fermer(); pile(); }, trieRev: () => { const p = PAGES.at(-1), i = p.ordre?.pop(); if (i == null) return; delete p.T[i]; delete S.of[p.A[i].id]; garder(); p.redessine(); barre(); }, finTri: b => { const fo = { t: S.fo.t, v: b.dataset.v, c: "", m: "", l: "", q: "" }; if (pc) { S.fo = fo; garder(); return ACT.lieu({ dataset: { k: "offres" } }); } const d = PAGES.at(-2)?.getAttribute("aria-label") === "Offres"; retour(); S.fo = fo; garder(); if (d) { const p = PAGES.at(-1); $("[data-f]", p).value = ""; p.redessine(); } else pageOffres(); }, foZero: () => { S.fo = { t: S.fo.t, v: S.fo.v, c: "", m: "", l: "", q: "" }; garder(); const p = PAGES.at(-1); $("[data-f]", p).value = ""; p.redessine(); }, trie: b => trier(b.dataset.k, +b.dataset.i, +b.dataset.v),
  bilan: b => { B1 = { id: b.dataset.id, j: 7 }; const e = ev(B1.id); feuille(`${fTete("Comment ça s’est passé ?")}<div class="f-corps"><p class="muet" style="padding:0 0 10px">${esc(e.t)}</p><textarea class="boite" id="bilan-t" rows="4" placeholder="Une phrase suffit" aria-label="Ton compte rendu"></textarea><p class="etiq">Me rappeler de relancer</p><div class="choix" role="group">${[[3, "3 jours"], [7, "1 semaine"], [14, "2 semaines"], [0, "Non"]].map(([k, n]) => `<button type="button" data-a="bilanJ" data-k="${k}" aria-pressed="${k === 7}">${n}</button>`).join("")}</div><button type="button" class="gros" data-a="bilanOk">Enregistrer</button></div>`, { nom: "Compte rendu", haute: doigt }); },
  bilanJ: b => { B1.j = +b.dataset.k; $$("[data-a=bilanJ]", F).forEach(x => x.setAttribute("aria-pressed", x === b)); },
  bilanOk: () => { const av = photo(), e = ev(B1.id), t = $("#bilan-t").value.trim(); (e.b ||= {})[[AUJ, plus(AUJ, -1)].find(d => occ(d, 1).includes(e)) || e.d] = t; let d = null; if (B1.j) { d = plus(AUJ, B1.j); if (!J(d).getDay()) d = plus(d, 1); S.ev.push({ id: nouvelId("e"), t: "Relancer : " + e.t, d, h1: 600, h2: 615, c: "Networking", l: "", n: t, r: 0 }); } fermer(); maj(); dire(d ? `Relance notée ${long(d)}` : "Enregistré", av); }
});
Object.assign(CH, { foC: i => { S.fo.c = i.value; ACT.foV({ dataset: { k: S.fo.v } }); }, foL: i => { S.fo.l = i.value; ACT.foV({ dataset: { k: S.fo.v } }); } });
racine.addEventListener("input", e => { const f = e.target.dataset?.f, p = PAGES.at(-1); if (f === "marche") { const av = !!MQ.trim(); MQ = e.target.value; MTT = 0; if (av !== !!MQ.trim()) RENDU.marche(); else peindreM(); return; } if (!f || !p?.f && f !== "offres") return; if (f === "offres") { S.fo.q = e.target.value; p.n = 40; } else { p.f.q = e.target.value; p.f.n = 60; } p.redessine(); });

/* ---------- les vues d'avant, dans une page : les trois premières n'ont pas de nouvel écran, les autres gardent leurs fonctions rares ---------- */
const AVANT = [["univers", "Univers", "Tes projets reliés, en 3D"], ["agent", "Agent", "Tes projets et tes cours, en questions"], ["cours", "Cours", "Documents, examens et notes de chaque cours"], ["marche", "Marché", "Tableau à colonnes, pages à toi"], ["reseau", "Réseau", ""], ["documents", "Documents", ""], ["bot", "Offres", ""], ["calendrier", "Calendrier", ""], ["patrimoine", "Patrimoine", ""], ["bibliotheque", "Bibliothèque", ""], ["reglages", "Réglages", "Décor 3D, ordre des vues, installation"]];
const dialogue = () => !!document.querySelector("dialog[open]"); // une fenêtre d'avant est ouverte : le clavier est pour elle
addEventListener("keydown", e => { if (e.key === "Escape" && PAGES.at(-1)?.ancien && !dialogue() && document.querySelector("#fiche.ouverte")) { e.stopImmediatePropagation(); fermerFiche(); } }, true);
const vueLa = id => !PONT_GEN.masquees().includes(id), icoV = id => svgVue(id).replace("<svg", '<svg class="p"'); // masquée dans les réglages d'avant : elle ne s'affiche que là-bas
const pageAncienne = id => {
  const p = pousser(nomRetour(), `<div class="ancien"><slot name="ancien"></slot></div>`, "", "Autre vue"); p.ancien = 1; p.redessine = () => {};
  p.parti = () => { NEUF.finAncien(); if (pc && place[0] === "@") { place = ong; barre(); } }; NEUF.ancien(id); return p;
};
AVANT.forEach(([k]) => { PAGE["@" + k] = () => pageAncienne(k); });
/* ---------- la recherche trouve aussi les écrans et les réglages, et on y revient en quittant la page qu'elle a ouverte ---------- */
const LIEUX = [["accueil", "Accueil", "aujourd'hui"], ["cal", "Calendrier", "agenda semaine jour mois"], ["marche", "Marché", "bourse cours actions taux devises"], ["briefs", "Briefs", "articles presse matin"], ["reseau", "Réseau", "networking contacts relances messages"], ["contacts", "Annuaire", "contacts personnes"], ["offres", "Offres", "emploi stage candidatures"], ["patrimoine", "Patrimoine", "comptes argent"], ["documents", "Documents", "fichiers pdf"], ["sites", "Mes sites", "liens adresses"], ...AVANT.slice(0, 3).filter(([k]) => vueLa(k)).map(([k, n]) => ["@" + k, n, k === "univers" ? "projets 3d" : k === "agent" ? "questions" : "examens notes"]), ["reglages", "Réglages", "options"],
  // un réglage : son nom, ce qu'on peut taper pour le trouver, et sa ligne dans l'écran
  ["", "Thème", "jour nuit sombre clair apparence", "[data-a=theme]"], ["", "Langue", "français anglais italien chinois english", "[data-c=rgL]"], ["", "Quatrième onglet", "barre du bas", "[data-c=rgB]"], ["", "Blocs de marché", "accueil", "[data-a=blocs]"], ["", "Se verrouille après", "verrouillage sécurité minutes", "[data-c=rgV]"], ["", "Verrouiller maintenant", "sécurité", "[data-a=verrouille]"], ["", "Remplacer le jeton", "github expiré connexion sécurité", "[data-a=jeton]"], ["", "Changer de dépôt ou de code", "github connexion sécurité mot de passe", "[data-k=f-depot]"], ["", "Connecter mon dépôt", "github connexion jeton", "[data-a=connecter]"], ["", "Mon profil", "prénom école emploi du temps skema", "[data-a=profil]"], ["", "Semaine en blocs ou en liste", "calendrier", "[data-c=rgS]"], ["", "Catégories affichées", "calendrier masquer", "[data-a=calPlus]"], ["", "Actualiser le marché", "robot cours", "[data-a=robotM]"], ["", "Lancer le robot des offres", "", "[data-a=robotO]"], ["", "Tout relire", "actualiser données", "[data-a=relireTout]"], ["", "Télécharger une copie", "sauvegarde exporter données", "[data-a=copieD]"], ["", "Vues d’avant", "ancienne version", "[data-a=ancienne]"]];
const ecransR = (q, bloc) => {
  const m = sans(q).split(/[\s’']+/).filter(x => x.length > 1), z = x => " " + sans(x).replace(/[’']/g, " "), rang = L => m.every(x => z(L[1]).includes(" " + x)) ? 0 : m.every(x => z(L[1] + " " + L[2]).includes(" " + x)) ? 1 : 2, la = L => L[0] || (exemple() ? !/jeton|depot|profil|relire|copieD|rgV|verrouille/.test(L[3]) : !/connecter/.test(L[3])) && !(pc && /rgB/.test(L[3]));
  const A = m.length ? LIEUX.map((L, i) => [rang(L), i, L]).filter(([r, , L]) => r < 2 && la(L)).sort((a, b) => a[0] - b[0] || a[1] - b[1]) : [], ic = k => k[0] === "@" ? icoV(k.slice(1)) : P(k === "contacts" ? "contact" : COTE.find(c => c[0] === (k || "reglages"))[2]);
  return bloc("Écrans et réglages", A.slice(0, 6).map(([, i, L]) => `<button type="button" class="l" data-a="ecranR" data-k="${i}">${ic(L[0])}<span><b>${L[1]}</b>${L[0] ? "" : "<small>Réglages</small>"}</span>${chev}</button>`));
};
const motsEntiers = (q, L) => { const m = sans(q).split(/\s+/).filter(Boolean), r = x => { const z = ` ${sans(x.n)} `; return m.every(w => z.includes(` ${w} `)) ? 0 : 1; }; return [...L].sort((a, b) => r(a) - r(b)); }; // « cac » : le CAC 40 avant le cacao
let RECH = null;
racine.addEventListener("click", e => {
  if (!e.target.closest?.("#trouves [data-a]")) return; const q = RECH = { q: $("#rech").value, k: Q, y: $("#trouves").scrollTop, tout: RV, n: PAGES.length };
  setTimeout(() => { // une page s'est ouverte : en la quittant, la recherche revient comme on l'avait laissée
    const p = PAGES[q.n]; if (!p || pc && p.classList.contains("racine")) return; const f = p.parti;
    p.parti = () => { f?.(); if (p.source && RECH === q) setTimeout(() => { if (F.classList.contains("la") || PAGES.length > q.n || clos()) return; ACT.chercher({ dataset: { k: q.k } }); $("#rech").value = q.q; RV = q.tout; REFAIRE(); $("#trouves").scrollTop = q.y; if (doigt) $("#rech").blur(); }, 0); };
  }, 0);
}, true);
ACT.ecranR = b => {
  const [k, , , s] = LIEUX[+b.dataset.k]; if (k) return ACT.page({ dataset: { k } }); ACT.page({ dataset: { k: "reglages" } });
  const r = $(s, PAGES.at(-1))?.closest(".rgl,.rgl-b"); if (!r) return; r.scrollIntoView({ block: "center" }); r.classList.add("vise-r"); setTimeout(() => r.classList.remove("vise-r"), 1800);
};
COTE.splice(-1, 0, ...AVANT.slice(0, 3).filter(([k]) => vueLa(k)).map(([k, n]) => ["@" + k, n, icoV(k)])); // sur ordinateur, dans le menu
ACT.ancienne = b => pageAncienne(b.dataset.k);

/* ===== 11-marche.js ===== */
/* ---------- marché : une classe d'actifs à la fois, et une recherche sur tout ---------- */
const MONG = [["resume", "Résumé"], ["actions", "Actions"], ["taux", "Taux"], ["devises", "Devises"], ["matieres", "Matières"], ["crypto", "Crypto"], ["etf", "ETF"]];
const SOUS = { actions: [["indices", "Indices"], ["secteurs", "Secteurs"], ["carte", "Carte"], ["titres", "Titres"]], taux: [["courbe", "Courbe"], ["pays", "Pays"], ["banques", "Directeurs"], ["credit", "Crédit"], ["inflation", "Inflation"]], matieres: [["energie", "Énergie"], ["metaux", "Métaux"], ["agricole", "Agriculture"]] };
const CLASSES = [["Mes titres", v => ["CAC 40", "Euro Stoxx", "Actions US"].includes(v.g), "Titres"], ["", v => v.g === "Indices", "Indices"], ["", v => ["Secteurs", "Styles"].includes(v.g), "Secteurs et styles"], ["", v => v.g === "Taux" && !/^(Obligations|Crédit$|Agrégats)/.test(v.sg), "Taux"], ["", v => v.g === "Devises", "Devises"], ["", v => v.g === "Matières", "Matières premières"], ["", v => v.g === "Crypto et VIX", "Crypto et volatilité"], ["", v => v.g === "ETF" || (v.g === "Taux" && /^(Obligations|Crédit$|Agrégats)/.test(v.sg)), "ETF"], ["", v => !["CAC 40", "Euro Stoxx", "Actions US", "Indices", "Secteurs", "Styles", "Taux", "Devises", "Matières", "Crypto et VIX", "ETF"].includes(v.g), "Autres"]];
let MQ = "", MTT = 0; // ce qu'on cherche ; la liste entière
const simple = v => v.n.replace(/\s*\([^)]*\)$/, "").replace(/ : .*$/, "").replace(/^Crédit investment grade/, "Investment grade");
const paysEch = v => v.n.match(/^(.+?), taux à (\d+) ans$/)?.slice(1);
const sousG = (g, s) => VAL.filter(v => v.g === g && (!s || v.sg === s));
/* les mêmes groupes, en lignes sur le téléphone et en tableau sur l'ordinateur */
const cellules = v => PERIODES.map(p => { const x = v.v[p]; if (x == null) return `<td class="nd">n.d.</td>`; const f = v.pb ? Math.min(3, Math.ceil(Math.abs(v.pb[p]) / 25)) : Math.min(3, Math.ceil(Math.abs(x) / 2.5)); return `<td class="${x < 0 ? "bas" : ""} f${f}">${varT(v, p)}</td>`; }).join("");
const tableV = (G, nom) => `<table><thead><tr><th>Valeur</th><th>Cours</th>${PERIODES.map(p => `<th>${p}</th>`).join("")}<th>Un an</th></tr></thead>${G.map(([t, L]) => `<tbody>${t ? `<tr class="gt"><th colspan="7">${esc(t)}</th></tr>` : ""}${L.map(v => `<tr data-a="val" data-k="${esc(v.k)}"><td><button type="button" data-a="val" data-k="${esc(v.k)}">${esc(nom(v))}${vieux(v) || v.de ? ` <i class="date">${[vieux(v), v.de ? `1 jour : ${depuis(v)}` : ""].filter(Boolean).join(", ")}</i>` : ""}</button></td><td>${prixf(v.p, v.d)}${v.u || ""}</td>${cellules(v)}<td>${etincelle(v, "1 an", 120, 30)}</td></tr>`).join("")}</tbody>`).join("")}</table>`;
const listeV = (G, nom = simple) => { G = G.filter(g => g[1].length); if (!G.length) return `<p class="muet">Pas de cours ici pour l’instant.</p>`; return pc ? tableV(G, nom) : G.map(([t, L]) => `${t ? `<h3 class="gt">${esc(t)}</h3>` : ""}${L.map(v => ligneVal(v, undefined, nom(v))).join("")}`).join(""); };
const perL = () => pc ? "" : choixPer(); // le tableau de l'ordinateur montre déjà les quatre périodes
const parSg = (g, noms = {}) => { const M = new Map(); VAL.filter(v => v.g === g).forEach(v => M.set(v.sg, [...(M.get(v.sg) || []), v])); return [...M].map(([k, L]) => [noms[k] || k, L]); };
const pastR = (nom, L, a, sel) => `<div class="pastilles rangee" role="group" aria-label="${nom}">${L.map(([k, n]) => `<button type="button" class="pa" data-a="${a}" data-k="${esc(k)}" aria-pressed="${sel === k}">${esc(n)}</button>`).join("")}</div>`;
/* une clôture manque chez certains : on le dit une fois sous le dessin */
const noteDep = (A, nom) => { const D = PERIODES[S.per] === "1 jour" ? A.filter(v => v.de) : []; return D.length ? `<p class="leg">${D.length === A.length ? "" : esc(D.map(nom).join(", ")) + " : "}${D.length === A.length ? maj1(depuis(D[0])) : depuis(D[0])}, la clôture suivante manque.</p>` : ""; };
/* secteurs : qui monte, qui baisse, d'un coup d'œil */
const barresS = (A, nom) => { const per = PERIODES[S.per], B = triV(A.filter(v => v.v[per] != null)); if (!B.length) return `<p class="muet">Pas de cours ici pour l’instant.</p>`; const mx = Math.max(...B.map(v => Math.abs(v.v[per]))) || 1; return `<div class="bs">${B.map(v => { const x = v.v[per]; return `<button type="button" data-a="val" data-k="${esc(v.k)}" aria-label="${esc(v.n)}, ${pct(x)}"><span>${esc(nom(v))}</span><i><u class="${x < 0 ? "bas" : ""}" style="width:${(Math.abs(x) / mx * 50).toFixed(1)}%"></u></i><b class="${cls(x)}">${pct(x)}</b></button>`; }).join("")}</div>${noteDep(A, nom)}`; };
/* les taux de chaque pays, à 2, 5, 10 et 30 ans */
const grilleTaux = () => {
  const per = PERIODES[S.per], M = new Map(), E = ["2", "5", "10", "30"]; VAL.forEach(v => { const q = v.g === "Taux" && paysEch(v); if (q) { if (!M.has(q[0])) M.set(q[0], {}); M.get(q[0])[q[1]] = v; } }); if (!M.size) return `<p class="muet">Pas de cours ici pour l’instant.</p>`;
  const f = v => { const n = Math.abs(v.pb?.[per] ?? 0), s = (v.pb?.[per] ?? 0) < 0 ? "b" : "h"; return n < 1 ? "n0" : s + (n < (S.per ? 8 : 3) ? 1 : n < (S.per ? 25 : 7) ? 2 : 3); };
  return `<div class="gtx" role="table" aria-label="Taux des États"><div role="row"><span></span>${E.map(e => `<span role="columnheader">${e} ans</span>`).join("")}</div>${[...M].map(([p, o]) => `<div role="row"><b role="rowheader">${esc(p)}</b>${E.map(e => o[e] ? `<button type="button" class="${f(o[e])}" data-a="val" data-k="${esc(o[e].k)}" aria-label="${esc(p)}, ${e} ans, ${prixf(o[e].p)} %, ${varT(o[e], per)}"><b>${prixf(o[e].p)}</b><small>${varT(o[e], per)}</small></button>` : `<span class="non"></span>`).join("")}</div>`).join("")}</div><p class="leg"><span><i class="h2"></i>Taux en hausse</span><span><i class="b2"></i>Taux en baisse</span></p>${noteDep([...M.values()].flatMap(o => Object.values(o)), v => v.n.replace(", taux à ", " "))}`;
};
const banques = () => { const A = sousG("Taux", "Taux directeurs"), mx = Math.max(...A.map(v => v.p)); return `<div class="bqs">${[...A].sort((a, b) => b.p - a.p).map(v => { const an = v.pb?.["1 an"], x = Math.round(an ?? 0); return `<button type="button" data-a="val" data-k="${esc(v.k)}"><span><b>${esc(simple(v))}</b>${an == null ? "" : `<small>${x ? `${pbT(x)} en un an` : "Inchangé en un an"}</small>`}</span><b class="large">${prixf(v.p)} %</b><i><u style="width:${Math.max(1, v.p / mx * 100).toFixed(1)}%"></u></i></button>`; }).join("")}</div>`; };
const secN = v => simple(v).replace(/ (Europe|US)$/, "").replace(/ relatives$/, "");
const triV = A => { const n = v => v.v[PERIODES[S.per]] ?? -Infinity; return [...A].sort((a, b) => n(b) - n(a) || 0); }; // sans variation : à la fin
const VUEM = {
  resume: () => {
    const Fv = S.fav.map(k => VK.get(k)).filter(Boolean), mes = `${Fv.length ? choixPer() + grande(Fv[0]) : '<p class="muet">Ouvre une valeur et touche l’étoile pour la garder ici.</p>'}<div class="mv">${Fv.slice(1).map(v => ligneVal(v)).join("")}</div>`;
    return `<div class="m-deux"><section><h2 class="h2">Ce qui bouge${JB && JB !== DERNIER ? ` <i class="date">${JOURS[J(JB).getDay()]} ${num(JB)}</i>` : ""}</h2>${barresB()}</section><section><h2 class="h2">Mes valeurs</h2>${mes}</section></div>`;
  },
  actions: () => ({
    indices: () => perL() + listeV(parSg("Indices", { "Amériques (hors US)": "Amériques" })),
    secteurs: () => pastR("Zone", [["Europe", "Europe"], ["États-Unis", "États-Unis"], ["Styles", "Styles US"]], "zoneS", S.zs) + choixPer() + barresS(S.zs === "Styles" ? sousG("Styles") : sousG("Secteurs", S.zs), secN),
    carte: () => carte(),
    titres: () => { const A = triV(VAL.filter(v => v.g === S.ti || v.g2 === S.ti)), n = MTT || pc ? 99 : 12; return pastR("Indice", [["CAC 40", "CAC 40"], ["Euro Stoxx", "Euro Stoxx 50"], ["Actions US", "Grandes valeurs US"]], "indT", S.ti) + choixPer() + listeV([["", A.slice(0, n)]]) + (A.length > n ? `<button type="button" class="gros vide" data-a="toutVal" style="margin-top:12px">Afficher les ${A.length}</button>` : ""); }
  })[S.ms.actions](),
  taux: () => ({
    courbe: () => { const c = paysC(), A = c ? VAL.filter(v => v.g === "Taux" && paysEch(v)?.[0] === c.n) : []; return `<div class="m-deux"><section>${courbeTaux()}</section><section class="mv">${A.length ? choixPer() : ""}${A.map(v => ligneVal(v, undefined, `${paysEch(v)[1]} ans`)).join("")}</section></div>`; },
    pays: () => choixPer() + grilleTaux(),
    banques: () => `<div class="m-deux"><section>${banques()}</section></div><h2 class="h2" style="padding-top:22px">Court terme et zone euro</h2>${perL()}${listeV([["", [...VAL.filter(v => v.n === "Taux US 3 mois"), ...sousG("Taux", "Taux zone euro")]]])}`,
    credit: () => perL() + listeV([["Écart avec les emprunts d’État", sousG("Taux", "Spreads de crédit")]]),
    inflation: () => perL() + listeV([["", sousG("Taux", "Inflation et taux réels")]])
  })[S.ms.taux](),
  devises: () => perL() + listeV(parSg("Devises")),
  matieres: () => perL() + listeV({ energie: [["Énergie", sousG("Matières", "Énergie")], ["Transition", sousG("Matières", "Transition énergétique")]], metaux: [["Précieux", sousG("Matières", "Métaux précieux")], ["Industriels", sousG("Matières", "Métaux industriels")]], agricole: [["", sousG("Matières", "Agriculture")]] }[S.ms.matieres]),
  crypto: () => perL() + listeV(parSg("Crypto et VIX").reverse()),
  etf: () => perL() + listeV([["Actions", sousG("ETF", "Actions")], ["Emprunts d’État", sousG("Taux", "Obligations d'État")], ["Crédit", sousG("Taux", "Crédit")], ["Obligations, tout confondu", sousG("Taux", "Agrégats")], ["Or et immobilier", sousG("ETF", "Actifs réels")]], v => v.n)
};
const mots = s => sans(s).replace(/[^\p{L}\p{N}€]+/gu, " ").trim(); // « L’Oréal », « EUR/USD », « saint-gobain » : la ponctuation ne compte pas
/* les noms qu’on tape sans qu’ils soient écrits : « OAT », « yen », « gold » */
const ALIAS = [[/^(LQD|HYG)$/, "us"], [/^CW8/, "monde"], [/^[A-Z]{2}\d+Y|^US-2A|^\^(IRX|FVX|TNX|TYX)|^(SHY|IEF|TLT|TIP|IEGA)/, "obligations dette"], [/^(GC=F|GLD)$/, "gold"], [/^SI=F/, "silver"], [/^PL=F/, "platinum"], [/^HG=F/, "copper"], [/^TIO=F/, "iron ironore"], [/^(BZ|CL)=F/, "oil crude baril"], [/^(NG|TTF)=F/, "natural gas"], [/^RB=F/, "gasoline"], [/^ZC=F/, "corn"], [/^ZW=F/, "wheat"], [/^ZS=F/, "soybean"], [/^KC=F/, "coffee"], [/^SB=F/, "sugar"], [/^CC=F/, "cocoa"], [/^CT=F/, "cotton"],
  [/JPY/, "yen japon"], [/N225/, "japon"], [/CNY/, "yuan chine"], [/^000001/, "chine"], [/^\^HSI/, "hong kong chine"], [/KS11/, "coree"], [/AXJO|AUD/, "australie"], [/NSEI/, "inde"], [/INR/, "roupie inde"], [/BVSP/, "bresil"], [/BRL/, "real bresil"], [/MXN/, "peso mexique"], [/CAD/, "canada"], [/GBP/, "livre sterling royaume uni"], [/CHF/, "franc suisse"], [/USD.*=X/, "dollar dollarus usdollar"],
  [/GDAXI/, "allemagne"], [/^\^FTSE/, "royaume uni uk"], [/FTSEMIB/, "italie"], [/^\^FCHI/, "france"], [/SSMI/, "suisse"], [/IBEX/, "espagne"], [/AEX/, "pays bas"], [/OMX/, "suede"],
  [/^FR\d/, "oat"], [/^DE\d/, "bund"], [/^IT\d/, "btp"], [/^ES\d/, "bono"], [/^GB\d/, "uk gilt"], [/^(US[-\d]|\^(IRX|FVX|TNX|TYX))/, "us usa americains americaines treasury treasuries"], [/HY-OAS|HYG/, "high yield"], [/^BCE/, "ecb europeenne"], [/^FED/, "reserve federale"], [/^EEM$/, "marches emergents"], [/^EMB$|^EM-/, "emergents"], [/^BOE/, "bank of england boe"], [/^BOJ/, "bank of japan boj"], [/^GOOG/, "google"], [/^JNJ/, "j j"], [/^PG$/, "p g"]];
const ADJ = [["australie", "australiens australiennes"], ["france", "francais francaises"], ["cac 40", "actions francais francaises"], ["allemagne", "allemands allemandes"], ["italie", "italiens italiennes"], ["espagne", "espagnols espagnoles"], ["royaume uni", "britanniques anglais anglaises"], ["japon", "japonais japonaises"], ["chine", "chinois chinoises"], ["canada", "canadiens canadiennes"], ["suisse", "suisses"], ["europe", "europeens europeennes"], ["crypto", "cryptomonnaies"], ["taux directeurs", "banques centrales"]];
const ZV = { get: v => (ZV.M ??= new Map(VAL.map(mots1))).get(v) }; // l’index des noms, fait à la première recherche
const mots1 = v => { const n = mots(v.n); let z = ` ${n} ${n.replace(/ /g, "")} ${mots(v.k)} ${v.g === "Crypto et VIX" ? "" : `${mots(v.g)} ${mots(CLASSES.find(c => c[1](v))?.[2] || "")}`} ${mots(v.sg)} ${ALIAS.filter(a => a[0].test(v.k)).map(a => a[1]).join(" ")} `.replace(/ hors us(?= )/g, " horsus"); if (/^(Indices|Secteurs|Styles)$/.test(v.g)) z += "actions "; if (v.sg === "États-Unis" || / us /.test(z)) z += "us usa americains americaines "; return [v, z + ADJ.filter(a => z.includes(` ${a[0]} `)).map(a => a[1]).join(" ") + " "]; };
const MINIS = /^(de|du|des|la|le|les|l|d|a|en|et|au|aux|prix|cours)$/; // « taux de la Fed », « cours de l’or »
const chercheV = q => { const e = mots(q).replace(/\bhors (?:us|etats unis)\b/, "horsus"), tri = M => { const L = M.filter(x => !MINIS.test(x)); return L.length ? L : M; }, m0 = e.split(" ").filter(Boolean), m = tri(m0); if (!m.length) return []; const col = " " + e.replace(/ /g, ""), et = q.includes("&") && m0.length > 1, B = et ? tri(q.trim().replace(/\s*&\s*/g, "&").split(/\s+/).map(mots).filter(Boolean)) : m, /* « J&J » : les deux lettres côte à côte */ us = /etats unis/.test(e) ? tri(e.replace(/etats unis/, "us").split(" ").filter(Boolean)) : null, p0 = (m.length > 1 && /^(actions?|indices?|taux|etf|valeurs?)$/.test(m[0]) ? m[1] : m[0]).replace(/^us$/, "usa").replace(/^(bund|reel)s$/, "$1"), o = v => { const z = ZV.get(v), n = mots(v.n), tout = M => M.every(x => z.includes(" " + x + (/^(inde|us|or)$/.test(x) ? " " : "")) || (x.length > 3 && x.endsWith("s") && z.includes(` ${x.slice(0, -1)} `))); return tout(B) || (m0.length > 1 && (!et || e.length > 4) && z.includes(col)) || (us && tout(us)) ? (n.startsWith(e) ? 0 : n.startsWith(p0) || (p0 === "bund" && /^DE\d/.test(v.k)) || (p0 === "monde" && v.k === "CW8.PA") ? 1 : (" " + n).includes(" " + p0) ? 2 : 3) : -1; }; return VAL.map(v => [o(v), v]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0] || (a[0] < 2 ? (b[1].g === "Matières") - (a[1].g === "Matières") : 0)).map(x => x[1]); };
const trouveM = () => { const A = chercheV(MQ), G = CLASSES.map(([, f, t]) => [t, A.filter(f)]).filter(g => g[1].length).sort((a, b) => A.indexOf(a[1][0]) - A.indexOf(b[1][0])); return A.length ? `<p class="muet">${pl(A.length, "valeur")}</p>${perL()}${listeV(G.map(([t, L]) => [t, MTT ? L : L.slice(0, 20)]), v => v.n)}${!MTT && G.some(g => g[1].length > 20) ? `<button type="button" class="gros vide" data-a="toutVal" style="margin-top:12px">Afficher les ${A.length}</button>` : ""}` : `<p class="muet">Aucune valeur pour « ${esc(MQ)} ».</p>`; };
const peindreM = () => { const z = $("#m-c"); if (!z) return; const gl = $$(".rangee", z).map(x => x.scrollLeft), s = SOUS[S.mo]; z.innerHTML = !VAL.length ? sansCours() : MQ.trim() ? trouveM() : (s ? `<div class="choix sous" role="group" aria-label="Rubrique">${s.map(([k, n]) => `<button type="button" data-a="mSous" data-k="${k}" aria-pressed="${S.ms[S.mo] === k}">${n}</button>`).join("")}</div>` : "") + VUEM[S.mo](); $$(".rangee", z).forEach((x, i) => { x.scrollLeft = gl[i] || 0; }); peindreCarte(); marquer(); };
/* quand les cours manquent, sont anciens ou inventés, l'écran le dit */
const sansCours = () => `<p class="muet">${ACTU.en ? "Lecture des cours…" : "Les cours ne sont pas encore sur cet appareil. Ils arrivent dès que tu as du réseau."}</p>${ACTU.en ? "" : `<button type="button" class="gros vide" data-a="relireCours">${P("actu")}Réessayer</button>`}`;
const an4 = d => d.slice(0, 4) !== AUJ.slice(0, 4) ? " " + d.slice(0, 4) : "";
const quandCours = () => !VAL.length ? "" : D.market?.exemple ? "Cours inventés, pour l’exemple" : !JMAJ ? "" : retardM() ? `<span class="urgent">Cours du ${long(DERNIER)}${an4(DERNIER)}, ${ilya(DERNIER)}</span>` : FERME ? `Marché fermé, cours de ${JOURS[J(DERNIER).getDay()]} ${num(DERNIER)}` : `${maj1(long(JMAJ))}, ${MAJ.marche.slice(11)}`;
RENDU.marche = () => {
  const z = $("#v-marche"); if (z.hidden) return; // dessiné quand on y vient
  if (!$("#m-c")) z.innerHTML = `<header class="grand-t" id="m-h"></header><div class="m-r"><label class="cher">${P("loupe")}<input data-f="marche" type="text" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Nom ou code" aria-label="Chercher une valeur" autocomplete="off"></label></div><div class="ong" id="m-t" role="group" aria-label="Classe d’actifs"></div><div id="m-c"></div>`;
  $("#m-h").innerHTML = `<div class="tete2"><h1 class="titre large">Marché</h1>${btActu("marche")}</div><p>${quandCours()}</p><div data-rob="marche">${bandeRob("marche")}</div>`;
  const t = $("#m-t"), x = t.scrollLeft; t.innerHTML = MONG.map(([k, n]) => `<button type="button" data-a="mOng" data-k="${k}" aria-pressed="${!MQ.trim() && S.mo === k}">${n}</button>`).join(""); t.scrollLeft = x; peindreM();
};
const hautM = () => { const z = $("#v-marche"), t = $("#m-t"), c = $("#m-c"), y = c.offsetTop - t.offsetHeight - (pc ? 0 : parseFloat(getComputedStyle(t).top) || 0); if (z.scrollTop > y) z.scrollTop = y; };
const viderM = () => { MQ = ""; const i = $("[data-f=marche]"); if (i) i.value = ""; };
Object.assign(ACT, {
  mOng: b => { viderM(); S.mo = b.dataset.k; MTT = 0; garder(); RENDU.marche(); hautM(); const o = $("#m-t [aria-pressed=true]"), t = $("#m-t"); t.scrollTo({ left: o.offsetLeft - (t.clientWidth - o.offsetWidth) / 2, behavior: "smooth" }); },
  mSous: b => { S.ms[S.mo] = b.dataset.k; MTT = 0; garder(); peindreM(); hautM(); },
  zoneS: b => { S.zs = b.dataset.k; garder(); peindreM(); }, indT: b => { S.ti = b.dataset.k; MTT = 0; garder(); peindreM(); }, toutVal: () => { MTT = 1; peindreM(); },
  relireCours: () => { actualiserTout(); peindreM(); },
  fav: () => { const av = photo(), k = W.v.k, i = S.fav.indexOf(k); i < 0 ? S.fav.push(k) : S.fav.splice(i, 1); garder(); dessineVal(); if (ong === "marche" || ong === "accueil") tenir(fSource, RENDU[ong]); dire(i < 0 ? "Ajouté à mes valeurs" : "Retiré de mes valeurs", av); }
});

/* ===== 12-briefs.js ===== */
/* ---------- briefs : une bibliothèque où l'on cherche article par article ---------- */
const plat = s => s.replace(/[^\x00-\x7f]/g, c => "’‘".includes(c) ? "'" : c.normalize("NFD")[0]).toLowerCase(); // même longueur que l'original : on sait où surligner
const THEMES = [["Marchés", /market|bond|marche|obligat/], ["Macro", /macro|central bank|banques? centrale/], ["Géopolitique", /geopol|defen[cs]e|middle east|moyen.orient/], ["Entreprises", /compan|aviation|streaming|media|entreprise|societes/], ["Tech", /tech|artific|semi.?con/], ["Gestion d’actifs", /asset management|endowment|pension|wealth|gestion d.actifs/], ["Crédit et immobilier", /credit|property|real estate|immobilier/], ["Matières premières", /commodit|energy|matieres premieres|energie/], ["Politique", /\bpoliti|\bpolicy/]];
/* Un article : titre, page et rubrique viennent de l'index ; son texte, du texte complet du brief quand il est chargé, sinon
   on n'a que ses premiers mots. Un brief pas encore préparé (n = -2) se cherche d'un bloc ; n = -1 : l'en-tête du brief. */
const ART = []; let NART = 0; const MOTS_B = BRIEFS_APP.mots; const VUS = Object.create(null), SOCA = Object.create(null);
const texteB = b => (BRIEFS_APP.textes[b.f] || TXT.donnees?.textes?.[b.f])?.texte || "";
const manqueT = () => BRIEFS.filter(b => b.f && BRIEFS_APP.index(b.f)?.nt > 0 && !texteB(b)).map(b => b.f).join("\n"); // préparés par un autre appareil après la lecture d'ici : leur texte reste à lire
const faireArt = (b, n, p, r, t, corps) => { let x, z; return { b, n, p, r, t, th: THEMES.map((q, i) => q[1].test(plat(r)) ? i : -1).filter(i => i >= 0), get x() { return x ??= corps(); }, get o() { return [t, r, this.x].join("\n"); }, get z() { return z ??= plat(this.o); } }; };
const deplierB = s => s.split("\n").filter(l => !(/^[\p{Lu}·&,|’' -]+$/u.test(l) && (l.match(/(?<!\p{L})\p{L}(?!\p{L})/gu) || []).length > 4)).join("\n").replace(/https?:\/\/\S+/g, "").replace(/(\p{L}+)([-\u2010\u00ad])[ \t]*\n[ \t]*(\p{L}+)/gu, (_, a, c, b) => c !== "-" || MOTS_B.has((a + b).toLowerCase()) ? a + b : `${a}-${b}`).replace(/\s+/g, " ").trim(); // des lignes coupées redeviennent des phrases ; les étiquettes en lettres espacées s'en vont
const lettresB = s => plat(s).replace(/[^a-z0-9]+/g, "");
const placerB = (A, T, L) => { // où commence chaque article [page, rubrique, titre, début] dans le texte complet T ; L : le nombre de lettres de chaque page, si on le connaît
  const P = plat(T), I = []; let N = "", d = 0; for (let i = 0; i < P.length; i++) if (/[a-z0-9]/.test(P[i])) { N += P[i]; I.push(i); }
  const D = L && Math.abs(L.reduce((a, b) => a + b, 0) - N.length) <= N.length * .02 ? L.map((_, p) => L.slice(0, p).reduce((a, b) => a + b, 0)) : [];
  return A.map(([p, , t, x]) => { d = Math.max(d, (D[p] || 0) - 80); // d'abord le titre suivi de près par son texte (au sommaire, il est seul) ; sinon le texte ; sinon le titre
    const t0 = lettresB(t), kt = t0.slice(0, 48), kx = lettresB(x).slice(0, 48); let i = -1;
    if (kt && kx.length > 14) for (let q = N.indexOf(kt, d); q >= 0 && i < 0;) { const j = N.indexOf(kx, q + kt.length); if (j < 0) break; q = N.lastIndexOf(kt, j); if (j - q - t0.length < 240) i = q; else q = N.indexOf(kt, q + 1); }
    if (i < 0 && kx.length > 14) i = N.indexOf(kx, d); if (i < 0 && kt) i = N.indexOf(kt, d); if (i < 0) return -1; d = i + 1; return I[i];
  });
};
const sansTitreB = (s, t) => { let n = lettresB(t).length, i = 0; const P = plat(s); for (; n > 0 && i < P.length; i++) if (/[a-z0-9]/.test(P[i])) n--; return n || lettresB(s.slice(0, i)) !== lettresB(t) ? s : s.slice(i); };
const poserArt = () => {
  ART.length = NART = 0; for (const o of [VUS, SOCA]) for (const k in o) delete o[k];
  for (const b of BRIEFS) {
    const A = tab(b.f && BRIEFS_APP.index(b.f)?.art), T = texteB(b);
    if (!A.length) { ART.push(faireArt(b, -2, 0, "", b.t, () => deplierB(T || b.x) || b.r)); continue; }
    let O; const places = () => O ??= T ? (BRIEFS_APP.index(b.f).nt === T.length ? A.map(a => a[4]) : placerB(A, T)) : null, fin = i => Math.min(T.length, ...places().filter(o => o > i));
    ART.push(faireArt(b, -1, 0, "", b.t, () => { const L = b.r ? [b.r] : []; if (!L.length && places()) L.push(deplierB(A.reduce((s, a) => s.replace(a[2], " "), T.slice(0, fin(-1))))); return L.join("\n"); }));
    A.forEach(([p, r, t, x], n) => ART.push(faireArt(b, n, p, r || "", t, () => { const i = places()?.[n] ?? -1; return i < 0 ? x : deplierB(sansTitreB(T.slice(i, fin(i)), t)) || x; }))); NART += A.length;
  }
};
/* il cherche en français, les articles sont en anglais */
const EN = { drone: "drone", missile: "missile", robot: "robot", sanction: "sanction", budget: "budget", dollar: "dollar", tanker: "tanker", courtterme: "short term|near term", longterme: "long term", coreenord: "north korea", coreesud: "south korea", afriquesud: "south africa", hautrendement: "high yield|junk", presidentiel: "presidential", presidentielle: "presidential", nord: "north", sud: "south", euro: "euro|eurozone|euro area", bce: "ecb|european central bank", petrole: "oil", or: "gold", argent: "silver", ia: "ai|artificial intelligence", pib: "gdp", taux: "rate|yield", tauxinteret: "interest rate|rate cut|rate rise|borrowing cost|yield", banquecentrale: "central bank", chine: "china|chinese", chinois: "chinese", allemagne: "german", allemand: "german", france: "france|french", francais: "french", etatsunis: "united states|us|america", royaumeuni: "uk|britain|british|united kingdom", royaume: "uk|britain|british", britannique: "british|uk", angleterre: "uk|britain|british|england", etats: "us|american", amerique: "us|america", americain: "american|us", japon: "japan", inde: "india", coree: "korea", bresil: "brazil", italie: "ital", espagne: "spain|spanish", suisse: "swiss|switzerland", grece: "greece|greek", pologne: "poland|polish", turquie: "turk", mexique: "mexic", russie: "russia", ukraine: "ukrain", europe: "europe|eurozone", zoneeuro: "eurozone|euro area", immobilier: "property|real estate|housing", logement: "housing", obligation: "bond", action: "stock|share|equit", bourse: "stock|share|equit|exchange", banque: "bank", guerre: "war", defense: "defence|defense|military", geopolitique: "geopolit", puce: "chip", semiconducteurs: "semiconductor|chip", election: "election", croissance: "growth", chomage: "unemployment|jobless", dette: "debt", emploi: "job|employment", salaire: "wage|salar|payroll", impot: "tax", consommateur: "consumer", droits: "tariff", douane: "tariff", gestion: "asset manage", gestionactifs: "asset manage|fund manage", fonds: "fund", gaz: "gas", cuivre: "copper", acier: "steel", energie: "energy", electricite: "electricit|electric power|power plant|power demand|power price|power grid|power suppl|power station|power generat|without power", nucleaire: "nuclear", climat: "climate", matieres: "commodit", devise: "currenc", monnaie: "currenc", centrale: "central", retraite: "pension", assurance: "insurance|insurer|insured", entreprise: "compan", luxe: "luxury", automobile: "carmaker|car|vehicle", voiture: "car|carmaker|vehicle", avion: "aircraft|plane|airline|aviation", sante: "health|pharma|drug", logiciel: "software", israel: "israel", trump: "trump", accord: "deal|agreement|accord", fusion: "merger|takeover|acqui|buyout|m&a", rachat: "takeover|acqui|buyout", marche: "market", moyenorient: "middle east", privateequity: "private equity|buyout", politique: "politic", emergent: "emerging", prive: "private", otan: "nato", poutine: "putin", ue: "eu|european union", londres: "london", risque: "risk", rendement: "yield|return", volatilite: "volatil", dividende: "dividend", liquidite: "liquid", levier: "leverag", prix: "price", bulle: "bubble", assureur: "insurer", japonais: "japan", europeen: "europe|eu", usa: "united states|us|america", russe: "russia", argentine: "argentin", hausse: "rise|rising|rose|rally|rallied|surge|surged|surging|jump|climb|gain|increas|higher", baisse: "fall|fell|drop|declin|slump|slid|tumbl|lower|cut|decreas", haussetaux: "rate hike|rate rise|rate increase|higher rates|raise rates|raising rates|raised rates", baissetaux: "rate cut|lower rates|cut rates|cutting rates|rate reduction", creditprive: "private credit|private debt|direct lending", commerce: "trade|commerc|retail", commercial: "trade|commercial", guerrecommerciale: "trade war|tariff", echange: "trade", exportation: "export", importation: "imports|importer|importing", usine: "factory|factories|manufactur", travail: "work|labour|labor", gouvernement: "government", ministre: "minister", depute: "lawmaker", senat: "senate", congres: "congress", parlement: "parliament", loi: "law|bill|legislation", reglementation: "regulat", regulateur: "regulator|watchdog", tribunal: "court", proces: "trial|lawsuit", enquete: "investigat|probe", fraude: "fraud", cessezlefeu: "ceasefire|truce", paix: "peace", armee: "army|military|troops", cafe: "coffee", ble: "wheat", cacao: "cocoa", sucre: "sugar", soja: "soy", platine: "platinum", charbon: "coal", solaire: "solar", eolien: "wind", batterie: "batter", baril: "barrel", raffinerie: "refin", opep: "opec", ormuz: "hormuz", petrolier: "oil|tanker", indice: "index|indices", ipo: "ipo|initial public offering|flotation", rachatactions: "buyback|share repurchase", benefice: "profit|earning", chiffreaffaires: "revenue|sales|turnover", vente: "sale", perte: "loss", marge: "margin", cout: "cost", faillite: "bankrupt|insolven|collapse", licenciement: "layoff|job cut|redundanc", greve: "walkout|industrial action|strikers|on strike", syndicat: "union", patron: "chief executive|ceo|boss", pdg: "chief executive|ceo", dirigeant: "executive|leader|boss", actionnaire: "shareholder", investisseur: "investor", investissement: "invest", placement: "invest|placement", epargne: "saving", epargnant: "saver", pret: "loan|lend", emprunt: "borrow|loan|bond", hypotheque: "mortgage", loyer: "rent", bureau: "office", tauxchange: "exchange rate|currenc", courbe: "curve", obligataire: "bond|fixed income", souverain: "sovereign|government bond", tresor: "treasur", ecart: "spread|gap", echeance: "maturit", notation: "rating", livre: "sterling|pound", rouble: "rouble|ruble", cryptomonnaie: "crypto|bitcoin", portefeuille: "portfolio", gerant: "manager", fondspension: "pension", fondssouverain: "sovereign wealth|sovereign fund|wealth fund", capitalrisque: "venture capital", alternatif: "alternative", passif: "passive|index fund", monetaire: "monetary", politiquemonetaire: "monetary policy|interest rate|central bank", budgetaire: "fiscal|budget", depense: "spending|expenditure", austerite: "austerity", assouplissement: "easing|rate cut", resserrement: "tighten|rate rise", gouverneur: "governor", banquier: "banker", economie: "econom", economique: "econom", economiste: "economist", mondial: "global|world", monde: "world|global", crise: "crisis|crises", krach: "crash", recul: "fall|fell|declin|drop", numerique: "digital", cybersecurite: "cyber", donnees: "data", centredonnees: "data centre|data center|datacentre", ordinateur: "computer", quantique: "quantum", voyage: "travel", tourisme: "touris", aerien: "airline|aviation|aircraft", compagnieaerienne: "airline|carrier", compagnie: "compan", boursier: "stock|share|equit", fed: "fed|federal reserve", navire: "ship|vessel|tanker", medicament: "drug|medicine|pharma", vaccin: "vaccin", hopital: "hospital", universite: "universit", etudiant: "student", demographie: "demograph|population|birth", vieillissement: "ageing|aging", femme: "women|woman", jeune: "young|youth", secheresse: "drought", inondation: "flood", secteur: "sector|industr", industrie: "industr", agriculture: "agricultur|farm", alimentation: "food", ville: "city|cities", pays: "countr", anglais: "british|uk|english", suede: "swed", suedois: "swed", norvege: "norw", norvegien: "norw", danemark: "denmark|danish", danois: "denmark|danish", paysbas: "netherland|dutch", neerlandais: "dutch|netherland", belgique: "belgi", belge: "belgi", autriche: "austria", irlande: "ireland|irish", irlandais: "ireland|irish", hongrie: "hungar", hongrois: "hungar", singapour: "singapore", australie: "australia", canadien: "canad", iranien: "iran", irak: "iraq", syrie: "syria", liban: "leban", arabie: "saudi", saoudite: "saudi", saoudien: "saudi", emirats: "emirat|uae|abu dhabi|dubai", egypte: "egypt", afrique: "africa", africain: "africa", maroc: "morocc", asie: "asia", asiatique: "asia", ameriquelatine: "latin america", colombie: "colombia", chili: "chile", perou: "peru", groenland: "greenland", coreen: "korea", indien: "india", bresilien: "brazil", italien: "ital", espagnol: "spain|spanish", mexicain: "mexic", turc: "turk", turque: "turk", polonais: "poland|polish", ukrainien: "ukrain", israelien: "israel", grec: "greece|greek", palestinien: "palestin", palestine: "palestin", pekin: "beijing", moscou: "moscow", bruxelles: "brussels", bofa: "bofa|bank of america", jpmorgan: "jpmorgan|jp morgan|j.p. morgan", etfs: "etf", elus: "lawmaker", midterm: "midterm", republicain: "republican", democrate: "democrat", vote: "vote|voting|ballot", referendum: "referendum", empruntetat: "government bond|government debt|sovereign bond|sovereign debt|treasuries|treasury yield|treasury bond|gilt", etat: "government", resultat: "results|earning", valorisation: "valuation|valued", concurrence: "competit|rival", concurrent: "competit|rival", concurrentiel: "competit", ralentissement: "slowdown|slowing|slowed", defaut: "default", menage: "household", frais: "fee", bilan: "balance sheet", consommation: "consumer|consumption", technologie: "technolog", taxe: "tax", productivite: "productiv", financier: "financial", maisonblanche: "white house", chaineappro: "supply chain", approvisionnement: "supply|supplies", crisefinanciere: "financial crisis", tauxreel: "real rate|real yield|real interest rate", dowjones: "dow jones|djia", terrerare: "rare earth", objectif: "target|goal", prevision: "forecast|outlook", perspective: "outlook|prospect", analyste: "analyst", client: "client|customer", fournisseur: "supplier", offre: "supply|offer|bid", demande: "demand", trimestre: "quarter", trimestriel: "quarter", annuel: "annual", mensuel: "monthly", capitaux: "capital", reseau: "network", aeroport: "airport", eau: "water", incendie: "fire|wildfire", seisme: "earthquake", attaque: "attack", frappe: "strike|airstrike", arme: "weapon|arms", soldat: "soldier|troops", frontiere: "border", migrant: "migra|immigra", negociation: "negotiat|talks", sommet: "summit", premierministre: "prime minister", chancelier: "chancellor", roi: "roi|return on investment", manifestation: "protest", extremedroite: "far right|hard right", scrutin: "vote|ballot|poll", sondage: "poll|survey", campagne: "campaign", candidat: "candidate", majorite: "majority", excedent: "surplus", balancecommerciale: "trade balance|trade surplus|trade deficit|trade gap", subvention: "subsid", reforme: "reform", pression: "pressure", incertitude: "uncertain", confiance: "confidence", peur: "fear", panique: "panic", opportunite: "opportunit", strategie: "strateg", partmarche: "market share", acquisition: "acqui", participation: "stake|shareholding", cession: "disposal|divest|sale", filiale: "subsidiar", siege: "headquarter", fondateur: "founder", conseil: "board|advis", gouvernance: "governance", remuneration: "pay|compensation|bonus", valeurrefuge: "haven", couverture: "hedg", speculation: "speculat", ventedecouvert: "short sell|short position", courtier: "broker", plateforme: "platform", paiement: "payment", depot: "deposit", leveefonds: "fundrais|funding round", licorne: "unicorn", voitureelectrique: "electric vehicle|electric car|ev", electrique: "electric", etain: "tin", aluminium: "alumin", minier: "mining|miner", hydrogene: "hydrogen", gazoduc: "pipeline", oleoduc: "pipeline", essence: "petrol|gasoline", engrais: "fertili", riz: "rice", viande: "meat", vin: "wine", cosmetique: "cosmetic|beauty", jeuvideo: "gaming|video game", publicite: "advert", reseausocial: "social media", satellite: "satellite", espace: "space", fusee: "rocket", avocat: "lawyer", juge: "judge", coursupreme: "supreme court", amende: "fined|penalt", blanchiment: "money launder", corruption: "corrupt|brib", espion: "spy|espionage", piratage: "hack|cyber", securite: "security|safety", maladie: "disease|illness", obesite: "obesity|weight loss", medecin: "doctor", ecole: "school", naissance: "birth", enfant: "child", riche: "wealth|rich", richesse: "wealth", milliardaire: "billionaire", pauvrete: "povert", inegalite: "inequal", heritage: "inherit", accordcommercial: "trade deal|trade agreement", marchetravail: "labour market|labor market|job market|jobs market", pouvoirachat: "purchasing power|cost of living|real wage", coutvie: "cost of living", opa: "takeover|bid", pic: "peak", effondrement: "collapse|crash", reprise: "recover|rebound", rebond: "rebound|recover", surchauffe: "overheat", stagnation: "stagnat", recession: "recession", desinflation: "disinflation", effet: "effect|impact", nomination: "appoint", demission: "resign|step down|stepping down", successeur: "successor", accordpaix: "peace deal|peace agreement", otage: "hostage", prisonnier: "prisoner", nucleaires: "nuclear", detroit: "strait", canal: "canal", conteneur: "container", fret: "freight|shipping", transport: "transport|shipping", chantier: "construction", construction: "construction|building", bateau: "ship|vessel", loterie: "lottery", pari: "betting|bet|wager", paris: "paris" };
/* ce qui se dit en plusieurs mots se cherche d'un bloc */
const EXPR = [[/(?<![a-z])s ?&? ?p ?500(?!\d)/g, "s&p 500"], [/courts?[- ]termes?/g, "courtterme"], [/longs?[- ]termes?/g, "longterme"], [/(?<![a-z]|au |en )cours(?= (?:du|des?|d)(?![a-z]))/g, "prix"], [/corees? du nord/g, "coreenord"], [/corees? du sud/g, "coreesud"], [/afriques? du sud/g, "afriquesud"], [/hauts? rendements?/g, "hautrendement"], [/euro ?stoxx/g, "stoxx"], [/(?:obligations?|emprunts?|bons?|dettes?) (?:d ?'? ?etats?(?![- ]*unis)|(?:du|de) tresor)(?![a-z])/g, "empruntetat"], [/maisons?[- ]blanche/g, "maisonblanche"], [/chaines? (?:d ?'? ?|logistiques? d ?'? ?)approvisionnements?/g, "chaineappro"], [/crises? financieres?/g, "crisefinanciere"], [/taux reels?/g, "tauxreel"], [/dow jones/g, "dowjones"], [/(\d+)[- ]ans?(?![a-z])/g, "$1ans"], [/terres? rares?/g, "terrerare"], [/premiere?s?[- ]ministres?/g, "premierministre"], [/extremes?[- ]droites?/g, "extremedroite"], [/(?:balances?|excedents?|deficits?) commercia(?:les?|ux|l)/g, "balancecommerciale"], [/parts? de marche/g, "partmarche"], [/(?:valeurs?|actifs?) refuges?/g, "valeurrefuge"], [/ventes? a decouvert/g, "ventedecouvert"], [/levees? de fonds/g, "leveefonds"], [/(?:voitures?|vehicules?) electriques?/g, "voitureelectrique"], [/jeux? videos?/g, "jeuvideo"], [/reseau(?:x)? socia(?:l|ux)/g, "reseausocial"], [/cour supreme/g, "coursupreme"], [/accords? commercia(?:l|ux)/g, "accordcommercial"], [/accords? de paix/g, "accordpaix"], [/marches? (?:du travail|de l ?'? ?emploi)/g, "marchetravail"], [/pouvoir d ?'? ?achat/g, "pouvoirachat"], [/couts? de la vie/g, "coutvie"], [/blanchiments? d ?'? ?argent/g, "blanchiment"], [/unions? europeennes?/g, "ue"], [/reserve federale/g, "fed"], [/(?:hausses?|remontees?|relevements?) des? taux(?: directeurs?| d ?'? ?interets?)?/g, "haussetaux"], [/(?:baisses?|reductions?) des? taux(?: directeurs?| d ?'? ?interets?)?/g, "baissetaux"], [/credits? prives?|dettes? privees?/g, "creditprive"], [/mi[- ]?mandats?/g, "midterm"], [/j\.? ?p\.? ?morgan/g, "jpmorgan"], [/open ai/g, "openai"], [/black rock/g, "blackrock"], [/bank of america/g, "bofa"], [/guerres? commerciales?/g, "guerrecommerciale"], [/cessez[- ]le[- ]feu/g, "cessezlefeu"], [/introductions? en bourse/g, "ipo"], [/rachats? d ?'? ?actions?/g, "rachatactions"], [/chiffres? d ?'? ?affaires?/g, "chiffreaffaires"], [/taux de change/g, "tauxchange"], [/fonds de pension/g, "fondspension"], [/fonds souverains?/g, "fondssouverain"], [/capital[- ]risque/g, "capitalrisque"], [/politiques? monetaires?/g, "politiquemonetaire"], [/centres? (?:de )?donnees|data ?centers?|data ?centres?/g, "centredonnees"], [/compagnies? aeriennes?/g, "compagnieaerienne"], [/pays[- ]bas/g, "paysbas"], [/ameriques? latine/g, "ameriquelatine"], [/etats?[- ]*unis/g, "etatsunis"], [/royaume[- ]*uni/g, "royaumeuni"], [/banques? centrales? europeennes?/g, "bce"], [/banques? centrales?/g, "banquecentrale"], [/taux d ?'? ?interets?|taux directeurs?/g, "tauxinteret"], [/intelligences? artificielles?/g, "ia"], [/matieres? premieres?/g, "matieres"], [/gestion(naire)?s? d ?'? ?actifs?/g, "gestionactifs"], [/semi[- ]*conducteurs?/g, "semiconducteurs"], [/droits? de douane/g, "douane"], [/zone euro/g, "zoneeuro"], [/moyen[- ]orient/g, "moyenorient"], [/capital[- ]investissement/g, "privateequity"], [/fusions?[- ]*(?:et )?acquisitions?/g, "fusion"]];
Object.setPrototypeOf(EN, null);
const CODES = new Set(["courtterme", "longterme", "coreenord", "coreesud", "afriquesud", "hautrendement", "empruntetat", "maisonblanche", "chaineappro", "crisefinanciere", "tauxreel", "dowjones", "terrerare", "premierministre", "extremedroite", "balancecommerciale", "partmarche", "valeurrefuge", "ventedecouvert", "leveefonds", "voitureelectrique", "jeuvideo", "reseausocial", "coursupreme", "accordcommercial", "marchetravail", "pouvoirachat", "coutvie", "accordpaix", "royaumeuni", "banquecentrale", "tauxinteret", "gestionactifs", "zoneeuro", "moyenorient", "privateequity", "haussetaux", "baissetaux", "creditprive", "guerrecommerciale", "cessezlefeu", "rachatactions", "chiffreaffaires", "tauxchange", "fondspension", "fondssouverain", "capitalrisque", "politiquemonetaire", "centredonnees", "compagnieaerienne", "paysbas", "ameriquelatine"]), ENTIER = new Set(["euro", "gold", "inde", "meta", "citi", "visa", "accord", "deal", "wage", "rose", "surge", "fell", "bill", "rent", "wind", "stock", "fund", "power", "plane", "cost", "boss", "coal", "fire", "king", "poll", "board", "rich", "space", "stake", "arms", "peak", "bet", "client", "bid"]); // « gold » n'est pas « Goldman », « inde » n'est pas « index »
const echapper = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), AV = "(?<![\\p{L}\\p{N}])", AP = "(?![\\p{L}\\p{N}])";
const LETTRES = { 2: "two", 3: "three", 5: "five", 7: "seven", 10: "ten", 20: "twenty", 30: "thirty" };
const traduit = m => EN[m] ?? (/^\d+ans$/.test(m) ? [m.slice(0, -3), LETTRES[m.slice(0, -3)]].filter(Boolean).map(n => `${n}-year`).join("|") : undefined) ?? EN[m.replace(/(?<!s)s$|(?<=[ae]u)x$/, "")] ?? EN[m.replace(/aux$/, "al")] ?? (m.length > 5 ? EN[m.replace(/es?$/, "")] ?? EN[m.replace(/nes?$/, "")] : undefined); // pluriels et féminins : « chinoises », « européenne »
const dansArt = x => { if (!(x in VUS)) { const q = RegExp(AV + `(?:${x})`, "u"); VUS[x] = ART.some(a => q.test(a.z)); } return VUS[x]; };
const enMot = f => echapper(f).replace(/[ -]/g, "[\\s-]") + (ENTIER.has(f) || f.length < 4 ? "s?" + AP : "[\\p{L}\\p{N}]*");
const cherche1 = q => { // chaque mot cherché, sa traduction, et la façon de le surligner
  const p = plat(q), DIT = {}, dit = m => { const t = DIT[m] || m, i = p.indexOf(t); return i < 0 ? t : q.slice(i, i + t.length); }; // les mots tels qu’ils ont été tapés
  let M = EXPR.reduce((z, [a, b]) => z.replace(a, (t, x) => { const k = b.replace("$1", x); DIT[k] = t; return ` ${k} `; }), p).split(/[^\p{L}\p{N}&]+/u).filter(Boolean); if (M.length > 1) M = M.filter(m => m.length > 1 && !/^(de|du|des|la|le|les|et|en|un|une|the|of|and|d|l|sur|dans|au|aux|pour|par|avec|qui|que|est|ses|son|chez|vers|contre|entre)$/.test(m)); if (!M.length) return null;
  let R = M.map((m, i) => {
    let tr = traduit(m), c = tr ? "" : enMot(m);
    if (!tr && !dansArt(c) && (i === M.length - 1 || m.length > 4)) { // rien tel quel : le début d'un mot, un pluriel, ou un mot français pas encore fini
      const large = echapper(/s$/.test(m) && m.length > 4 ? m.slice(0, -1) : m) + "[\\p{L}\\p{N}]*", k = m.length > 2 && !dansArt(large) && Object.keys(EN).filter(k => k.startsWith(m) && !CODES.has(k)).sort((a, b) => a.length - b.length)[0];
      if (k) tr = EN[k]; else if (!ENTIER.has(m)) c = large;
    }
    if (tr) { c = tr.split("|").map(enMot).join("|"); if (!dansArt(c) && dansArt(enMot(m))) { c = enMot(m); tr = ""; } } return { // un brief écrit en français se trouve tel quel
      m, un: RegExp(AV + `(?:${c})`, "u"), src: c, tr: tr && !m.startsWith(tr.split("|")[0]) ? tr : "" };
  });
  const per = R.length > 1 ? R.filter(r => !dansArt(r.src)) : []; if (per.length < R.length) R = R.filter(r => !per.includes(r)); // un mot absent partout ne doit pas vider la recherche
  return { ok: a => R.every(r => r.un.test(a.z)), tous: RegExp(AV + `(?:${R.map(r => r.src).join("|")})`, "gu"), R, per: per.length < M.length ? per.map(r => dit(r.m)) : [], exact: R.length > 1 && R.every(r => !r.tr) ? RegExp(AV + R.map(r => `(?:${traduit(r.m) ? r.src : echapper(r.m) + "s?"})`).join("(?:[\\s-]+(?:of|the|and|in|on|de|du|la|le|et))*[\\s-]+") + AP, "u") : null };
};
/* une expression pas encore finie : « cessez », « zone e », « politique monét » */
const DEBUTS = [["cessez le feu", 5], ["introduction en bourse", 5], ["zone euro", 6], ["politique monetaire", 11], ["maison blanche", 8], ["chaine d approvisionnement", 7], ["chaines d approvisionnement", 8], ["crise financiere", 7], ["union europeenne", 7], ["reserve federale", 7], ["moyen orient", 5], ["hausse des taux", 8], ["baisse des taux", 8], ["credit prive", 8], ["droits de douane", 7], ["intelligence artificielle", 7], ["matieres premieres", 7], ["chiffre d affaires", 6], ["banque centrale", 8], ["taux d interet", 7], ["fonds souverain", 7], ["premier ministre", 7], ["reseaux sociaux", 7], ["emprunts d etat", 8], ["obligations d etat", 11], ["pouvoir d achat", 6], ["semi conducteurs", 4], ["royaume uni", 5], ["etats unis", 4]];
const chercheur = q => { const c = cherche1(q); if (c && ART.some(c.ok)) return c; const d = plat(q).trim().replace(/[\s'’-]+/g, " "), D = DEBUTS.find(([t, n]) => d.length >= n && d.length < t.length && t.startsWith(d)); return (D && cherche1(D[0])) || c; };
const surligner = (s, c) => { c.tous.lastIndex = 0; const z = plat(s); let h = "", i = 0; for (const m of z.matchAll(c.tous)) { h += esc(s.slice(i, m.index)) + `<mark>${esc(s.slice(m.index, m.index + m[0].length))}</mark>`; i = m.index + m[0].length; } return h + esc(s.slice(i)); };
const extrait = (a, c) => { // le passage où le mot apparaît
  const L = a.x.split("\n"), ex = c.exact && L.find(l => l.length > 24 && c.exact.test(plat(l))), t = ex || L.find(l => { c.tous.lastIndex = 0; return l.length > 24 && c.tous.test(plat(l)); }) || L.find(l => l.length > 60) || L[0] || ""; c.tous.lastIndex = 0; const m = (ex ? c.exact : c.tous).exec(plat(t)); c.tous.lastIndex = 0;
  let d = Math.max(0, (m?.index ?? 0) - 46); if (d) d = t.indexOf(" ", d) + 1; let f = Math.min(t.length, d + 150); if (f < t.length) f = t.lastIndexOf(" ", f); return (d ? "… " : "") + surligner(t.slice(d, f), c) + (f < t.length ? " …" : "");
};
const trouveArt = (q, t = "") => { if (q.trim().length > 1) lireTextes(); const c = q.trim() ? chercheur(q) : null; if (q.trim() && !c) return { A: [], c, n: 0 }; const A = ART.filter(a => (t === "" ? a.n >= 0 || c : a.th.includes(+t)) && (!c || c.ok(a))), E = c?.exact ? A.filter(a => c.exact.test(a.z)) : []; return { c, n: E.length, A: E.length ? [...E, ...A.filter(a => !E.includes(a))] : A }; }; // l’expression entière d’abord
const rubF = a => { const t = a.th[0]; return t != null ? THEMES[t][0] : a.n === -1 ? "En tête du brief" : a.n < 0 ? "" : maj1(a.r || " ").trim(); };
const ligneArt = (a, c, q = "") => `<button type="button" class="l art" data-a="lireArt" data-k="${esc(a.b.id)}" data-n="${a.n}" data-q="${esc(q)}">${blocDate(a.b.d)}<span><i>${esc([maj1(MOIS[J(a.b.d).getMonth()]), rubF(a)].filter(Boolean).join(", "))}</i><b lang="en">${c ? surligner(a.t, c) : esc(a.t)}</b>${c ? `<small lang="en">${extrait(a, c)}</small>` : ""}</span></button>`;
/* ce que tes briefs disent d'une société */
const baseSoc = e => { const s = String(e || "").split(/[(/,]/)[0].replace(/\b(asset management|investment managers?|investment management|investments?|global investors|wealth management|private bank(ing)?|gestion|group|groupe|holdings?|partners|capital markets|am|im|cib|sa|plc|inc|se|wm)\b/gi, "").replace(/\s+/g, " ").trim(); return s.length > 3 && !(R0.profil.e && sans(s).startsWith(sans(R0.profil.e).split(" ")[0])) && !/^(prime|capital|finance|banque|global|international|confidentiel|france|paris|asset|autre|independant|freelance)$/i.test(sans(s)) ? s : ""; };
const articlesSur = e => { const s = baseSoc(e); if (!s) return []; return SOCA[s] ??= (r => ART.filter(a => { if (a.n < 0) return false; const o = a.o; return [...a.z.matchAll(r)].some(m => /[\p{Lu}\p{N}]/u.test(o[m.index])); }))(RegExp(AV + echapper(plat(s)) + AP, "gu")); }; // un nom propre a sa majuscule : la société Visa n’est pas un visa
const briefsSur = (e, n) => { const A = articlesSur(e); return A.length ? `<p class="etiq">${A.length > 1 ? `${A.length} articles` : "Un article"} dans tes briefs</p>${A.slice(0, n).map(a => ligneArt(a, null, baseSoc(e))).join("")}` : ""; };
const dansBriefs = (e, n = 3) => { if (!baseSoc(e) || !BRIEFS.length) return ""; lireTextes(); return `<div class="dsb" data-e="${esc(e)}" data-n="${n}">${briefsSur(e, n)}</div>`; }; // se complète dès que le texte des briefs est là
/* le texte complet des briefs : chargé une fois par session, quand on en a besoin. Ce qui est à l'écran se complète alors tout seul. */
const lireTextes = () => {
  const manque = TXT.donnees && GH.pret ? manqueT() : "", la = TXT.donnees; if (la && (!manque || manque === lireTextes.manque || navigator.onLine === false)) return Promise.resolve(true); if (!GH.pret || Date.now() < lireTextes.pause) return Promise.resolve(!!la);
  return lireTextes.en ??= (!la ? chargerTextes() : GH.lire("data/briefs-texte.json").then(r => { lireTextes.manque = manque; if (r && TXT.donnees === la) { TXT.donnees = JSON.parse(r.texte); TXT.promesse = Promise.resolve(TXT.donnees); TXT.cache.clear(); } }).catch(() => { lireTextes.pause = Date.now() + 15e3; })).then(() => { // une seule relecture par brief qui manque
    lireTextes.en = null; if (FIN.signal.aborted) return false; const ok = !!TXT.donnees, p = PAGES.at(-1), i = $("#rech"); if (!ok) lireTextes.pause = Date.now() + 15e3;
    if (ok) { textesLus(); $$(".dsb").forEach(d => { d.innerHTML = briefsSur(d.dataset.e, +d.dataset.n); }); if (i?.value.trim() && $("#trouves")) $("#trouves").innerHTML = resultats(i.value); }
    if (p?.f && $("#br-l", p) && p.f.q.trim()) ok ? p.redessine() : $("#br-tx", p)?.replaceChildren(etatTexte()); return ok;
  });
}; lireTextes.pause = 0;
const textesLus = () => { if (TXT.donnees && BRIEFS_APP.motsDe !== TXT.donnees) { BRIEFS_APP.motsDe = TXT.donnees; Object.values(TXT.donnees.textes || {}).forEach(t => apprendreB(t?.texte || "")); } poserArt(); };
/* les mots entiers que tes briefs emploient : ils servent à recoller ceux que la fin de ligne a coupés */
const apprendreB = s => { for (const [m] of s.replace(/\p{L}+[-\u2010\u00ad]\s*\n\s*\p{L}+/gu, " ").matchAll(/\p{L}+(?:-\p{L}+)*/gu)) if (m.length > 2 && /\p{Ll}/u.test(m)) { const q = m.toLowerCase(); MOTS_B.add(q); if (q.includes("-")) q.split("-").forEach(x => x.length > 2 && MOTS_B.add(x)); } };

/* la couverture : la première page en image ; tant qu'elle n'est pas prête, la date en grand */
const couverture = id => { const b = BRIEFS.find(b => b.id === id), c = b?.f && BRIEFS_APP.index(b.f)?.couv; if (/^data:image\/jpeg;base64,[\w+/=]+$/.test(c || "")) return `<img class="cv reel" src="${c}" alt="">`; const d = b?.d || AUJ; return `<svg class="cv reel dessin" viewBox="0 0 595 842" aria-hidden="true"><rect width="595" height="842"/><text x="56" y="150">${JOURS[J(d).getDay()]}</text><text class="n" x="44" y="470">${J(d).getDate()}</text><text x="56" y="570">${MOIS[J(d).getMonth()]}</text><path d="M56 690h483M56 740h320"/></svg>`; };
const avanceB = b => { const g = S.jns[b.id]; return g ? Math.max(+g.y || 0, g.p ? (g.p + 1) / (b.np || g.n || g.p + 1) : 0) : 0; };
const nArt = b => { const x = b.f && BRIEFS_APP.index(b.f), n = tab(x?.art).length; return n ? pl(n, "article") : x?.np ? pl(x.np, "page") : ""; }; // rien tant qu'on ne sait pas
const couv1 = b => { const y = avanceB(b); return `<button type="button" class="cou" data-a="brief" data-k="${esc(b.id)}" aria-label="${esc(`Brief du ${long(b.d)}, ${b.t}`)}"><span class="couv">${couverture(b.id)}${y ? `<u><i style="width:${Math.min(100, Math.round(y * 100))}%"></i></u>` : ""}</span><b>${JOURS[J(b.d).getDay()].slice(0, 3)}. ${num(b.d)}</b><small>${nArt(b)}</small></button>`; };
const NETTES = new Map(); // la couverture du dernier brief, nette : tirée de son PDF, qui est alors déjà là quand on l'ouvre
const uneNette = async p => {
  const b = BRIEFS[0]; if (!b?.f || !GH.pret || interditB()) return; const k = b.f + (BRIEFS_APP.index(b.f)?.s || "");
  if (!NETTES.has(k)) try {
    const lib = await pdfLib(), doc = await ouvreDoc(lib, await BRIEFS_APP.pdf(b.f, true));
    try { const pg = await doc.getPage(1), v = pg.getViewport({ scale: 1 }), L = Math.round((pc ? 260 : 150) * Math.min(3, devicePixelRatio || 1)), vv = pg.getViewport({ scale: L / v.width }), c = document.createElement("canvas"); c.width = L; c.height = Math.round(vv.height); await pg.render({ canvasContext: c.getContext("2d"), viewport: vv }).promise; NETTES.clear(); NETTES.set(k, c.toDataURL("image/jpeg", .85)); c.width = c.height = 0; } finally { doc.destroy(); }
  } catch { return; } // sans réseau, la petite image reste
  const i = $(".une-g .couv img", p); if (i && BRIEFS[0] === b) i.src = NETTES.get(k);
};
const uneG = () => { const b = BRIEFS[0], g = S.jns[b.id]; return `<section class="une-g"><button type="button" class="couv" data-a="brief" data-k="${esc(b.id)}" aria-label="Ouvrir le brief du ${jm(b.d)}">${couverture(b.id)}</button><div><p class="muet">${maj1(long(b.d))}</p><h2 class="large" lang="en">${esc(b.t)}</h2><button type="button" class="gros" data-a="brief" data-k="${esc(b.id)}">${g?.p ? `Reprendre page ${g.p + 1}` : `Lire${b.m ? `, ${b.m} min` : ""}`}</button></div></section>`; };
const bAjout = (t, k = "") => `<label class="gros vide autre${k}">${P("plus")}${t}<input type="file" accept="application/pdf,.pdf" multiple data-c="briefAj" aria-label="${t}"></label>`;
const rayons = () => {
  const M = new Map(); BRIEFS.slice(1).forEach(x => { const k = x.d.slice(0, 7); M.set(k, [...(M.get(k) || []), x]); });
  const bas = `${BRIEFS.length ? "" : bAjout("Ajouter un brief")}<label class="gros vide autre suit">Ouvrir un autre PDF<input type="file" accept="application/pdf,.pdf" data-c="pdf" aria-label="Ouvrir un autre PDF"></label>`;
  if (!BRIEFS.length) return `<div class="rien" style="padding-inline:0"><b class="large">Pas encore de brief</b><p>Ajoute le PDF du jour : tu pourras le lire en grand et chercher dedans.</p></div>${bas}`;
  return `${uneG()}<p class="muet" id="br-prep">${resteB()}</p>${[...M].map(([k, L]) => `<section class="ray"><h2 class="h2">${maj1(MOIS[+k.slice(5) - 1])}${k.slice(0, 4) !== AUJ.slice(0, 4) ? " " + k.slice(0, 4) : ""}</h2><div class="rayon">${L.map(couv1).join("")}</div></section>`).join("")}${bas}`;
};
const etatTexte = () => !GH.pret || TXT.donnees ? resteB() : Date.now() < lireTextes.pause ? "Le texte des briefs n’a pas pu être lu : la recherche ne regarde que les titres." : "Lecture du texte des briefs…";
const listeBriefs = () => {
  const p = pousser(nomRetour(), `<div class="defile l-briefs" id="p-briefs"><div class="tete2"><h1 class="titre large">Briefs</h1><label class="actu">${P("plus")}Ajouter<input type="file" accept="application/pdf,.pdf" multiple data-c="briefAj" aria-label="Ajouter le brief du jour"></label></div><label class="cher">${P("loupe")}<input data-f="briefs" type="text" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Lagarde, Nvidia, pétrole…" aria-label="Chercher dans les articles" autocomplete="off"></label><div class="pastilles rangee" role="group" aria-label="Thème" id="br-t"></div><div id="br-l"></div></div>`, "", "Briefs"); p.classList.add("racine"); p.f = { q: "", t: "", n: 30 };
  p.redessine = () => {
    const f = p.f, z = $("#br-t", p), x = z.scrollLeft, { A, c, n: ex } = trouveArt(f.q, f.t), B = c ? ART.filter(a => c.ok(a) && a.n >= 0) : ART.filter(a => a.n >= 0);
    z.innerHTML = THEMES.map(([n], i) => [n, i, B.filter(a => a.th.includes(i)).length]).filter(q => q[2] || String(q[1]) === f.t).map(([n, i, k]) => `<button type="button" class="pa" data-a="brT" data-k="${i}" aria-pressed="${f.t === String(i)}">${n} ${k}</button>`).join(""); z.scrollLeft = x;
    const nb = new Set(A.map(a => a.b)).size, na = A.filter(a => a.n > -2).length, nt = c ? A.length - na : 0, tr = c?.R.map(r => r.tr).filter(Boolean).map(t => t.split("|")[0]) || [];
    $("#br-l", p).innerHTML = !f.q.trim() && f.t === "" ? rayons() : `<p class="muet" id="br-tx">${etatTexte()}</p>` + (A.length ? `<p class="muet">${na ? `${pl(na, "article")} dans ${pl(nb - nt, "brief")}` : ""}${nt ? `${na ? ", et " : ""}${pl(nt, "brief")} pas découpé${nt > 1 ? "s" : ""} en articles` : ""}${tr.length ? `, avec « ${esc(tr.join(" "))} » en anglais` : ""}${ex && ex < A.length ? `, ${ex} avec l’expression exacte, en premier` : ""}.${c?.per.length ? ` Rien sur « ${c.per.map(esc).join(" », « ")} ».` : ""}</p>${A.slice(0, f.n).map(a => ligneArt(a, c, f.q)).join("")}${A.length > f.n ? `<button type="button" class="gros vide" data-a="brPlus" style="margin-top:12px">Afficher la suite</button>` : ""}` : f.t !== "" && trouveArt(f.q).A.length ? `<p class="muet">Aucun article dans ${THEMES[+f.t][0]}, ${trouveArt(f.q).A.length} dans les autres thèmes.</p><button type="button" class="gros vide" data-a="brT" data-k="${f.t}" style="margin-top:12px">Voir partout</button>` : `<p class="muet">${c?.R.length > 1 && c.R.every(r => dansArt(r.src)) ? `Aucun article ne réunit tous ces mots : « ${esc(f.q)} ».` : c?.R.some(r => r.tr) ? `Aucun article pour « ${esc(f.q)} », ni « ${esc(c.R.map(r => r.tr.split("|")[0] || r.m).join(" "))} » en anglais.` : `Aucun article pour « ${esc(f.q)} ». Les articles sont en anglais : essaie le mot anglais.`}</p>`);
  };
  p.redessine(); if (pc) $("[data-f]", p).focus({ preventScroll: true }); setTimeout(() => uneNette(p), 500);
};
/* arriver sur l'article, le mot déjà surligné */
let VISE = null;
const viser = (tx, v) => {
  const c = v.q ? chercheur(v.q) : null; if (c) { const w = document.createTreeWalker(tx, NodeFilter.SHOW_TEXT), T = []; while (w.nextNode()) T.push(w.currentNode); T.forEach(n => { c.tous.lastIndex = 0; if (!c.tous.test(plat(n.data))) return; const s = document.createElement("span"); s.className = "tr"; s.innerHTML = surligner(n.data, c); n.replaceWith(s); }); c.tous.lastIndex = 0; }
  const cle = s => lettresB(s || "").slice(0, 40), T1 = $$("h2[data-t]", tx), h = v.n >= 0 && (T1[v.n] && (!v.t || cle(T1[v.n].textContent) === cle(v.t)) ? T1[v.n] : T1.find(x => cle(x.textContent) === cle(v.t)) || T1[v.n]), r = h?.previousElementSibling; tx.scrollTop = h ? (r?.matches(".rub") ? r : h).offsetTop - 14 : 0;
  if (!c) return; const H = $$("h2[data-t]", tx), nx = h ? H[H.indexOf(h) + 1] : v.n === -1 ? H[0] : null, m = $$("mark", tx).find(m => (!h || h.contains(m) || h.compareDocumentPosition(m) & 4) && (!nx || nx.compareDocumentPosition(m) & 2)); // le mot est plus bas dans l'article : on descend jusqu'à lui
  if (m) { const q = m.getBoundingClientRect(), z = tx.getBoundingClientRect(), e = z.height / tx.offsetHeight || 1; if (q.bottom > z.bottom - 70 * e) tx.scrollTop += (q.top - z.top) / e - tx.clientHeight / 3; }
};
Object.assign(ACT, {
  lireArt: b => { fermer(); const { k, n, q } = b.dataset; lireBrief(k, { n: +n, q, t: +n < 0 ? "" : ART.find(a => a.b.id === k && a.n === +n)?.t }); },
  brT: b => { const f = PAGES.at(-1).f; f.t = f.t === b.dataset.k ? "" : b.dataset.k; f.n = 30; PAGES.at(-1).redessine(); }, brPlus: () => { const p = PAGES.at(-1); p.f.n += 60; p.redessine(); }
});
// les mots des rubriques, écrites en lettres espacées : de quoi les séparer dès le premier brief
apprendreB("this brief today articles markets central banks banking politics policy geopolitics economy economics companies company media technology asset assets management wealth private equity credit commodities energy property real estate defence defense health retail consumer aviation streaming world middle east europe asia china");
textesLus();

/* ===== 13-reseau.js ===== */
/* ---------- réseau : la journée, et l'annuaire ---------- */
const nbf = n => prixf(n, 0);
const ICO_R = Object.fromEntries(Object.entries({ tel: '<path d="M7.500 4H5.500A1.500 1.500 0 0 0 4 5.600 15.500 15.500 0 0 0 18.400 20a1.500 1.500 0 0 0 1.600-1.500v-2.300l-4-1.700-1.800 1.900a12 12 0 0 1-6.100-6.100L10 8.500z"/>', mail: '<rect x="3.500" y="5.500" width="17" height="13" rx="2.200"/><path d="m4 7.500 8 6 8-6"/>', visio: '<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="m15.500 10.500 5.500-3v9l-5.500-3z"/>' }).map(([k, d]) => [k, `<svg class="p" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`]));
const ETAPES = ["Envoyé", "Relance faite", "En attente", "Répondu", "Call fait", "Remercié"], AUTRES_ST = R0.statuts.filter(s => s && !["À contacter", "Clos", ...ETAPES].includes(s)), STATUTS = ["À contacter", ...AUTRES_ST, ...ETAPES, "Clos"]; // AUTRES_ST : ceux que ton carnet a en plus
const stC = c => S.stc[c.id] ?? c.s, avance = s => !!s && !["À contacter", "Clos", "LinkedIn"].includes(s);
const nomC = n => n.replace(/,.*$/, "").trim(), famC = c => { const M = nomC(c.n).split(/\s+/); let i = M.length - 1; while (i > 1 && /^(de|du|des|da|di|le|la|van|von|den|der|el|al|ben|dos|del|d’|st|saint)$/i.test(M[i - 1])) i--; const f = M.slice(i).join(" "); return [M.slice(0, i).join(" "), f.length > 3 && f === f.toUpperCase() ? f.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()) : f]; };
/* Les contacts tels qu'ils sont maintenant : ceux du carnet et de LinkedIn, avec ce que tu viens de changer, d'ajouter ou de
   supprimer (S.res…). Refait par le pont quand l'un de ces états change, et donc aussi par « Annuler ». */
const DEPART_C = [...CONTACTS], DEPART_R = [...RELATIONS], NEUFS_C = new Map(), RANG_A = new Map(ACTIONS.map((a, i) => [a, i])), TOUSC = [], NOMSK = {}, CHEZ = new Map(); let VERSION_C = 0;
[...CONTACTS, ...RELATIONS].forEach(c => { c.o = { ...c }; }); ACTIONS.forEach(a => { a.ei0 = a.ei; });
const CHAMP_C = { nom: "n", entreprise: "e", poste: "p", ville: "v", notes: "no", derniere_interaction: "di", linkedin: "k" };
const maisonC = c => NOM_SOC[c.sk] ? NOM_SOC[c.sk] : c.sk ? Object.entries(NOMSK[c.sk]).sort((a, b) => b[1] - a[1])[0][0] : c.e;
const appliquerC = () => {
  VERSION_C++; const pris = new Set(); for (const [id, f] of Object.entries(S.resNouv)) { if (f.de) pris.add(f.de); if (NEUFS_C.has(id)) continue; const c = personne([id, f.nom, f.entreprise || "", f.poste || "", f.ville || "", f.statut, f.derniere_interaction || "", f.prochaine_relance || "", "", f.notes || "", f.linkedin || "", "", "", maison(f.entreprise), f.de ? CK.get(f.de)?.x : { ca: f.canal, or: "app" }]); c.de = f.de; c.o = { ...c }; NEUFS_C.set(id, c); }
  const la = c => !S.resSup[c.id], poser = (T, L) => { T.length = 0; for (const c of L) T.push(c); }; poser(CONTACTS, [...DEPART_C, ...[...NEUFS_C.values()].filter(c => S.resNouv[c.id])].filter(la)); poser(RELATIONS, DEPART_R.filter(c => !pris.has(c.id)));
  const plusC = (A = [], B = []) => [...A, ...B.filter(b => !A.some(a => sans(a) === sans(b)))]; for (const k in NOMSK) delete NOMSK[k]; CHEZ.clear(); CK.clear(); AQUI.clear();
  for (const c of [...CONTACTS, ...RELATIONS]) {
    const q = S.resChamps[c.id] || {}, a = S.resAnn[c.id] || {}, X = c.o.x; for (const [k, z] of Object.entries(CHAMP_C)) c[z] = q[k] ?? c.o[z]; c.sk = q.entreprise != null ? maison(c.e) : c.o.sk; c.der = undefined; c.an = a.notes || "";
    c.x = { ...X, ca: q.canal ?? X.ca, pa: plusC(a.parcours, X.pa), ec: plusC(a.ecole, X.ec), ce: plusC(a.certifications, X.ce), tel: a.telephone || X.tel || "", mail: a.email || X.mail || "" };
    [c.pr, c.fa] = famC(c); c.cl = sans(c.fa || c.n); c.le = /^[a-z]/.test(c.cl) ? c.cl[0].toUpperCase() : "#"; CK.set(c.id, c); if (c.sk) { (NOMSK[c.sk] ||= {})[c.e] = (NOMSK[c.sk][c.e] || 0) + 1; CHEZ.set(c.sk, [...(CHEZ.get(c.sk) || []), c]); }
  }
  poser(TOUSC, [...CONTACTS, ...RELATIONS].sort((a, b) => a.cl < b.cl ? -1 : a.cl > b.cl ? 1 : a.n < b.n ? -1 : 1));
  TOUSC.forEach(c => { c.z = motsR([c.n, c.e, c.p, c.v, maisonC(c), c.sk, ...c.x.pa, ...c.x.ec, ...c.x.ce, c.no, c.an].join(" ")); }); // le nom de la maison retrouve aussi ses filiales
  ACTIONS.forEach(a => { a.ei = S.resDate[a.k] || a.ei0; }); ACTIONS.sort((a, b) => { const x = a.ei <= AUJ ? "" : a.ei, y = b.ei <= AUJ ? "" : b.ei; return x < y ? -1 : x > y ? 1 : RANG_A.get(a) - RANG_A.get(b); }); // ce qui est reporté passe après
};
appliquerC(); PONT_RES.change = appliquerC;
const ton1 = c => { const s = stC(c); return s === "LinkedIn" ? "eL" : s === "À contacter" ? "e0" : s === "Clos" ? "e3" : ["Répondu", "Call fait", "Remercié"].includes(s) ? "e2" : "e1"; };
const init = c => [c.pr, c.fa].map(x => (x.match(/\p{L}/u) || [""])[0]).join("").toUpperCase();
const tuile = c => `<span class="ini ${ton1(c)}" aria-hidden="true">${esc(init(c))}</span>`;
const nomH = c => c.pr ? `<i>${esc(c.pr)}</i> ${esc(c.fa)}` : esc(c.fa || c.n);
const sousC = c => [c.p, c.e].filter(Boolean).join(", ") || "Poste non renseigné";
const ligneC = c => { const s = stC(c); return `<button type="button" class="l lc" data-a="contact" data-k="${esc(c.id)}">${tuile(c)}<span><b>${nomH(c)}</b><small>${esc(sousC(c))}</small></span>${s && !["LinkedIn", "À contacter"].includes(s) ? `<i class="tag">${esc(s)}</i>` : ""}</button>`; };
/* le dernier échange : la date du suivi, une tâche faite ou LinkedIn, la plus récente */
const derE = c => c.der ??= [c.di, c.x.pm, ...(c.x.li || []).filter(e => ECH_LI.has(e[1])).map(e => e[0]), ...(c.x.ch || []).filter(faitE).map(e => e[0])].filter(d => /^\d{4}-\d\d-\d\d$/.test(d || "") && d <= AUJ).sort().at(-1) || "";
const rlC = c => S.rl[c.id] ?? (suiviFait(c) ? "" : c.rl); // la relance que tu viens de fixer passe avant celle du suivi, et ce qui est fait ne revient pas
const ligneR = c => ligneC(c).replace("</small>", rlC(c) < AUJ ? `<br><span class="urgent">Prévu le ${jm(rlC(c))}</span></small>` : "</small>");
const relancesPar = () => { const M = new Map(); TOUSC.forEach(c => { const d = rlC(c); if (d && (S.rl?.[c.id] || stC(c) !== "Clos")) M.set(d, [...(M.get(d) || []), c]); }); return [...M].sort((a, b) => a[0] < b[0] ? -1 : 1); };
const TYPE_LI = { message: "Message reçu", invitation_recue: "Invitation reçue", invitation_acceptee: "Invitation acceptée", changement_poste: "Nouveau poste", post: "Publication", profil_maj: "Profil mis à jour" };
const titreA = () => { const R = ACTIONS.filter(a => !faite(a)), n = R.filter(a => a.ei <= AUJ).length, p = R.length - n; return !ACTIONS.length ? "Rien à faire aujourd’hui" : !R.length ? "Tout est fait" : n ? `${pl(n, "action")} aujourd’hui${p ? `, ${p} plus tard` : ""}` : `${pl(p, "action")} plus tard`; };
const ligneN = (x, i) => `<button type="button" class="l" data-a="nouv" data-i="${i}">${blocDate(x.d.slice(0, 10))}<span><b>${esc(x.n)}</b><small>${TYPE_LI[x.y] || "LinkedIn"}</small></span></button>`;
/* sous la liste : si elle est d'un autre jour, et ce que Claude reprendra à son prochain passage */
const piedA = () => {
  const n = PONT.synchro().k === "demo" ? 0 : PONT_RES.aReprendre(), P1 = [!R0.jourR ? "Pas encore de liste. Claude l’écrit ici le matin, en semaine." : R0.jourR < AUJ ? `C’est la liste du ${long(R0.jourR)}. Celle d’aujourd’hui n’est pas encore arrivée.` : "", n ? `${pl(n, "changement")} à reprendre par Claude à son prochain passage.` : ""].filter(Boolean);
  return P1.map(t => `<p class="muet">${t}</p>`).join("");
};
const liensA = () => { const { claude, page } = R0.reseauL; return claude || page ? `<div class="duo2">${claude ? `<a class="gros vide" data-a="lienH" href="${esc(claude)}" target="_blank" rel="noopener noreferrer">Ouvrir dans Claude</a>` : ""}${page ? `<a class="gros vide" href="${esc(page)}" target="_blank" rel="noopener noreferrer">Checklist</a>` : ""}</div>` : ""; };
const vueJourR = () => {
  const nb = s => CONTACTS.filter(c => stC(c) === s).length, E = [...AUTRES_ST.map(s => [s, nb(s)]).filter(e => e[1]), ...ETAPES.map(s => [s, nb(s)])], mx = Math.max(1, ...E.map(e => e[1])), ac = nb("À contacter"), R = relancesPar(), avant = R.filter(r => r[0] <= AUJ).flatMap(r => r[1]), jours = [...(avant.length ? [[AUJ, avant, 1]] : []), ...R.filter(r => r[0] > AUJ)];
  return `<div class="r-g"><div>
    <section class="r-s"><h2 class="h2">${titreA()}</h2>${ACTIONS.map(ligneAct).join("")}${piedA()}</section>
    ${NOUV.length ? `<section class="r-s"><h2 class="h2">Reçu sur LinkedIn</h2>${NOUV.slice(0, 5).map(ligneN).join("")}${NOUV.length > 5 ? `<button type="button" class="lien plein" data-a="nouvT">Voir les ${NOUV.length}${P("droite")}</button>` : ""}</section>` : ""}${liensA()}</div><div>
    ${CONTACTS.length ? `<section class="r-s"><h2 class="h2">Où tu en es</h2><div class="etapes">${E.map(([s, n]) => `<button type="button" data-a="page" data-k="contacts" data-s="${esc(s)}"><span>${esc(s)}</span><i><u style="width:${n / mx * 100}%"></u></i><b class="large">${n}</b></button>`).join("")}</div>${ac ? `<button type="button" class="l" data-a="page" data-k="contacts" data-s="À contacter"><span><b>${pl(ac, "personne")} à contacter</b></span>${chev}</button>` : ""}</section>` : `<section class="r-s"><h2 class="h2">Ton carnet est vide</h2><p class="muet">Ajoute une première personne, avec son nom et sa société.</p><button type="button" class="gros vide" data-a="ajContact">Ajouter un contact</button></section>`}
    ${jours.length ? `<section class="r-s"><h2 class="h2">Relances à venir</h2>${jours.map(([d, L, ret]) => `<button type="button" class="l" data-a="relances" data-d="${d}" data-r="${ret || ""}">${blocDate(d)}<span><b>${ret ? `${pl(L.length, "personne")} à suivre` : pl(L.length, "personne")}</b><small class="une-lg">${esc(L.map(c => nomC(c.n)).join(", "))}</small></span></button>`).join("")}</section>` : ""}</div></div>`;
};
/* l'annuaire : de A à Z, avec les lettres à droite */
const topDe = (k, n, B) => [...B.reduce((M, c) => { const v = k === "e" ? maisonC(c) : c[k]; if (v && !/confirmer/i.test(v)) M.set(v, (M.get(v) || 0) + 1); return M; }, new Map())].filter(x => x[1] > 1 || B.length < TOUSC.length).sort((a, b) => b[1] - a[1]).slice(0, n);
const chezS = k => (CHEZ.get(k) || []).filter(c => stC(c) !== "Clos"); // suivi et LinkedIn ensemble : le même nombre partout
const filtreC = f => { const m = motsR(f.q).split(/\s+/).filter(Boolean); return TOUSC.filter(c => (!f.s || (f.s === "cours" ? avance(stC(c)) : stC(c) === f.s)) && (!f.e || maisonC(c) === f.e) && (!f.v || c.v === f.v) && m.every(x => c.z.includes(x))); };
const rangeeC = c => { const s = stC(c); return `<button type="button" class="l tb tc" data-a="contact" data-k="${esc(c.id)}">${tuile(c)}<b>${nomH(c)}</b><span>${esc(c.p)}</span><span>${esc(c.e)}</span><span>${s && s !== "LinkedIn" ? `<i class="tag">${esc(s)}</i>` : "LinkedIn"}</span><span>${derE(c) ? jm(derE(c)) : ""}</span></button>`; };
const annuaire = f => {
  const A = filtreC(f), M = new Map(); A.forEach(c => M.has(c.le) ? M.get(c.le).push(c) : M.set(c.le, [c])); const G = [...M].sort((a, b) => (a[0] === "#") - (b[0] === "#") || (a[0] < b[0] ? -1 : 1)), un = pc ? rangeeC : ligneC, h = pc ? 58 : 63;
  return A.length ? `<div class="tete2 nb-c"><p class="muet">${nbf(A.length)} contact${A.length > 1 ? "s" : ""}</p><button type="button" class="lien" data-a="ajContact">Ajouter</button></div>${G.map(([l, L]) => `<section class="lt" data-l="${l}" style="contain-intrinsic-size:auto ${L.length * h + 38}px"><h3>${l}</h3>${L.map(un).join("")}</section>`).join("")}` : TOUSC.length ? `<p class="muet">Personne avec ces filtres.</p><div class="duo2"><button type="button" class="gros vide" data-a="conZero">Tout remettre</button>${f.q.trim().length > 2 ? `<button type="button" class="gros vide" data-a="ajContact">Ajouter cette personne</button>` : ""}</div>` : `<p class="muet">Personne pour l’instant.</p><button type="button" class="gros vide" data-a="ajContact">Ajouter un contact</button>`;
};
const FC = { q: "", s: "", e: "", v: "" };
const pageReseau = (vue, s) => {
  if (vue) S.re = vue; if (s != null) Object.assign(FC, { q: "", s, e: "", v: "" });
  const p = pousser(nomRetour(), `<div class="defile" id="p-res"><h1 class="titre large">Réseau</h1><div class="choix" role="group" aria-label="Vue" id="re-v"></div><div id="re-a"><label class="cher">${P("loupe")}<input data-f="contacts" type="text" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Nom, société, poste, ville" aria-label="Chercher un contact" autocomplete="off" value="${esc(FC.q)}"></label><div class="pastilles rangee" id="re-f"></div></div><div id="re-l"></div></div><div class="azr" aria-hidden="true" hidden></div>`, "", "Réseau"); p.classList.add("racine"); p.f = FC;
  p.redessine = () => {
    const z = $("#p-res", p), y = z.scrollTop, an = S.re === "annuaire", f = FC, fz = $("#re-f", p), x = fz.scrollLeft, zt = z.getBoundingClientRect().top, tenu = an && y && p.etat?.[0] === S.re && Object.keys(f).every(k => f[k] === p.etat[1][k]) ? $$("#re-l [data-a=contact]", p).find(b => b.getBoundingClientRect().bottom > zt) : null, tk = tenu?.dataset.k, ty = tenu?.getBoundingClientRect().top;
    $("#re-v", p).innerHTML = [["jour", "Aujourd’hui"], ["annuaire", `Annuaire ${nbf(TOUSC.length)}`]].map(([k, n]) => `<button type="button" data-a="reV" data-k="${k}" aria-pressed="${S.re === k}">${n}</button>`).join(""); $("#re-a", p).hidden = !an;
    if (an) { const pil = (id, nom, k, tous, L) => `<label class="pa ${f[k] ? "compris" : ""}">${esc(L.find(q => q[0] === f[k])?.[2] || L.find(q => q[0] === f[k])?.[0] || nom)}${P("bas")}<select data-c="${id}" aria-label="${nom}">${opts([["", tous], ...L.map(([k, n, t]) => [esc(k), esc(`${t || k}, ${n}`)])], esc(f[k]))}</select></label>`, BS = filtreC({ ...f, s: "" }), n = s => BS.filter(c => stC(c) === s).length; fz.innerHTML = pil("coS", "Statut", "s", "Tous les statuts", [["cours", BS.filter(c => avance(stC(c))).length, "En cours"], ...STATUTS.map(s => [s, n(s)]), ["LinkedIn", n("LinkedIn"), "LinkedIn seulement"]].filter(q => q[1] || q[0] === f.s)) + pil("coE", "Société", "e", "Toutes les sociétés", (T => !f.e || T.some(q => q[0] === f.e) ? T : [[f.e, filtreC(f).length], ...T])(topDe("e", 60, filtreC({ ...f, e: "" })))) + pil("coV", "Ville", "v", "Toutes les villes", (T => !f.v || T.some(q => q[0] === f.v) ? T : [[f.v, filtreC(f).length], ...T])(topDe("v", 20, filtreC({ ...f, v: "" })))); fz.scrollLeft = x; }
    $("#re-l", p).innerHTML = an ? annuaire(f) : vueJourR(); z.scrollTop = y; const az = $(".azr", p), L = $$(".lt", p).map(s => s.dataset.l); az.hidden = pc || !an || L.length < 8; p.classList.toggle("avec-az", !az.hidden); az.innerHTML = L.map(l => `<span>${l}</span>`).join(""); marquer(); p.etat = [S.re, { ...FC }];
    if (tk) { let n = 0; const cale = () => { const b = $(`#re-l [data-k="${CSS.escape(tk)}"]`, p); if (!b) return; z.scrollTop += b.getBoundingClientRect().top - ty; if (n++ < 6) requestAnimationFrame(cale); }; cale(); } // la même personne reste sous le doigt
  };
  p.rendre = () => { S.re = p.etat[0]; Object.assign(FC, p.etat[1]); garder(); }; // au retour, la liste telle qu’on l’avait laissée
  p.redessine(); if (pc && S.re === "annuaire") $("[data-f]", p).focus({ preventScroll: true });
  const az = $(".azr", p); let la = ""; const vers = e => { const L = $$("span", az), h0 = L[0]?.offsetTop, H = L.at(-1)?.offsetTop + L.at(-1)?.offsetHeight - h0, l = L[borne(Math.floor((e.clientY - az.getBoundingClientRect().top - h0) / H * L.length), 0, L.length - 1)]?.textContent; if (!l || l === la) return; la = l; const s = $(`.lt[data-l="${l}"]`, p), z = $("#p-res", p); let n = 0; const cale = () => { if (l !== la) return; z.scrollTop += s.getBoundingClientRect().top - z.getBoundingClientRect().top; if (n++ < 6) requestAnimationFrame(cale); }; if (s) cale(); L.forEach(x => x.classList.toggle("la", x.textContent === l)); };
  az.addEventListener("pointerdown", e => { e.stopPropagation(); az.setPointerCapture(e.pointerId); la = ""; vers(e); }); az.addEventListener("pointermove", e => { if (az.hasPointerCapture(e.pointerId)) vers(e); }); const lache = () => $$("span", az).forEach(x => x.classList.remove("la")); az.addEventListener("pointerup", lache); az.addEventListener("pointercancel", lache);
};
/* la fiche : qui c'est, où vous en êtes, et tout ce que ton Hub sait autour */
const msgB = (m, i) => `<div class="msg">${esc(m)}</div><button type="button" class="gros" data-a="copieM" data-i="${i}">Copier</button>`;
let MSG = [];
const TYPE_E = { message: "Message LinkedIn", invitation_recue: "Invitation reçue", invitation_acceptee: "Invitation acceptée", changement_poste: "Nouveau poste", post: "Publication", profil_maj: "Profil mis à jour" }, ECH_LI = new Set(["message", "invitation_recue", "invitation_acceptee"]);
/* les tâches du suivi nomment plusieurs personnes : sur la fiche, on ne garde que ce qui a été fait */
const tacheE = t => { const s = sans(t); return s.includes(";") ? "" : /relance/.test(s) ? "Relance" : /approche|premier message|invitation/.test(s) ? "Premier message" : /\b(call|visio|appel|entretien)\b/.test(s) ? /\?\s*$/.test(s) ? "Message" : "Call" : /merci/.test(s) ? "Remerciement" : /repon/.test(s) ? "Réponse" : ""; };
const faitE = e => tacheE(e[1]) || (e[1].includes(";") ? "" : tacheE(e[3] || "") || (/message/i.test(e[3] || "") ? "Message" : "")); // [jour, tâche, note, catégorie]
const echanges = c => { const X = c.x, L = [...(X.ch || []).map(e => [e[0], e[2] || faitE(e), e[2] ? faitE(e) || "Note" : ""]).filter(e => e[1]), ...(X.li || []).map(([d, y, r]) => [d, r || TYPE_E[y] || "LinkedIn", r ? TYPE_E[y] || "LinkedIn" : ""])]; if (X.pm && !L.some(e => e[0] === X.pm || e[1] === "Premier message")) L.push([X.pm, "Premier message", ""]); return L.filter(e => /^\d{4}-/.test(e[0])).sort((a, b) => a[0] < b[0] ? 1 : -1); };
const lienTel = t => { const n = String(t || "").replace(/(?!^\+)\D/g, ""); return n.length > 5 ? "tel:" + n : ""; }, lienMail = m => /^[^\s@<>"'?&]+@[^\s@<>"'?&]+\.[a-z]{2,}$/i.test(m || "") ? "mailto:" + m : "";
const rappelDe = id => e => e.rc === id || e.id === PONT_RES.idRelance(id); // le rappel du calendrier posé avec la relance
/* ce qui vient ensuite : la relance que tu as posée, sinon ce que le suivi demande */
const suiteC = c => { const s = stC(c), d = rlC(c), moi = S.rl[c.id], quoi = moi && S.ev.some(rappelDe(c.id)) ? "relancer" : s === "Relance faite" && d ? "clore sans réponse" : suiviFait(c) || (moi && moi !== c.o.rl) ? "relancer" : c.pa || "relancer"; return s === "Clos" && !moi ? "" : d ? `${maj1(court(d))} : ${esc(quoi)}` : suiviFait(c) ? "" : esc(c.pa); };
const parleC = X => [X.rg ? `en disant ${X.rg.toLowerCase()}` : "", X.lg === "EN" ? "en anglais" : X.lg === "FR" ? "en français" : ""].filter(Boolean).join(", ");
const lienP = (c, t = "LinkedIn") => lienOk(c.k) ? `<a href="${esc(lienOk(c.k))}" data-a="lienH" target="_blank" rel="noopener noreferrer">${P("reseau")}${t}</a>` : "";
const listeP = L => `<ul class="parc">${L.map(q => `<li>${esc(q)}</li>`).join("")}</ul>`;
const ouvrirContact = (id, tout) => {
  const c = CK.get(id); if (!c) { const de = NEUFS_C.get(id)?.de; return CK.has(de) ? ouvrirContact(de) : F.classList.contains("la") ? fermer() : undefined; } // l'ajout vient d'être annulé
  const m = messageDe(c), s = stC(c), X = c.x, E = echanges(c), li = s === "LinkedIn", reg = (n, v, plus = "") => v ? `<div class="reg ${plus}"><span>${n}</span><b>${v}</b></div>` : "", rdv = typeof prochainRdv === "function" ? prochainRdv(c) : null, no = [c.no, c.an].filter(Boolean).join("\n"); MSG = [m];
  const T = [lienP(c), m ? `<button type="button" data-a="copieM" data-i="0">${P("copie")}Message</button>` : R0.modeles.length ? `<button type="button" data-a="modeles" data-k="${esc(c.id)}">${P("copie")}Message</button>` : "", `<button type="button" data-a="relC" data-k="${esc(c.id)}">${P("cloche")}Relancer</button>`, lienTel(X.tel) ? `<a href="${esc(lienTel(X.tel))}">${ICO_R.tel}Appeler</a>` : "", lienMail(X.mail) ? `<a href="${esc(lienMail(X.mail))}">${ICO_R.mail}E-mail</a>` : ""].filter(Boolean);
  feuille(`${fTete(c.n)}<div class="f-corps"><div class="fi-t">${tuile(c)}<div><p>${esc(c.p || "Poste non renseigné")}</p><p class="muet">${esc([c.e, c.v].filter(Boolean).join(", "))}</p></div></div>
  <div class="trio n${T.length}">${T.join("")}</div>
  <button type="button" class="gros ${rdv || s === "Répondu" ? "" : "vide"}" data-a="appel" data-k="${esc(c.id)}">Préparer l’appel</button>
  ${li ? "" : `<label class="reg"><span>Statut</span><b>${esc(s)}</b>${P("bas")}<select data-c="stC" data-k="${esc(c.id)}" aria-label="Statut">${opts([...new Set([...STATUTS, s])].map(x => [esc(x), esc(x)]), esc(s))}</select></label>`}
  ${rdv ? `<button type="button" class="reg" data-a="ev" data-id="${esc(rdv[0].id)}" data-d="${rdv[1]}"><span>Agenda</span><b>${quandR(rdv)}</b>${P("droite")}</button>` : ""}${reg("Échange", derE(c) ? `${maj1(ilya(derE(c)))}, le ${jm(derE(c))}` : "")}${li ? "" : reg("Ensuite", suiteC(c), "haut")}${reg("Écris-lui", parleC(X))}${reg("École", esc((X.ec || []).join(", ")), "haut")}${reg("Titres", esc((X.ce || []).join(", ")), "haut")}
  ${m ? `<p class="etiq">Message prêt</p>${msgB(m, 0)}` : ""}
  ${E.length ? `<p class="etiq">Vos échanges</p><ol class="filc">${E.slice(0, tout ? 99 : 4).map(([d, t, y]) => `<li><time>${jm(d)}</time><span>${y ? `<small>${esc(y)}</small>` : ""}${esc(t)}</span></li>`).join("")}</ol>${E.length > 4 && !tout ? `<button type="button" class="lien" data-a="toutE" data-k="${esc(c.id)}">Voir les ${E.length}</button>` : ""}` : ""}
  ${no ? `<p class="etiq">Notes</p><p class="notes">${esc(no)}</p>` : ""}<button type="button" class="lien plein aj-n" data-a="noteC" data-k="${esc(c.id)}">Ajouter une note${P("crayon")}</button>${(X.pa || []).length ? `<p class="etiq">Parcours</p>${listeP(X.pa)}` : ""}${dansBriefs(c.e)}${lignesChez(c.sk, c)}
  ${li ? `<p class="muet">Sur LinkedIn, pas encore dans ton suivi.</p><button type="button" class="gros vide" data-a="suivreC" data-k="${esc(c.id)}">Suivre cette personne</button>` : ""}<button type="button" class="gros vide" style="margin-top:10px" data-a="modC" data-k="${esc(c.id)}">Modifier la fiche</button></div>`, { nom: c.n }); REFAIRE = () => ouvrirContact(id, tout);
};
const ouvrirAction = k => {
  const a = ACTIONS.find(a => String(a.k) === String(k)); if (!a) return; MSG = a.m.map(m => m[1]); const Q = a.q.map(q => [q, contactDe(q)]), fait = faite(a);
  feuille(`${fTete(a.t)}<div class="f-corps"><p style="font-weight:600;padding-bottom:8px">${quandF(a)}</p>${a.x ? `<p style="line-height:1.45">${esc(a.x)}</p>` : ""}
  ${a.m.map((m, i) => { const c = contactDe(m[0]); return `<div class="qui">${c ? ligneC(c) : m[0] ? `<p class="etiq">${esc(m[0])}</p>` : ""}${msgB(m[1], i)}</div>`; }).join("")}
  ${a.m.length ? "" : Q.map(([q, c]) => c ? ligneC(c) : `<p class="muet">${esc(q)}</p>`).join("")}
  <label class="reg">${P("crayon")}<textarea class="txt" id="act-n" data-c="actN" data-k="${esc(a.k)}" rows="1" placeholder="Ajouter une note" aria-label="Note">${brutV(S.resNote[a.k] || "")}</textarea></label>
  ${a.fp ? `<p class="muet">Déjà coché dans ta checklist.</p>` : `<button type="button" class="gros ${a.m.length ? "vide" : ""}" style="margin-top:10px" data-a="actOk" data-k="${esc(a.k)}">${fait ? "Remettre à faire" : "C’est fait"}</button>${fait ? "" : `<button type="button" class="gros vide" style="margin-top:10px" data-a="actRep" data-k="${esc(a.k)}">Reporter</button>`}`}</div>`, { nom: a.t }); haut($("#act-n")); REFAIRE = () => ouvrirAction(k);
};
/* choisir un jour : pour relancer quelqu'un, ou reporter une action */
const jourOuvre = d => { while ([0, 6].includes(J(d).getDay()) || FERIE[d]) d = plus(d, 1); return d; };
const feuilleJour = (titre, sous, a, k, h, plusBas = "") => { empiler(); feuille(`${fTete(titre)}<div class="f-corps"><p class="muet" style="padding:0 0 10px">${esc(sous)}</p><div class="choses">${[[1, "Demain"], [3, "Dans 3 jours"], [7, "Dans 1 semaine"], [14, "Dans 2 semaines"]].map(([n, t]) => { const d = jourOuvre(plus(AUJ, n)); return `<button type="button" class="l" data-a="${a}" data-k="${esc(k)}" data-d="${d}">${blocDate(d)}<span><b>${t}</b><small>${maj1(long(d))}${h}</small></span></button>`; }).join("")}<label class="l autre-j"><span class="jd">${P("cal")}</span><b>Un autre jour</b><input type="date" data-c="autreJ" data-k="${esc(k)}" data-q="${a}" min="${AUJ}" aria-label="Un autre jour"></label></div>${plusBas}</div>`, { nom: titre }); };
/* un statut a ses suites : la date de l'échange, la prochaine échéance et le rappel du calendrier */
const changerStatut = (id, v) => {
  S.stc[id] = v; if (["Envoyé", "Relance faite", "Répondu", "Call fait", "Remercié"].includes(v)) S.resChamps[id] = { ...S.resChamps[id], derniere_interaction: AUJ };
  if (["Relance faite", "Répondu", "Call fait", "Remercié", "Clos"].includes(v)) { S.ev = S.ev.filter(e => !rappelDe(id)(e)); S.rl[id] = v === "Relance faite" ? plus(AUJ, 10) : ""; } // relancé : sans réponse dans 10 jours, on clôt
  garder();
};
/* Une relation LinkedIn n'est qu'en lecture : pour la relancer ou changer son statut, elle entre d'abord dans le carnet */
const ajouterC = f => { const id = nouvelId("c"); S.resNouv[id] = { nom: "", statut: "À contacter", canal: "LinkedIn", entreprise: "", poste: "", ville: "", derniere_interaction: "", prochaine_relance: "", notes: "", ...f }; if (f.de) for (const Z of [S.resAnn, S.resPrep]) if (Z[f.de]) { Z[id] = Z[f.de]; delete Z[f.de]; } appliquerC(); return id; };
const suivre = id => { const c = CK.get(id); return stC(c) !== "LinkedIn" ? id : ajouterC({ nom: nomC(c.n), entreprise: c.e, poste: c.p, ville: c.v, linkedin: c.k, de: id }); };
const relancer = (id, d) => { id = suivre(id); const c = CK.get(id); S.ev = S.ev.filter(e => !rappelDe(id)(e)); S.ev.push({ id: PONT_RES.idRelance(id), rc: id, t: "Relancer " + nomC(c.n), d, h1: 600, h2: 615, c: "Networking", l: "", n: suiviFait(c) ? "" : c.pa || "", r: 0 }); S.rl[id] = d; return id; };
const majR = () => { garder(); redessine(); C.peint.clear(); };
/* modifier la fiche : le carnet d'un côté, tes ajouts (école, parcours, téléphone) de l'autre */
const brutV = s => String(s ?? "").replace(/[&<>"']/g, x => `&#${x.charCodeAt(0)};`); // dans un champ, le texte exact : esc() y mettrait des espaces insécables, qui s'enregistreraient
const champF = (id, n, v, t = "text", plusA = "") => `<label class="ligne-c"><span>${n}</span>${t === "zone" ? `<textarea id="${id}" rows="3" ${plusA}>${brutV(v)}</textarea>` : `<input id="${id}" type="${t}" value="${brutV(v)}" autocomplete="off" ${plusA}>`}</label>`;
const modifierC = id => {
  const c = CK.get(id); if (!c) return; const li = stC(c) === "LinkedIn", a = S.resAnn[id] || {}, L = k => (a[k] || []).join("\n"), dit = (k, o) => (o || []).filter(x => !(a[k] || []).some(y => sans(x) === sans(y))), claude = [...dit("parcours", c.o.x.pa), ...dit("ecole", c.o.x.ec), ...dit("certifications", c.o.x.ce)];
  feuille(`${fTete("Modifier la fiche")}<div class="f-corps">${li ? `<p class="muet" style="padding-top:0">${esc(nomC(c.n))}. Le nom et le poste viennent de LinkedIn.</p>` : champF("fc-nom", "Nom", c.n) + champF("fc-entreprise", "Société", c.e) + champF("fc-poste", "Poste", c.p) + champF("fc-ville", "Ville", c.v) + champF("fc-derniere_interaction", "Dernier échange", c.di, "date", `max="${AUJ}"`) + `<label class="ligne-c"><span>Canal</span><select id="fc-canal">${opts([...new Set(["", "LinkedIn", "E-mail", "Téléphone", "Événement", "Autre", c.x.ca || ""])].map(x => [esc(x), esc(x || "Non précisé")]), esc(c.x.ca || ""))}</select></label>` + champF("fc-linkedin", "Profil LinkedIn", c.k, "text", 'inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="https://www.linkedin.com/in/…"')}
  ${champF("fa-telephone", "Téléphone", a.telephone || c.o.x.tel || "", "tel")}${champF("fa-email", "E-mail", a.email || c.o.x.mail || "", "email", 'autocapitalize="none" autocorrect="off" spellcheck="false"')}
  ${li ? "" : champF("fc-notes", "Notes", c.no, "zone")}${li || c.an ? champF("fa-notes", li ? "Notes" : "Tes autres notes", c.an, "zone") : ""}${champF("fa-parcours", "Postes précédents, un par ligne", L("parcours"), "zone")}${champF("fa-ecole", "École, une par ligne", L("ecole"), "zone")}${champF("fa-certifications", "Titres, un par ligne", L("certifications"), "zone")}
  ${claude.length ? `<p class="muet">Déjà noté par Claude : ${esc(claude.join(", "))}. Pour le corriger, dis-le-lui.</p>` : ""}<p class="alerte" id="fc-e" hidden></p>${li ? "" : `<button type="button" class="gros vide sup-c" data-a="supC" data-k="${esc(id)}">Supprimer ce contact</button>`}<button type="button" class="gros colle" style="margin-top:14px" data-a="modOk" data-k="${esc(id)}">Enregistrer</button></div>`, { nom: "Modifier la fiche", haute: 1 });
};
{ const { actFaite, actOk, ajType, petitOk } = ACT; // ce que l'accueil et la feuille « Ajouter » appellent aussi
  Object.assign(ACT, {
    actFaite: i => { if (ACTIONS.find(a => String(a.k) === i.dataset.k)?.fp) { i.checked = true; return dire("Déjà coché dans ta checklist"); } actFaite(i); }, actOk: b => actOk(b),
    ajType: b => { ajType(b); completerAjC(); }, petitOk: b => N.k === "contact" && $("#contact-t") ? ACT.ajCOk() : petitOk(b)
  }); }
const completerAjC = () => { const t = N.k === "contact" && $("#contact-t"); if (t && !$("#contact-e")) t.insertAdjacentHTML("afterend", champF("contact-e", "Société", "") + champF("contact-p", "Poste", "")); };
Object.assign(ACT, {
  lienH: (b, e) => { if (lienApp(b.href)) { e.preventDefault(); ouvrirLien(b.href); } }, // LinkedIn et Claude dans leur app quand elle est là
  reV: b => { S.re = b.dataset.k; garder(); $("#p-res").scrollTop = 0; PAGES.at(-1).redessine(); }, conZero: () => { Object.assign(FC, { q: "", s: "", e: "", v: "" }); const p = PAGES.at(-1); $("[data-f]", p).value = ""; p.redessine(); },
  toutE: b => { const y = $(".f-corps", F).scrollTop; ouvrirContact(b.dataset.k, 1); $(".f-corps", F).scrollTop = y; },
  nouvT: () => { feuille(`${fTete("Reçu sur LinkedIn")}<div class="f-corps">${NOUV.slice(0, 80).map(ligneN).join("")}</div>`, { nom: "Reçu sur LinkedIn" }); REFAIRE = ACT.nouvT; },
  relC: b => { const c = CK.get(b.dataset.k); feuilleJour("Relancer", nomC(c.n), "relOk", c.id, ", 10:00", rlC(c) ? `<button type="button" class="gros vide" style="margin-top:12px" data-a="relOte" data-k="${esc(c.id)}">Ne plus relancer</button>` : ""); },
  relOk: b => { const av = photo(), d = b.dataset.d, li = stC(CK.get(b.dataset.k)) === "LinkedIn"; relancer(b.dataset.k, d); fermer(); majR(); dire(`${li ? "Ajouté à ton suivi, relance" : "Relance"} notée ${long(d)}`, av); },
  relOte: b => { const av = photo(), id = b.dataset.k; S.ev = S.ev.filter(e => !rappelDe(id)(e)); S.rl[id] = ""; majR(); depiler(); dire("Relance retirée", av); },
  suivreC: b => { const av = photo(), id = suivre(b.dataset.k); majR(); dansF = true; ouvrirContact(id); dire("Ajouté à ton suivi", av); },
  actRep: b => { const a = ACTIONS.find(a => String(a.k) === b.dataset.k); feuilleJour("Reporter", a.t, "repOk", a.k, ""); },
  repOk: b => { const av = photo(), { k, d } = b.dataset, a = ACTIONS.find(a => String(a.k) === k); S.resDate[k] = d; for (const c of quiA(a)) if (c && stC(c) !== "Clos") { S.rl[c.id] = d; S.ev.filter(rappelDe(c.id)).forEach(e => { e.d = d; }); } fermer(); majR(); dire(`Reporté ${ecart(AUJ, d) === 1 ? "à demain" : `au ${long(d)}`}`, av); },
  noteC: b => { const c = CK.get(b.dataset.k); empiler(); feuille(`${fTete("Une note")}<div class="f-corps"><p class="muet" style="padding:0 0 10px">${esc(nomC(c.n))}</p><textarea class="boite" id="nc-t" data-i="petit" rows="5" placeholder="Ce qu’il faut retenir" aria-label="Ta note"></textarea><button type="button" class="gros" id="petit-ok" style="margin-top:12px" data-a="noteOk" data-k="${esc(c.id)}" disabled>Enregistrer</button></div>`, { nom: "Une note", haute: doigt && !pc }); $("#nc-t").focus({ preventScroll: true }); },
  noteOk: b => { const av = photo(), id = b.dataset.k, c = CK.get(id), t = `${pad(J(AUJ).getDate())}/${AUJ.slice(5, 7)} : ${$("#nc-t").value.trim()}`; if (stC(c) === "LinkedIn") S.resAnn[id] = { ...S.resAnn[id], notes: [c.an, t].filter(Boolean).join("\n") }; else S.resChamps[id] = { ...S.resChamps[id], notes: [c.no, t].filter(Boolean).join("\n") }; majR(); depiler(); dire("Note enregistrée", av); },
  modeles: b => { const c = CK.get(b.dataset.k), v = { "prénom": c.pr || nomC(c.n), nom: nomC(c.n), entreprise: c.e, poste: c.p }, T = R0.modeles.map(m => ({ t: m.t, x: m.x.replace(/\{(pr[ée]nom|nom|entreprise|poste)\}/gi, (_, k) => v[k.toLowerCase().replace("prenom", "prénom")] || "") })); empiler(); MSG = T.map(m => m.x); feuille(`${fTete("Écrire")}<div class="f-corps"><p class="muet" style="padding:0">Tes modèles, avec le nom de ${esc(c.pr || nomC(c.n))}.</p>${T.map((m, i) => `<p class="etiq">${esc(m.t)}</p>${msgB(m.x, i)}`).join("")}</div>`, { nom: "Écrire" }); },
  modC: b => { empiler(); modifierC(b.dataset.k); },
  modOk: b => {
    const id = b.dataset.k, c = CK.get(id), v = i => $("#" + i)?.value.trim(), e = m => { const z = $("#fc-e"); z.textContent = m; z.hidden = false; z.scrollIntoView({ block: "center" }); }, q = {}, a = S.resAnn[id] || {}, lignes = i => v(i).split("\n").map(x => x.trim()).filter(Boolean);
    if ($("#fc-nom") && !v("fc-nom")) return e("Il manque le nom."); if (v("fc-linkedin") && !PONT_RES.lienLi(v("fc-linkedin"))) return e("L’adresse LinkedIn commence par https://www.linkedin.com/."); if (v("fa-email") && !lienMail(v("fa-email"))) return e("Cette adresse e-mail ne marche pas.");
    const av = photo(), ici = { nom: c.n, entreprise: c.e, poste: c.p, ville: c.v, notes: c.no, derniere_interaction: c.di, linkedin: c.k, canal: c.x.ca || "" }; for (const k in ici) if ($("#fc-" + k) && v("fc-" + k) !== String(ici[k] || "").trim()) q[k] = v("fc-" + k);
    if (Object.keys(q).length) S.resChamps[id] = { ...S.resChamps[id], ...q }; const n = { parcours: lignes("fa-parcours"), ecole: lignes("fa-ecole"), certifications: lignes("fa-certifications"), notes: $("#fa-notes") ? v("fa-notes") : a.notes || "", telephone: v("fa-telephone"), email: v("fa-email") }; // un numéro déjà noté par Claude reste chez lui
    if (n.telephone === c.o.x.tel) n.telephone = ""; if (n.email === c.o.x.mail) n.email = ""; if (JSON.stringify(n) !== JSON.stringify({ parcours: [], ecole: [], certifications: [], notes: "", telephone: "", email: "", ...a })) S.resAnn[id] = n;
    const rien = photo() === av; majR(); depiler(); dire(rien ? "Rien à changer" : "Fiche enregistrée", rien ? null : av);
  },
  supC: b => { const av = photo(), id = b.dataset.k, n = nomC(CK.get(id).n); S.resSup[id] = 1; S.ev = S.ev.filter(e => !rappelDe(id)(e)); fermer(); majR(); dire(`${n} supprimé`, av); },
  ajContact: () => { const q = $("[data-f=contacts]", PAGES.at(-1))?.value.trim() || ""; fermer(); ajouter(); ACT.ajType({ dataset: { k: "contact" } }); const t = $("#contact-t"); if (!t) return; if (q && !filtreC({ q, s: "", e: "", v: "" }).length) t.value = q.replace(/(^|[\s-])\p{L}/gu, x => x.toUpperCase()); t.focus({ preventScroll: true }); $("#petit-ok").disabled = !t.value.trim(); },
  ajCOk: () => {
    const n = $("#contact-t").value.replace(/\s+/g, " ").trim(), e = $("#contact-e")?.value.trim() || "", p = $("#contact-p")?.value.trim() || "", j = $("[data-c=relance]", F)?.value; if (!n) return;
    const deja = TOUSC.find(c => PONT_RES.nomCle(c.n) === PONT_RES.nomCle(n) && (!e || !c.sk || c.sk === maison(e))), av = photo(); if (deja && stC(deja) !== "LinkedIn") { dansF = false; ouvrirContact(deja.id); return dire(`${nomC(deja.n)} est déjà dans ton réseau`); } // une seule fiche par personne
    const id = deja ? suivre(deja.id) : ajouterC({ nom: n, entreprise: e, poste: p }), d = j ? jourOuvre(plus(AUJ, +j)) : ""; if (d) relancer(id, d); majR(); dansF = false; ouvrirContact(id); dire(`${n} ajouté${d ? `, relance ${court(d)}` : ""}`, av);
  }
});
Object.assign(CH, {
  coS: i => { FC.s = i.value; PAGES.at(-1).redessine(); }, coE: i => { FC.e = i.value; PAGES.at(-1).redessine(); }, coV: i => { FC.v = i.value; PAGES.at(-1).redessine(); },
  stC: i => { const av = photo(), k = i.dataset.k, y = $(".f-corps", F).scrollTop; changerStatut(k, i.value); redessine(); C.peint.clear(); ouvrirContact(k); $(".f-corps", F).scrollTop = y; dire(`Statut : ${i.value}`, av); },
  autreJ: i => { if (i.value >= AUJ) ACT[i.dataset.q]({ dataset: { k: i.dataset.k, d: i.value } }); },
  actN: i => { const t = i.value.trim(), k = i.dataset.k; if (t === (S.resNote[k] || "")) return; const av = photo(); if (t) S.resNote[k] = t; else delete S.resNote[k]; garder(); dire("Note enregistrée", av); }
});

/* ===== 14-offres.js ===== */
/* ---------- offres : la couleur dit le métier, l'ordre dit l'importance ---------- */
const FN = { "Gestion / PM": ["pm", "Gestion", 0], Analyste: ["an", "Analyse", 1], Risk: ["ri", "Risk", 2], "Middle office": ["mo", "Middle", 3] }, AUTF = ["x", "Autre", 9], fnO = o => FN[o.f] || AUTF;
const coulO = o => `--f:var(--f-${fnO(o)[0]})`;
const NIV = { 3: "Pour toi", 2: "Autres stages", 1: "Gestion et analyse, autres contrats", 0: "Le reste" };
const AN_O = new RegExp(`\\b${REGLES.annee()}\\b`), cleO = o => [3 - o.r, AN_O.test(o.t) ? 0 : 1, fnO(o)[2], o.rv]; // rv : Paris, puis Genève, puis le reste
const parImp = A => [...A].map(o => [cleO(o), o]).sort(([a, x], [b, y]) => { for (let i = 0; i < 4; i++) if (a[i] !== b[i]) return a[i] - b[i]; return y.h.localeCompare(x.h); }).map(x => x[1]);
const triO = A => S.fo.t === "date" ? [...A].sort((a, b) => a.d < b.d ? 1 : a.d > b.d ? -1 : b.r - a.r) : parImp(A);
OFFRES.forEach(o => { if (o.lo && o.lo !== o.v) o.z += " " + motsR(o.lo); }); // « La Défense » trouve une offre rangée à Paris
/* Le dernier passage du robot : quand, combien de nouvelles, ou pourquoi on ne le sait pas */
const colle = h => h.replace(/ (?=[?!:;»])/g, "\u00a0").replace(/« /g, "«\u00a0"); // comme esc(), pour un texte déjà en HTML : la ponctuation reste avec son mot
const attendO = R0.robot.etat === "lecture"; // l'app s'ouvre, la liste n'est pas encore là
const quandBot = () => { const n = ecart(JOUR_BOT, AUJ); return n <= 0 ? +MAJ.offres.slice(11, 13) < 13 ? "ce matin" : "aujourd’hui" : n === 1 ? "hier" : `le ${jm(JOUR_BOT)}`; };
const titreNeuves = () => `Offres ${{ "ce matin": "de ce matin", "aujourd’hui": "du jour", hier: "d’hier" }[quandBot()] || `du ${jm(JOUR_BOT)}`}`;
const motOffres = () => attendO ? "lecture…" : R0.robot.lu ? "triées" : R0.robot.etat === "demo" ? "aucune" : "non lues"; // quand il n'y a rien à trier
const passageBot = () => {
  const r = R0.robot, n = ecart(JOUR_BOT, AUJ), nb = r.n ?? NEUVES.length, q = !r.passe ? "Heure du dernier passage inconnue" : `Robot passé ${n <= 0 ? "" : n === 1 ? "hier " : `le ${jm(JOUR_BOT)} `}à ${MAJ.offres.slice(11)}${nb ? `, ${pl(nb, "nouvelle")}` : ""}`;
  return attendO ? "Lecture de la liste du robot…" : r.lu ? q : r.etat === "demo" ? "" : "Liste du robot non lue";
};
const souciO = () => { // la liste n'a pas pu être lue : pourquoi, et quoi faire
  const r = R0.robot, li = !r.lu && OFFRES.some(o => o.li && !o.fini) ? " En attendant, voici celles de tes alertes LinkedIn." : "", b = (a, n) => `<div class="rob-b"><button type="button" class="lien" data-a="${a}" data-k="bot">${n}${P("droite")}</button></div>`;
  const [t, m, plus] = { demo: ["C’est un exemple", "Ici, tu verras les offres que ton robot trouve chaque jour.", ""], aucun: ["Aucun robot n’est relié", "Indique le dépôt de ton robot de veille dans ton profil, dans les Réglages.", ""],
    jeton: ["Il manque le jeton du robot", "Il permet de lire la liste des offres.", b("robAide", "Comment faire")], acces: ["Accès refusé à la liste", `Le jeton « Hub robot » doit pouvoir lire ${esc(r.depot)}.`, b("robAide", "Comment faire")],
    panne: [r.lu ? "Liste pas relue" : r.hors ? "Pas de connexion" : "Liste illisible", `${r.lu ? "Tu vois celle de tout à l’heure. " : ""}${r.hors ? "Touche Actualiser quand tu as du réseau." : "GitHub répond mal : réessaie dans quelques minutes."}`, ""] }[r.etat] || [];
  return t ? `<div class="rob fini${r.etat === "demo" ? "" : " souci"}"><b>${t}</b><p>${colle(m + li)}</p>${plus}</div>` : "";
};
const etoile = `<i class="eto" role="img" aria-label="Pour toi">${P("etoile")}</i>`;
const ligneO = o => `<button type="button" class="l lo r${o.r}" style="${coulO(o)}" data-a="offre" data-k="${esc(o.id)}"><span class="lo-t"><b>${esc(o.t)}</b><small>${o.r === 3 ? etoile : ""}${esc([societe(o), o.c, o.v].filter(Boolean).join(", "))}${amis(o) && `, ${amis(o)}`}</small></span>${marqueO(o)}</button>`;
const rangeeO = o => `<button type="button" class="l tb to r${o.r}" style="${coulO(o)}" data-a="offre" data-k="${esc(o.id)}"><b>${o.r === 3 ? etoile : ""}${esc(o.t)}</b><span>${esc(societe(o))}</span><span class="fn">${esc(fnO(o)[1])}</span><span>${esc(o.c)}</span><span>${esc(o.v)}</span><span>${amis(o)}</span><span>${marqueO(o) || (o.d ? esc(ilya(o.d).replace("il y a ", "")) : "")}</span></button>`;
const VUES_O = [["voir", "À voir"], ["suivi", "Suivies"], ["ecarte", "Écartées"]];
const VILLES = [...OFFRES.reduce((M, o) => o.v ? M.set(o.v, (M.get(o.v) || 0) + 1) : M, new Map())].sort((a, b) => b[1] - a[1]).slice(0, 14).map(x => x[0]);
const filtreO = f => { const m = motsR(f.q || "").split(/\s+/).filter(Boolean); return OFFRES.filter(o => { const s = stO(o); return (f.v === "voir" ? s !== "ecarte" && !o.fini : f.v === "suivi" ? s === "garde" || s === "candidate" : s === "ecarte") && (!f.c || o.c === f.c) && (!f.m || (f.m === "*" ? !FN[o.f] : o.f === f.m)) && (!f.l || (f.l === "*" ? o.v && !VILLES.includes(o.v) : o.v === f.l)) && m.every(x => o.z.includes(x)); }); };
const groupeO = o => { if (S.fo.t !== "date") return NIV[o.r]; const n = ecart(o.d, AUJ); return n <= 0 ? maj1(o.d === JOUR_BOT ? quandBot() : "aujourd’hui") : n === 1 ? "Hier" : n < 7 ? "7 derniers jours" : n < 14 ? "14 derniers jours" : "Plus tôt"; };
const pageOffres = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-off"><div id="off-h"></div><label class="cher">${P("loupe")}<input data-f="offres" type="text" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Poste, société, ville" aria-label="Chercher une offre" autocomplete="off" value="${esc(S.fo.q)}"></label><div id="off-f"></div><div id="off-l"></div></div>`, "", "Offres"); p.classList.add("racine"); p.n = 40;
  p.redessine = () => {
    const f = S.fo, no = NEUVES.filter(o => !stO(o)), A = triO(filtreO(f)), V = VUES_O.map(([k, n]) => [k, n, attendO && k === "voir" ? "" : filtreO({ ...f, v: k }).length]), fz = $("#off-f .rangee", p), x = fz?.scrollLeft || 0;
    const pil = (id, nom, k, L, tous) => `<label class="pa ${f[k] ? "compris" : ""}">${esc(L.find(q => q[0] === f[k])?.[1] || L.find(q => q[0] === f[k])?.[0] || nom)}${P("bas")}<select data-c="${id}" aria-label="${nom}">${opts([...(tous ? [["", tous]] : []), ...L.map(([v, n]) => [esc(v), esc(n || v)])], esc(f[k]))}</select></label>`;
    $("#off-h", p).innerHTML = `<div class="tete2"><h1 class="titre large">Offres</h1>${btActu("offres")}</div><p class="muet">${passageBot()}</p>${souciO()}<div data-rob="offres">${bandeRob("offres")}</div><div class="duo2">${no.length ? `<button type="button" class="gros" data-a="trierNeuves">Trier ${no.length > 1 ? `les ${no.length}` : "la nouvelle"}</button>` : ""}<button type="button" class="gros vide" data-a="robotO" ${robEn("offres") ? "disabled" : ""}>${P("robot")}Lancer le robot</button></div>`;
    const sansM = filtreO({ ...f, m: "" });
    $("#off-f", p).innerHTML = `<div class="choix" role="group" aria-label="Vue">${V.map(([k, n, x]) => `<button type="button" data-a="foV" data-k="${k}" aria-pressed="${f.v === k}">${n} ${x}</button>`).join("")}</div><div class="cles" role="group" aria-label="Métier">${[...Object.entries(FN), ["*", AUTF]].map(([k, [c, n]]) => `<button type="button" style="--f:var(--f-${c})" data-a="foM" data-k="${esc(k)}" aria-pressed="${f.m === k}"><b>${n}</b>${attendO && f.v === "voir" ? "…" : sansM.filter(o => k === "*" ? !FN[o.f] : o.f === k).length}</button>`).join("")}</div><div class="pastilles rangee">${pil("foT", "Tri", "t", [["imp", "Par importance"], ["date", "Par date"]])}${pil("foC", "Contrat", "c", [...new Set(OFFRES.map(o => o.c).filter(Boolean))].map(v => [v]), "Tous les contrats")}${pil("foL", "Ville", "l", [...VILLES.map(v => [v]), ["*", "Autres villes"]], "Toutes les villes")}</div>`; $("#off-f .rangee", p).scrollLeft = x;
    const li = pc ? rangeeO : ligneO; let g = null; const nG = {}; A.forEach(o => { const k = groupeO(o); nG[k] = (nG[k] || 0) + 1; });
    $("#off-l", p).innerHTML = attendO && f.v === "voir" ? '<p class="muet">Les offres arrivent…</p>' : (A.length ? A.slice(0, p.n).map(o => { const k = groupeO(o), t = k !== g ? `<h2 class="tg">${k === NIV[3] ? P("etoile") : ""}${k} <span>${nG[k]}</span></h2>` : ""; g = k; return t + li(o); }).join("") : `<p class="muet">${f.q || f.c || f.m || f.l ? "Aucune offre avec ces filtres." : "Rien ici pour l’instant."}</p>${f.q || f.c || f.m || f.l ? '<button type="button" class="gros vide" data-a="foZero">Tout remettre</button>' : ""}`) + (A.length > p.n ? `<button type="button" class="gros vide" data-a="offPlus" style="margin-top:12px">Afficher la suite</button>` : ""); marquer(); p.etat = { ...S.fo };
  };
  p.rendre = () => { S.fo = { ...p.etat }; garder(); };
  p.redessine();
};
const connais = A => { // « tu connais » seulement ceux qui t’ont répondu
  const nb = f => A.filter(c => f(stC(c))).length, v = nb(s => ["Répondu", "Call fait", "Remercié"].includes(s)), r = nb(s => s === "À contacter"), l = nb(s => s === "LinkedIn"), n = A.length - v - r - l;
  const P1 = [[v, v > 1 ? `Tu connais ${v} personnes` : "Tu connais une personne", ""], [n, pl(n, "personne déjà contactée", "personnes déjà contactées"), `${n} déjà contactée${n > 1 ? "s" : ""}`], [l, `${pl(l, "relation")} LinkedIn`, `${l} sur LinkedIn`], [r, `${pl(r, "personne")} à contacter`, `${r} à contacter`]].filter(x => x[0]);
  return P1.length ? [`${P1[0][1]} chez eux`, ...P1.slice(1).map(x => x[2])].join(", ") : "";
};
const chezO = o => chezS(o.sk).sort((a, b) => (stC(a) === "À contacter") - (stC(b) === "À contacter") || derE(b).localeCompare(derE(a))); // d'abord ceux à qui tu as déjà écrit
const marquesO = o => `<div class="mqs" style="${coulO(o)}">${o.r === 3 ? `<span class="ptoi">${P("etoile")}Pour toi</span>` : ""}${o.f ? `<span class="met">${esc(o.f)}</span>` : ""}${[o.c, o.v].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")}</div>`;
const ouvrirOffre = id => {
  const o = OK_.get(id); if (!o) return; const s = stO(o), A = chezO(o), no = S.on[o.id] || "";
  feuille(`${fTete(societe(o), `<button type="button" class="ic" data-a="offCopie" data-k="${esc(o.id)}" aria-label="Copier l’offre">${P("copie")}</button>`)}<div class="f-corps"><p class="large" style="font-size:25px;line-height:1.12;margin:2px 0 10px">${esc(o.t)}</p>${marquesO(o)}
  <p class="muet">Trouvée ${o.d ? ilya(o.d) : ""}${o.b ? ` sur ${esc(o.b)}` : ""}${o.li && o.b !== "LinkedIn" ? " et LinkedIn" : ""}${o.fini === 1 ? o.b === "LinkedIn" ? ". Elle n’est plus dans tes alertes" : ". L’annonce n’est plus en ligne" : ""}.</p>${o.u ? `<a class="gros" href="${esc(o.u)}" target="_blank" rel="noopener noreferrer">Voir l’annonce</a>` : ""}
  <div class="choix" role="group" aria-label="Suivi">${[["garde", "Garder"], ["candidate", "Candidaté"], ["ecarte", "Écarter"]].map(([k, n]) => `<button type="button" data-a="offSt" data-k="${k}" data-id="${esc(o.id)}" aria-pressed="${s === k}">${n}</button>`).join("")}</div>
  <label class="reg">${P("crayon")}<textarea class="txt" id="off-n" data-c="offN" data-id="${esc(o.id)}" rows="1" placeholder="Ajouter une note" aria-label="Ta note">${brutV(no)}</textarea></label>
  ${A.length ? `<p class="etiq">${connais(A)}</p>${A.slice(0, 6).map(ligneC).join("")}${A.length > 6 ? toutChez(A[0]) : ""}` : ""}${dansBriefs(o.s)}</div>`, { nom: o.t }); haut($("#off-n")); REFAIRE = () => ouvrirOffre(id);
};
/* une offre à la fois, la plus importante d'abord : on écarte à gauche, on garde à droite */
const pile = () => {
  const A = parImp(NEUVES.filter(o => !stO(o))), p = pousser(nomRetour(), `${pc ? `<h1 class="titre large">${titreNeuves()}</h1>` : ""}<div class="pile"></div>${pc ? '<aside class="file"></aside>' : ""}<span class="sens g">Écarter</span><span class="sens d">Garder</span>`, '<button type="button" class="lien rev" data-a="trieRev" hidden>Annuler</button>', "Tri des offres"); p.A = A; p.ordre = []; const T = p.T = {};
  p.redessine = () => {
    const i = A.findIndex((_, n) => !(n in T)), n = Object.keys(T).length, z = $(".pile", p), oui = Object.values(T).filter(Boolean).length, file = $(".file", p); $(".rev", p).hidden = !p.ordre.length; const sg = $(".sens.g", p), sd = $(".sens.d", p); sg.style.opacity = sd.style.opacity = 0;
    if (file) { file.innerHTML = A.map((x, j) => `<div class="l lo r${x.r} ${j === i ? "la" : ""}" style="${coulO(x)}"><span class="ro">${j in T ? P(T[j] ? "ok" : "croix") : ""}</span><span class="lo-t"><b>${esc(x.t)}</b><small>${x.r === 3 ? etoile : ""}${esc(societe(x))}</small></span></div>`).join(""); const l = $(".la", file); if (l) file.scrollTop = l.offsetTop - file.offsetTop - 70; }
    if (i < 0) { z.innerHTML = `<div class="prog"><i style="width:100%"></i></div><div class="rien" style="padding-inline:0"><b class="large">C’est trié</b><p>${pl(oui, "offre gardée", "offres gardées")} sur ${A.length}.</p><button type="button" class="gros" data-a="finTri" data-v="${oui ? "suivi" : "voir"}">${oui ? "Voir les offres gardées" : "Voir la liste"}</button></div>`; return; }
    const o = A[i], C1 = chezO(o);
    z.innerHTML = `<div class="prog" role="img" aria-label="${n} sur ${A.length}"><i style="width:${n / A.length * 100}%"></i></div><div class="une carteo" style="${coulO(o)}" data-k="offres" data-i="${i}"><p class="muet" style="padding:0;margin:0 0 8px">${i + 1} sur ${A.length}</p>${marquesO(o)}<h2 class="large">${esc(o.t)}</h2><p style="font-weight:600;font-size:18px">${esc(societe(o))}</p>${C1.length ? `<p>${connais(C1)} : <b>${esc(nomC(C1[0].n))}</b>${C1.length > 1 ? "…" : ""}</p>` : ""}${o.u ? `<a class="lien" style="padding:0" href="${esc(o.u)}" target="_blank" rel="noopener noreferrer">Voir l’annonce${P("droite")}</a>` : ""}</div><div class="duo" style="margin-top:0"><button type="button" data-a="trie" data-k="offres" data-i="${i}" data-v="0">Écarter</button><button type="button" data-a="trie" data-k="offres" data-i="${i}" data-v="1" style="background:var(--bleu);color:var(--sur-bleu)">Garder</button></div>`;
    const u = $(".une", z); let s = null;
    u.addEventListener("pointerdown", e => { if (!e.target.closest("a")) s = { x: e.clientX, y: e.clientY }; });
    u.addEventListener("pointermove", e => { if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; if (!s.ok) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) return void (s = null); if (Math.abs(dx) < 10) return; s.ok = 1; u.setPointerCapture(e.pointerId); u.classList.add("tire"); } s.dx = dx; u.style.transform = `translateX(${dx}px) rotate(${dx / 40}deg)`; sd.style.opacity = borne(dx / 100, 0, 1); sg.style.opacity = borne(-dx / 100, 0, 1); });
    const f = e => { if (s?.ok) { u.classList.remove("tire"); if (e.type === "pointerup" && Math.abs(s.dx) > 100) trier("offres", i, s.dx > 0 ? 1 : 0); else { u.style.transform = ""; sg.style.opacity = sd.style.opacity = 0; } } s = null; };
    u.addEventListener("pointerup", f); u.addEventListener("pointercancel", f);
  };
  p.redessine();
};
const trier = (k, i, v) => {
  const pg = PAGES.at(-1), u = $(".une", pg); if (!u || u.dataset.parti || !pg.A) return; u.dataset.parti = 1;
  u.style.transform = `translateX(${v ? 115 : -115}%) rotate(${v ? 8 : -8}deg)`; u.style.opacity = 0;
  setTimeout(() => { oublier(); pg.T[i] = v; pg.ordre.push(i); S.of[pg.A[i].id] = v ? "garde" : "ecarte"; garder(); pg.redessine(); barre(); }, 200);
};
Object.assign(ACT, { foM: b => { S.fo.m = S.fo.m === b.dataset.k ? "" : b.dataset.k; ACT.foV({ dataset: { k: S.fo.v } }); },
  offCopie: b => { const o = OK_.get(b.dataset.k); if (o) copier([[o.t, o.s, o.v].filter(Boolean).join(", "), o.u].filter(Boolean).join("\n"), "Offre copiée, prête à coller"); } });
let tNote; const noteO = i => { const id = i.dataset.id, t = i.value.trim(); clearTimeout(tNote); if ((S.on[id] || "") === t) return; S.on[id] = t; garder(); };
Object.assign(CH, { foT: i => { S.fo.t = i.value; ACT.foV({ dataset: { k: S.fo.v } }); }, offN: noteO });
racine.addEventListener("input", e => { const i = e.target; if (i.id !== "off-n") return; haut(i); oublier(); clearTimeout(tNote); tNote = setTimeout(() => noteO(i), 900); }); // la note s'enregistre pendant que tu l'écris

/* ===== 15-patrimoine.js ===== */
/* ---------- patrimoine : le coffre chiffré de app.js, lu par PATRI (pont/70-patrimoine.js) à chaque dessin ---------- */
const eur = (x, d = 0, s = "") => S.mm ? "••••" : `${x < 0 && Math.abs(x) >= .5 / 10 ** d ? "−" : s && x > 0 ? "+" : ""}${prixf(Math.abs(x), d)} €`;
const SIGNE_D = { EUR: "€", USD: "$", GBP: "£", JPY: "¥" }, NOM_D = { EUR: "Euro", USD: "Dollar", GBP: "Livre", CHF: "Franc suisse", JPY: "Yen" };
const argent = (x, dv = "EUR", d = 2, s = "") => eur(x, d, s).replace("€", SIGNE_D[dv] || esc(dv));
const partsB = (A, nom) => { const T = A.reduce((s, a) => s + Math.max(0, a[1]), 0), q = a => a[1] > 0 ? `${Math.round(a[1] / T * 100)} %` : ""; return `<div class="parts" role="img" aria-label="${esc(nom)} : ${A.filter(q).map(a => `${esc(a[0])} ${q(a)}`).join(", ")}">${A.filter(q).map(a => `<i style="flex:${a[1].toFixed(2)};background:${a[2]}"></i>`).join("")}</div>${A.map(a => `<div class="reg pr"><i style="background:${a[2]}"></i><span>${esc(a[0])}</span><b>${eur(a[1])}</b><em>${q(a)}</em></div>`).join("")}`; };
const COUL5 = ["var(--c-cours)", "var(--c-reseau)", "var(--orange)", "var(--c-perso)", "var(--c-autre)"];
const enParts = (L, nom = k => k) => (L.length > 5 ? [...L.slice(0, 4), ["Autres", L.slice(4).reduce((s, q) => s + q[1], 0)]] : L).map(([k, x], i) => [nom(k), x, COUL5[i]]);
/* La courbe : un point par jour où un solde a changé, à sa vraie date, sur six mois au plus */
const courbeP = (H, net) => {
  const L = pc ? 620 : 362, haut = pc ? 220 : 150, j0 = J(H[0].d), n = Math.max(1, ecart(H[0].d, AUJ)), y = trace(H.map(h => h.x), L, haut - 24, 10), p = H.map((h, i) => [ecart(H[0].d, h.d) / n * L, y[i][1]]), T = [];
  if (n >= 75) for (let i = 0; i < 7; i++) { const d = iso(new Date(j0.getFullYear(), j0.getMonth() + i, 1)); if (d >= H[0].d && d <= AUJ) T.push([ecart(H[0].d, d) / n * L, MC[+d.slice(5, 7) - 1]]); }
  else T.push([0, jm(H[0].d)], [L, "aujourd’hui"]);
  return `<svg class="cp" viewBox="0 0 ${L} ${haut}" role="img" aria-label="Patrimoine depuis le ${jm(H[0].d)}${S.mm ? "" : `, de ${prixf(H[0].x, 0)} à ${prixf(net, 0)} euros`}"><path d="${chemin(p)}L${L} ${haut - 24}L0 ${haut - 24}Z" fill="var(--bleu-doux)"/><path d="${chemin(p)}" fill="none" stroke="var(--bleu)" stroke-width="3" stroke-linejoin="round"/><circle cx="${L - 6}" cy="${p.at(-1)[1].toFixed(1)}" r="6" fill="var(--bleu)" stroke="var(--fond)" stroke-width="2"/>${T.map(([x, t]) => `<text x="${x.toFixed(1)}" y="${haut - 4}" text-anchor="${x < 16 ? "start" : x > L - 16 ? "end" : "middle"}">${t}</text>`).join("")}</svg>`;
};
const moisBarres = m => { const mx = Math.max(m.R, m.D) || 1; return `<div class="rd"><span>Entrées</span><i>${m.R ? `<u style="width:${m.R / mx * 100}%"></u>` : ""}</i><b>${eur(m.R)}</b><span>Dépenses</span><i>${m.D ? `<u class="bas" style="width:${m.D / mx * 100}%"></u>` : ""}</i><b>${eur(m.D)}</b></div>`; };
const ligneOp = o => `<button type="button" class="l op" data-a="patOp" data-k="${esc(o.id)}"><span class="jd">${JOURS[J(o.d).getDay()].slice(0, 3)}.<b class="large">${num(o.d).replace(/\D/g, "")}</b></span><span><b>${esc(o.n)}</b><small>${esc(o.c)}</small></span><b class="${o.m > 0 ? "plus-v" : ""}">${argent(o.m, o.dv, 2, "+")}</b></button>`;
const nomMois = k => `${maj1(MOIS[+k.slice(5) - 1])}${k.slice(0, 4) === AUJ.slice(0, 4) ? "" : " " + k.slice(0, 4)}`;
const motPl = m => m.place ? "placés" : "hors budget";
const lesParts = p => p.q == null ? "" : `, ${p.q.toLocaleString("fr-FR", { maximumFractionDigits: 4 })} part${Math.abs(p.q) >= 2 ? "s" : ""}`;
const bImport = (t, c = "") => `<label class="gros ${c}">${P("envoi")}${t}<input type="file" accept=".csv,.ofx,.qfx,.txt" multiple data-c="releve"></label>`;
const bPat = (a, t, c = "vide", k = "") => `<button type="button" class="gros ${c}" data-a="${a}" ${k ? `data-k="${esc(k)}"` : ""}>${t}</button>`;
const lPat = (a, t) => `<button type="button" class="lien plein" data-a="${a}">${t}${P("droite")}</button>`;
const PATV = [["synthese", "Synthèse"], ["budget", "Budget"], ["comptes", "Comptes"], ["places", "Placements"]];
const VUEP = {
  synthese: () => {
    const d = PATRI.synthese(), m = PATRI.mois(PATRI.moisDe(0)), r = m.R - m.D - m.pl, bouge = d.h.length > 1 && Math.max(...d.h.map(h => h.x)) - Math.min(...d.h.map(h => h.x)) >= 1, e = d.evo;
    return `<div class="p-g"><section><p class="gros-n large">${eur(d.net)}</p>${e ? `<p class="${Math.round(e.x) ? cls(e.x) : ""}" style="font-weight:700">${Math.round(e.x) ? eur(e.x, 0, "+") : "Stable"} ${e.n >= 28 && e.n <= 33 ? "en 30 jours" : `depuis le ${jm(e.d)}`}</p>` : ""}${d.sans.length ? `<p class="alerte">Sans taux de change pour ${esc(d.sans.join(", "))} : ces comptes ne sont pas comptés.</p>` : ""}${bouge ? courbeP(d.h, d.net) : `<p class="muet">Ta courbe se dessine ici dès qu’un solde change.</p>`}</section>
    <section><h2 class="h2">Où il est</h2>${d.par.length > 1 ? partsB(d.par, "Répartition") : d.C.map(c => `<button type="button" class="reg pr" data-a="patCpt" data-k="${esc(c.id)}"><i style="background:${PATRI.TYPES[c.t][1]}"></i><span>${esc(c.n)}</span><b>${c.s == null ? "solde ?" : argent(c.s, c.dv, 0)}</b></button>`).join("")}${d.C.length === 1 ? bPat("patCptN", "Ajouter un autre compte", "vide pat-suite") : ""}</section>
    ${d.ops ? `<section><h2 class="h2">${nomMois(m.m)}</h2>${m.R || m.D || m.pl ? `${moisBarres(m)}<button type="button" class="l" data-a="patV" data-k="budget"><span><b>${r >= 0 ? `Il te reste ${eur(r)}` : m.R ? `${eur(-r)} de plus que tes entrées` : "Aucune entrée pour l’instant"}</b>${m.pl > 0 ? `<small>${eur(m.pl)} déjà ${motPl(m)}</small>` : ""}</span>${chev}</button>` : `<p class="muet">Aucune opération ce mois-ci.</p>${bImport("Importer un relevé", "vide")}`}</section>` : `<section><h2 class="h2">Ton budget</h2><p class="muet">Il se calcule avec le relevé de ton compte courant : entrées, dépenses, abonnements.</p>${bImport("Importer un relevé")}${lPat("patAide", "Où trouver mes relevés")}</section>`}
    <section>${d.but ? `<div class="tete2"><h2 class="h2">Objectif ${eur(d.but)}</h2><button type="button" class="lien" data-a="patBut">Changer</button></div><div class="obj"><i style="width:${borne(d.net / d.but * 100, 0, 100)}%"></i></div><p class="muet">${d.net >= d.but ? "Atteint" : `${Math.max(0, Math.floor(d.net / d.but * 100))} %, encore ${eur(d.but - d.net)}`}</p>` : `<h2 class="h2">Objectif</h2><p class="muet">Un montant à atteindre, et une barre qui dit où tu en es.</p>${bPat("patBut", "Fixer un objectif")}`}</section></div>`;
  },
  budget: () => {
    const i = S.pm || 0, m = PATRI.mois(PATRI.moisDe(i)), mx = Math.max(1, ...m.C.map(q => Math.max(q[1], q[2]))), FX = PATRI.fixes(), T = FX.reduce((s, f) => s + f.x, 0), r = m.R - m.D - m.pl;
    return `<div class="p-m"><button type="button" class="ic" data-a="patM" data-k="1" aria-label="Mois d’avant" ${m.prem && m.m > m.prem ? "" : "disabled"}>${P("gauche")}</button><b class="large">${nomMois(m.m)}</b><button type="button" class="ic" data-a="patM" data-k="-1" aria-label="Mois d’après" ${i ? "" : "disabled"}>${P("droite")}</button></div>${m.decale ? `<p class="muet pat-du">Du ${jm(m.du)} au ${jm(m.au)}</p>` : ""}
    ${!m.prem ? `<div class="p-g"><section><h2 class="h2">Pas encore d’opération</h2><p class="muet">Importe un relevé de ton compte courant : tout se range par catégorie.</p>${bImport("Importer un relevé")}${bPat("patOpN", "En taper une à la main", "vide pat-suite")}${lPat("patAide", "Où trouver mes relevés")}</section></div>` : `<div class="p-g"><section>${moisBarres(m)}<p class="gros-n large">${eur(Math.abs(r))}</p><p class="muet" style="padding-top:0">${r >= 0 ? `reste${m.pl > 0 ? ` après ${eur(m.pl)} ${motPl(m)}` : ""}` : !m.R ? `${m.pl > 0 ? "dépensés ou placés" : "dépensés"}, aucune entrée pour l’instant` : `de plus que tes entrées${m.pl > 0 ? `, avec les ${eur(m.pl)} ${motPl(m)}` : ""}`}</p></section>
    <section><h2 class="h2">Dépenses</h2>${m.C.length ? `<div class="cat">${m.C.map(([c, x, pf]) => `<button type="button" data-a="patCat" data-k="${esc(c)}"><span>${esc(c)}</span><i>${x ? `<u class="${pf && x > pf ? "trop" : ""}" style="width:${(x / mx * 100).toFixed(1)}%"></u>` : ""}${pf ? `<s style="left:${(pf / mx * 100).toFixed(1)}%"></s>` : ""}</i><b>${eur(x)}${pf ? `<small class="${x > pf ? "urgent" : ""}">sur ${eur(pf)}</small>` : ""}</b></button>`).join("")}</div>${m.C.some(q => q[2]) ? "" : `<p class="muet">Touche une catégorie pour voir ses opérations ou lui fixer un plafond.</p>`}` : `<p class="muet">Aucune dépense ce mois-ci.</p>`}</section>
    <section><h2 class="h2">Chaque mois${FX.length ? `, ${eur(T)}` : ""}</h2>${FX.length ? FX.map(f => `<div class="reg pr"><span>${esc(f.n)}</span><em>le ${f.j === 1 ? "1er" : f.j}</em><b>${eur(f.x, 2)}</b></div>`).join("") : `<p class="muet">Loyer, abonnements : ce qui revient s’affiche ici après trois mois de relevés.</p>`}</section>
    <section><h2 class="h2">Opérations</h2>${S.po && m.O.length > 6 ? `<label class="cher">${P("loupe")}<input type="search" id="pat-q" placeholder="Chercher" aria-label="Chercher une opération" value="${esc(S.pq || "")}" autocomplete="off"></label>` : ""}<div id="pat-ops">${listeOps(m)}</div>${bPat("patOpN", "Ajouter une opération", "vide pat-suite")}</section>
    <section>${lPat("patReg", "Régler le budget")}</section></div>`}`;
  },
  comptes: () => {
    const C = PATRI.comptes(), R1 = tab(PAT.d.regles);
    return `<div class="p-g"><section>${C.map(c => `<button type="button" class="cpt" data-a="patCpt" data-k="${esc(c.id)}" style="--c:${PATRI.TYPES[c.t][1]}"><span><b>${esc(c.n)}</b><small>${PATRI.TYPES[c.t][0]}${c.d ? `, au ${jm(c.d)}` : ""}${c.vieux ? '<br><i class="urgent">à mettre à jour</i>' : ""}</small></span><b class="large">${c.s == null ? "solde ?" : argent(c.s, c.dv)}</b></button>`).join("")}</section>
    <section>${bImport("Importer un relevé")}<p class="muet">CSV ou OFX de ta banque, ou relevé Interactive Brokers. Le Hub classe les opérations tout seul.</p>${bPat("patCptN", "Ajouter un compte")}${lPat("patAide", "Où trouver mes relevés")}</section>
    ${R1.length ? `<section><h2 class="h2">Rangé tout seul</h2>${R1.map((r, i) => `<div class="reg pr"><span>${esc(nomMarchand(r.mot))}</span><b>${esc(r.categorie)}</b><button type="button" class="ic" data-a="patRegle" data-k="${i}" aria-label="Ne plus ranger ${esc(r.mot)}">${P("croix")}</button></div>`).join("")}</section>` : ""}
    <section><h2 class="h2">Ton coffre</h2>${tab(PAT.copie?.anciens).length ? `<p class="alerte">Des ajouts faits ici attendent : un autre de tes codes les protège.</p>${bPat("patAncien", "Les retrouver", "")}` : ""}${PAT.etat === "demo" ? '<p class="muet">Avec ton dépôt connecté, tes comptes sont chiffrés avec un code à toi.</p>' : `<p class="muet">Chiffré avec ton code, qui n’est enregistré nulle part.</p>${lPat("patFerme", "Verrouiller")}${lPat("patCode", "Changer le code")}`}${lPat("patCopie", "Télécharger une copie")}</section></div>`;
  },
  places: () => {
    const p = PATRI.places(), mx = Math.max(1, p.L[0]?.e || 0);
    if (!p.L.length) return `<div class="p-g"><section><h2 class="h2">Pas encore de placement</h2><p class="muet">Ton relevé Interactive Brokers (CSV, en anglais) remplit cette page d’un coup. Sinon, ajoute tes lignes une par une.</p>${bImport("Importer un relevé")}${bPat("patPosN", "Ajouter une ligne", "vide pat-suite")}${lPat("patAide", "Où trouver mes relevés")}</section></div>`;
    return `<div class="p-g"><section><p class="gros-n large">${eur(p.T)}</p>${p.g != null ? `<p class="${cls(p.g)}" style="font-weight:700">${eur(p.g, 0, "+")} ${p.g >= 0 ? "de gain" : "de perte"}${p.pc != null ? `, ${p.pc >= 0 ? "+" : "−"}${prixf(Math.abs(p.pc), Math.abs(p.pc) < 10 ? 1 : 0)} %` : ""}</p>` : ""}${p.d ? `<p class="muet">Aux cours du ${jm(p.d)}</p>` : ""}${p.neufs.length ? bPat("patCours", `Passer ${p.neufs.length === p.L.length ? "tout" : pl(p.neufs.length, "ligne")} aux cours du ${jm(p.neufs.reduce((a, q) => q.neuf.date_cours > a ? q.neuf.date_cours : a, ""))}`) : ""}</section>
    <section><h2 class="h2">Tes lignes</h2><div class="cat pos">${p.L.map(q => `<button type="button" data-a="patPos" data-k="${esc(q.k)}"><span>${esc(q.n)}<small>${esc(q.s)}${lesParts(q)}</small></span><i>${q.e > 0 ? `<u style="width:${(q.e / mx * 100).toFixed(1)}%"></u>` : ""}</i><b>${eur(q.e)}</b></button>`).join("")}</div>${bPat("patPosN", "Ajouter une ligne", "vide pat-suite")}</section>
    ${p.ty.length > 1 ? `<section><h2 class="h2">Par type</h2>${partsB(enParts(p.ty), "Types")}</section>` : ""}<section><h2 class="h2">Par devise</h2>${partsB(enParts(p.dv, k => NOM_D[k] || k), "Devises")}</section></div>`;
  }
};
const listeOps = m => {
  const q = sans(S.po ? S.pq || "" : "").trim(), L = q ? m.O.filter(o => sans(`${o.n} ${o.l} ${o.c}`).includes(q)) : m.O;
  return L.slice(0, S.po ? 300 : 6).map(ligneOp).join("") + (!L.length ? `<p class="muet">${q ? "Rien à ce nom ce mois-ci." : "Aucune opération ce mois-ci."}</p>` : L.length > 6 && !S.po ? `<button type="button" class="gros vide" data-a="patO" style="margin-top:12px">Voir les ${L.length}</button>` : "");
};

/* ---------- les états du coffre ---------- */
const codeP = (id, t, neuf) => `<label class="ligne-c"><span>${t}</span><input type="password" id="${id}" autocomplete="${neuf ? "new" : "current"}-password" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" required></label>`;
const motHL = () => ({ jeton: "Jeton refusé", acces: "Accès refusé", github: "GitHub ne répond pas" })[PONT.synchro().q] || "Hors ligne"; // pourquoi le dépôt n'a pas été lu
const COFFRE = {
  chargement: () => `<p class="muet" role="status">Lecture de ton coffre…</p>`,
  erreur: () => `<h2 class="h2">Lecture impossible</h2><p>${PAT.erreur === "Pas de connexion" ? "Tu es hors ligne, et cet appareil n’a pas encore de copie de ton coffre." : esc(PAT.erreur)}</p>${bPat("patRelit", "Réessayer", "pat-suite")}`,
  absent: () => `<h2 class="h2">Crée ton coffre</h2><p>Tes comptes, ton budget et tes placements, chiffrés sur cet appareil avant d’aller dans ton dépôt privé. Sans ton code, personne ne peut les lire, même avec ton jeton GitHub.</p><p class="alerte"><span><b>Si tu l’oublies, les données sont perdues.</b> Il faudra réimporter tes relevés.</span></p>${PAT.clair ? "<p>Un fichier non chiffré a été trouvé : il sera chiffré avec ce code.</p>" : ""}<form data-f="creer">${codeP("pat-c1", "Code, 8 caractères au moins", 1)}${codeP("pat-c2", "Le même code, encore une fois", 1)}<p class="alerte" id="pat-err" role="alert"></p><button type="submit" class="gros">Créer le coffre</button></form>`,
  ferme: () => `<h2 class="h2">Tape ton code</h2><p>Ton coffre est chiffré. Le code reste sur cet appareil le temps de la session.</p>${PAT.horsLigne ? `<p class="alerte">${motHL()} : voici la dernière copie gardée ici.</p>` : ""}<form data-f="ouvrir">${codeP("pat-c1", "Code du patrimoine")}<p class="alerte" id="pat-err" role="alert"></p><button type="submit" class="gros">Ouvrir</button></form>`
};
const FORMP = {
  creer: () => { const a = $("#pat-c1").value; if (a.length < 8) return "8 caractères au moins."; if (a !== $("#pat-c2").value) return "Les deux codes sont différents."; patCreer(a); return ""; },
  ouvrir: async () => { const s = await patOuvrir($("#pat-c1").value); if (!s && tab(PAT.copie?.anciens).length) dire("Des ajouts faits ici attendent ton autre code. Va dans Comptes, tout en bas."); return s; },
  changer: () => { const a = $("#pat-n1").value; if (a.length < 8) return "8 caractères au moins."; if (a !== $("#pat-n2").value) return "Les deux codes sont différents."; return patNouveauCode(a).then(() => { fermer(); dire("Code changé, ton coffre est rechiffré"); return ""; }); },
  ancien: async () => { if (!await patRetrouver($("#pat-n1").value)) return "Ce code ne les ouvre pas."; fermer(); redessine(); dire("Tes ajouts ont retrouvé leur place"); return ""; }
};
racine.addEventListener("submit", async e => {
  const f = e.target, k = f.dataset.f; if (!FORMP[k]) return; e.preventDefault(); const b = $("[type=submit]", f), er = $("#pat-err", f), t = b.textContent; er.textContent = ""; b.disabled = true; b.textContent = "Un instant…"; await new Promise(r => setTimeout(r, 30));
  let s; try { s = await FORMP[k](); } catch (x) { s = x.message; } b.disabled = false; b.textContent = t;
  if (s) { er.textContent = s.replace(/'/g, "’"); const c = $("input", f); if (!doigt) c.focus(); c.select?.(); return; } $$("input", f).forEach(i => i.value = ""); if (k === "ouvrir" || k === "creer") PAGES.at(-1)?.redessine?.();
});
const peindreEtatP = () => { // rien à dire quand tout est enregistré
  const z = $("#pat-etat"); if (!z) return; const q = PAT.etat === "ouvert" && PAT.attente;
  z.innerHTML = PAT.etat === "demo" ? '<p class="ex">Exemple avec des chiffres inventés</p>' : PAT.etat === "ouvert" && PAT.autreCode ? '<p class="pat-et"><span class="sync souci">Code changé sur un autre appareil</span><button type="button" class="lien" data-a="patFerme">Taper le nouveau</button></p>' : q && PAT.erreur ? `<p class="pat-et"><span class="sync souci">${PAT.garde ? "Pas encore envoyé, gardé ici" : "Pas encore envoyé, garde l’app ouverte"}</span><button type="button" class="lien" data-a="patEnvoie">Réessayer</button></p>` : PAT.etat === "ouvert" && PAT.horsLigne ? `<p class="pat-et"><span class="sync">${motHL()}, dernière copie connue</span></p>` : "";
};
const pagePatrimoine = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-pat"></div>`, "", "Patrimoine"); p.classList.add("racine"); p.pat = 1;
  p.redessine = () => {
    const z = $("#p-pat", p), y = z.scrollTop, la = ["ouvert", "demo"].includes(PAT.etat), vide = la && !tab(PAT.d.comptes).length;
    z.innerHTML = `<div class="tete2"><h1 class="titre large">Patrimoine</h1>${la && !vide ? `<button type="button" class="ic" data-a="patOeil" aria-pressed="${!!S.mm}" aria-label="Masquer les montants">${P(S.mm ? "oeilx" : "oeil")}</button>` : ""}</div><div id="pat-etat"></div>${!la ? `<div class="coffre">${(COFFRE[PAT.etat] || COFFRE.chargement)()}</div>` : vide ? `<div class="coffre"><h2 class="h2">Commence par un compte</h2><p>Un relevé de ta banque remplit tout d’un coup : le solde, les opérations, les catégories. Tu peux aussi taper un solde à la main.</p>${bImport("Importer un relevé")}${bPat("patCptN", "Ajouter un compte", "vide pat-suite")}${lPat("patAide", "Où trouver mes relevés")}</div>`
      : `<div class="choix" role="group" aria-label="Vue">${PATV.map(([k, n]) => `<button type="button" data-a="patV" data-k="${k}" aria-pressed="${S.pa === k}">${n}</button>`).join("")}</div>${VUEP[VUEP[S.pa] ? S.pa : "synthese"]()}`}`; z.scrollTop = y; peindreEtatP();
  };
  const lire = async force => { await patCharger(force); if (!p.isConnected) return; p.redessine(); if (pc && PAT.etat === "ferme" && PAGES.at(-1) === p) $("#pat-c1", p)?.focus(); };
  p.relit = () => { PAT.etat = "inconnu"; p.redessine(); lire(true); };
  p.redessine(); if (["inconnu", "erreur"].includes(PAT.etat)) lire(PAT.etat === "erreur"); else if (PAT.etat === "chargement") { const t = setInterval(() => { if (PAT.etat !== "chargement") { clearInterval(t); if (p.isConnected) p.redessine(); } }, 200); } else voirAilleurs();
};
const pageP = () => PAGES.at(-1)?.pat ? PAGES.at(-1) : null;
PATRI.change = reuni => { peindreEtat(); const p = pageP(); if (!p) return; reuni && !$("input:focus", p) ? p.redessine() : peindreEtatP(); };
PATRI.page = () => !!pageP() && ["ouvert", "demo"].includes(PAT.etat);
/* un autre appareil a pu écrire : on regarde en arrivant sur la page, une fois par minute au plus */
const voirAilleurs = async () => { if (!PAT.horsLigne && Date.now() - (PATRI.vuLe || 0) < 6e4) return; PATRI.vuLe = Date.now(); await patRelire() ? PATRI.change(true) : peindreEtatP(); };
addEventListener("online", () => { if (pageP()) voirAilleurs(); });
document.addEventListener("visibilitychange", () => {
  const a = racine.activeElement; if (document.hidden) { if (a?.dataset?.p) a.blur(); } else if (pageP()) voirAilleurs(); // l'app se ferme pendant une saisie : elle est enregistrée
}, { signal: FIN.signal });

/* ---------- une modification : enregistrée tout de suite, avec retour en arrière ---------- */
const noterP = (t, f) => { S.pver = PATRI.v; const av = photo(); S.pver = PATRI.modifier(f); garder(); redessine(); dire(t, av); };
const nb = v => { const n = nombre(v); return n == null || !isFinite(n) ? null : n; }, enChamp = x => x == null ? "" : String(PATRI.arr(x)).replace(".", ",");
const enMontant = x => x == null ? "" : x.toLocaleString("fr-FR", { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 }).replace(/\s/g, " ");
const erreurP = m => { const z = $("#pat-e", F); if (z) { z.textContent = m; z.hidden = !m; } };
const champM = (id, v, dv = "EUR", signe) => `<label class="pat-m"><input class="large" id="${id}" data-p="${id}" inputmode="decimal" placeholder="${S.mm && v != null ? "••••" : "0"}" value="${S.mm ? "" : enMontant(v)}" aria-label="Montant" autocomplete="off" enterkeyhint="done"><b class="large">${SIGNE_D[dv] || esc(dv)}</b>${signe ? `<button type="button" class="pa" data-a="patSigne" data-k="${id}" aria-label="Changer le signe">+/−</button>` : ""}</label>`;
const ligneT = (id, t, v = "", plus = "") => `<label class="ligne-c"><span>${t}</span><input type="text" id="${id}" data-p="${id}" value="${esc(v)}" autocomplete="off" ${plus}></label>`;
const regS = (id, t, L, v) => `<label class="reg"><span>${t}</span><b>${esc(L.find(q => String(q[0]) === String(v))?.[1] ?? "")}</b>${P("bas")}<select id="${id}" data-p="${id}" aria-label="${t}">${L.map(([k, n]) => `<option value="${esc(k)}" ${String(k) === String(v) ? "selected" : ""}>${esc(n)}</option>`).join("")}</select></label>`;
const regD = (id, t, v) => `<label class="reg"><span>${t}</span><b>${maj1(court(v))}</b>${P("bas")}<input type="date" id="${id}" data-p="${id}" value="${v}" max="${AUJ}" aria-label="${t}"></label>`;
const bascP = (id, t, s, la) => `<label class="reg pat-b"><span><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span><input type="checkbox" switch class="sw" id="${id}" data-p="${id}" ${la ? "checked" : ""}></label>`;
const deuxP = (a, b, k) => `<div class="choix" role="group">${[a, b].map(([v, n]) => `<button type="button" data-a="patSens" data-k="${v}" aria-pressed="${k === v}">${n}</button>`).join("")}</div>`;
const DEVISES = v => [...new Set(["EUR", "USD", "GBP", "CHF", "JPY", "CAD", v].filter(Boolean))].map(k => [k, NOM_D[k] ? `${NOM_D[k]} (${k})` : k]);

/* une opération : à la main, tout se change ; venue d'un relevé, seule sa catégorie se change */
let OP = null;
const feuilleOp = id => {
  const o = id && PATRI.opDe(id), C = PATRI.comptes(), L = C.map(c => [c.id, c.n]), cats = PATRI.cats().map(c => [c, c]); if (id && !o) return fermer(); if (!C.length) return feuilleCpt();
  const der = [...comptesBudget()].find(i => C.some(c => c.id === i)) || C[0].id; OP = o ? { ...o } : { m: -1, c: "Autre", d: AUJ, cpt: der, solde: PATRI.comptes().find(c => c.id === der).s != null }; const dv = o?.dv || C.find(c => c.id === OP.cpt).dv, z = o && !S.mm ? PATRI.semblables(o.id, o.c) : { n: 0 };
  feuille(`${fTete(o ? o.main ? "Ton opération" : maj1(long(o.d)) : "Nouvelle opération")}<div class="f-corps">${o && !o.main ? `<p class="gros-n large ${o.m > 0 ? "plus-v" : ""}">${argent(o.m, o.dv, 2, "+")}</p><p class="pat-lib">${esc(o.n)}</p><p class="muet">${o.l !== o.n ? `${esc(o.l)}<br>` : ""}${esc(C.find(c => c.id === o.cpt)?.n || "")}, d’après ton relevé</p>` : `${deuxP(["-", "Dépense"], ["+", "Entrée"], OP.m > 0 ? "+" : "-")}${champM("poM", o && Math.abs(o.m), dv)}${ligneT("poN", "Quoi", o?.n, `maxlength="80" enterkeyhint="done" placeholder="Courses, loyer, remboursement"`)}`}
  <div class="pat-regs">${regS("poC", "Catégorie", cats, OP.c)}${o && !o.main ? "" : `${regD("poD", "Date", OP.d)}${C.length > 1 ? regS("poK", "Compte", L, OP.cpt) : ""}${bascP("poS", "Reporter sur le solde", o ? "" : "À couper si ton solde en tient déjà compte", OP.solde)}`}</div>
  ${z.n ? bPat("patSembl", `Ranger aussi ${pl(z.n, "autre")} « ${esc(nomMarchand(z.mot))} » ici`, "vide pat-suite", o.id) : ""}<p class="alerte" id="pat-e" hidden></p>${o ? `<div class="duo une"><button type="button" class="sup" data-a="patOpS" data-k="${esc(o.id)}">Supprimer</button></div>` : bPat("patOpOk", "Ajouter", "pat-suite")}</div>`, { nom: "Opération", haute: doigt && !o }); if (o) REFAIRE = () => feuilleOp(id); else if (pc) $("#poM").focus({ preventScroll: true });
};
const lireOp = () => { const m = nb($("#poM").value), n = $("#poN").value.trim(); if (!m) { erreurP("Il manque le montant."); return null; } return { m: (OP.m > 0 ? 1 : -1) * PATRI.cent(Math.abs(m)), n, c: OP.c, date: OP.d, compte: OP.cpt, solde: OP.solde }; };
const changeOp = (t, ch) => { Object.assign(OP, ch); if (OP.id) noterP(t, d => PATRI.changerOp(d, OP.id, ch)); };

/* un compte : son nom, sa sorte, son solde */
let CP = null;
const feuilleCpt = id => {
  const c = id && PATRI.comptes().find(x => x.id === id); if (id && !c) return fermer(); CP = c ? { ...c } : { t: "courant", dv: "EUR", d: AUJ }; const O = c ? tab(PAT.d.operations).filter(o => o.compte === id).sort((a, b) => b.date.localeCompare(a.date)) : [], np = c ? PAT.d.positions.filter(p => p.compte === id).length : 0;
  feuille(`${fTete(c ? c.n : "Nouveau compte")}<div class="f-corps">${c ? "" : ligneT("pcN", "Nom", "", `maxlength="40" enterkeyhint="next" placeholder="Compte courant, Livret A"`)}<p class="etiq">Solde</p>${champM("pcS", c?.s, CP.dv, 1)}<div class="choix" role="group" aria-label="Sorte de compte">${Object.entries(PATRI.TYPES).map(([k, [n]]) => `<button type="button" data-a="patSorte" data-k="${k}" aria-pressed="${CP.t === k}">${n}</button>`).join("")}</div>
  <div class="pat-regs">${regD("pcD", "Solde du", CP.d || AUJ)}${regS("pcV", "Devise", DEVISES(CP.dv), CP.dv)}</div><p class="alerte" id="pat-e" hidden></p>${c ? ligneT("pcN", "Nom", c.n, 'maxlength="40" enterkeyhint="done"') : bPat("patCptOk", "Ajouter", "pat-suite")}
  ${np ? `<button type="button" class="lien plein" data-a="patVoirP">${pl(np, "placement")} dans ce compte${P("droite")}</button>` : ""}${O.length ? `<p class="etiq">Dernières opérations</p>${O.slice(0, 8).map(o => ligneOp(PATRI.op(o))).join("")}` : ""}${c ? `<div class="duo une"><button type="button" class="sup" data-a="patCptS" data-k="${esc(c.id)}">Supprimer ce compte</button></div>` : ""}</div>`, { nom: c ? c.n : "Nouveau compte", haute: doigt && !c }); if (c) REFAIRE = () => feuilleCpt(id); else if (pc) $("#pcN").focus({ preventScroll: true });
};
const changeCpt = (t, ch) => { Object.assign(CP, ch); if (CP.id) noterP(t, d => { const c = PATRI.compte(d, CP.id), K = { n: "nom", t: "type", s: "solde", d: "solde_date", dv: "devise" }; for (const k in ch) c[K[k]] = ch[k]; if ("s" in ch && !("d" in ch)) { c.solde_date = PATRI.auj(); CP.d = c.solde_date; } }); };

/* une ligne de placement */
let PO = null;
const feuillePos = k => {
  const q = k && PATRI.places().L.find(p => p.k === k), C = PATRI.comptes().filter(c => c.t === "courtage"); if (k && !q) return fermer(); PO = q ? { k, dv: q.dv, solde: 1 } : { dv: "EUR", cpt: C[0]?.id || "", s: "", t: "Actions", solde: C[0] ? 0 : 1 };
  const T = q ? PATRI.places().T : 0;
  feuille(`${fTete(q ? q.n : "Nouvelle ligne")}<div class="f-corps">${q ? `<p class="gros-n large">${argent(q.v ?? 0, q.dv, 2)}</p>${q.g != null ? `<p class="${cls(q.g)}" style="font-weight:700">${argent(q.g, q.dv, 2, "+")} ${q.g >= 0 ? "de gain" : "de perte"}</p>` : ""}<p class="muet">${[esc(q.s), T > 0 ? `${Math.round(q.e / T * 100)} % de tes placements` : "", q.d ? `au cours du ${jm(q.d)}` : ""].filter(Boolean).join(", ")}</p>${q.j != null ? `<button type="button" class="reg pr" ${VK.has(q.s) ? `data-a="val" data-k="${esc(q.s)}"` : "disabled"}><span>Sur 1 jour, le ${jm(q.jd)}</span><b class="${cls(q.j)}">${pct(q.j)}</b>${VK.has(q.s) ? P("droite") : ""}</button>` : ""}` : `${ligneT("ppN", "Quoi", "", 'maxlength="60" enterkeyhint="next" placeholder="Nom ou symbole"')}<div class="pastilles" id="ppL"></div>`}
  ${q && q.q == null ? "" : `<div class="pat-2">${ligneT("ppQ", "Parts", enChamp(q?.q), 'inputmode="decimal"')}${ligneT("ppP", `Cours (${SIGNE_D[PO.dv] || esc(PO.dv)})`, enChamp(q?.p), 'inputmode="decimal"')}</div>${ligneT("ppR", "Prix payé par part, si tu le connais", S.mm ? "" : enChamp(q?.c != null && q.q ? Math.round(q.c / q.q * 1e4) / 1e4 : null), `inputmode="decimal" placeholder="${S.mm && q?.c != null ? "••••" : ""}"`)}`}
  <div class="pat-regs">${q ? "" : `${regS("ppV", "Devise", DEVISES(PO.dv), PO.dv)}${regS("ppK", "Compte", [...C.map(c => [c.id, c.n]), ["", "Nouveau compte"]], PO.cpt)}`}${q && q.q == null ? "" : bascP("ppS", "Reporter sur le solde", q ? "Le solde du compte suit la valeur" : "À couper si le solde du compte la compte déjà", PO.solde)}</div>
  <p class="alerte" id="pat-e" hidden></p>${q ? `<div class="duo une"><button type="button" class="sup" data-a="patPosS" data-k="${esc(q.k)}">Supprimer</button></div>` : bPat("patPosOk", "Ajouter", "pat-suite")}</div>`, { nom: q ? q.n : "Nouvelle ligne", haute: doigt && !q }); if (q) REFAIRE = () => feuillePos(k); else if (pc) $("#ppN").focus({ preventScroll: true });
};
const changePos = (t, ch) => noterP(t, d => PATRI.changerPos(d, PO.k, ch, PO.solde));

/* une catégorie : ses opérations du mois, son plafond */
const feuilleCat = c => {
  const m = PATRI.mois(PATRI.moisDe(S.pm || 0)), x = m.C.find(q => q[0] === c)?.[1] || 0, moy = PATRI.moyenne(c), L = m.O.filter(o => o.c === c);
  feuille(`${fTete(c)}<div class="f-corps"><p class="gros-n large">${eur(x)}</p><p class="muet" style="padding-top:0">en ${nomMois(m.m).toLowerCase()}${moy != null ? `, ${eur(moy)} par mois en moyenne` : ""}</p>${ligneT("pfM", "Plafond par mois, en euros", S.mm ? "" : enMontant(PATRI.plafond(c) || null), `inputmode="decimal" enterkeyhint="done" placeholder="${S.mm && PATRI.plafond(c) ? "••••" : "Aucun"}" data-k="${esc(c)}"`)}${L.length ? `<p class="etiq">${pl(L.length, "opération")}</p>${L.map(ligneOp).join("")}` : '<p class="muet">Aucune opération ce mois-ci.</p>'}</div>`, { nom: c }); REFAIRE = () => feuilleCat(c);
};
const feuilleBut = () => { const b = +PAT.d.perso?.objectif || 0; feuille(`${fTete(b ? "Ton objectif" : "Fixer un objectif")}<div class="f-corps">${champM("pbM", b || null)}<p class="muet">Il se compare au total de tes comptes.</p><p class="alerte" id="pat-e" hidden></p>${bPat("patButOk", "Enregistrer", "")}${b ? `<div class="duo une"><button type="button" class="sup" data-a="patButS">Retirer l’objectif</button></div>` : ""}</div>`, { nom: "Objectif" }); if (pc || !b) $("#pbM").focus({ preventScroll: true }); };
/* les règles du budget : début du mois, comptes comptés, catégories à part */
const feuilleReg = () => {
  const p = persoPat(), jp = jourPaieSuggere(), K = comptesBudget(), G = (t, L) => `<section class="grp"><h3 class="h2">${t}</h3><div>${L}</div></section>`, sw = (id, k, n, la) => `<label class="rgl"><span><b>${esc(n)}</b></span><input type="checkbox" switch class="sw" data-p="${id}" data-k="${esc(k)}" ${la ? "checked" : ""}></label>`;
  feuille(`${fTete("Régler le budget")}<div class="f-corps">${G("Le mois", `<label class="rgl"><span><b>Commence le</b></span><em>${jourDebut() === 1 ? "1er" : jourDebut()}</em>${P("bas")}<select data-p="prJ" aria-label="Le mois commence le">${opts(Array.from({ length: 28 }, (_, i) => [i + 1, i ? i + 1 : "1er"]), jourDebut())}</select></label>`)}${jp && jp > 1 && jp !== jourDebut() ? `<p class="muet">Ton plus gros revenu arrive vers le ${jp}.</p>${bPat("patJour", `Commencer le ${jp}`, "vide", String(jp))}` : ""}
  ${G("Comptes comptés", PATRI.comptes().map(c => sw("prK", c.id, c.n, K.has(c.id))).join(""))}
  ${G("À part", PATRI.cats().map(c => sw("prH", c, c, p.hors_budget.includes(c))).join(""))}<p class="muet">Ni dépense ni entrée : de l’argent qui change de poche, comme l’épargne ou un virement entre tes comptes.</p>
  ${G("Tes catégories", tab(p.categories).map((c, i) => `<div class="rgl"><span><b>${esc(c.nom)}</b></span><button type="button" class="ic" data-a="patCatS" data-k="${i}" aria-label="Supprimer ${esc(c.nom)}">${P("croix")}</button></div>`).join("") + `<div class="rgl"><input type="text" id="prC" data-p="prC" maxlength="30" placeholder="Nouvelle catégorie" aria-label="Nouvelle catégorie" enterkeyhint="done" autocomplete="off"><button type="button" class="lien" data-a="patCatN">Ajouter</button></div>`)}</div>`, { nom: "Régler le budget", haute: true }); REFAIRE = feuilleReg;
};
const refaitP = () => { const f = REFAIRE; if (f && F.classList.contains("la")) refaire(f, $(".f-corps", F)?.scrollTop || 0); }; // la feuille ouverte suit

/* ---------- importer un relevé : on vérifie avant d'écrire ---------- */
let IM = null; const FILE = [];
const suivantP = async () => {
  if (!FILE.length) return; const f = FILE.shift(); let q = null; try { q = await PATRI.lire(f); } catch (x) { dire(`« ${f.name} » : ${x.message}`); return setTimeout(suivantP, 2500); }
  if (!q) { dire(`« ${f.name} » n’est pas un relevé CSV ou OFX.`); return FILE.length ? setTimeout(suivantP, 2500) : 0; }
  IM = { q, id: PATRI.compteDe(q), t: "courant" }; feuilleImport();
};
PATRI.deposer = L => { FILE.push(...L); suivantP(); };
const versCompte = types => { const C = PATRI.comptes().filter(c => types.includes(c.t)); return `<div class="pat-regs">${regS("piK", "Compte", [...C.map(c => [c.id, c.n]), ["", "Nouveau compte"]], IM.id)}</div>${IM.id ? "" : `${ligneT("piN", "Nom du nouveau compte", IM.q.sorte === "ibkr" ? "Interactive Brokers" : IM.n || "Compte courant", 'maxlength="40"')}${IM.q.sorte === "ibkr" ? "" : `<div class="choix" role="group">${["courant", "epargne", "autre"].map(k => `<button type="button" data-a="patSorteI" data-k="${k}" aria-pressed="${IM.t === k}">${PATRI.TYPES[k][0]}</button>`).join("")}</div>`}`}`; };
const feuilleImport = () => {
  const { q } = IM, y = F.classList.contains("la") ? $(".f-corps", F)?.scrollTop || 0 : 0; let h;
  if (q.sorte === "ibkr") {
    const I = q.I, nav = PATRI.navIbkr(I), base = I.base || "EUR", ok = I.positions.length || nav != null;
    h = ok ? `<p class="gros-n large">${nav != null ? argent(nav, base) : pl(I.positions.length, "ligne")}</p><p class="muet" style="padding-top:0">${[pl(I.positions.length, "ligne"), I.cash != null ? `${argent(I.cash, base)} de liquidités` : "", I.date ? `au ${jm(I.date)}` : ""].filter(Boolean).join(", ")}</p>${I.positions.slice(0, 6).map(p => `<div class="reg pr"><span>${esc(p.nom || p.symbole)}</span><b>${argent(p.valeur || 0, p.devise, 0)}</b></div>`).join("")}${versCompte(["courtage"])}<p class="muet">Les lignes de ce compte sont remplacées par celles du relevé, et la valeur nette devient son solde.</p>${bPat("patImpOk", "Mettre à jour", "")}`
      : `<p>Ce fichier n’a ni positions ni valeur nette. Exporte le relevé d’activité (Activity Statement) au format CSV, en anglais.</p>${lPat("patAide", "Où trouver mes relevés")}`;
  } else {
    const O = [...q.R.ops].sort((a, b) => b.date.localeCompare(a.date)), n = O.length ? IM.id ? PATRI.neuves(q.R.ops, IM.id) : O.length : 0, E = q.P && PATRI.entetes(q.P), col = (r, t) => regS("piC" + r, t, [[-1, "Aucune"], ...E.map((x, i) => [i, x])], q.P.cols[r]);
    if (IM.s == null) IM.s = PATRI.soldeDepasse(q, IM.id) ? "" : enMontant(q.R.solde); if (!O.length && q.P) IM.col = 1;
    h = `<p class="pat-lib">${esc(q.nom)}</p>${O.length ? `<p class="muet">${pl(O.length, "opération")}, ${O[0].date === O.at(-1).date ? `le ${jm(O[0].date)}` : `du ${jm(O.at(-1).date)} au ${jm(O[0].date)}`}</p>${O.slice(0, 3).map(o => `<div class="reg pr"><span>${esc(nettoyerLib(o.libelle))}</span><b class="${o.montant > 0 ? "plus-v" : ""}">${argent(o.montant, q.R.devise, 2, "+")}</b></div>`).join("")}` : `<p class="alerte">Aucune opération lisible. Dis où sont la date et le montant.</p>`}
    ${q.P ? IM.col ? `<div class="pat-regs">${col("date", "Date")}${col("libelle", "Libellé")}${col("montant", "Montant")}${col("debit", "Débit")}${col("credit", "Crédit")}${col("solde", "Solde")}</div>` : lPat("patCols", "Corriger les colonnes") : ""}
    ${versCompte(["courant", "epargne", "autre"])}${ligneT("piS", "Solde du compte aujourd’hui, si tu le connais", IM.s, 'inputmode="decimal"')}<p class="muet">${O.length - n ? `${pl(O.length - n, "opération est", "opérations sont")} déjà là, rien ne sera compté deux fois. ` : ""}Aucun numéro de compte n’est gardé.</p>${bPat("patImpOk", n ? `Importer ${pl(n, "opération")}` : IM.s ? "Mettre le solde à jour" : "Rien de nouveau", "")}`;
  }
  feuille(`${fTete(q.sorte === "ibkr" ? "Interactive Brokers" : "Importer un relevé")}<div class="f-corps">${h}</div>`, { nom: "Importer un relevé", ferme: () => { IM = null; if (FILE.length) setTimeout(suivantP, 400); } }); $(".f-corps", F).scrollTop = y;
};

Object.assign(ACT, {
  patV: b => { S.pa = b.dataset.k; garder(); $("#p-pat").scrollTop = 0; PAGES.at(-1).redessine(); }, patOeil: () => { S.mm = S.mm ? 0 : 1; garder(); PAGES.at(-1).redessine(); },
  patM: b => { S.pm = Math.max(0, (S.pm || 0) + +b.dataset.k); S.po = 0; S.pq = ""; garder(); PAGES.at(-1).redessine(); }, patO: () => { S.po = 1; S.pq = ""; PAGES.at(-1).redessine(); },
  patRelit: () => pageP()?.relit(), patEnvoie: () => { patEnvoyer(); $("#pat-etat .sync")?.replaceChildren("Envoi…"); },
  patOp: b => { empiler(); feuilleOp(b.dataset.k); }, patOpN: () => feuilleOp(), patCpt: b => { empiler(); feuilleCpt(b.dataset.k); }, patCptN: () => feuilleCpt(), patPos: b => { empiler(); feuillePos(b.dataset.k); }, patPosN: () => feuillePos(), patCat: b => feuilleCat(b.dataset.k), patBut: () => feuilleBut(), patReg: () => feuilleReg(),
  patSens: b => { $$("[data-a=patSens]", F).forEach(x => x.setAttribute("aria-pressed", x === b)); const m = (b.dataset.k === "+" ? 1 : -1) * Math.abs(OP.m); if (OP.id) return m !== OP.m && changeOp("Enregistré", { m }); OP.m = m; devineCat(); },
  patOpOk: () => { const q = lireOp(); if (!q) return; const dep = S.pm; fermer(); noterP(q.m < 0 ? "Dépense ajoutée" : "Entrée ajoutée", d => PATRI.creerOp(d, q)); if (dep) { S.pm = 0; redessine(); } },
  patOpS: b => { const id = b.dataset.k; FP.length ? depiler() : fermer(); noterP("Opération supprimée", d => PATRI.oterOp(d, id)); refaitP(); },
  patSembl: b => { const { mot } = PATRI.semblables(b.dataset.k, OP.c), c = OP.c; noterP(`« ${nomMarchand(mot)} » va maintenant dans ${c}`, d => PATRI.regle(d, mot, c)); refaitP(); },
  patRegle: b => { const i = +b.dataset.k; noterP("Règle retirée", d => d.regles.splice(i, 1)); },
  patSigne: b => { const i = $("#" + b.dataset.k), n = nb(i.value); if (!n) { i.value = i.value.trim() ? "" : "-"; i.focus(); } else { i.value = enMontant(-n); i.dispatchEvent(new Event("change", { bubbles: true })); } },
  patSorte: b => { $$("[data-a=patSorte]", F).forEach(x => x.setAttribute("aria-pressed", x === b)); changeCpt("Enregistré", { t: b.dataset.k }); },
  patCptOk: () => { const n = $("#pcN").value.trim(), v = $("#pcS").value.trim(), s = nb(v); if (!n) return erreurP("Il manque le nom."); if (v && s == null) return erreurP("Ce solde n’est pas un nombre."); const q = CP; fermer(); noterP(`${n} ajouté`, d => PATRI.creerCompte(d, { nom: n, type: q.t, devise: q.dv, solde: s == null ? null : PATRI.cent(s), date: q.d })); },
  patCptS: b => { // deux appuis : tout ce que le compte contient part avec lui
    const id = b.dataset.k, n = PAT.d.operations.filter(o => o.compte === id).length, m = PAT.d.positions.filter(p => p.compte === id).length; if (!b.dataset.sur && (n || m)) { b.dataset.sur = 1; b.textContent = `Supprimer aussi ${[n && pl(n, "opération"), m && pl(m, "placement")].filter(Boolean).join(" et ")} ?`; return; }
    const nom = CP.n; fermer(); noterP(`${nom} supprimé`, d => PATRI.oterCompte(d, id));
  },
  patVoirP: () => { fermer(); ACT.patV({ dataset: { k: "places" } }); },
  patPosOk: () => {
    const n = $("#ppN").value.trim(), q = nb($("#ppQ").value), p = nb($("#ppP").value), r = nb($("#ppR").value); if (!n) return erreurP("Il manque le nom."); if (!(q > 0)) return erreurP("Il manque le nombre de parts."); if (!(p > 0)) return erreurP("Il manque le cours.");
    const z = PO, s = z.s && z.nom === n ? z.s : n.toUpperCase().slice(0, 24); fermer();
    noterP(`${n} ajouté`, d => { const id = z.cpt || PATRI.creerCompte(d, { nom: "Bourse", type: "courtage", devise: "EUR", solde: 0 }).id; PATRI.creerPos(d, { compte: id, s, n, t: z.t, dv: z.dv, q, p, c: r > 0 ? PATRI.cent(r * q) : null, d: z.s && z.p === p ? z.d : null, solde: z.solde }); });
  },
  patPosS: b => { const k = b.dataset.k; fermer(); noterP("Ligne supprimée", d => PATRI.oterPos(d, k)); },
  patProp: b => { const t = PO.L[+b.dataset.k]; Object.assign(PO, t, { nom: t.n }); $("#ppN").value = t.n; $("#ppP").value = enChamp(t.p); $("#ppV").value = t.dv; choixVu($("#ppV")); $("#ppP").previousElementSibling.textContent = `Cours (${SIGNE_D[t.dv] || t.dv})`; $("#ppL").innerHTML = ""; $("#ppQ").focus({ preventScroll: true }); },
  patCours: () => noterP("Lignes mises au dernier cours", d => PATRI.auxCours(d)),
  patButOk: () => { const x = nb($("#pbM").value); if (!(x > 0)) return erreurP("Tape un montant."); fermer(); noterP("Objectif enregistré", d => PATRI.perso(d, { objectif: PATRI.cent(x) })); }, patButS: () => { fermer(); noterP("Objectif retiré", d => { delete d.perso.objectif; }); },
  patJour: b => { const j = +b.dataset.k; noterP(`Le mois commence le ${j}`, d => PATRI.perso(d, { debut_mois: j })); S.pm = 0; refaitP(); },
  patCatN: () => { const n = $("#prC").value.trim().replace(/\s+/g, " "); if (!n) return; if (catsPat().some(c => norm(c) === norm(n))) return dire("Cette catégorie existe déjà"); $("#prC").value = ""; noterP(`${n} ajoutée`, d => { const L = tab(d.perso?.categories); PATRI.perso(d, { categories: [...L, { nom: n, couleur: COUL_PERSO[L.length % COUL_PERSO.length] }] }); }); refaitP(); },
  patCatS: b => { const c = tab(PAT.d.perso?.categories)[+b.dataset.k]?.nom; if (!c) return; noterP(`${c} supprimée, ses opérations sont reclassées`, d => { const p = d.perso, b2 = { ...(p.budgets || {}) }; delete b2[c]; PATRI.perso(d, { categories: p.categories.filter(x => x.nom !== c), budgets: b2, ...(p.hors_budget ? { hors_budget: p.hors_budget.filter(x => x !== c) } : {}) }); d.regles = tab(d.regles).filter(r => r.categorie !== c); d.operations.forEach(o => { if (o.categorie === c) o.categorie = categoriser(o.libelle, o.montant); }); }); refaitP(); },
  patCols: () => { IM.col = 1; feuilleImport(); }, patSorteI: b => { IM.t = b.dataset.k; IM.n = $("#piN")?.value; feuilleImport(); },
  patImpOk: () => {
    const { q, id, t } = IM, nom = $("#piN")?.value.trim() || "Compte"; let r = { n: 0, reunies: 0 };
    if (q.sorte === "ibkr") { fermer(); S.pa = "places"; return noterP("Placements mis à jour", d => PATRI.importerIbkr(d, q, id, nom)); }
    const v = $("#piS").value.trim(), s = nb(v); if (v && s == null) return dire("Ce solde n’est pas un nombre."); if (!q.R.ops.length && s == null) return dire("Rien à importer.");
    fermer(); S.pver = PATRI.v; const av = photo(); S.pver = PATRI.modifier(d => { r = PATRI.importer(d, q, id, nom, t, s == null ? null : PATRI.cent(s)); }); garder(); redessine(); dire(r.n ? `${pl(r.n, "opération ajoutée", "opérations ajoutées")}${r.reunies ? `, ${pl(r.reunies, "était déjà notée", "étaient déjà notées")} à la main` : ""}` : s != null ? "Solde mis à jour" : "Rien de nouveau dans ce relevé", av);
  },
  patAide: () => { empiler(); feuille(`${fTete("Où trouver mes relevés")}<div class="f-corps pat-aide"><h3>Ta banque</h3><p>Sur son site (rarement dans l’app), cherche « Télécharger », « Exporter » ou « Relevé d’opérations ». Prends OFX, Money ou Quicken si c’est proposé, sinon CSV. Un fichier Excel ne se lit pas ici : ouvre-le et enregistre-le en CSV. Trois mois suffisent pour commencer, puis un relevé par mois.</p><h3>Interactive Brokers</h3><p>Dans le portail client : Performance & Reports, Statements, Activity. Période « Month to date », format CSV, en anglais. Tes lignes, tes liquidités et la valeur nette se remplissent.</p><h3>Ensuite</h3><p>Le fichier est lu sur ton appareil et n’est envoyé nulle part. Seuls les opérations et les soldes sont gardés, chiffrés.</p></div>`, { nom: "Où trouver mes relevés" }); },
  patFerme: async () => { if (!await patFermer()) return dire("Pas encore enregistré, réessaie dans un instant"); fermer(); oublier(); pageP()?.relit(); },
  patCode: () => { feuille(`${fTete("Changer le code")}<div class="f-corps"><p class="alerte"><span><b>Si tu l’oublies, les données sont perdues.</b> Tes autres appareils demanderont le nouveau.</span></p><form data-f="changer">${codeP("pat-n1", "Nouveau code, 8 caractères au moins", 1)}${codeP("pat-n2", "Le même code, encore une fois", 1)}<p class="alerte" id="pat-err" role="alert"></p><button type="submit" class="gros">Changer</button></form></div>`, { nom: "Changer le code" }); },
  patAncien: () => { feuille(`${fTete("Retrouver mes ajouts")}<div class="f-corps"><p>Ils ont été faits ici avec un autre code, avant qu’il change. Tape ce code-là : ils rejoindront le reste.</p><form data-f="ancien">${codeP("pat-n1", "L’autre code")}<p class="alerte" id="pat-err" role="alert"></p><button type="submit" class="gros">Les retrouver</button></form></div>`, { nom: "Retrouver mes ajouts" }); },
  patCopie: () => feuille(`${fTete("Télécharger une copie")}<div class="f-corps"><p>Cette copie n’est pas chiffrée : garde-la en lieu sûr.</p>${bPat("patCopieOk", "Télécharger", "pat-suite")}</div>`, { nom: "Télécharger une copie" }),
  patCopieOk: () => { telecharger(`patrimoine-${AUJ}.json`, JSON.stringify(PAT.d, null, 1)); fermer(); dire("Copie téléchargée"); }
});
CH.releve = i => { const L = [...i.files]; i.value = ""; if (L.length) PATRI.deposer(L); };

/* ---------- les champs du patrimoine (data-p) : dans une fiche existante, tout s'enregistre sur place ---------- */
const choixVu = i => { const b = i.parentElement.querySelector("b"); if (b) b.textContent = i.tagName === "SELECT" ? i.selectedOptions[0]?.textContent : maj1(court(i.value)); };
const devineCat = () => { if (OP.id || OP.choisi) return; const c = categoriser($("#poN").value, OP.m); if (c !== OP.c) { OP.c = c; $("#poC").value = c; choixVu($("#poC")); } };
const muetP = i => S.mm && !i.value.trim(); // montants masqués : un champ laissé vide n’a pas été changé
const montantLu = (i, avant, f) => { if (muetP(i)) return; const x = nb(i.value); if (x == null || (avant != null && x === avant)) { if (x == null) { i.value = S.mm ? "" : enMontant(avant); dire("Ce n’est pas un nombre."); } return; } f(x); };
const LUS = {
  poM: i => { if (OP.id) montantLu(i, Math.abs(OP.m), x => changeOp("Montant enregistré", { m: (OP.m > 0 ? 1 : -1) * PATRI.cent(Math.abs(x)) })); },
  poN: i => { const n = i.value.trim(); if (OP.id && n && n !== OP.n) changeOp("Enregistré", { n }); }, poC: i => { OP.choisi = 1; if (OP.id) { changeOp(`Rangé dans ${i.value}`, { c: i.value }); refaitP(); } else OP.c = i.value; },
  poD: i => changeOp("Date changée", { d: i.value }), poK: i => changeOp("Compte changé", { cpt: i.value }), poS: i => changeOp(i.checked ? "Reporté sur le solde" : "Retiré du solde", { solde: i.checked }),
  pcN: i => { const n = i.value.trim(); if (CP.id && n && n !== CP.n) { changeCpt("Nom enregistré", { n }); $(".f-tete h2", F).textContent = n; } }, pcS: i => { if (CP.id && (i.value.trim() || CP.s != null)) montantLu(i, CP.s, x => changeCpt("Solde enregistré", { s: PATRI.cent(x) })); },
  pcD: i => changeCpt("Date enregistrée", { d: i.value }), pcV: i => { changeCpt("Devise enregistrée", { dv: i.value }); $(".pat-m b", F).textContent = SIGNE_D[i.value] || i.value; },
  ppQ: i => { if (PO.k) montantLu(i, null, x => changePos("Parts enregistrées", { q: PATRI.arr(x) })); }, ppP: i => { if (PO.k) montantLu(i, null, x => changePos("Cours enregistré", { p: x })); }, ppR: i => { if (PO.k && !muetP(i)) changePos("Prix payé enregistré", { r: nb(i.value) }); },
  ppV: i => { PO.dv = i.value; $("#ppP").previousElementSibling.textContent = `Cours (${SIGNE_D[PO.dv] || PO.dv})`; }, ppK: i => { PO.cpt = i.value; if (!i.value) { PO.solde = 1; $("#ppS").checked = true; } }, ppS: i => { PO.solde = i.checked ? 1 : 0; },
  pfM: i => { if (muetP(i)) return; const c = i.dataset.k, x = nb(i.value) || 0; if (x !== PATRI.plafond(c)) noterP(x > 0 ? `Plafond de ${c} enregistré` : "Plafond retiré", d => PATRI.plafonner(d, c, x)); },
  prJ: i => { const j = +i.value; noterP(`Le mois commence le ${j === 1 ? "1er" : j}`, d => PATRI.perso(d, { debut_mois: j })); S.pm = 0; refaitP(); },
  prK: i => { const L = $$("[data-p=prK]", F).filter(x => x.checked).map(x => x.dataset.k), def = PAT.d.comptes.filter(c => ["courant", "autre"].includes(c.type)).map(c => c.id); noterP("Comptes du budget changés", d => PATRI.perso(d, { comptes_budget: L.length === def.length && L.every(k => def.includes(k)) ? null : L })); },
  prH: i => { const L = $$("[data-p=prH]", F).filter(x => x.checked).map(x => x.dataset.k); noterP("Budget recalculé", d => PATRI.perso(d, { hors_budget: L })); },
  piK: i => { IM.id = i.value; if (!IM.tape) IM.s = null; feuilleImport(); }, piS: i => { IM.s = i.value; IM.tape = 1; }, piN: i => { IM.n = i.value; }
};
for (const r of ["date", "libelle", "montant", "debit", "credit", "solde"]) LUS["piC" + r] = i => { IM.q.P.cols[r] = +i.value; PATRI.relire(IM.q); IM.s = null; IM.tape = 0; feuilleImport(); };
racine.addEventListener("change", e => { const i = e.target, f = LUS[i.dataset?.p]; if (!f) return; if (i.type === "date") { if (!i.value) return; choixVu(i); if (OP?.id || CP?.id) { i.dataset.roule = 1; return; } } else if (i.tagName === "SELECT" && i.closest(".reg")) choixVu(i); f(i); }); // la roue des dates reste ouverte : dans une fiche, on enregistre quand elle se ferme
racine.addEventListener("focusout", e => { const i = e.target; if (i.dataset?.roule) { delete i.dataset.roule; LUS[i.dataset.p]?.(i); } });
racine.addEventListener("input", e => {
  const i = e.target; if (i.id === "pat-q") { S.pq = i.value; $("#pat-ops").innerHTML = listeOps(PATRI.mois(PATRI.moisDe(S.pm || 0))); } else if (i.id === "poN") devineCat();
  else if (i.id === "ppN") { PO.L = PATRI.cherche(i.value); $("#ppL").innerHTML = PO.L.map((t, k) => `<button type="button" class="pa" data-a="patProp" data-k="${k}">${esc(t.n)}</button>`).join(""); }
});
const SUITE = { poM: "patOpOk", poN: "patOpOk", pcS: "patCptOk", pbM: "patButOk", ppR: "patPosOk", prC: "patCatN" };
racine.addEventListener("keydown", e => { const i = e.target; if (e.key !== "Enter" || !i.dataset?.p || i.tagName !== "INPUT") return; e.preventDefault(); e.stopPropagation(); if (i.id === "prC" || $(`[data-a=${SUITE[i.id]}]`, F)) return ACT[SUITE[i.id]](); const L = $$("input[type=text][data-p],.pat-m input", F), n = !(OP?.id || CP?.id || PO?.k) && L[L.indexOf(i) + 1]; n ? n.focus() : i.blur(); });

/* ===== 16-documents.js ===== */
/* ---------- documents : tes dossiers, et le tri de ce qui attend ---------- */
/* Un document (d) est désigné par d.id, le chemin qu'il avait à la dernière lecture du dépôt ; S.dm dit où il est maintenant
   (null : supprimé). Les dossiers gardent leur vrai chemin (« cours/<id> ») ; nomsD() donne le nom qu'on lit. Voir pont/60. */
let DOCS = [], DK = new Map();
const NOMS_D = new Map(), nomsD = ch => { if (!NOMS_D.has(ch)) NOMS_D.set(ch, FICHIERS.noms(ch)); return NOMS_D.get(ch); };
let TRI = "à trier"; // le vrai nom du dossier « À trier »
/* « 2 novembre » ne doit pas trouver le 12, ni « 1 décembre » oublier le 1er */
const mot = (s, x) => /^\d{1,2}$/.test(x) ? RegExp(`(^|\\D)0?${+x}(er)?(?!\\d)`).test(s) : s.includes(x);
const dateQ = q => { const s = sans(q), n = s.match(/(?:^|\s)(\d{1,2})\/(\d{1,2})(?:\/(?:20)?(\d\d))?(?=\s|$)/), x = n || s.match(/(?:^|\s)(\d{1,2})(?:er)?\s+([a-z]{3,})\.?(?:\s+20(\d\d))?(?=\s|$)/); if (!x) return null; const m = n ? +n[2] - 1 : MOIS.findIndex(y => sans(y).startsWith(x[2])); return m >= 0 && m < 12 && +x[1] > 0 && +x[1] < 32 ? { j: +x[1], m, a: x[3], r: s.replace(x[0], " ").replace(/(^|\s)(le|du|au)(?=\s|$)/g, " ").trim() } : null; };
const leJour = (q, d) => J(d).getDate() === q.j && J(d).getMonth() === q.m && (!q.a || d.slice(2, 4) === q.a);
const cheminD = d => S.dm[d.id] === undefined ? d.id : S.dm[d.id];
const dosD = d => { const c = cheminD(d); return c == null ? null : c.split("/").slice(1, -1).join("/") || TRI; }; // à la racine de documents/ : pas encore rangé
const ouD = d => { const ch = dosD(d); return ch == null ? "" : nomsD(ch).join(", "); };
const dansTri = ch => ch != null && (ch === TRI || ch.startsWith(TRI + "/")), attendD = () => DOCS.filter(d => dansTri(dosD(d)));
const EXT = { pdf: "pdf", docx: "doc", doc: "doc", xlsx: "xls", xls: "xls", xlsm: "xls", csv: "xls", pptx: "ppt", ppt: "ppt" };
const SORTE = { pdf: "PDF", docx: "Word", doc: "Word", xlsx: "Excel", xls: "Excel", xlsm: "Excel", csv: "Tableau", pptx: "PowerPoint", ppt: "PowerPoint", txt: "Texte", md: "Texte", vtt: "Texte", png: "Image", jpg: "Image", jpeg: "Image", gif: "Image", webp: "Image", zip: "Archive" };
const tuileD = d => `<span class="ext x-${EXT[d.e] || "aut"}">${esc(d.e.toUpperCase().slice(0, 4) || "·")}</span>`;
const nomD = d => { const n = fichD(d); return d.b != null && /^\d{4}-\d\d-\d\d/.test(n) ? `Brief du ${long(n.slice(0, 10))}${/^\d{4}-\d\d-\d\d-(\d+)\./.test(n) ? ", n° " + n.match(/-(\d+)\.[a-z]+$/)[1] : ""}` : n.replace(/\.[a-z0-9]{1,5}$/i, "").replace(/_/g, " "); };
const fichD = d => (cheminD(d) ?? d.id).split("/").pop();
const detailD = d => [SORTE[d.e] || (d.e ? d.e.toUpperCase() : "Fichier"), fTaille(d.t).replace(" ", "\u00a0"), d.j && jm(d.j)].filter(Boolean).join(", ");
const poserDocs = L => { NOMS_D.clear(); TRI = FICHIERS.aTrier(); DOCS = L.map(x => ({ ...x, e: (x.id.match(/\.([a-z0-9]{1,5})$/i)?.[1] || "").toLowerCase() })); DK = new Map(DOCS.map(d => [d.id, d])); };
poserDocs(R0.docs);
const zD = d => sans([ouD(d), fichD(d), nomD(d)].join(" ")), chercheD = q => { const dq = dateQ(q), m = sans(q).split(/\s+/).filter(Boolean), mr = dq ? dq.r.split(/\s+/).filter(Boolean) : m; return m.length ? DOCS.filter(d => { if (cheminD(d) == null) return false; const z = zD(d); if (d.b == null) return m.every(x => mot(z, x)); if (dq && !leJour(dq, fichD(d).slice(0, 10))) return false; const zn = sans(`${ouD(d)} ${nomD(d)}`); return mr.every(x => mot(/^\d{1,2}$/.test(x) ? zn : z, x)); }) : []; }; // dans le dossier où il est maintenant
const ligneD = (d, ou) => `<button type="button" class="l ld" data-a="doc" data-k="${esc(d.id)}">${tuileD(d)}<span><b>${esc(nomD(d))}</b>${ou ? `<small>${esc(ouD(d))}</small>` : ""}</span></button>`;
const interne = ch => /^(cours|projets|networking\/calls)$/.test(ch); // un dossier qui ne fait que ranger les autres
/* Tous les dossiers où l'on peut ranger, avec ceux des cours et des projets même vides */
const destinations = () => { const s = new Set([TRI, ...FICHIERS.fixes(), ...S.dn]); DOCS.forEach(d => { const Q = (dosD(d) || TRI).split("/"); Q.forEach((_, i) => s.add(Q.slice(0, i + 1).join("/"))); }); return [...s].filter(x => !interne(x) && !/^briefs(\/|$)/.test(x)).sort((a, b) => (b === TRI) - (a === TRI) || nomsD(a).join(" ").localeCompare(nomsD(b).join(" "), "fr", { numeric: true })); };
const optsD = v => opts(destinations().map(x => [esc(x), esc(nomsD(x).join(" / "))]), esc(v));
const COUL_D = { briefs: "briefs", cours: "cours", networking: "reseau" };

/* ---------- la page ---------- */
const etatD = () => { // où en sont la lecture et les envois, en une ligne
  const f = FICHIERS, x = f.depot, n = f.reste().length, L = (t, b = "") => `<p class="alerte">${t}${b}</p>`, re = (a, t = "Réessayer") => `<button type="button" data-a="${a}">${t}</button>`;
  if (x?.en) return `<div class="d-env"><p>Envoi ${x.N > 1 ? `${Math.min(x.n + 1, x.N)} sur ${x.N}` : `de « ${esc(x.nom.slice(0, 60))} »`}. ${Date.now() - x.t > 15e3 ? "C’est plus long que prévu, l’app réessaie toute seule. " : ""}Garde l’app ouverte.</p><div class="prog ${x.N > 1 ? "" : "va"}"><i style="width:${x.N > 1 ? x.n / x.N * 100 : 30}%"></i></div></div>`;
  if (x?.echec) return L(esc(x.echec), x.fichiers?.length ? re("docEncore") : re("docVu", "OK"));
  const attend = n ? `${n > 1 ? `Tes ${n} rangements partiront` : "Ton rangement partira"} dès que le réseau revient.` : "";
  if (f.panne && n) return L(`Hors ligne. ${attend}`);
  if (f.etat === "copie" && f.erreur) return L(f.erreur === "Pas de connexion" ? `Hors ligne : voici la dernière liste connue. ${attend}` : `Liste pas à jour. ${esc(f.erreur)}.`, re("docRelire"));
  return "";
};
const peindreEtatD = () => { $$(".doc-e").forEach(z => { const h = etatD(); if (z.dataset.h !== h) { z.dataset.h = h; z.innerHTML = h; } }); };
const btAjout = (vide, t) => `<label class="gros ${vide ? "vide" : ""}">${P("envoi")}${t}<input type="file" multiple data-c="docP" aria-label="${t}"></label>`;
const pageDocs = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-doc"><div id="doc-h"></div><div class="doc-e"></div><label class="cher">${P("loupe")}<input data-f="docs" type="text" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Nom du fichier" aria-label="Chercher un document" autocomplete="off"></label><div id="doc-l"></div></div>`, "", "Documents"); p.classList.add("racine"); p.f = { q: "", n: 60 }; p.ch = ""; p.docs = 1;
  p.redessine = () => {
    const q = sans(p.f.q).split(/\s+/).filter(Boolean), z = $("#doc-l", p), V = DOCS.filter(d => cheminD(d) != null), fixes = [...FICHIERS.fixes(), ...S.dn]; let ch = p.ch;
    while (ch && !dansTri(ch) && !V.some(d => dosD(d) === ch || dosD(d).startsWith(ch + "/")) && !fixes.some(x => x === ch || x.startsWith(ch + "/"))) ch = ch.split("/").slice(0, -1).join("/"); p.ch = ch; // le dossier n'existe plus : on remonte
    const nt = attendD().length, trie = nt && dansTri(ch) && !q.length; // sur la page d'accueil des documents, la case « À trier » suffit
    $("#doc-h", p).innerHTML = `<h1 class="titre large">Documents</h1>${trie ? `<button type="button" class="gros" data-a="docTri">${nt > 1 ? `Trier les ${nt}` : "Trier le document"}</button>` : ""}`; peindreEtatD();
    if (!GH.pret) return void (z.innerHTML = `<div class="rien"><b class="large">Rien à montrer ici</b><p>Tes documents sont dans ton dépôt privé. Relie-le dans les réglages pour les voir.</p><button type="button" class="gros" data-a="ancienne" data-k="reglages">Ouvrir les réglages</button></div>`);
    if (!V.length && FICHIERS.etat !== "ok") return void (z.innerHTML = FICHIERS.etat === "coupe" ? `<div class="rien"><b class="large">Liste indisponible</b><p>${esc(FICHIERS.erreur || "Pas de connexion")}. Elle se relira toute seule.</p><button type="button" class="gros vide" data-a="docRelire">Réessayer</button></div>` : `<p class="muet" role="status">Lecture de tes documents…</p>`);
    if (q.length) { const A = chercheD(p.f.q); z.innerHTML = A.length ? `<p class="muet">${pl(A.length, "document")}</p>${A.slice(0, p.f.n).map(d => ligneD(d, 1)).join("")}${A.length > p.f.n ? '<button type="button" class="gros vide autre" data-a="docPlus">Afficher la suite</button>' : ""}` : `<p class="muet">Aucun document pour « ${esc(p.f.q)} ».</p>`; return marquer(); }
    const plat1 = dansTri(ch), T = V.filter(d => !ch || dosD(d) === ch || dosD(d).startsWith(ch + "/")), N = ch ? ch.split("/").length : 0, S1 = new Map(), sous = x => { const s = x.split("/")[N]; return s && (!ch || x.startsWith(ch + "/")) ? s : ""; };
    if (!plat1) { [...S.dn, ...(ch ? FICHIERS.fixes() : FICHIERS.fixes().filter(x => x.startsWith("cours/")))].forEach(x => { const s = sous(x); if (s) S1.set(s, 0); }); T.forEach(d => { const s = sous(dosD(d)); if (s) S1.set(s, (S1.get(s) || 0) + 1); }); }
    const sch = s => ch ? `${ch}/${s}` : s, nm = s => nomsD(sch(s)).at(-1), D = [...S1].sort((a, b) => (sch(b[0]) === TRI) - (sch(a[0]) === TRI) || nm(a[0]).localeCompare(nm(b[0]), "fr", { numeric: true })), Fi = T.filter(d => plat1 || dosD(d) === ch).sort((a, b) => a.b != null && b.b != null ? (fichD(a) < fichD(b) ? 1 : -1) : fichD(a).localeCompare(fichD(b), "fr", { numeric: true }));
    const Q = ch.split("/"), fil = ch ? `<nav class="fila" aria-label="Dossier">${[["", "Documents"], ...Q.map((_, i) => [Q.slice(0, i + 1).join("/"), nomsD(ch)[i]])].map(([k, n], i, A) => i < A.length - 1 ? `<button type="button" data-a="docV" data-k="${esc(k)}">${esc(n)}</button>${P("droite")}` : `<b>${esc(n)}</b>`).join("")}${libreD(ch) ? `<button type="button" class="ic" data-a="docMenu" data-k="${esc(ch)}" aria-label="Changer ce dossier">${P("points")}</button>` : ""}</nav>` : "";
    const nd = `<button type="button" class="gros vide" data-a="docDos">${P("dossier")}Nouveau dossier</button>`;
    z.innerHTML = ch ? `${fil}${plat1 ? `<div class="duo2">${btAjout(1, "Ajouter un document")}</div>` : /^briefs/.test(ch) ? "" : `<div class="duo2">${interne(ch) ? "" : btAjout(0, "Ajouter")}${ch === "cours" || ch === "projets" ? "" : nd}</div>`}${D.map(([s, k]) => `<button type="button" class="l" data-a="docV" data-k="${esc(sch(s))}">${P("dossier")}<span><b>${esc(nm(s))}</b><small>${k ? pl(k, "document") : "Vide"}</small></span>${chev}</button>`).join("")}${Fi.map(d => ligneD(d)).join("")}${D.length || Fi.length ? "" : `<p class="muet">${plat1 ? "Tout est rangé." : S.dn.includes(ch) ? "Ce dossier est vide. Il sera créé pour de bon avec son premier document." : "Ce dossier est vide."}</p>`}`
      : `<div class="dos">${D.map(([s, k]) => `<button type="button" class="${s === TRI ? "att1" : ""}" data-a="docV" data-k="${esc(s)}"><span>${P(s === TRI ? "envoi" : COUL_D[s] || "dossier")}<b>${esc(nm(s))}</b></span><span class="g"><b class="large">${k}</b>${s === TRI ? "à ranger" : k > 1 ? "documents" : "document"}</span></button>`).join("")}</div>${V.length ? "" : `<p class="muet">Aucun document pour l’instant.</p>`}<div class="d-bas">${btAjout(0, "Ajouter un document")}${nd}</div>`; marquer();
  };
  p.redessine(); FICHIERS.suivre(); FICHIERS.rafraichir();
};

/* ---------- où ranger : les mots du nom, comparés aux dossiers et à ce qui s'y trouve déjà ---------- */
const BANALS = new Set("de du des la le les un une et en au aux pour avec sur dans par the of and for to in on my mon ma mes doc docs document documents fichier file files scan image img photo capture copie copy final finale def version new nouveau page pages projet project dossier notes note cours course".split(" "));
const motsD = s => sans(s).split(/[^a-z0-9]+/).filter(x => x.length > 1 && !/^v?\d+$/.test(x) && !BANALS.has(x)), proche = (a, b) => a === b || (a.length > 4 && b.length > 4 && a.slice(0, 5) === b.slice(0, 5));
const proposeD = (d, n = 4, recents = []) => { // rend [[dossier, note]…], le plus probable d'abord ; une note de 1 ou plus : le nom parle
  const M = [...new Set(motsD(nomD(d)))], T = new Map(destinations().filter(x => !dansTri(x)).map(x => [x, { c: 0, w: new Map() }]));
  for (const x of DOCS) { const g = x !== d && x.b == null && T.get(dosD(x)); if (!g) continue; g.c++; for (const m of new Set(motsD(nomD(x)))) g.w.set(m, (g.w.get(m) || 0) + 1); }
  const partout = new Map(M.map(m => [m, [...T.values()].filter(g => g.w.has(m)).length]));
  return [...T].map(([x, g]) => {
    const N = nomsD(x), fin = motsD(N.at(-1) + " " + x.split("/").at(-1)), haut1 = motsD(N.slice(0, -1).join(" ")); let s = 0;
    for (const m of M) { if (fin.some(y => proche(m, y))) s += 5; else if (haut1.some(y => proche(m, y))) s += 2; if (g.w.has(m)) s += Math.min(3, 1 + 2 * g.w.get(m) / g.c) / partout.get(m); }
    if (s >= 1) s += .1; const r = recents.indexOf(x); if (r >= 0) s += .6 - r * .1; s += Math.min(.3, g.c / 100); if (/^networking\/(checklists|calls)/.test(x) && s < 5) s -= 2; return [x, s];
  }).sort((a, b) => b[1] - a[1] || nomsD(a[0]).join(" ").localeCompare(nomsD(b[0]).join(" "), "fr")).slice(0, n);
};

/* ---------- la fiche d'un document ---------- */
const partage = () => doigt && !!navigator.canShare?.({ files: [new File([""], "a.pdf", { type: "application/pdf" })] });
const ficheDoc = id => {
  const d = DK.get(id); if (!d || cheminD(d) == null) return; const k = esc(id), lu = !!MIMES[d.e], sort = partage() ? "Partager" : "Télécharger", tr = dansTri(dosD(d));
  feuille(`${fTete(nomD(d))}<div class="f-corps"><div class="fi-t">${tuileD(d)}<div><p>${esc(fichD(d))}</p><p class="muet">${esc([ouD(d), detailD(d)].join(", "))}</p></div></div>
  ${lu ? `<button type="button" class="gros" data-a="docLire" data-k="${k}">Ouvrir</button>` : `<button type="button" class="gros" data-a="docSort" data-k="${k}">${sort === "Partager" ? "Ouvrir dans une autre app" : "Télécharger"}</button>`}
  ${tr ? `<p class="etiq">Ranger dans</p>${proposeD(d).map(([x]) => `<button type="button" class="l" data-a="docR" data-k="${k}" data-d="${esc(x)}">${P("dossier")}<span><b>${esc(nomsD(x).at(-1))}</b>${x.includes("/") ? `<small>${esc(nomsD(x).slice(0, -1).join(", "))}</small>` : ""}</span></button>`).join("")}` : ""}
  <label class="reg"><span>Dossier</span><b>${esc(nomsD(dosD(d)).at(-1))}</b>${P("bas")}<select data-c="docO" data-k="${k}" aria-label="Changer de dossier">${optsD(dosD(d))}<option value="*">Nouveau dossier…</option></select></label>
  <div class="trio d-act"><button type="button" data-a="docNom" data-k="${k}">${P("crayon")}Renommer</button>${lu ? `<button type="button" data-a="docSort" data-k="${k}">${P("envoi")}${sort}</button>` : ""}<button type="button" class="sup" data-a="docSup" data-k="${k}">${P("croix")}Supprimer</button></div></div>`, { nom: nomD(d) }); REFAIRE = () => ficheDoc(id);
};
const bougerD = (L, t) => { const av = photo(); for (const [id, c] of L) c === id ? delete S.dm[id] : S.dm[id] = c; garder(); fermer(); redessine(); dire(t, av); };
const versD = (d, ch) => ch === dosD(d) && cheminD(d).split("/").length > 2 ? cheminD(d) : FICHIERS.libre(`documents/${ch}/${fichD(d)}`); // le chemin d'un document rangé là
const rangerD = (id, ch) => { const d = DK.get(id); if (d) bougerD([[id, versD(d, ch)]], `Rangé dans ${nomsD(ch).at(-1)}`); };
const erreurF = m => { const z = $("#d-err"); if (z) { z.textContent = m; z.hidden = !m; } };
const champD = (id, n, v = "", plus = "") => `<label class="ligne-c"><span>${n}</span><input id="${id}" type="text" maxlength="120" autocomplete="off" autocorrect="off" value="${esc(v).replace(/\u00a0/g, " ")}" ${plus}></label>`;
const valider = (id, f) => { const i = $("#" + id); i.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); f(); } }); i.focus({ preventScroll: true }); i.select(); };
const propre = s => nomSur(s).replace(/^[.\s]+/, "").replace(/\s+/g, " ").slice(0, 120).trim(); // un nom que le dépôt accepte
const renommerD = id => {
  const d = DK.get(id), n = fichD(d), x = n.match(/\.[a-z0-9]{1,5}$/i)?.[0] || ""; empiler();
  feuille(`${fTete("Renommer")}<div class="f-corps">${champD("d-nom", "Nom", n.slice(0, n.length - x.length))}<p class="alerte" id="d-err" hidden></p><button type="button" class="gros" data-a="docNomOk" data-k="${esc(id)}" style="margin-top:16px">Renommer</button></div>`, { nom: "Renommer" }); valider("d-nom", () => ACT.docNomOk({ dataset: { k: id } }));
};
/* Une demande avant de supprimer, la même dans la fiche et dans le tri */
let OUI = null;
const demander = (t, p, oui, f) => { empiler(); feuille(`${fTete(t)}<div class="f-corps">${p}<div class="duo"><button type="button" data-a="${FP.length ? "fRetour" : "fermer"}">Garder</button><button type="button" class="sup" data-a="docOui">${oui}</button></div></div>`, { nom: t }); OUI = f; };
const supprimerD = (id, f) => { const d = DK.get(id); demander("Supprimer ce document ?", `<div class="fi-t">${tuileD(d)}<div><p>${esc(nomD(d))}</p><p class="muet">${esc(detailD(d))}</p></div></div><p style="line-height:1.45">Il disparaît du Hub, sur tous tes appareils. Tu pourras annuler juste après.</p>`, "Supprimer", f); };

/* ---------- dossiers : en choisir un, en créer, les renommer ---------- */
let CHX = null; // ce qu'on fait du dossier choisi
const choisirD = (t, f, { sauf = () => false, creer = true } = {}) => {
  empiler(); const L = destinations().filter(x => !sauf(x));
  feuille(`${fTete(t)}<div class="f-corps d-choix"><label class="cher">${P("loupe")}<input id="d-q" type="text" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="Nom du dossier" aria-label="Chercher un dossier"></label><div id="d-l"></div></div>`, { nom: t, haute: true }); CHX = f;
  const voir = () => { const m = sans($("#d-q").value).split(/\s+/).filter(Boolean), A = L.filter(x => m.every(y => sans(nomsD(x).join(" ")).includes(y))); $("#d-l").innerHTML = `${creer ? `<button type="button" class="l" data-a="docDos" data-v="1">${P("plus")}<span><b>Nouveau dossier</b></span></button>` : ""}${A.map(x => `<button type="button" class="l" data-a="docChx" data-d="${esc(x)}">${P(x === TRI ? "envoi" : "dossier")}<span><b>${esc(nomsD(x).at(-1))}</b>${x.includes("/") ? `<small>${esc(nomsD(x).slice(0, -1).join(", "))}</small>` : ""}</span></button>`).join("")}${A.length ? "" : '<p class="muet">Aucun dossier avec ce nom.</p>'}`; };
  $("#d-q").addEventListener("input", voir); voir(); if (pc) $("#d-q").focus({ preventScroll: true });
};
const creerD = (dans, f) => { // f : range aussitôt quelque chose dedans ; sinon le dossier attend son premier document
  const P1 = ["", ...destinations().filter(x => !dansTri(x) && !/^networking\/(checklists|calls)/.test(x))]; if (!P1.includes(dans)) dans = ""; empiler();
  feuille(`${fTete("Nouveau dossier")}<div class="f-corps">${champD("d-nom", "Nom")}<label class="reg" style="margin-top:8px"><span>Dans</span><b id="d-dans">${esc(dans ? nomsD(dans).join(" / ") : "Documents")}</b>${P("bas")}<select id="d-sel" data-c="docDans" aria-label="Dans quel dossier">${opts(P1.map(x => [esc(x), x ? esc(nomsD(x).join(" / ")) : "Documents"]), esc(dans))}</select></label><p class="alerte" id="d-err" hidden></p><button type="button" class="gros" data-a="docDosOk" style="margin-top:16px">Créer</button></div>`, { nom: "Nouveau dossier" }); CHX = f || null; valider("d-nom", () => ACT.docDosOk());
};
const libreD = ch => ch && !dansTri(ch) && !/^(briefs|cours|projets|networking)$/.test(ch) && !/^(cours|projets)\/[^/]+$/.test(ch) && !/^(briefs|networking\/(calls|checklists))(\/|$)/.test(ch); // les autres dossiers sont tenus par l'app
const dejaLa = ch => destinations().concat(["briefs", "cours", "projets", "networking"]).some(x => sans(x) === sans(ch) || sans(nomsD(x).join("/")) === sans(ch));
const deplacerDos = (ch, vers, t) => {
  const av = photo(); for (const d of DOCS) { const x = dosD(d); if (x === ch || x?.startsWith(ch + "/")) S.dm[d.id] = `documents/${vers}${cheminD(d).slice(10 + ch.length)}`; if (S.dm[d.id] === d.id) delete S.dm[d.id]; }
  S.dn = S.dn.map(x => x === ch || x.startsWith(ch + "/") ? vers + x.slice(ch.length) : x); garder(); fermer(); const p = PAGES.at(-1); if (p?.docs) p.ch = vers; redessine(); dire(t, av);
};
const menuDos = ch => {
  const n = DOCS.filter(d => dosD(d) === ch || dosD(d)?.startsWith(ch + "/")).length;
  feuille(`${fTete(nomsD(ch).at(-1))}<div class="f-corps"><p class="muet">${n ? pl(n, "document") : "Dossier vide"}</p><button type="button" class="l" data-a="docDosNom" data-k="${esc(ch)}">${P("crayon")}<b>Renommer</b></button><button type="button" class="l" data-a="docDosVers" data-k="${esc(ch)}">${P("dossier")}<b>Déplacer dans un autre dossier</b></button>${n ? "" : `<button type="button" class="l" data-a="docDosSup" data-k="${esc(ch)}">${P("croix")}<b>Retirer ce dossier</b></button>`}</div>`, { nom: nomsD(ch).at(-1) }); REFAIRE = () => menuDos(ch);
};

/* ---------- ouvrir, partager, télécharger ---------- */
const coupure = e => e?.message === "Pas de connexion" ? "Pas de connexion. Ce document s’ouvrira quand le réseau reviendra." : `Ce document ne s’ouvre pas. ${e?.message || ""}`;
const rateD = (p, id, e) => { const z = p && $(".rien", p); if (z) z.innerHTML = `<b class="large">Ouverture impossible</b><p>${esc(coupure(e))}</p><button type="button" class="gros vide" data-a="docReprend" data-k="${esc(id)}">Réessayer</button>`; };
const lireDoc = id => {
  const d = DK.get(id); if (!d || cheminD(d) == null) return; if (d.b != null && BRIEFS.some(b => String(b.id) === String(d.b))) return ACT.brief({ dataset: { k: d.b } });
  const t = MIMES[d.e], nom = nomD(d); if (!t) return sortirDoc(id);
  const o = FICHIERS.octets(id); if (t !== "application/pdf") return lireAutre(d, t, o);
  o.catch(e => pdfLib().catch(() => {}).then(() => setTimeout(() => { const p = PAGES.at(-1); if (p?.getAttribute("aria-label") === nom) rateD(p, id, e); }, 60))); ouvrirPdf({ name: nom + ".pdf" }, o);
};
const lireAutre = async (d, t, o) => { // une image dans le lecteur de pages ; un texte dans une page simple
  fermer(); const nom = nomD(d), dOu = nomRetour(), p = pousser(dOu, `<div class="defile"><div class="rien" style="padding-inline:0"><b class="large">Ouverture…</b><p>${esc(nom)}</p></div></div>`, "", nom); p.redessine = () => {};
  try {
    const b = await o; if (!PAGES.includes(p)) return;
    if (!t.startsWith("image/")) { let s = new TextDecoder().decode(b); if (s.includes("\ufffd")) s = new TextDecoder("windows-1252").decode(b); $(".defile", p).innerHTML = `<h1 class="titre large">${esc(nom)}</h1><pre class="d-texte" style="font-size:${S.taille}px"></pre>`; $("pre", p).textContent = s; return; }
    const u = URL.createObjectURL(new Blob([b], { type: t })), im = new Image(); im.src = u; await im.decode(); if (!PAGES.includes(p)) return URL.revokeObjectURL(u);
    const L = im.naturalWidth || 800, H = im.naturalHeight || 600, img = c => `<img class="${c}" src="${u}" alt="">`; p.source = null; retour();
    lecteur({ nom, n: 1, L, H, corps: 10, hautDe: () => H, corpsDe: () => 10, cols: async () => [], vign: () => img("cv"), poser: async z => { im.style.cssText = `display:block;width:${L}px;height:${H}px`; im.alt = nom; im.draggable = false; z.replaceChildren(im); }, fin: () => URL.revokeObjectURL(u) }, dOu);
  } catch (e) { if (PAGES.includes(p)) rateD(p, d.id, e?.message === "Pas de connexion" ? e : { message: "Le fichier est peut-être abîmé." }); }
};
const TYPES_O = { docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", doc: "application/msword", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", xls: "application/vnd.ms-excel", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation", ppt: "application/vnd.ms-powerpoint" };
const sortirDoc = async (id, b) => { // partagé vers une autre app au téléphone, téléchargé sur ordinateur
  const d = DK.get(id); if (!d) return; if (b) b.disabled = true; dire("Préparation…"); let o; try { o = await FICHIERS.octets(id); } catch (e) { return dire(coupure(e)); } finally { if (b) b.disabled = false; }
  const f = new File([o], fichD(d), { type: MIMES[d.e] || TYPES_O[d.e] || "application/octet-stream" });
  if (partage() && navigator.canShare({ files: [f] })) try { oublier(); await navigator.share({ files: [f] }); return; } catch (e) { if (e.name === "AbortError") return; if (e.name === "NotAllowedError") return dire("C’est prêt. Appuie encore une fois."); }
  const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); dire("Document téléchargé");
};

/* ---------- ce que font les boutons ---------- */
Object.assign(ACT, {
  docV: b => { const p = PAGES.at(-1); p.ch = b.dataset.k; p.f.q = ""; $("[data-f]", p).value = ""; $("#p-doc", p).scrollTop = 0; p.redessine(); },
  doc: b => { const d = DK.get(b.dataset.k); if (!d) return; if (d.b != null) { fermer(); lireDoc(d.id); } else { empiler(); ficheDoc(d.id); } },
  docR: b => rangerD(b.dataset.k, b.dataset.d), docLire: b => lireDoc(b.dataset.k), docSort: b => sortirDoc(b.dataset.k, b),
  docReprend: b => { const k = b.dataset.k; PAGES.at(-1).source = null; retour(); lireDoc(k); },
  docNom: b => renommerD(b.dataset.k),
  docNomOk: b => { const d = DK.get(b.dataset.k), n = fichD(d), x = n.match(/\.[a-z0-9]{1,5}$/i)?.[0] || "", v = propre($("#d-nom").value); if (!v) return erreurF("Il manque le nom."); const c = cheminD(d).split("/").slice(0, -1).concat(v + x).join("/"); if (c === cheminD(d)) return fermer(); if (DOCS.some(o => o !== d && cheminD(o)?.toLowerCase() === c.toLowerCase())) return erreurF("Un document porte déjà ce nom ici."); bougerD([[d.id, c]], "Document renommé"); },
  docSup: b => supprimerD(b.dataset.k, () => bougerD([[b.dataset.k, null]], "Document supprimé")), docOui: () => { const f = OUI; OUI = null; f?.(); },
  docDos: b => { const p = PAGES.at(-1), f = b.dataset.v ? CHX : null; creerD(p?.docs ? p.ch : "", f); }, docChx: b => { const f = CHX; CHX = null; f?.(b.dataset.d); },
  docDosOk: () => { const v = propre($("#d-nom").value), dans = $("#d-sel").value, ch = dans ? `${dans}/${v}` : v, f = CHX; if (!v) return erreurF("Il manque le nom."); if (dejaLa(ch)) return erreurF("Ce dossier existe déjà."); CHX = null; if (f) return f(ch); const av = photo(); S.dn.push(ch); garder(); fermer(); const p = PAGES.at(-1); if (p?.docs) p.ch = ch; redessine(); dire("Dossier créé", av); },
  docMenu: b => menuDos(b.dataset.k),
  docDosNom: b => { const ch = b.dataset.k; empiler(); feuille(`${fTete("Renommer le dossier")}<div class="f-corps">${champD("d-nom", "Nom", ch.split("/").at(-1))}<p class="alerte" id="d-err" hidden></p><button type="button" class="gros" data-a="docDosNomOk" data-k="${esc(ch)}" style="margin-top:16px">Renommer</button></div>`, { nom: "Renommer le dossier" }); valider("d-nom", () => ACT.docDosNomOk({ dataset: { k: ch } })); },
  docDosNomOk: b => { const ch = b.dataset.k, v = propre($("#d-nom").value), n = ch.split("/").slice(0, -1).concat(v).join("/"); if (!v) return erreurF("Il manque le nom."); if (n === ch) return fermer(); if (sans(n) !== sans(ch) && dejaLa(n)) return erreurF("Ce dossier existe déjà."); deplacerDos(ch, n, "Dossier renommé"); },
  docDosVers: b => { const ch = b.dataset.k, s = ch.split("/").at(-1), ici = ch.split("/").slice(0, -1).join("/"); choisirD("Déplacer dans", x => { const n = `${x}/${s}`; dejaLa(n) ? dire("Un dossier porte déjà ce nom là-bas.") : deplacerDos(ch, n, `Dossier déplacé dans ${nomsD(x).at(-1)}`); }, { creer: false, sauf: x => dansTri(x) || x === ici || x === ch || x.startsWith(ch + "/") || /^networking\/(calls|checklists)/.test(x) }); },
  docDosSup: b => { const av = photo(), ch = b.dataset.k; S.dn = S.dn.filter(x => x !== ch && !x.startsWith(ch + "/")); garder(); fermer(); redessine(); dire("Dossier retiré", av); },
  docPlus: () => { const p = PAGES.at(-1); p.f.n += 100; p.redessine(); }, docTri: () => { fermer(); pileD(); },
  docRelire: () => { FICHIERS.erreur = ""; if (!FICHIERS.base.length) FICHIERS.etat = "attente"; PAGES.at(-1)?.redessine?.(); FICHIERS.reveil(); }, docVu: () => { FICHIERS.depot = null; peindreEtatD(); }, docEncore: () => { const x = FICHIERS.depot; if (x?.fichiers) { FICHIERS.depot = null; FICHIERS.deposer(x.fichiers, x.dossier, x.repris); } }
});
Object.assign(CH, {
  docO: i => { const k = i.dataset.k; if (i.value !== "*") return rangerD(k, i.value); i.value = dosD(DK.get(k)); creerD("", ch => rangerD(k, ch)); },
  docDans: i => { $("#d-dans").textContent = i.selectedOptions[0].textContent; },
  docP: i => { const L = [...i.files], p = PAGES.at(-1), ch = p?.docs && p.ch && !interne(p.ch) ? p.ch : TRI; i.value = ""; if (L.length) { oublier(); FICHIERS.deposer(L, "documents/" + ch); peindreEtatD(); } }
});

/* ---------- le lien avec le dépôt : la liste arrive, un envoi se termine ou échoue ---------- */
let nTri = compte0();
function compte0() { return attendD().length; }
const suiteD = o => {
  if (o.liste) poserDocs(FICHIERS.docs()); if (o.liste || o.rangement) { S.dm = { ...FICHIERS.dm }; S.dn = [...FICHIERS.vides]; DEPART_S.dm = JSON.stringify(S.dm); DEPART_S.dn = JSON.stringify(S.dn); NOMS_D.clear(); }
  if (o.liste || o.rangement) { const p = PAGES.at(-1), n = compte0(); if (p?.docs) p.redessine(); if (n !== nTri) { nTri = n; if (!PAGES.length && ong === "tout") RENDU.tout(); barre(); } }
  if (o.coupe && PAGES.at(-1)?.docs) PAGES.at(-1).redessine();
  peindreEtatD(); PAGES.find(p => p.tri)?.suite(o);
  if (o.echec) { const t = o.k.length > 1 ? `${o.k.length} documents sont revenus à leur place` : "Le document est revenu à sa place"; dire(t); FICHIERS.depot = { echec: `${t}. ${o.echec}.` }; peindreEtatD(); } // la raison reste affichée en haut de Documents
  if (o.perdus?.length) dire(o.perdus.length > 1 ? `${o.perdus.length} documents n’existent plus : ils ont été supprimés ailleurs.` : "Ce document n’existe plus : il a été supprimé ailleurs.");
  if (o.gardes?.length) dire(o.gardes.length > 1 ? `${o.gardes.length} documents ont changé sur un autre appareil : ils n’ont pas été supprimés.` : "Ce document a changé sur un autre appareil : il n’a pas été supprimé.");
  if (o.ailleurs?.length) dire(o.ailleurs.length > 1 ? `${o.ailleurs.length} documents étaient déjà rangés par un autre appareil : ils restent là-bas.` : `Déjà rangé par un autre appareil, dans ${nomsD(o.ailleurs[0].split("/").slice(1, -1).join("/") || TRI).at(-1)}`);
  if (o.depose?.ok.length) { const n = o.depose.ok.length; dire(`${pl(n, "document ajouté", "documents ajoutés")}${o.depose.dossier === "documents/" + TRI ? ", à ranger" : ""}`, JSON.stringify({ ...S, dm: { ...S.dm, ...Object.fromEntries(o.depose.ok.map(c => [c, null])) } })); }
};
FICHIERS.ecran = suiteD; FICHIERS.tenu = () => F.classList.contains("la") || (!!dire.avant && $("#toast").classList.contains("la")) || PAGES.some(p => p.tri); // la liste ne change pas sous un tri, une fiche ouverte ou un « Annuler »
FICHIERS.calme = 2500; setInterval(() => { FICHIERS.suivre(); if (FICHIERS.depot?.en) peindreEtatD(); }, 1500); setTimeout(() => FICHIERS.suivre(), 200);

/* ===== 17-robots.js ===== */
/* ---------- les robots : ce que montre l'app pendant qu'ils travaillent (le vrai suivi est dans pont/45-robots.js) ---------- */
const ROBOTS = {
  marche: { fin: "Cours à jour", suite: "Tu peux continuer, les cours changeront tout seuls." },
  offres: { fin: "Recherche terminée", suite: "Tu peux fermer l’app, le robot continue sans elle." }
};
const robE = k => PONT_ROBOTS.E[k], robEn = k => PONT_ROBOTS.actif(k);
const btActu = k => `<button type="button" class="actu ${robEn(k) || (k === "offres" && (PONT_OFFRES.relit || R0.robot.etat === "lecture")) ? "tourne" : ""}" data-a="actualiser" data-k="${k}" ${robEn(k) && k === "marche" ? "disabled" : ""}>${P("actu")}Actualiser</button>`;
const dureeR = ms => { const s = Math.max(0, Math.round(ms / 1e3)), m = Math.floor(s / 60); return m < 1 ? `${s} s` : m < 10 ? `${m} min ${pad(s % 60)} s` : duree(m); };
const environ = ms => ms < 5e4 ? "moins d’une minute" : `environ ${duree(Math.max(1, Math.round(ms / 6e4)))}`;
/* Ce qui bloque, et quoi faire : [titre, phrase, aide pour le jeton ?] */
const souciR = (k, r) => {
  const dep = esc(PONT_ROBOTS.R[k].depot() || ""), T = "Le robot n’est pas parti", F1 = "Le robot s’est arrêté";
  return { demo: [T, "C’est un exemple : il n’y a pas de robot à lancer ici."], depot: [T, "Aucun robot n’est relié : indique son dépôt dans ton profil, dans les Réglages."],
    jeton: [T, "Il manque le jeton « Hub robot », qui donne le droit de le lancer.", 1], droit: [T, `Le jeton « Hub robot » n’a pas ce droit : donne-lui « Actions : Read and write » sur ${dep}.`, 1], expire: ["GitHub refuse le jeton", "Il est expiré ou retiré : crée-en un nouveau, puis colle-le dans l’app.", 1],
    reseau: [T, "Pas de connexion : réessaie quand tu as du réseau."], arrete: [T, `GitHub l’a sans doute mis en pause : réactive-le dans l’onglet Actions de ${dep}.`], github: [T, `GitHub ne répond pas bien (erreur ${r.code}) : réessaie dans quelques minutes.`],
    absent: [T, "GitHub n’a pas pris la demande : réessaie dans quelques minutes."], perdu: ["Le robot ne donne plus de nouvelles", "Regarde où il en est sur GitHub, ou relance-le plus tard."],
    annule: [F1, "Le passage a été annulé sur GitHub. Tu peux le relancer."], rate: [F1, `${r.nom && !/^Le robot/.test(r.nom) ? `Il a échoué à l’étape « ${esc(r.nom)} ». ` : ""}Relance-le. Si ça recommence, regarde le détail sur GitHub.`] }[r.pourquoi] || [T, "Réessaie dans quelques minutes."];
};
const finR = (k, r) => { // ce que le passage a donné, sans rien supposer
  const en = r.duree > 1000 ? ` en ${dureeR(r.duree)}` : ""; if (!r.lu) return "Son résultat n’a pas pu être lu : il sera là à la prochaine ouverture.";
  if (!r.neuf) return k === "marche" ? "Rien de nouveau : tu avais déjà les derniers cours." : "La liste n’a pas changé.";
  return k === "marche" ? `Mis à jour${en}.` : r.nb ? `${maj1(pl(r.nb, "nouvelle offre", "nouvelles offres"))}${en}.` : `Pas de nouvelle offre cette fois.`;
};
const bandeRob = k => {
  const r = robE(k), R = ROBOTS[k]; if (!r) return ""; const x = `<button type="button" class="ic" data-a="robOk" data-k="${k}" aria-label="Fermer">${P("croix")}</button>`;
  if (r.e === "fini") return `<div class="rob fini"><span>${P("ok")}<b>${R.fin}</b></span><p>${finR(k, r)}</p>${x}</div>`;
  if (r.e === "echec") { const [t, m, aide] = souciR(k, r), b = [aide && `<button type="button" class="lien" data-a="robAide">Comment faire${P("droite")}</button>`, r.lien && `<a class="lien" href="${esc(r.lien)}" target="_blank" rel="noopener noreferrer">Voir sur GitHub${P("droite")}</a>`].filter(Boolean).join(""); return `<div class="rob fini souci"><b>${t}</b><p>${colle(m)}</p>${b ? `<div class="rob-b">${b}</div>` : ""}${x}</div>`; }
  const t = Date.now() - r.d, nom = { envoi: "Demande envoyée à GitHub", file: "Le robot va démarrer", lecture: "Lecture du résultat" }[r.e] || r.nom || "Le robot travaille";
  const q = r.e === "lecture" ? 1 : r.e !== "cours" ? 0 : r.hab ? Math.min(.96, t / r.hab) : r.sur ? r.n / r.sur : 0; // le temps passé sur la durée habituelle ; à défaut, les étapes finies
  const p = r.e === "envoi" ? "Un instant." : r.coupe ? "Pas de connexion : le robot continue, le suivi reprendra tout seul." : `Depuis ${dureeR(t)}${!r.hab ? "" : t > r.hab * 1.3 ? `, plus long que d’habitude (${environ(r.hab)})` : `, d’habitude ${environ(r.hab)}`}. ${R.suite}`;
  return `<div class="rob"><b>${esc(nom)}</b><i><u style="width:${(q * 100).toFixed(1)}%"></u></i><p>${p}</p></div>`;
};
const peindreRob = k => $$(`[data-rob="${k}"]`).forEach(z => { const h = bandeRob(k); if (z.html !== h) z.innerHTML = z.html = h; });
const redessineRob = k => { if (k === "marche" && ong === "marche") RENDU.marche(); const p = PAGES.at(-1); if (p?.classList.contains("racine")) p.redessine?.(); peindreRob(k); };
const sousLesYeux = k => $$(`[data-rob="${k}"]`).some(z => { const b = z.getBoundingClientRect(); return b.height > 0 && b.top >= 0 && b.bottom <= innerHeight; });
/* Le pont prévient à chaque changement d'état ; entre deux, seul le temps passé avance */
PONT_ROBOTS.voir = k => {
  const r = robE(k); redessineRob(k);
  if (r?.e === "fini") dire(!r.lu ? "Le robot a fini" : k === "marche" ? r.neuf ? "Cours mis à jour" : "Les cours n’ont pas changé" : r.nb && r.neuf ? pl(r.nb, "nouvelle offre", "nouvelles offres") : "Pas de nouvelle offre"); else if (r?.e === "echec" && !r.auto && !sousLesYeux(k)) dire(souciR(k, r)[0]);
};
setInterval(() => { for (const k in ROBOTS) if (robEn(k)) peindreRob(k); }, 1000);
PONT_ROBOTS.reprendre();
Object.assign(ACT, {
  actualiser: async b => {
    if (b.dataset.k === "marche") return PONT_ROBOTS.lancer("marche"); if (PONT_OFFRES.relit) return;
    const f = PONT_OFFRES.relire(); PAGES.at(-1)?.redessine?.(); const r = await f; // l'interface a pu être refaite : c'est la nouvelle qui parle
    NEUF.ui?.dire({ neuf: "Liste à jour", pareil: "Le robot n’est pas repassé depuis", demo: "C’est un exemple : il n’y a pas de liste à relire", panne: "La liste n’a pas pu être relue" }[r] || "La liste du robot n’a pas pu être lue");
  },
  robotO: () => PONT_ROBOTS.lancer("offres"), robotM: () => PONT_ROBOTS.lancer("marche"), robOk: b => PONT_ROBOTS.oublier(b.dataset.k),
  robAide: () => { // les droits du jeton : une fois par appareil
    const L = [...new Set([depotBot(), depotApp()].filter(Boolean))].map(d => `<b>${esc(d)}</b>`).join(" et ");
    feuille(colle(`${fTete("Donner le droit à l’app")}<div class="f-corps"><ol class="aide-r"><li>Ouvre <a href="https://github.com/settings/personal-access-tokens" target="_blank" rel="noopener noreferrer">tes jetons GitHub</a> et choisis « Hub robot ». S’il n’existe pas, crée-le avec ce nom.</li><li>Dans « Repository access », coche ${L || "le dépôt du robot"}.</li><li>Dans « Permissions », mets <b translate="no">Contents</b> sur « Read-only » (lire les offres) et <b translate="no">Actions</b> sur « Read and write » (lancer le robot).</li><li>${GH.jetonRobot ? "Enregistre avec « Update » : rien à recoller ici. Si GitHub te donne un nouveau jeton, colle-le dans l’app." : "Copie le jeton, puis colle-le dans l’app, carte « Robot du marché »."}</li></ol><button type="button" class="gros${GH.jetonRobot ? " vide" : ""}" data-a="robJeton">${GH.jetonRobot ? "Changer le jeton" : "Coller le jeton"}</button></div>`), { nom: "Droits du robot" });
  },
  robJeton: () => { fermer(); pageAncienne("reglages"); setTimeout(() => document.querySelector("#r-robot")?.scrollIntoView({ block: "start" }), 350); }
});

/* ===== 18-reglages.js ===== */
/* ---------- réglages ---------- */
const theme = () => { S.th === "auto" ? delete HOTE.dataset.theme : HOTE.dataset.theme = S.th; };
const CASE4 = [["marche", "Marché"], ["offres", "Offres"], ["reseau", "Réseau"], ["briefs", "Briefs"], ["patrimoine", "Patrimoine"]];
const poserOng = () => { const i = ONG.findIndex(o => o[0] !== "accueil" && o[0] !== "cal" && o[0] !== "plus" && o[0] !== "tout"); ONG[i] = CASE4.find(c => c[0] === S.b4) || CASE4[0]; };
const inter = (k, n, s = "") => `<label class="rgl"><span><b>${n}</b>${s ? `<small>${s}</small>` : ""}</span><input type="checkbox" switch class="sw" data-a="rgT" data-k="${k}" ${S.rg[k] ? "checked" : ""}></label>`;
const choixR = (c, n, L, v) => `<label class="rgl"><span><b>${n}</b></span><em>${esc(L.find(q => String(q[0]) === String(v))?.[1] || "")}</em>${P("bas")}<select data-c="${c}" aria-label="${n}">${opts(L, v)}</select></label>`;
const infoR = (n, v) => `<div class="rgl"><span><b>${n}</b></span><em>${v}</em></div>`, boutR = (a, k, ic, n, s = "") => `<button type="button" class="rgl" data-a="${a}" data-k="${k}">${ic ? P(ic) : ""}<span><b>${n}</b>${s ? `<small>${s}</small>` : ""}</span>${chev}</button>`;
const valR = (a, n, v) => `<button type="button" class="rgl" data-a="${a}"><span><b>${n}</b></span><em translate="no">${v}</em>${chev}</button>`; // une valeur qui se change
const groupeR = (n, L, id = "") => `<section class="grp"${id ? ` id="${id}"` : ""}><h2 class="h2">${n}</h2><div>${L.join("")}</div></section>`;
const exemple = () => PONT.synchro().k === "demo";
/* La connexion, en un mot ; quand quelque chose cloche, la ligne s'ouvre et dit quoi faire */
const ligneC1 = () => { const s = PONT.synchro(), m = { hors: "Hors ligne", jeton: "Jeton refusé", acces: "Accès refusé", github: "GitHub ne répond pas" }[s.q]; return m ? `<button type="button" class="rgl" data-a="etatS"><span><b>Dépôt privé</b></span><em class="souci">${m}</em>${chev}</button>` : infoR("Dépôt privé", "Connecté"); };
const pageReglages = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-reg"></div>`, "", "Réglages"); p.classList.add("racine");
  p.redessine = () => {
    const z = $("#p-reg", p), y = z.scrollTop, h = q => MAJ[q] ? quandM(MAJ[q]) : "jamais", d = exemple();
    z.innerHTML = `<h1 class="titre large">Réglages</h1><div class="grps"><div>
    ${d ? groupeR("Connexion", [`<div class="rgl"><span><b>Tu regardes un exemple</b><small>Rien n’est enregistré. Connecte ton dépôt GitHub privé pour y mettre tes données.</small></span></div>`, `<div class="rgl-b"><button type="button" class="gros" data-a="connecter">Connecter mon dépôt</button></div>`])
      : groupeR("Sécurité", [`<div id="rg-etat">${ligneC1()}</div>`, choixR("rgV", "Se verrouille après", [[5, "5 minutes"], [15, "15 minutes"], [30, "30 minutes"], [60, "1 heure"]], S.rg.v), boutR("verrouille", "", "cadenas", "Verrouiller maintenant"), boutR("jeton", "", "actu", "Remplacer le jeton", "Quand il a expiré, sans rien perdre"), boutR("avantR", "f-depot", "code", "Changer de dépôt ou de code")])}
    ${groupeR("Robots", [`<div data-rob="marche">${bandeRob("marche")}</div>`, boutR("robotM", "", "actu", "Actualiser le marché", `Dernier passage : ${h("marche").toLowerCase()}`), `<div data-rob="offres">${bandeRob("offres")}</div>`, boutR("robotO", "", "robot", "Lancer le robot des offres", `Dernier passage : ${BOT.donnees?.etat?.last_run ? h("offres").toLowerCase() : "inconnu"}`),
      d ? "" : GH.jetonRobot ? inter("am", "Cours à jour à l’ouverture", "En semaine, s’ils ont plus d’une heure") : boutR("avantR", "r-robot", "marche", "Cours à jour à l’ouverture", "Il faut d’abord un jeton pour le robot")])}
    ${d ? "" : groupeR("Profil", [valR("profil", "Prénom", esc(S.pr.p) || "À remplir"), valR("profil", "École", esc(S.pr.e) || "À remplir"), boutR("profil", "", "", "Emploi du temps et robot des offres")])}</div><div>
    ${groupeR("Apparence", [`<div class="rgl pleine"><div class="choix" role="group" aria-label="Thème">${[["light", "Jour"], ["dark", "Nuit"], ["auto", "Auto"]].map(([k, n]) => `<button type="button" data-a="theme" data-k="${k}" aria-pressed="${S.th === k}">${n}</button>`).join("")}</div></div>`, choixR("rgL", "Langue", [["fr", "Français"], ["en", "English"], ["it", "Italiano"], ["zh", "中文"]], S.rg.l).replace("<em>", '<em translate="no">').replace("<select ", '<select translate="no" '), ...(pc ? [] : [choixR("rgB", "Quatrième onglet", CASE4, S.b4)]), boutR("blocs", "reglages", "marche", "Blocs de marché", "Sur l’Accueil")])}
    ${groupeR("Calendrier", [choixR("rgS", "Semaine", [["blocs", "En blocs"], ["liste", "En liste"]], S.sem), boutR("calPlus", "", "cal", "Catégories affichées")])}
    ${d ? "" : groupeR("Données", [infoR("Réseau", h("reseau")), infoR("Dernier brief", h("brief")), boutR("relireTout", "", "actu", "Tout relire", "Tes données, le marché et les offres"), boutR("copieD", "", "envoi", "Télécharger une copie")])}</div></div>
    ${groupeR("Vues d’avant", AVANT.map(([k, n, s]) => `<button type="button" class="rgl" data-a="ancienne" data-k="${k}">${icoV(k)}<span><b>${n}</b>${s ? `<small>${s}</small>` : ""}</span>${chev}</button>`), "rg-avant")}`; z.scrollTop = y;
  };
  p.redessine();
};
/* ce qui cloche, ce qui attend, et quoi faire */
const listeEt = L => L.length < 2 ? L.join("") : `${L.slice(0, -1).join(", ")} et ${L.at(-1)}`;
const etatSync = () => {
  const s = PONT.synchro(); if (s.k === "demo") return ACT.connecter();
  const att = s.att.length ? `<p>${s.k === "envoi" ? "En cours d’envoi" : "Pas encore envoyé"} : ${listeEt(s.att.map(n => esc(PONT_GEN.nomJeu(n))))}. ${s.q ? "C’est gardé sur cet appareil, chiffré. Ça partira tout seul." : ""}</p>` : "";
  const dit = { hors: "Tu vois la dernière copie gardée sur cet appareil.", jeton: "GitHub refuse ton jeton : il a expiré, ou il a été retiré. Crées-en un nouveau, puis remplace-le ici.", acces: "Le jeton n’a plus accès à ton dépôt. Vérifie ses droits sur GitHub, ou remplace-le.", github: "GitHub n’a pas répondu comme prévu. Réessaie dans un instant." }[s.q];
  feuille(`${fTete(s.q ? s.q === "hors" ? "Hors ligne" : s.t : s.k === "envoi" ? s.t : "Tout est enregistré")}<div class="f-corps f-txt">${dit ? `<p>${dit}</p>` : s.att.length ? "" : "<p>Rien n’attend sur cet appareil : tout est dans ton dépôt privé.</p>"}${s.q === "jeton" ? att.replace(" Ça partira tout seul.", " Ça partira avec le nouveau jeton.") : att}
  ${/jeton|acces/.test(s.q || "") ? `<button type="button" class="gros" data-a="jeton">Remplacer le jeton</button><button type="button" class="gros vide" data-a="relireTout">Réessayer</button>` : `<button type="button" class="gros" data-a="relireTout">${s.q ? "Réessayer" : "Tout relire"}</button>`}</div>`, { nom: "Enregistrement" });
};
const champC = (id, n, v = "", plus = "") => `<label class="ligne-c"><span>${n}</span><input id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(v)}" ${plus}></label>`;
const dirErreur = (id, t) => { const z = $("#" + id, F); if (z) { z.textContent = t; z.hidden = !t; } };
/* ouvre une vue d'avant, et amène sa carte sous les yeux */
const vueAvant = (id, carte) => { fermer(); if (PAGES.at(-1)?.ancien) NEUF.ancien(id); else pageAncienne(id); const vise = () => document.getElementById(carte)?.closest(".carte")?.scrollIntoView({ block: "start" }); if (carte) { vise(); setTimeout(vise, 420); } };
Object.assign(ACT, {
  theme: b => { S.th = b.dataset.k; theme(); garder(); PAGES.at(-1)?.redessine?.(); }, rgT: i => { S.rg[i.dataset.k] = i.checked ? 1 : 0; garder(); },
  verrouille: async () => { fermer(); dire("Verrouillage…"); await PONT_GEN.verrouiller(); dire("Un envoi est encore en cours. Réessaie dans un instant."); }, // une fois verrouillée, la page est relue : on n'arrive ici que si ça n'a pas marché
  etatS: etatSync, connecter: () => vueAvant("reglages", "f-depot"), avantR: b => vueAvant("reglages", b.dataset.k === "f-depot" && GH.pret ? "r-verrou" : b.dataset.k),
  profil: () => {
    const q = S.pr; feuille(`${fTete("Mon profil")}<div class="f-corps">${champC("pr-p", "Prénom", q.p, 'type="text" maxlength="60"')}${champC("pr-e", "École ou université", q.e, 'type="text" maxlength="90"')}
    <label class="reg pr-edt"><span>Emploi du temps</span><b>${q.edt ? "SKEMA" : "Aucun import"}</b>${P("bas")}<select id="pr-edt" data-c="prEdt" aria-label="Emploi du temps à importer">${opts([[0, "Aucun import"], [1, "SKEMA (My Calendar)"]], q.edt)}</select></label>
    ${champC("pr-bot", "Dépôt du robot des offres", q.bot, 'type="text" inputmode="url" placeholder="compte/nom-du-depot"')}<p class="muet">Gardé dans ton dépôt privé.</p><p class="alerte" id="pr-err" role="alert" hidden></p><button type="button" class="gros" data-a="profilOk">Enregistrer</button></div>`, { nom: "Mon profil", haute: doigt });
  },
  profilOk: () => {
    const v = id => $("#" + id, F).value.trim(), bot = v("pr-bot").replace(/^https?:\/\/github\.com\//i, "").replace(/\.git$|\/+$/g, ""); if (bot && !/^[\w.-]+\/[\w.-]+$/.test(bot)) return dirErreur("pr-err", "Le dépôt s’écrit compte/nom-du-depot.");
    const q = { p: v("pr-p"), e: v("pr-e"), edt: +v("pr-edt"), bot }, av = photo(); if (JSON.stringify(q) === JSON.stringify(S.pr)) return fermer(); S.pr = q; garder(); fermer(); PAGES.at(-1)?.redessine?.(); dire("Profil enregistré", av); setTimeout(() => { NEUF.enAttente = true; }, 7000); // les autres écrans suivent quand « Annuler » n'est plus proposé
  },
  jeton: () => {
    if (exemple()) return ACT.connecter(); empiler(); const u = "https://github.com/settings/personal-access-tokens";
    feuille(`${fTete("Remplacer le jeton")}<div class="f-corps f-txt"><p>Sur GitHub, ouvre <a href="${u}" target="_blank" rel="noopener noreferrer">tes jetons</a> et renouvelle celui du Hub : accès à <b translate="no">${esc(GH.cfg.depot)}</b> seulement, droit « Contents : Read and write ». Colle-le ici.</p>${champC("jt-j", "Nouveau jeton", "", 'type="password" placeholder="github_pat_…"')}${champC("jt-c", "Ton code de protection", "", 'type="password"')}<p class="alerte" id="jt-err" role="alert" hidden></p><button type="button" class="gros" data-a="jetonOk">Remplacer</button><p class="muet">Il reste chiffré sur cet appareil. Tes données et ce qui attend d’être envoyé ne bougent pas.</p></div>`, { nom: "Remplacer le jeton", haute: doigt });
  },
  jetonOk: async b => {
    const j = $("#jt-j", F).value.trim(), c = $("#jt-c", F).value; if (!j || !c) return dirErreur("jt-err", j ? "Il manque ton code de protection." : "Il manque le nouveau jeton.");
    dirErreur("jt-err", ""); b.disabled = true; b.textContent = "Vérification…"; try { await PONT_GEN.changerJeton(j, c); fermer(); dire("Jeton remplacé"); } catch (e) { b.disabled = false; b.textContent = "Remplacer"; dirErreur("jt-err", e.message); }
  },
  copieD: () => {
    if (exemple()) return dire("C’est un exemple : il n’y a rien à copier."); PONT_GEN.preparerCopie();
    feuille(`${fTete("Télécharger une copie")}<div class="f-corps f-txt"><p><b>Ce fichier n’est pas chiffré.</b> Toute personne qui l’ouvre peut le lire. Range-le en lieu sûr.</p><p>Il contient ton calendrier, ton réseau, tes cours, ton suivi des offres, tes projets, ton profil, tes valeurs suivies et la liste de tes briefs, avec leurs résumés. Si tu tiens ton patrimoine ici, il y est aussi, mais toujours fermé par son code.</p><p>Tes PDF et tes documents n’y sont pas : ils sont dans ton dépôt.</p><button type="button" class="gros" data-a="copieOk">${P("envoi")}Télécharger quand même</button></div>`, { nom: "Télécharger une copie" });
  },
  copieOk: async () => { const r = await PONT_GEN.copie(); if (!r) return; fermer(); dire(r === "partage" ? "Copie enregistrée" : "Copie téléchargée"); }
});
Object.assign(CH, {
  rgV: i => { S.rg.v = +i.value; garder(); PAGES.at(-1).redessine(); }, prEdt: i => { i.parentElement.querySelector("b").textContent = +i.value ? "SKEMA" : "Aucun import"; },
  rgL: async i => { S.rg.l = i.value; garder(); dire(exemple() ? "La langue change…" : "La langue change. Ton code sera redemandé."); await attendreCache(); setTimeout(() => location.reload(), exemple() ? 500 : 1400); }, // l'app se relit dans l'autre langue, comme avant
  rgB: i => { S.b4 = i.value; poserOng(); garder(); PAGES.at(-1).redessine(); barre(); }, rgS: i => { ACT.affCal({ dataset: { k: i.value } }); PAGES.at(-1)?.redessine?.(); }
});

Object.assign(PAGE, { patrimoine: pagePatrimoine, documents: pageDocs, reglages: pageReglages, briefs: listeBriefs, offres: pageOffres, reseau: b => pageReseau(b?.dataset?.v, b?.dataset?.s), contacts: () => pageReseau("annuaire") });

/* ===== 19-sites.js ===== */
/* ---------- mes sites : les fiches de type « site », qu'on ouvre d'un geste ---------- */
/* S.si : ce qu'on peut changer (nom, adresse, code, description) ; SITES : le reste de la fiche (logo, notes). */
const SITES = parK(R0.sites, "id"), tousS = () => S.si.map(s => ({ ...SITES.get(s.id), ...s, co: couleurSite(s.id) })), adr = u => String(u || "").replace(/^https?:\/\//, "").replace(/\/$/, ""), adrC = u => u ? esc(adr(u)).replace(/\//g, "/<wbr>") : "Adresse à ajouter";
/* L'image fournie, sinon l'initiale à la couleur du site ; une image qui manque laisse voir l'initiale */
const RATES = new Set(); racine.addEventListener("error", e => { const i = e.target; if (i.dataset?.apercu != null) { RATES.add("im:" + i.dataset.apercu); PAGES.at(-1)?.sites && PAGES.at(-1).redessine(); return; } if (i.dataset?.logo == null) return; RATES.add(i.dataset.logo); const p = PAGES.at(-1); if (p?.sites) p.redessine(); if (F.contains(i)) i.replaceWith(Object.assign(document.createElement("span"), { className: "logo sans", textContent: "·" })); }, true);
const imgS = (s, c = "") => s.lo && !RATES.has(s.id) ? `<img class="${c}" src="${esc(s.lo)}" alt="" data-logo="${esc(s.id)}">` : "";
const logoS = s => imgS(s, "logo") || `<span class="logo sans" ${s.co ? `style="--s:${s.co}"` : ""} aria-hidden="true">${esc([...s.n.trim()][0]?.toUpperCase() || "·")}</span>`;
const versS = (s, c, t, plus = "") => lienOk(s.u) ? `<a class="${c}" href="${esc(lienOk(s.u))}" target="_blank" rel="noopener noreferrer" ${plus}>${t}</a>` : "";
const ligneS = s => `<button type="button" class="l lsite" data-a="site" data-k="${esc(s.id)}">${logoS(s)}<span><b>${esc(s.n)}</b><small>${adrC(s.u)}</small></span>${chev}</button>`;
const chercheS = q => { const M = mots(q).split(" ").filter(Boolean); return M.length ? tousS().filter(s => { const z = " " + mots([s.n, s.o, adr(s.u), ...(s.tg || [])].join(" ")) + " mes sites"; return M.every(m => z.includes(" " + m)); }) : []; };
const pageSites = () => {
  const p = pousser(nomRetour(), `<div class="defile" id="p-sites"><h1 class="titre large">Mes sites</h1><div id="si-l"></div></div>`, "", "Mes sites"); p.classList.add("racine"); p.sites = 1;
  p.redessine = () => {
    const A = tousS(), ap = s => s.im && !RATES.has("im:" + s.id) ? `<img src="${esc(s.im)}" alt="" data-apercu="${esc(s.id)}">` : `<span class="vig" ${s.co ? `style="--s:${s.co}"` : ""}>${imgS(s) || `<b class="large" aria-hidden="true">${esc([...s.n.trim()][0]?.toUpperCase() || "·")}</b>`}</span>`;
    $("#si-l", p).innerHTML = `${A.length ? `<div class="sites">${A.map(s => `<article class="site">${versS(s, "ap", ap(s), `aria-label="Ouvrir ${esc(s.n)}"`) || `<div class="ap">${ap(s)}</div>`}${ligneS(s)}<div class="duo2">${lienOk(s.u) ? `${versS(s, "gros", "Ouvrir")}<button type="button" class="gros vide" data-a="siteC" data-k="${esc(s.id)}">${P("copie")}Copier le lien</button>` : `<button type="button" class="gros vide" data-a="siteM" data-k="${esc(s.id)}">Ajouter l’adresse</button>`}</div></article>`).join("")}</div>` : `<p class="muet">Aucun site pour l’instant. Ajoute le premier avec son nom et son adresse.</p>`}<button type="button" class="gros vide autre" data-a="siteN">${P("plus")}Ajouter un site</button>`; marquer();
  };
  p.redessine();
};
const ouvrirSite = id => {
  const s = tousS().find(s => s.id === id); if (!s) return; const k = esc(s.id);
  feuille(`${fTete(s.n)}<div class="f-corps"><div class="fi-t">${logoS(s)}<div><p>${adrC(s.u)}</p><p class="muet">${esc([s.st ? maj1(s.st) : "", s.mj ? `mis à jour le ${jm(s.mj)}` : ""].filter(Boolean).join(", "))}</p></div></div>
  <div class="trio">${versS(s, "", `${P("sites")}Ouvrir`)}${lienOk(s.u) ? `<button type="button" data-a="siteC" data-k="${k}">${P("copie")}Copier</button>` : ""}${lienOk(s.d) ? `<a href="${esc(s.d)}" target="_blank" rel="noopener noreferrer">${P("code")}Code</a>` : ""}<button type="button" data-a="siteM" data-k="${k}">${P("crayon")}Modifier</button></div>
  ${s.o ? `<p style="line-height:1.45;padding-top:8px">${esc(s.o)}</p>` : ""}${s.f?.length ? `<p class="etiq">À faire</p>${s.f.map(x => `<p style="line-height:1.45">${esc(x)}</p>`).join("")}` : ""}${s.r ? `<p class="etiq">Notes</p><p class="notes">${esc(s.r)}</p>` : ""}</div>`, { nom: s.n }); REFAIRE = () => ouvrirSite(id);
};
const champU = (id, n, v = "") => `<label class="ligne-c"><span>${n}</span><input id="${id}" type="text" inputmode="url" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off" placeholder="https://" value="${esc(v)}"></label>`;
const adresseS = v => { let u = null; try { u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(v) ? v : "https://" + v); } catch { } return u && u.protocol === "https:" && u.hostname.includes(".") && !u.hostname.includes("%") ? u.href : ""; };
const formS = (s = {}) => { // ajouter : deux champs ; modifier : tout ce que la fiche montre
  const t = s.id ? "Modifier le site" : "Ajouter un site"; empiler();
  feuille(`${fTete(t)}<div class="f-corps">${champD("si-n", "Nom", s.n, s.id ? "" : 'autofocus')}${champU("si-u", "Adresse", s.u)}${s.id ? `${champU("si-d", "Adresse du code (facultatif)", s.d)}<label class="ligne-c"><span>À quoi il sert (facultatif)</span><textarea class="boite" id="si-o" rows="3">${esc(s.o).replace(/\u00a0/g, " ")}</textarea></label>` : ""}<p class="alerte" id="si-e" hidden></p><button type="button" class="gros" data-a="siteOk" data-k="${esc(s.id || "")}" style="margin-top:16px">${s.id ? "Enregistrer" : "Ajouter"}</button>${s.id ? `<button type="button" class="lien si-x" data-a="siteX" data-k="${esc(s.id)}">Retirer ce site</button>` : ""}</div>`, { nom: t });
  if (!s.id || pc) $("#si-n").focus({ preventScroll: true });
};
Object.assign(PAGE, { sites: pageSites }); CASE4.push(["sites", "Mes sites"]);
Object.assign(ACT, {
  site: b => { empiler(); ouvrirSite(b.dataset.k); }, siteC: b => { const s = tousS().find(s => s.id === b.dataset.k); if (s) copier(s.u, "Lien copié"); },
  siteN: () => formS(), siteM: b => { const s = tousS().find(s => s.id === b.dataset.k); if (s) formS(s); },
  siteOk: () => {
    const k = $("[data-a=siteOk]", F).dataset.k, n = $("#si-n").value.trim(), v = $("#si-u").value.trim(), u = adresseS(v), w = $("#si-d")?.value.trim() || "", d = w && adresseS(w), e = m => { const z = $("#si-e"); z.textContent = m; z.hidden = false; };
    if (!n) return e("Il manque le nom."); if (!u) return e("Cette adresse ne marche pas. Elle ressemble à https://monsite.com."); if (w && !d) return e("L’adresse du code ne marche pas. Elle ressemble à https://github.com/…");
    const av = photo(), s = k && S.si.find(s => s.id === k); s ? Object.assign(s, { n, u, d, o: $("#si-o").value.trim(), mj: AUJ }) : S.si.push({ id: nouvelId("p"), n, u, d: "", o: "", mj: AUJ }); garder(); fermer(); redessine(); dire(s ? "Site modifié" : `${n} ajouté`, av);
  },
  siteX: b => { const k = b.dataset.k, s = tousS().find(s => s.id === k); demander("Retirer ce site ?", `<div class="fi-t">${logoS(s)}<div><p>${esc(s.n)}</p><p class="muet">${adrC(s.u)}</p></div></div><p style="line-height:1.45">Sa fiche s’efface du Hub${s.r || s.f?.length ? ", notes comprises" : ""}. Le site, lui, reste en ligne. Tu pourras annuler juste après.</p>`, "Retirer", () => { const av = photo(); S.si = S.si.filter(x => x.id !== k); garder(); fermer(); redessine(); dire(`${s.n} retiré`, av); }); }
});

/* ===== 20-blocs.js ===== */
/* ---------- blocs de marché : l'Accueil montre ceux qu'on a choisis ---------- */
const BL0 = [{ t: "val", k: "^FCHI" }, { t: "val", k: "^GSPC" }, { t: "mouv" }], BLT = () => S.wm || BL0, blVu = b => b.t === "val" ? VK.has(b.k) : BMAR[b.t] && !!BMAR[b.t][1](), BL = () => BLT().filter(blVu); // un bloc dont les cours manquent se cache, sans être oublié
const nomV = v => { const q = paysEch(v); return q ? `${q[0]}, ${q[1]} ans` : simple(v); }, sens = x => x > 0 ? "bm-h" : x < 0 ? "bm-b" : ""; // sans variation : ni l’un ni l’autre
const COURT = { "Consommation de base": "Conso. de base", "Consommation cyclique": "Conso. cyclique", "Biens de consommation": "Biens de conso.", "Construction et matériaux": "Construction", "Alimentation et boissons": "Alimentation", "Voyages et loisirs": "Voyages, loisirs" }, secB = v => COURT[secN(v)] || secN(v);
const dates = v => vieux(v) || depuis(v); // la variation ne part pas d'hier : on le dit
/* six cases : le nom, la variation du jour, et la couleur dit le sens */
const caseB = (v, nom = simple(v), gros, fin) => !v ? "" : `<button type="button" class="${sens(signe(v, "1 jour"))}" data-a="val" data-k="${esc(v.k)}"><span>${cesure(esc(nom))}</span><b class="${cls(signe(v, "1 jour"))}">${gros || varT(v, "1 jour")}</b>${fin || dates(v) ? `<small>${fin || dates(v)}</small>` : ""}</button>`;
const bouts = (A, nom) => { const B = A.filter(v => v.dt >= DERNIER && !v.de); A = (B.length > 5 ? B : [...A]).filter(v => v.v["1 jour"] != null).sort((a, b) => b.v["1 jour"] - a.v["1 jour"]); if (A.length < 6) return ""; return [...A.slice(0, 3), ...A.slice(-3).reverse()].map(v => caseB(v, nom?.(v))).join(""); };
const casesK = K => K.map(([k, n]) => caseB(VK.get(k), n)).join("");
const BMAR = {
  mouv: ["Hausses et baisses", () => bouts(VAL.filter(CLASSES[0][1]))],
  monde: ["Indices du monde", () => casesK([["^FCHI", "CAC 40"], ["^STOXX50E", "Euro Stoxx 50"], ["^GDAXI", "DAX"], ["^GSPC", "S&P 500"], ["^NDX", "Nasdaq 100"], ["^N225", "Nikkei 225"]])],
  taux: ["Taux à 10 ans", () => { const f = VK.get("FR10Y-FR"), d = VK.get("DE10Y-DE"), t = (k, n) => { const v = VK.get(k); return v ? caseB(v, n, `${prixf(v.p, 2)} %`, varT(v, "1 jour")) : ""; }, e = f && d ? Math.round((f.p - d.p) * 100) : 0, x = f?.pb && d?.pb && f.v["1 jour"] != null && d.v["1 jour"] != null ? Math.round(f.pb["1 jour"] - d.pb["1 jour"]) || 0 : null; return t("FR10Y-FR", "France") + t("DE10Y-DE", "Allemagne") + t("IT10Y-IT", "Italie") + t("US10Y", "États-Unis") + t("GB10Y-GB", "Royaume-Uni") + (f && d ? `<button type="button" class="${sens(x)}" data-a="val" data-k="${esc(f.k)}" aria-label="Écart entre la France et l’Allemagne, ${e} points de base"><span>OAT moins Bund</span><b class="${cls(x || null)}">${e} pb</b>${x == null ? "" : `<small>${pbT(x)}</small>`}</button>` : ""); }],
  sectE: ["Secteurs en Europe", () => bouts(sousG("Secteurs", "Europe"), secB)],
  sectU: ["Secteurs aux États-Unis", () => bouts(sousG("Secteurs", "États-Unis"), secB)],
  dev: ["Devises", () => casesK([["EURUSD=X", "EUR/USD"], ["EURGBP=X", "EUR/GBP"], ["EURCHF=X", "EUR/CHF"], ["USDJPY=X", "USD/JPY"], ["GBPUSD=X", "GBP/USD"], ["DX-Y.NYB", "Indice dollar"]])],
  mat: ["Matières premières", () => casesK([["BZ=F", "Brent"], ["TTF=F", "Gaz Europe"], ["GC=F", "Or"], ["HG=F", "Cuivre"], ["ZW=F", "Blé"], ["KC=F", "Café"]])],
  fav: ["Mes valeurs", () => S.fav.map(k => VK.get(k)).filter(Boolean).slice(0, 5).map(v => ligneVal(v, "1 jour")).join("") || `<p class="muet">Touche l’étoile d’une valeur pour la voir ici.</p>`]
};
const nomBl = b => b.t === "val" ? nomV(VK.get(b.k)) : BMAR[b.t][0];
const blocG = t => `<section class="bm-g"><h3>${BMAR[t][0]}</h3><div class="${t === "fav" ? "bm-l" : "bm-6"} ${/mouv|sect/.test(t) ? "hb" : ""}">${BMAR[t][1]()}</div></section>`;
const blocP = (v, seul) => { const q = serieD(v, "1 mois"), p = trace(q.y, 160, 48, 4), d = chemin(p), x = signe(v, "1 jour"); return `<button type="button" class="bm-p ${sens(x)} ${seul ? "seul" : ""}" data-a="val" data-k="${esc(v.k)}" aria-label="${esc(v.n)}, ${prixf(v.p, v.d)}${v.u || ""}, ${varT(v, "1 jour")}"><b>${esc(nomV(v))}</b><b class="large">${prixf(v.p, v.d)}${v.u || ""}</b><b class="${cls(x)}">${varT(v, "1 jour")}${dates(v) ? ` <small>${dates(v)}</small>` : ""}</b>${trait2(v) ? `<svg viewBox="0 0 160 48" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L160 48L0 48Z"/><path d="${d}"/></svg>` : ""}</button>`; };
const grilleB = L => { let n = 0; return `<div class="blocs">${L.map((b, i) => { if (b.t !== "val") { n = 0; return blocG(b.t); } n++; return blocP(VK.get(b.k), n % 2 && L[i + 1]?.t !== "val"); }).join("")}</div>`; };
const quandB = () => !JMAJ ? "" : D.market?.exemple ? "cours inventés" : retardM() ? `cours du ${jm(DERNIER)}` : FERME ? `cours de ${JOURS[J(DERNIER).getDay()]}` : [jourDe(JMAJ), MAJ.marche.slice(11)].filter(Boolean).join(", ");
const blocsM = () => { const L = BL(); if (!VAL.length) return `<section class="bloc s-marche" style="padding-bottom:28px"><div class="tete2"><h2>Marché</h2></div>${sansCours()}</section>`; return `<section class="bloc s-marche" style="padding-bottom:28px"><div class="tete2"><h2>Marché <i class="date">${quandB()}</i></h2><button type="button" class="lien" data-a="onglet" data-k="marche">Tout voir${P("droite")}</button></div>${L.length ? grilleB(L) : ""}<button type="button" class="gros vide" style="margin-top:12px" data-a="blocs" data-k="accueil">${P("reglages")}Choisir mes blocs</button></section>`; };
/* choisir : ce qui est sur l'Accueil en haut, ce qu'on peut ajouter dessous, déjà dessiné */
const dessineBlocs = () => {
  const L = BL(), y = $("#bl-o", F) ? $(".f-corps", F).scrollTop : 0;
  feuille(`${fTete("Mes blocs")}<div class="f-corps" id="bl-o">${L.length ? `<p class="etiq">Sur ton Accueil</p><ol class="bm-o">${L.map((b, i) => `<li><b>${esc(nomBl(b))}</b><button type="button" class="ic" data-a="blHaut" data-i="${i}" ${i ? "" : "disabled"} aria-label="Monter ${esc(nomBl(b))}">${P("bas")}</button><button type="button" class="ic" data-a="blOte" data-i="${i}" aria-label="Retirer ${esc(nomBl(b))}">${P("croix")}</button></li>`).join("")}</ol>` : ""}
  <p class="etiq">Ajouter</p><button type="button" class="l" data-a="blVal" data-k="0">${P("loupe")}<span style="flex:1"><b>Une valeur</b><small>Son cours et sa courbe sur un mois</small></span>${P("plus")}</button>
  ${Object.keys(BMAR).filter(t => !BLT().some(b => b.t === t) && (t === "fav" || BMAR[t][1]())).map(t => `<div class="bm-x"><button type="button" data-a="blPlus" data-k="${t}" aria-label="Ajouter ${BMAR[t][0]}">${P("plus")}</button><div inert>${blocG(t)}</div></div>`).join("")}</div>`, { nom: "Mes blocs" });
  $(".f-corps", F).scrollTop = y; REFAIRE = dessineBlocs;
};
const poseBl = (L, mot, av) => { S.wm = [...L, ...BLT().filter(b => !blVu(b))]; garder(); if (ong === "accueil") tenir(fSource, RENDU.accueil); if (mot) dire(mot, av); };
/* une valeur à choisir : pour un bloc de l'Accueil, ou pour la comparer à une autre */
let CHV = null; // a : ce que fait la ligne touchée ; ok : celles qu'on peut prendre ; k : celles proposées avant de chercher
const choixVal = (a, ok, k) => { empiler(); CHV = { a, ok, k }; feuille(`${fTete("Une valeur")}<div class="f-corps"><label class="cher">${P("loupe")}<input id="bl-q" type="text" autocorrect="off" spellcheck="false" autocomplete="off" enterkeyhint="search" placeholder="Nom ou code" aria-label="Chercher une valeur"></label><div id="bl-l"></div></div>`, { nom: "Une valeur", haute: true }); listeBV(); if (pc) $("#bl-q").focus({ preventScroll: true }); };
const listeBV = () => { const q = $("#bl-q").value, A = (q.trim() ? chercheV(q) : CHV.k.map(k => VK.get(k)).filter((v, i, T) => v && T.indexOf(v) === i)).filter(CHV.ok).slice(0, 30); $("#bl-l").innerHTML = A.map(v => ligneVal(v, "1 jour").replace('data-a="val"', `data-a="${CHV.a}"`)).join("") || `<p class="muet">${q.trim() ? `Rien à ajouter pour « ${esc(q)} ».` : "Tape un nom ou un code."}</p>`; };
racine.addEventListener("input", e => { if (e.target.id === "bl-q") listeBV(); });
Object.assign(ACT, {
  blocs: () => { if (!$("#bl-o", F)) dansF = false; dessineBlocs(); },
  blHaut: b => { const i = +b.dataset.i, L = [...BL()]; [L[i - 1], L[i]] = [L[i], L[i - 1]]; poseBl(L); dessineBlocs(); ($(`[data-a=blHaut][data-i="${i - 1}"]:not(:disabled)`, F) || $("[data-a=blOte]", F))?.focus({ preventScroll: true }); },
  blOte: b => { const av = photo(), L = [...BL()], [x] = L.splice(+b.dataset.i, 1); poseBl(L, `${nomBl(x)} retiré de l’Accueil`, av); dessineBlocs(); },
  blPlus: b => { const av = photo(), t = b.dataset.k; poseBl([...BL(), { t }], `${BMAR[t][0]} : ajouté à l’Accueil`, av); dessineBlocs(); },
  blVal: () => { const D = new Set(BL().map(b => b.k)); choixVal("blAj", v => !D.has(v.k), [...S.fav, "^STOXX50E", "^NDX", "FR10Y-FR", "EURUSD=X", "BZ=F", "GC=F", "BTC-USD"]); },
  cmp: () => { const v = W.v; choixVal("cmpOk", x => x !== v && !x.pb === !v.pb && trait2(x), [{ "CAC 40": "^FCHI", "Euro Stoxx": "^STOXX50E", "Actions US": "^GSPC" }[v.g], ...VAL.filter(x => x.g === v.g && (v.pb && paysEch(v) ? paysEch(x)?.[1] === paysEch(v)[1] : x.sg === v.sg)).map(x => x.k), ...S.fav]); }, // un taux se compare à un taux
  cmpOk: b => { FP.at(-1).W.c = VK.get(b.dataset.k); depiler(); }, cmpOte: () => { delete W.c; dessineVal(); },
  blAj: b => { const av = photo(), k = b.dataset.k, L = [...BL()]; let i = L.length; while (i && L[i - 1].t !== "val") i--; L.splice(i, 0, { t: "val", k }); poseBl(L); depiler(); dire(`${nomV(VK.get(k))} : ajouté à l’Accueil`, av); },
  blV: () => { const av = photo(), k = W.v.k, L = BL(), d = L.some(b => b.k === k); if (d) poseBl(L.filter(b => b.k !== k)); else { const M = [...L]; let i = M.length; while (i && M[i - 1].t !== "val") i--; M.splice(i, 0, { t: "val", k }); poseBl(M); } dessineVal(); dire(d ? "Retiré de l’Accueil" : "Ajouté à l’Accueil", av); }
});

/* le logo : deux colonnes de la semaine, la case du jour les relie, le tout monte et dessine un H ; nu = sans son carré bleu */
function LOGO(nu) { const r = (x, y, h, c) => `<rect x="${x}" y="${y}" width="98" height="${h}" rx="26" fill="${c}"/>`; return `<svg class="logo-h" viewBox="${nu ? "98 106 316 300" : "0 0 512 512"}" aria-hidden="true">${nu ? "" : '<rect width="512" height="512" rx="114" fill="#1D3BE0"/>'}${r(98, 142, 264, "#fff")}${r(207, 207, 98, "#FF7A3D")}${r(316, 106, 264, "#fff")}</svg>`; }

/* ===== 21-gestes.js ===== */
/* ---------- déplacer, étirer, créer : le doigt appuie un instant, la souris tire tout de suite ---------- */
const fantome = (c, h1, h2) => {
  $$(".fantome").forEach(x => x.remove()); if (!c) return null;
  const z = c.parentElement, A = +z.dataset.de, B = +z.dataset.fin, f = document.createElement("button"); f.type = "button"; f.className = "b fantome"; f.dataset.a = "creneau"; f.dataset.d = c.dataset.d;
  f.regle = (a, b) => { f.dataset.m = a; f.dataset.f = b; f.style.top = (a - A) / (B - A) * 100 + "%"; f.style.height = (b - a) / (B - A) * 100 + "%"; f.innerHTML = `<b>${c.offsetWidth > 120 ? hm(a) + (b - a !== 60 ? " – " + hm(b) : "") : c.offsetWidth > 62 ? hm(a) + (b - a > 60 ? "<br>" + hm(b) : "") : "+"}</b>`; f.setAttribute("aria-label", `Ajouter ${long(c.dataset.d)} à ${hm(a)}`); };
  f.regle(h1, h2); c.append(f); return f;
};
{
  const PAS = 15, cal = $("#v-cal"), cran = m => Math.round(m / PAS) * PAS; let g = null;
  const minute = (z, y) => { const r = z.getBoundingClientRect(), A = +z.dataset.de, B = +z.dataset.fin; return A + (y - r.top) / r.height * (B - A); };
  const colonne = (z, x, defaut) => $$(".col", z).find(c => { const r = c.getBoundingClientRect(); return x >= r.left && x < r.right; }) || defaut;
  const lacher = () => { clearTimeout(g?.att); clearInterval(g?.def); const q = g; g = null; q?.el?.classList.remove("tire"); $("#v-cal").classList.remove("prise"); return q; };
  const prendre = () => {
    g.ok = 1; cal.classList.add("prise"); if (g.quoi === "cree") { const a = Math.floor(g.m0 / PAS) * PAS; g.a = a; g.el = fantome(g.col, a, a + 30); return; }
    g.el.classList.add("tire"); g.dm = g.m0 - g.e.h1; try { navigator.vibrate?.(8); } catch {}
    g.def = setInterval(() => { const s = g?.z.closest(".defile"); if (!s || g.y == null) return; const r = s.getBoundingClientRect(), v = g.y > r.bottom - 44 ? 7 : g.y < r.top + 90 ? -7 : 0; if (v) { s.scrollTop += v; suivre(g.x, g.y); } }, 24);
  };
  const suivre = (x, y) => {
    const z = g.z, A = +z.dataset.de, B = +z.dataset.fin, m = minute(z, y); g.x = x; g.y = y;
    if (g.quoi === "cree") { const b = cran(m); g.h1 = Math.min(g.a, b); g.h2 = Math.max(g.a + PAS, b); g.el.regle(g.h1, g.h2); return; }
    const du = g.e.h2 - g.e.h1, c = colonne(z, x, g.vise || g.col);
    if (g.quoi === "etire") { g.h1 = g.e.h1; g.h2 = borne(cran(m), g.e.h1 + PAS, B); g.el.style.height = `calc(${(g.h2 - g.h1) / (B - A) * 100}% - 2px)`; }
    else {
      g.vise = c; g.h1 = borne(g.e.h1 + cran(m - g.m0), A, Math.max(A, B - Math.min(du, 60))); g.h2 = g.h1 + du; const k = g.col.offsetWidth / g.col.getBoundingClientRect().width || 1;
      g.el.style.top = (g.h1 - A) / (B - A) * 100 + "%"; g.el.style.left = "1px"; g.el.style.width = c.offsetWidth - 3 + "px"; g.el.style.transform = `translateX(${(c.getBoundingClientRect().left - g.col.getBoundingClientRect().left) * k}px)`;
    }
    let t = $(".dit", g.el); if (!t) { t = document.createElement("span"); t.className = "dit"; g.el.append(t); } t.textContent = g.quoi === "etire" ? `${hm(g.h1)} – ${hm(g.h2)}` : hm(g.h1);
  };
  cal.addEventListener("pointerdown", e => {
    if (e.button || g) return; let t = e.target; const act = racine.activeElement; if (F.contains(act) && act.matches("input,textarea")) { act.blur(); t = racine.elementFromPoint(e.clientX, e.clientY) || t; } const b = t.closest(".pl-c .b[data-id]"), z = t.closest(".pl-c .z"), sour = e.pointerType === "mouse"; if (!b && !(z && pc && sour)) return;
    const pl = (b || z).closest(".pl-c"); g = { quoi: b ? (t.closest(".etire") ? "etire" : "bouge") : "cree", el: b, col: (b || z).parentElement, z: pl, x0: e.clientX, y0: e.clientY, id: e.pointerId, sour, neuf: t !== e.target };
    if (b) { g.e = ev(b.dataset.id); g.d = b.dataset.d; if (!g.e || g.e.lie) return void (g = null); } g.m0 = minute(pl, e.clientY); if (b && !sour) g.att = setTimeout(prendre, 340);
  });
  addEventListener("pointermove", e => {
    if (!g || e.pointerId !== g.id) return;
    if (!g.ok) { const l = Math.hypot(e.clientX - g.x0, e.clientY - g.y0); if (!g.sour) { if (l > 9) lacher(); return; } if (l < 5) return; prendre(); }
    suivre(e.clientX, e.clientY);
  });
  addEventListener("pointerup", e => {
    if (!g || e.pointerId !== g.id) return; const q = lacher();
    if (q.quoi === "cree") { figer(); const a = q.ok ? q.h1 ?? q.a : Math.floor(q.m0 / 30) * 30, b = q.ok ? q.h2 ?? q.a + 30 : a + 60; if (!q.ok) fantome(q.col, a, b); ajouter({ d: q.col.dataset.d, h1: a, h2: b }); return; }
    if (!q.ok) { if (q.neuf) ACT.ev(q.el); return; } figer(); const nd = q.vise?.dataset.d || q.d;
    if (q.h1 == null || (nd === q.d && q.h1 === q.e.h1 && q.h2 === q.e.h2)) return void maj();
    V = { id: q.e.id, d: q.d, p: "une" }; changer({ ...(nd !== q.d ? { d: nd } : {}), h1: q.h1, h2: q.h2 }, q.quoi === "etire" ? `Fin à ${hm(q.h2)}` : nd !== q.d ? `Déplacé ${JOURS[J(nd).getDay()]} à ${hm(q.h1)}` : `Déplacé à ${hm(q.h1)}`);
  });
  addEventListener("keydown", e => { if (e.key !== "Escape" || !g?.ok) return; e.stopImmediatePropagation(); figer(); lacher(); $$(".fantome").forEach(x => x.remove()); maj(); }, true);
  addEventListener("pointercancel", () => { if (g) { const q = lacher(); if (q.ok) { $$(".fantome").forEach(x => x.remove()); maj(); } } });
  cal.addEventListener("touchmove", e => { if (g?.ok) e.preventDefault(); }, { passive: false }); // une fois le bloc pris, la page ne défile plus sous le doigt
  cal.addEventListener("contextmenu", e => { if (e.target.closest(".pl-c")) e.preventDefault(); });
}

/* ===== 22-ordinateur.js ===== */
/* ---------- la version ordinateur : même app, même données, autre disposition ---------- */
const compte = k => k === "documents" ? String(DOCS.filter(d => sans(ouD(d)).startsWith("a trier")).length || "") : ({ reseau: String(ACTIONS.filter(a => !faite(a)).length || ""), offres: String(NEUVES.filter(o => !stO(o)).length || "") })[k] || "";
const LARGE = 1240; // en dessous, l'écran d'ordinateur est montré réduit
const mesurer = () => {
  const s = $("#scene"), t = $("#tel"); if (!pc) { t.style.cssText = ""; s.classList.remove("reduit"); return; }
  const q = getComputedStyle(s), L = innerWidth - parseFloat(q.paddingLeft) - parseFloat(q.paddingRight), H = innerHeight - parseFloat(q.paddingTop), k = L >= LARGE ? 1 : Math.max(L / LARGE, L < 560 ? .62 : .5); s.classList.toggle("reduit", k < 1); // sans la barre d'état de l'iPad
  t.style.cssText = k < 1 ? `width:${LARGE}px;height:${H / k}px;transform:scale(${k});margin:0 ${-LARGE * (1 - k)}px ${-H * (1 / k - 1)}px 0` : "";
};
/* Passer du téléphone à l'ordinateur et retour (fenêtre redimensionnée, iPad qu'on tourne) : les pages ouvertes et la fiche restent, à leur place, avec ce qu'on y a tapé */
const ecran = v => {
  if (pc === v) return; const fiche = F.classList.contains("la"), Y = PAGES.map(p => $$(".defile", p).map(z => [z, z.scrollTop])); HOTE.classList.add("sans-mvt");
  pc = v; $("#scene").classList.toggle("pc", pc); $("#scene").classList.toggle("volet", pc && fiche); mesurer(); if (pc && ong === "tout") aller("accueil");
  const bas = PAGES[0], cle = bas && (bas.ancien ? "@" + PONT_GEN.ouverte() : CLES_P[bas.getAttribute("aria-label")]), fixe = !!bas && !pc && cle === S.b4; // sur téléphone, le quatrième onglet garde la barre du bas
  if (bas) { bas.classList.toggle("fixe", fixe); fixe ? bas.dataset.ong = cle : bas.removeAttribute("data-ong"); }
  place = COTE.some(c => c[0] === cle) ? cle : ong; C.peint.clear(); if (C.vue === "mois") vueCal("mois"); /* le mois n'est pas dessiné au même endroit */ RENDU[ong](); PAGES.forEach((p, i) => { p.redessine?.(); Y[i].forEach(([z, y]) => { z.scrollTop = y; }); }); barre(); caler();
  $("#voile").classList.toggle("la", !pc && fiche); fond(); $("#pages").inert = !pc && fiche; if (!pc && fiche) $("#vues").inert = $("#barre").inert = true;
  if (fiche && REFAIRE && !F.contains(racine.activeElement)) refaire(REFAIRE, $(".f-corps", F)?.scrollTop || 0); $("#scene").scrollLeft = pc && fiche ? 1e4 : 0; peindreEtat(); setTimeout(() => HOTE.classList.remove("sans-mvt"), 60);
};
Object.assign(ACT, {
  lieu: b => { const k = b.dataset.k; fermer(); while (PAGES.length) { PAGES.at(-1).source = null; retour(); } if (RENDU[k]) { if (k !== ong) aller(k); place = k; } else { place = k; PAGE[k](b); } barre(); }
});
addEventListener("keydown", e => { // au clavier, comme dans une app d'ordinateur
  if (!pc || clos() || dialogue() || e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(cible(e).tagName)) return;
  const k = e.key.toLowerCase(), v = { j: "jour", s: "semaine", m: "mois" }[k];
  if (k === "n" || k === "/") touche = null; if (k === "n") { e.preventDefault(); ajouter(); } else if (k === "/") { e.preventDefault(); if ($("#rech")) return $("#rech").select(); ACT.chercher({ dataset: { k: "tout" } }); }
  else if (ong === "cal" && !PAGES.length && v) vueCal(v); else if (ong === "cal" && !PAGES.length && k === "a") ACT.auj();
});

/* ===== 23-flux.js ===== */
/* ---------- un brief en grand texte : titres, repères, puces, tableaux et paragraphes, dans l'ordre de lecture ---------- */
const REPERES = { THEBIGPICTURE: "The big picture", BIGPICTURE: "The big picture", KEYTAKEAWAY: "Key takeaway", TAKEAWAY: "Takeaway", OVERLAP: "Overlap", KEYPOINTS: "Key points", WHYITMATTERS: "Why it matters", OPENQUESTION: "Open question", OPENQUESTIONS: "Open questions", SUMMARY: "Summary", BACKGROUND: "Background", THEMEMBERS: "The members" };
const NOMS = /\b(federal reserve|middle east|wall street|hong kong|big read|january|february|march|april|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sep|sept|oct|nov|dec|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/g, COMMUNS = /^(markets?|read|media|private|equity|equities|capital|global|energy|companies|technology|tech|policy|trade|data|services|management|assets?|investment|digital|credit|bank|banks|big|first|new)$/;
const SIGLES = new Set("US UK EU UN UAE AI FX EM FT G7 G20 IPO M&A PE VC ETF GDP CPI PCE ECB BOE BOJ IMF WTO NATO OPEC UBS HSBC LNG SEC DOJ FOMC CEO CFO REIT ESG HY IG".split(" "));
const PROPRE = { "\ue081": "(", "\ue082": ")", "\ue088": "-", "\ue089": "–", "\ue092": ":", "\ue097": "<", "\ue0a3": "~", "\u02bc": "’", "\u02ee": "”" };
const nu = s => s.replace(/\s+/g, ""), net = s => s.replace(/[\u0001\u0002]/g, ""), PUCE = /^[•▪■●]/;

/* les mots d'une page, et ce qui est dessiné autour : puces, filets, barres */
const pageFlux = async (pg, lib) => {
  const v = pg.getViewport({ scale: 1 }), O = lib.OPS, U = lib.Util, tc = await pg.getTextContent(), ol = await pg.getOperatorList(), noms = {}, D = [];
  const nom = f => noms[f] ??= (() => { try { return (pg.commonObjs.has(f) && pg.commonObjs.get(f).name) || f; } catch { return f; } })();
  const I = tc.items.filter(i => i.str?.trim()).map(i => { const m = U.transform(v.transform, i.transform), f = nom(i.fontName); return { s: i.str, x: m[4], y: m[5], w: i.width, h: Math.hypot(m[2], m[3]), f, g: /bold|black|heavy|semi/i.test(f) ? 1 : 0, droit: Math.abs(m[1]) < .01 }; }).filter(i => i.droit);
  try {
    let M = v.transform, trace = []; const P = [];
    ol.fnArray.forEach((fn, k) => {
      const a = ol.argsArray[k];
      if (fn === O.save) P.push(M); else if (fn === O.restore || fn === O.paintFormXObjectEnd) M = P.pop() || M; else if (fn === O.transform) M = U.transform(M, a); else if (fn === O.paintFormXObjectBegin) { P.push(M); if (a[0]) M = U.transform(M, a[0]); }
      else if (fn === O.constructPath) { let i = 0, t = null; const pt = (x, y) => t.push(U.applyTransform([x, y], M)), q = a[1]; for (const o of a[0]) if (o === O.rectangle) { trace.push(t = []); pt(q[i], q[i + 1]); pt(q[i] + q[i + 2], q[i + 1] + q[i + 3]); i += 4; } else if (o === O.moveTo) { trace.push(t = []); pt(q[i], q[i + 1]); i += 2; } else if (o === O.lineTo) { pt(q[i], q[i + 1]); i += 2; } else if (o === O.curveTo) { pt(q[i + 4], q[i + 5]); i += 6; } else if (o === O.curveTo2 || o === O.curveTo3) { pt(q[i + 2], q[i + 3]); i += 4; } }
      else if (fn === O.endPath) trace = [];
      else if ([O.fill, O.eoFill, O.fillStroke, O.eoFillStroke, O.stroke].includes(fn)) { for (const t of trace) { const X = t.map(p => p[0]), Y = t.map(p => p[1]), x = Math.min(...X), y = Math.min(...Y); D.push({ x, y, l: Math.max(...X) - x, h: Math.max(...Y) - y }); } trace = []; }
    });
  } catch (e) { console.warn(e); } // sans les dessins, le texte se lit quand même
  for (const d of D) if (d.l > 1.8 && d.l < 6 && d.h > 1.8 && d.h < 6) { // une puce dessinée devient un signe, posé sur la ligne qu'elle ouvre
    const m = d.y + d.h / 2, t = I.filter(i => i.y - m > -1 && i.y - m < i.h * .7 && i.x >= d.x + d.l * .5 && i.x < d.x + i.h * 3).sort((a, b) => a.x - b.x)[0]; if (t && !PUCE.test(t.s)) I.push({ s: "•", x: d.x, y: t.y, w: Math.min(d.l, t.x - d.x - .5), h: t.h, f: "", g: 0, droit: true });
  }
  return { t: tc.items.map(i => (i.str || "") + (i.hasEOL ? "\n" : "")).join(""), I, L: v.width, H: v.height, D: D.filter(d => (d.h < 2.5 && d.l > 15) || (d.l > 12 && d.l < v.width * .8 && d.h >= 6 && d.h < 40)) };
};

/* « WHYITMATTERS » : l'espacement des lettres a mangé les espaces, on retrouve les mots les moins nombreux */
const PETITS = new Set("a i an as at by in is it of on or to up us uk eu ai no we my do go be fx vs".split(" "));
const decouper = (s, mots) => {
  const w = s.toLowerCase(), ok = m => m.length < 3 ? PETITS.has(m) : mots.has(m); if (ok(w)) return s;
  const B = [[0, []]]; for (let i = 1; i <= w.length; i++) for (let j = Math.max(0, i - 18); j < i; j++) { const m = w.slice(j, i); if (B[j] && ok(m)) { const c = B[j][0] + 1 + (m.length < 3 ? .6 : 0); if (!B[i] || c < B[i][0]) B[i] = [c, [...B[j][1], s.slice(j, i)]]; } }
  return B[w.length]?.[1].join(" ");
};
const etiquette = (A, mots) => { // le texte d'une étiquette en capitales, avec ses espaces ; « M A R K E T S » n'en a pas de vrais
  let s = "", x = null; for (const i of A) { const t = i.s.trim().split(/\s+/); s += (x != null && i.x - x > i.h * .3 ? " " : "") + t.join(t.filter(m => m.length < 2).length * 2 >= t.length ? "" : " "); x = i.x + i.w; }
  if (REPERES[nu(s)]) return REPERES[nu(s)];
  return s.split(/([·|&,:()\/ -]|[’'].*?(?= |$)|\d+)/).map(z => /^\p{L}+$/u.test(z) ? decouper(z, mots) || z : /^[·|]$/.test(z) ? " · " : z).join("").replace(/^\s*0\d\s*/, "").replace(/ +/g, " ").trim().toLowerCase();
};

const fluxPage = (p, doc, une) => {
  const { L, H, D = [] } = p, { mots, coller } = doc; let I0 = p.I;
  const poids = {}; I0.forEach(i => { const k = Math.round(i.h * 2) / 2; if (k >= 7.8) poids[k] = (poids[k] || 0) + i.s.trim().length; }); const corps = +(Object.entries(poids).sort((a, b) => b[1] - a[1])[0]?.[0] || 10);
  let ym = -1; if (une) for (const i of I0.filter(i => i.h > corps * 2.2 && i.y < H * .2).sort((a, b) => a.y - b.y)) { if (ym >= 0 && I0.some(o => o.h <= corps * 2.2 && o.y > ym + corps * .5 && o.y < i.y - corps * .5)) break; ym = i.y; } // l'en-tête du journal ne se relit pas ; un grand titre sous la ligne de la date, si
  const lignes = I => { const G = []; for (const i of [...I].sort((a, b) => a.y - b.y)) { const g = G.at(-1); if (g && i.y - g.y < corps * .35) g.L.push(i); else G.push({ y: i.y, L: [i] }); } G.forEach(g => g.L.sort((a, b) => a.x - b.x)); return G; };
  const petit = i => i.h < corps * .86, dit = A => nu(A.map(i => i.s).join("")), repere = (A, n = 3) => { const s = dit(A); return A.length > 0 && A.every(petit) && !/\p{Ll}/u.test(s) && (s.match(/\p{Lu}/gu) || []).length >= n; };
  const texte = A => { let s = "", x = null, h = 0, g = 0; for (const i of A) { let t = i.s; if (!t.trim()) continue; const e = x != null && (i.x - x > Math.min(h, i.h) * .13) && !/\s$/.test(s) && !/^\s/.test(t); if (!!i.g !== !!g) { s += (g ? "\u0002" : "") + (e ? " " : "") + (i.g ? "\u0001" : ""); g = i.g; } else if (e) s += " "; s += t; x = i.x + i.w; h = i.h; } return (s + (g ? "\u0002" : "")).trim(); };
  const tout = A => lignes(A).map(g => texte(g.L)).reduce((a, b) => a ? coller(a, b) : b, "");
  const prendre = f => { const A = I0.filter(f); I0 = I0.filter(i => !A.includes(i)); return A; };

  // un tableau : des filets faits des mêmes morceaux bout à bout, avec du texte entre eux
  const PRETS = [], filets = []; for (const d of D.filter(d => d.h < 2.5).sort((a, b) => a.y - b.y || a.x - b.x)) { const f = filets.at(-1); if (f && Math.abs(f.y - d.y) < 1.5) { if (Math.abs(f.X.at(-1) - d.x) < 2.5) f.X.push(d.x + d.l); } else filets.push({ y: d.y, X: [d.x, d.x + d.l] }); }
  for (let n = 0; n < filets.length; n++) {
    const X = filets[n].X; let m = n; while (X.length > 2 && filets[m + 1]?.X.length === X.length && filets[m + 1].X.every((x, i) => Math.abs(x - X[i]) < 3) && filets[m + 1].y - filets[m].y < H * .25) m++; if (m === n) continue;
    const y0 = filets[n].y, dans = (i, c) => i.x >= X[c] - 2 && i.x < X[c + 1] - 2, T = I0.filter(i => i.y < y0 && i.y > y0 - corps * 4 && petit(i) && i.x >= X[0] - 2 && i.x < X.at(-1)), yt = Math.max(-1, ...T.map(i => i.y)), haut = []; let y = yt; for (const g of lignes(T).reverse()) if (y - g.y < g.L[0].h * 1.6) { haut.push(...g.L); y = g.y; }
    const col = X.slice(1), cel = (A, c) => { const Q = A.filter(i => dans(i, c)); return !Q.length ? "" : repere(Q) ? doc.casse(etiquette(Q, mots)) : tout(Q); }, R = [[...col.map((_, c) => cel(haut, c))]];
    for (let k = n; k < m; k++) { const A = I0.filter(i => i.y > filets[k].y && i.y < filets[k + 1].y && i.x >= X[0] - 2 && i.x < X.at(-1)); if (A.length) R.push(col.map((_, c) => cel(A, c))); }
    prendre(i => haut.includes(i) || (i.y > y0 && i.y < filets[m].y && i.x >= X[0] - 2 && i.x < X.at(-1))); PRETS.push({ y: y0, R: [{ x: X[0], x2: X.at(-1), y: y0, h: corps, A: [], E: { k: "t", L: R } }] }); n = m;
  }
  // une figure en barres : le nom à gauche, la valeur à droite, sur la même ligne
  const barres = []; for (const d of D.filter(d => d.h >= 6).sort((a, b) => a.y - b.y)) { const y = d.y + d.h / 2, m = I0.filter(i => petit(i) && i.y - y > -1 && i.y - y < i.h * .8), x = d.x + d.l, suite = (A, x0) => { const R = []; for (const i of A) { if (Math.abs(i.x - x0) > corps * 1.4) break; R.push(i); x0 = i.x + i.w; } return R; }, v = suite(m.filter(i => i.x >= x - 1).sort((a, b) => a.x - b.x), x), n = m.filter(i => i.x + i.w <= d.x + 1 && i.x > d.x - corps * 9).sort((a, b) => a.x - b.x); if (v.length && n.length) barres.push({ d, n, v }); }
  if (barres.length > 1) { const B = barres.flatMap(b => [...b.n, ...b.v]), mx = Math.max(...barres.map(b => b.d.l)); prendre(i => B.includes(i)); PRETS.push({ y: barres[0].n[0].y, R: [{ x: Math.min(...B.map(i => i.x)), x2: Math.max(...B.map(i => i.x + i.w)), y: barres[0].n[0].y, h: corps, A: [], E: { k: "f", L: barres.map(b => [net(texte(b.n)), net(texte(b.v)), String(Math.round(b.d.l / mx * 100))]) } }] }); }

  // des morceaux posés côte à côte deviennent une ligne ; un grand blanc sépare deux colonnes
  let pied = 0; const G = lignes(I0.filter(i => i.y > ym + (i.h < corps * .96 ? corps * 3.2 : 1) || ym < 0)).filter(g => { const s = dit(g.L); if (g.y > H * .8 && /^preparedfrom(articles|claude)/i.test(s) && !/reader\.\p{L}/iu.test(s)) pied = 1; return !(pied && g.L.every(petit)) && !(g.y > H * .88 && /^(page)?\d+(of|\/)\d+$/i.test(s)); });
  const couper = g => { const R = []; let r = null; for (const i of g.L) { if (r && (i.x - r.x2 < Math.max(corps * .9, i.h * .4) || (/^[•▪■●–]$/.test(dit(r.A)) && i.x - r.x2 < corps * 3))) { r.A.push(i); r.x2 = Math.max(r.x2, i.x + i.w); } else R.push(r = { x: i.x, x2: i.x + i.w, y: i.y, A: [i] }); } R.forEach(r => { const n = r.A.reduce((s, i) => s + i.s.length, 0); r.h = r.A.reduce((s, i) => s + i.h * i.s.length, 0) / n; r.gras = r.A.every(i => i.g); }); return R.filter(r => !(r.A.every(petit) && /^0\d$/.test(dit(r.A)))); }; // le numéro d'un article, posé à l'autre bout de la ligne, ne se lit pas
  const RG = []; // les rangées, dans l'ordre
  for (let n = 0; n < G.length; n++) {
    const R = couper(G[n]), gr = R.filter(r => r.h > corps * 1.08); if (!R.length) continue;
    const chiffres = gr.length >= 3 && gr.length === R.length, dates = !chiffres && R.length >= 3 && R.every(r => r.gras && r.x2 - r.x < L / R.length && !repere(r.A));
    if (chiffres || dates) { // une rangée de chiffres, ou de dates, avec sa légende dessous
      const N = R.map(r => [r, []]); let y = G[n].y, m = n + 1; for (; m < G.length && G[m].y - y < corps * 1.9 && !repere(G[m].L) && (chiffres ? G[m].L.every(petit) : couper(G[m]).every(r => N.some(([c], j) => Math.abs(c.x - r.x) < 3 && r.x2 < (N[j + 1]?.[0].x ?? L)))); m++) { y = G[m].y; for (const i of G[m].L) (N.findLast(c => c[0].x <= i.x + 3) || N[0])[1].push(i); }
      if (m > n + 1) { RG.push({ y: G[n].y, R: [{ x: Math.min(...R.map(r => r.x)), x2: Math.max(...G.slice(n, m).flatMap(g => g.L.map(i => i.x + i.w))), y: G[n].y, h: corps, A: [], E: { k: "n", d: dates, L: N.map(([a, I]) => [net(texte(a.A)), net(tout(I))]) } }] }); n = m - 1; continue; }
    }
    RG.push({ y: G[n].y, R });
  }
  RG.push(...PRETS); RG.sort((a, b) => a.y - b.y);
  const titre = r => !r.E && (r.h > corps * 1.15 || (r.gras && r.h > corps * 1.04 && r.A.length) || (doc.capitales && (s => !/\p{Ll}/u.test(s) && (s.match(/\p{Lu}/gu) || []).length > 9)(dit(r.A))));
  RG.forEach((g, n) => { const t = RG[n + 1]?.R; if (g.R.length > 1 && t?.length === 1 && titre(t[0]) && t[0].y - g.y < t[0].h + corps * 1.6 && g.R.every(r => repere(r.A) && !REPERES[dit(r.A)])) { const [a, ...B] = g.R; B.forEach(b => a.A.push({ ...b.A[0], s: "·", x: a.x2 + a.h, w: 0 }, ...b.A)); a.x2 = B.at(-1).x2; g.R = [a]; } }); // deux étiquettes au-dessus d'un titre n'en font qu'une
  const T = RG.flatMap(g => g.R), gauche = Math.min(...T.map(r => r.x));
  const blancs = R => { const X = R.map(r => [r.x, r.x2]).sort((a, b) => a[0] - b[0]), B = []; let f = X[0]?.[1]; for (const [a, b] of X) { if (a - f > corps * .9) B.push([f, a]); f = Math.max(f, b); } return B.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0])); };
  // chaque titre qui n'a rien à sa droite ouvre un article
  const articles = RG => { const S1 = [[]]; RG.forEach((g, n) => { const t = g.R[0], av = RG[n - 1], u = g.R.length === 1 && titre(t) && !(av?.R.length === 1 && titre(av.R[0]) && g.y - av.y < t.h * 1.8); const cote = u && T.some(o => o.x > t.x2 + corps && Math.abs(o.y - t.y) < corps * 2.2 && T.some(q => Math.abs(q.x - o.x) < corps && q.y < t.y && q.y > t.y - corps * 5) && T.some(q => Math.abs(q.x - o.x) < corps && q.y > t.y && q.y < t.y + corps * 3)); if (u && !cote) { const k = S1.at(-1).at(-1), kic = k && k.R.length === 1 && repere(k.R[0].A) && g.y - k.y < t.h + corps * 1.6 ? S1.at(-1).pop() : null; S1.push(kic ? [kic] : []); } S1.at(-1).push(g); }); return S1; };
  // une page montée en deux colonnes de journal, avec des titres des deux côtés, se lit colonne par colonne
  let sections = null; for (let s = 0; s < RG.length - 10 && !sections; s++) for (let k = RG.length; k > RG.length - 5 && !sections; k--) { const U = RG.slice(s, k).flatMap(g => g.R), [q] = blancs(U); if (!q) continue; const A = U.filter(r => r.x < q[1] - 1), B = U.filter(r => r.x >= q[1] - 1); if (!A.some(titre) || !B.some(titre) || B.length < 8) continue; const cote = X => RG.slice(s, k).map(g => ({ y: g.y, R: g.R.filter(r => X.includes(r)) })).filter(g => g.R.length); sections = [...articles(RG.slice(0, s)), ...articles(cote(A)), ...articles(cote(B)), ...articles(RG.slice(k))]; }
  sections ||= articles(RG);
  const SUITE = []; let nf = 0; // les lignes, dans l'ordre où on les lit
  const lire1 = (Q, prof = 0) => {
    let i = 0, plein = null; while (i < Q.length) {
      let bon = 0; const U = []; for (let k = i; k < Q.length; k++) { U.push(...Q[k].R); if (blancs(U).length) bon = k + 1; else if (Math.max(...U.map(r => r.x2)) - Math.min(...U.map(r => r.x)) > (L - 2 * gauche) * .94) break; }
      if (bon && prof < 4) {
        let P = Q.slice(i, bon); const [, x] = blancs(P.flatMap(g => g.R))[0], aDroite = g => g.R.some(r => r.x >= x - 1), d = P.findLastIndex(aDroite), c = P.findIndex((g, k) => k > d && repere([g.R[0].A[0]].filter(Boolean).concat(g.R[0].A.slice(1).filter(petit)))); if (c > 0) P = P.slice(0, c);
        let k = 0; while (plein != null && k < P.findIndex(aDroite) && P[k].y - Q[i + k - 1].y < corps * 1.9 && !repere(P[k].R[0].A.filter((a, n, A) => n < 1 || petit(a)))) k++; // une fin de paragraphe courte, juste au-dessus de deux colonnes, reste au paragraphe
        if (k) { for (const g of P.slice(0, k)) for (const r of g.R) SUITE.push({ ...r, f: plein }); i += k; continue; }
        const A = P.map(g => ({ y: g.y, R: g.R.filter(r => r.x < x - 1) })).filter(g => g.R.length), B = P.map(g => ({ y: g.y, R: g.R.filter(r => r.x >= x - 1) })).filter(g => g.R.length);
        plein = null; lire1(A, prof + 1); lire1(B, prof + 1); i += P.length; continue;
      }
      if (plein == null) plein = ++nf; for (const r of Q[i].R) SUITE.push({ ...r, f: plein }); i++;
    }
  };
  sections.forEach(q => lire1(q));

  // les lignes deviennent des paragraphes
  const PAS = {}, BORD = {}; SUITE.forEach((r, i) => { const o = SUITE[i - 1]; BORD[r.f] = Math.max(BORD[r.f] || 0, r.x2); if (o && o.f === r.f && r.y - o.y < corps * 2 && r.y > o.y) (PAS[r.f] ||= []).push(r.y - o.y); }); const pas = f => { const P = (PAS[f] || [corps * 1.4]).sort((a, b) => a - b); return P[P.length >> 1]; };
  const E = []; let av = null, cle = "", neuf = 0;
  SUITE.forEach((r, n) => {
    const der = E.at(-1), t0 = av, sui = SUITE[n + 1]; av = r;
    if (r.E) { neuf = 1; return void E.push(r.E); }
    if (titre(r)) { cle = ""; neuf = 1; const s = net(texte(r.A)); if (der?.k === "h" && (t0.f === r.f || (r.y > t0.y && Math.abs(r.x - t0.x) < corps)) && r.y - t0.y < r.h * 1.8 && Math.abs(der.h - r.h) < r.h * .15) der.s = coller(der.s, s); else E.push({ k: "h", s, h: r.h }); return; }
    let A = r.A, j = 0, avant = ""; const puce = PUCE.test(dit(A)); if (puce) { const i = A[0]; A = dit([i]).length > 1 ? [{ ...i, s: i.s.replace(/^\s*[•▪■●]\s*/, "") }, ...A.slice(1)] : A.slice(1); if (!A.length) return void (av = t0); }
    const x0 = A[0].x;
    while (j < A.length && petit(A[j])) j++; if (repere(A.slice(0, j), j < A.length && A[0].g ? 2 : 3)) {
      const lab = etiquette(A.slice(0, j), mots), connu = REPERES[dit(A.slice(0, j))]; A = A.slice(j); cle = connu || "";
      if (puce && A.length) avant = lab; else { E.push({ k: !A.length && sui && titre(sui) && sui.f === r.f ? "r" : "l", s: lab, c: !connu }); neuf = 1; if (!A.length) return; }
    }
    const s = texte(A), pt = A.every(petit); if (!s) return void (av = t0);
    // une ligne courte, toute en gras, seule au-dessus d'un paragraphe : c'est un intertitre
    const der1 = E.at(-1), fin = der1 && /[.!?:”"’')…]$/.test(net(der1.s || "")), memeF = t0 && t0.f === r.f, dy = memeF ? r.y - t0.y : 0;
    if (!puce && (!pt || /^(sources?|notes?)$/i.test(net(s))) && r.gras && sui && !sui.gras && !titre(sui) && sui.f === r.f && r.x2 < BORD[r.f] - corps * 6 && !/[.,;:]$/.test(net(s)) && (neuf || fin || der1?.k !== "p")) { neuf = 1; cle = ""; return void E.push({ k: "l", s: net(s) }); }
    const k = pt ? "s" : puce || (cle === "Key points" && !doc.puces) ? "b" : "p", d = der1;
    const suit = !neuf && !puce && d && (d.k === k || (k === "p" && d.k === "b")) && (memeF ? dy > 0 ? d.k === "b" && d.x != null ? r.x > d.x - 2 && dy < pas(r.f) * 1.5 : k === "s" ? dy < r.h * 1.8 : dy < pas(r.f) * 1.14 && !(fin && t0.x2 < BORD[r.f] - corps * 5 && r.x <= t0.x + 2) : dy > -corps * .4 : !fin && (/^[\u0001\u0002]?\p{Ll}/u.test(s) || (k !== "s" && t0 && t0.x2 > BORD[t0.f] - corps * 2.5))); // la même phrase continue
    const adr = k === "s" && suit && /https?:\/\/\S+$/.test(net(d.s)), long = adr && t0.x2 > BORD[r.f] - corps * 3; // une adresse trop longue reprend à la ligne, sans espace ; sinon c'est la source suivante
    if (suit && (!adr || long)) d.s = long ? d.s + s : coller(d.s, s); else E.push({ k, s, ...(avant ? { a: avant } : {}), ...(k === "b" ? { x: x0 } : {}), ...(puce ? { u: 1 } : {}) }); neuf = 0;
  });
  E.forEach((e, i) => { if (e.k === "p" && E[i - 1]?.k === "h" && e.s.length < 150 && /· *(The )?Financial Times/.test(e.s)) e.k = "s"; }); return E;
};

/* le brief entier : ce qu'on ne sait qu'en voyant toutes les pages */
const fluxDoc = (P, mots = new Set()) => {
  const J0 = P.flatMap(p => p.I);
  J0.forEach(i => { i.s = i.s.replace(/[\ue000-\uf8ff\u02bc\u02ee]/g, c => PROPRE[c] ?? " "); });
  // le gras d'une police variable garde le nom « Regular » : à lettres égales, il est plus large que le texte courant
  const F = {}; J0.forEach(i => { const f = F[i.f] ||= { nom: i.f.replace(/^[A-Z]{6}\+/, ""), n: 0, W: {} }, c = i.s.trim(); f.n += c.length; if (c.length === 1 && i.h) (f.W[c] ||= []).push(i.w / i.h / i.s.length); });
  const moy = A => A.reduce((a, b) => a + b, 0) / A.length, gras = new Set(); for (const f in F) { const o = Object.values(F).filter(o => o !== F[f] && o.nom === F[f].nom && o.n > F[f].n).sort((a, b) => b.n - a.n)[0]; if (!o) continue; const C = Object.keys(F[f].W).filter(c => o.W[c]); if (C.length > 4 && moy(C.map(c => moy(F[f].W[c]) / moy(o.W[c]))) > 1.015) gras.add(f); } J0.forEach(i => { if (gras.has(i.f)) i.g = 1; });
  // quand le brief coupe ses mots avec un signe de césure à part (U+2010), son « - » est toujours un vrai trait d'union
  const bout = c => J0.filter(i => i.s.trimEnd().endsWith(c) && !J0.some(o => o !== i && Math.abs(o.y - i.y) < 1 && o.x > i.x && o.x - i.x - i.w < i.h)).length, signe = bout("\u2010"), sur = signe > 0 && bout("-") <= signe * 2 + 1; if (sur) J0.forEach(i => { i.s = i.s.replace(/-/g, "\u2011"); });
  const coller = (a, b) => { // recoller deux lignes : la césure s'efface, le vrai trait d'union reste
    const m = net(a).match(/(\p{L}+)([-\u2010\u2011\u00ad])$/u), q = net(b).match(/^\p{L}+/u); if (!m || !q) return /\S[-–\u2010\u2011]$/.test(net(a)) && /^[\d\p{L}]/u.test(net(b)) ? a + b : a + " " + b;
    const x = m[1].toLowerCase(), y = q[0].toLowerCase(), colle = mots.has(x + y), deux = y.length < 3 ? mots.has(x) && /^\p{L}+[-\u2011]/u.test(net(b)) : mots.has(x) && mots.has(y) || ((mots.has(x) || mots.has(y)) && (x.length > 4 ? y.length > 3 : mots.has(x) && x.length > 3 && y.length > 5));
    const garde = sur ? m[2] !== "\u2010" : m[2] !== "\u00ad" && (mots.has(x + "-" + y) || (!colle && (deux || m[1] === m[1].toUpperCase() || /^\p{Lu}/u.test(q[0]) || !doc.coupe))); if (colle && !deux) doc.coupe = true;
    return (garde ? a : a.replace(/[-\u2010\u00ad](\u0002?)$/, "$1")) + b;
  };
  const doc = { mots, coller, puces: J0.some(i => PUCE.test(i.s.trim())), casse: s => s, coupe: false, capitales: false };
  doc.capitales = !P.map((p, n) => fluxPage(p, doc, n === 0)).some(E => E.some(e => e.k === "h")); // un premier passage, pour savoir si ce brief coupe les mots en fin de ligne, et si ses titres ne se voient qu'à leurs capitales
  const X = P.map((p, n) => fluxPage(p, doc, n === 0));
  if (X[0]) X[0] = X[0].filter((e, i) => i > 2 || !/^(\p{L}+day,? .*20\d\d$|\p{L}+(di|manche),? \d.* 20\d\d$|page \d+$|\d+ (articles|items|topics)\b.*min)/iu.test(net(e.s || ""))); // la date et le sommaire de l'en-tête
  // une phrase coupée par le bas de page finit sur la page où elle commence
  X.forEach((E, n) => { const a = X.slice(0, n).findLast(e => e.length)?.at(-1), b = E[0]; if (a && b && ["p", "b"].includes(a.k) && (b.k === "p" || (b.k === "b" && !b.u)) && !b.a && !/[.!?:”"’')…]$/.test(net(a.s))) { a.s = coller(a.s, b.s); E.shift(); } });
  X.forEach((E, n) => { const o = X[n - 1]?.at(-1); if (o?.k === "l" && o.c && E[0]?.k === "h") { X[n - 1].pop(); o.k = "r"; E.unshift(o); } }); // une rubrique restée en bas de page rejoint son titre
  // un article a un titre de la grande taille et sa source dessous ; les autres titres sont des intertitres
  const suite = X.flat(), H = suite.filter(e => e.k === "h"), src = H.filter(e => suite[suite.indexOf(e) + 1]?.k === "s"), T = (src.length ? src : H).map(e => e.h).sort((a, b) => a - b), ref = T[T.length >> 1] || 0; H.forEach(e => { if (e.h < ref * .9 || (src.length && !src.includes(e))) e.k = "i"; });
  // les étiquettes quittent les capitales : un nom propre se reconnaît à la façon dont le brief l'écrit
  const V = {}; suite.forEach(e => { if (e.c || e.k === "h") return; for (const m of net(e.s || e.L?.flat().join(" ; ") || "").matchAll(/(?<=[\p{Ll},;] )\p{L}[\p{L}\p{N}]*|(?<=[.?!] )\p{Ll}+/gu)) { const v = V[m[0].toLowerCase()] ||= {}; v[m[0]] = (v[m[0]] || 0) + 1; } });
  const casse = s => s.replace(/\b([a-z]) ?& ?([a-z])\b/g, (_, a, b) => `${a}&${b}`.toUpperCase()).replace(/[\p{L}\p{N}]+/gu, m => { if (SIGLES.has(m.toUpperCase())) return m.toUpperCase(); if (/s$/.test(m) && SIGLES.has(m.slice(0, -1).toUpperCase()) && m.length > 3) return m.slice(0, -1).toUpperCase() + "s"; const v = V[m]; return !v || v[m] || COMMUNS.test(m) ? m : Object.entries(v).sort((a, b) => b[1] - a[1])[0][0]; }).replace(NOMS, m => m.replace(/\b[a-z]/g, c => c.toUpperCase())).replace(/([’'])S\b/g, "$1s").replace(/(^|· )(\p{Ll})/gu, (_, a, b) => a + b.toUpperCase());
  suite.forEach(e => { if (e.c) e.s = casse(e.s); if (e.a) e.s = `\u0001${casse(e.a)}:\u0002 ${e.s}`; if (e.k === "t") e.L = e.L.map((R, i) => R.map((c, j) => (i === 0 || j === 0) && c === c.toLowerCase() ? casse(c) : c)); });
  const propre = s => s.replace(/\u0002( ?)\u0001/g, "$1").replace(/[\u2010\u2011]/g, "-").replace(/ +/g, " "); suite.forEach(e => { if (e.s) e.s = propre(e.s); if (e.L) e.L = e.L.map(R => R.map(propre)); });
  return X;
};
const rendreFlux = X => {
  let n = 0; const g = s => esc(s || "").replace(/\u0001/g, "<b>").replace(/\u0002/g, "</b>");
  const un = { h: e => `<h2 class="large" data-t="${n++}">${g(e.s)}</h2>`, i: e => `<h3 class="large inter">${g(e.s)}</h3>`, l: e => `<h3>${g(e.s)}</h3>`, s: e => `<p class="src">${g(e.s)}</p>`, b: e => `<p class="pt">${g(e.s)}</p>`, p: e => `<p>${g(e.s)}</p>`,
    n: e => `<div class="nbs${e.d ? " dates" : ""}">${e.L.map(([a, b]) => `<span><b class="large">${esc(a)}</b>${esc(b)}</span>`).join("")}</div>`,
    t: e => `<div class="tabl">${e.L.slice(1).map(R => `<div><b>${g(R[0])}</b>${R.slice(1).map((c, j) => c ? `<p>${e.L[0][j + 1] ? `<i>${g(e.L[0][j + 1])}</i>` : ""}<span>${g(c)}</span></p>` : "").join("")}</div>`).join("")}</div>`,
    f: e => `<div class="figb">${e.L.map(([a, b, l]) => `<p><span>${esc(a)}</span><u style="width:${l}%"></u><b>${esc(b)}</b></p>`).join("")}</div>` };
  return X.map((E, p) => `<section data-pg="${p}">${E.map((e, i) => e.k === "r" ? `<p class="rub${E[i + 1]?.k === "h" ? "" : " nu"}">${g(e.s)}</p>` : un[e.k](e)).join("")}</section>`).join("");
};

/* ===== 24-journal.js ===== */
/* ---------- lire un journal : page entière, colonne par colonne, ou texte seul ---------- */
let LJ = null; // le lecteur ouvert
const doucement = matchMedia("(prefers-reduced-motion:reduce)");
const glisser = (z, x, y, doux) => { // un défilement qui arrive toujours, même si on appuie vite
  cancelAnimationFrame(z._g); clearTimeout(z._f); const X = borne(x, 0, z.scrollWidth - z.clientWidth), Y = borne(y, 0, z.scrollHeight - z.clientHeight), fin = () => { cancelAnimationFrame(z._g); clearTimeout(z._f); z._vise = null; z.scrollLeft = X; z.scrollTop = Y; };
  if (!doux || doucement.matches) return fin(); const x0 = z.scrollLeft, y0 = z.scrollTop, t0 = performance.now(); z._vise = Y; z._f = setTimeout(fin, 330);
  const pas = t => { const q = Math.min(1, (t - t0) / 260), e = 1 - (1 - q) ** 3; z.scrollLeft = x0 + (X - x0) * e; z.scrollTop = y0 + (Y - y0) * e; if (q < 1) z._g = requestAnimationFrame(pas); else fin(); }; z._g = requestAnimationFrame(pas);
};
const hautDe = z => z._vise ?? z.scrollTop;
const lecteur = (D, retourA = "Briefs") => {
  const p = pousser(retourA, `<div class="jr" tabindex="-1"><aside class="jr-m"></aside><div class="jr-v"><div class="jr-t"><div class="jr-p"></div><u class="cadre" hidden></u></div></div><div class="jr-x defile" hidden></div><div class="jr-b"></div></div>`, `<b class="jr-n">${esc(D.nom)}</b>`, D.nom); p.classList.add("plein"); $("#toast").classList.remove("la");
  const z = $(".jr-v", p), t = $(".jr-t", p), f = $(".jr-p", p), cadre = $(".cadre", p), bar = $(".jr-b", p), tx = $(".jr-x", p), G = D.garde ? D.garde() : { p: 0, m: "page", c: 0 };
  const E = LJ = { D, page: p, p: borne(G.p, 0, D.n - 1), m: VISE ? "texte" : pc ? "page" : G.m, c: G.c, k: 1, cols: [], H: D.H }; let jeton = 0, pose = -1;
  const large = () => z.clientWidth / D.L, entiere = () => Math.min(large(), z.clientHeight / E.H);
  const noter = () => { G.n = D.n; G.p = E.p; G.m = E.m === "libre" ? "page" : E.m; G.c = E.c; if (D.garde) garder(); };
  const TAILLES = `<button type="button" class="ic" data-j="t-" aria-label="Texte plus petit"><b style="font-size:16px">A</b></button><button type="button" class="ic" data-j="t+" aria-label="Texte plus grand"><b style="font-size:24px">A</b></button>`;
  const lignesT = () => $$("[data-pg]>*", tx), reperer = () => { const h = tx.scrollTop + 8, L = lignesT(), i = L.findIndex(x => x.offsetTop + x.offsetHeight > h); return i < 0 ? null : [i, (h - L[i].offsetTop) / L[i].offsetHeight]; };
  const reposer = q => { const x = q && lignesT()[q[0]]; if (x) tx.scrollTop = x.offsetTop + q[1] * x.offsetHeight - 8; situer(); }; // la même ligne reste en haut, quelle que soit la taille
  const tailler = n => { const q = D.flux ? reperer() : null; S.taille = borne(S.taille + n, 16, 26); tx.style.fontSize = S.taille + "px"; garder(); if (q) reposer(q); };
  const situer = () => { if (E.m !== "texte" || !D.flux || !tx.dataset.pret) return; clearTimeout(E.si); G.r = reperer(); const y = tx.scrollTop + 90; let n = 0; $$("[data-pg]", tx).forEach(s => { if (s.offsetTop <= y) n = +s.dataset.pg; }); G.y = tx.scrollTop / Math.max(1, tx.scrollHeight - tx.clientHeight); G.yp = n; if (G.y > .995) G.yp = n = D.n - 1; if (n !== E.p) { E.p = n; E.c = 0; noter(); dessinerBarre(); } else garder(); };
  const zoomer = (k, cx, cy) => { // garde sous le doigt le point (cx, cy) de la fenêtre
    const x = (z.scrollLeft + cx - t.offsetLeft) / E.k, y = (z.scrollTop + cy - t.offsetTop) / E.k; E.k = borne(k, entiere() * .98, 6); taille(); z.scrollLeft = x * E.k - cx + t.offsetLeft; z.scrollTop = y * E.k - cy + t.offsetTop;
  };
  const taille = () => { t.style.width = D.L * E.k + "px"; t.style.height = E.H * E.k + "px"; f.style.transform = `scale(${E.k})`; clearTimeout(E.net); if (D.net) E.net = setTimeout(() => D.net(f, E.p, E.k), 160); };
  const dessinerBarre = () => {
    const n = E.cols.length, col = E.m === "col" || E.m === "texte", bas = !col || fin(), der = E.c >= n - 1, suite = E.p >= D.n - 1 && der && bas ? "Fin" : bas && der ? `Page ${E.p + 2}` : "Suite";
    bar.innerHTML = E.m === "texte" && D.flux ? `<button type="button" class="mini-p" data-j="page" aria-label="Voir la page"><span data-v="${E.p}">${D.vign(E.p)}</span></button><span class="ou">Page ${E.p + 1}<small>sur ${D.n}</small></span>${pc ? "" : TAILLES}<button type="button" class="bt fort" data-j="arts">Articles</button>` : col ? `<button type="button" class="mini-p" data-j="page" aria-label="Voir la page entière"><span data-v="${E.p}">${D.vign(E.p)}</span><u style="${zone(E.cols[E.c])}"></u></button><span class="ou">Colonne ${E.c + 1}<small>sur ${n}</small></span>${pc ? `<button type="button" class="ic" data-j="prec" aria-label="Colonne précédente" ${E.c || E.p ? "" : "disabled"}>${P("gauche")}</button>` : ""}<button type="button" class="bt" data-j="texte" aria-pressed="${E.m === "texte"}">Texte</button><button type="button" class="bt fort" data-j="suite" ${suite === "Fin" ? "disabled" : ""}>${suite}</button>`
      : `<button type="button" class="bt ic-p" data-j="pages" aria-label="Toutes les pages">${P("pages")}</button><span class="pas-p"><button type="button" class="ic" data-j="av" aria-label="Page précédente" ${E.p ? "" : "disabled"}>${P("gauche")}</button><span class="ou">${E.p + 1} sur ${D.n}</span><button type="button" class="ic" data-j="ap" aria-label="Page suivante" ${E.p < D.n - 1 ? "" : "disabled"}>${P("droite")}</button></span>${D.flux ? `<button type="button" class="bt fort" data-j="texte">Lire</button>` : n ? `<button type="button" class="bt fort" data-j="col">Lire en colonnes</button>` : ""}`;
    if (pc) bar.insertAdjacentHTML("beforeend", `<span class="zm"><button type="button" class="ic" data-j="moins" aria-label="Réduire">−</button><button type="button" class="ic" data-j="plus" aria-label="Agrandir">+</button><button type="button" class="bt" data-j="largeur">Largeur</button><button type="button" class="bt" data-j="page">Page entière</button></span>`);
    if (col) D.remplir?.(bar);
    $$(".jr-m button", p).forEach((b, i) => b.setAttribute("aria-pressed", i === E.p));
    if (pc && !F.classList.contains("la")) (E.m === "texte" ? tx : z).focus({ preventScroll: true });
  };
  const zone = c => c ? `left:${c.x / D.L * 100}%;top:${c.y / E.H * 100}%;width:${c.w / D.L * 100}%;height:${c.h / E.H * 100}%` : "display:none";
  const fin = () => { if (E.m === "texte") return hautDe(tx) + tx.clientHeight >= tx.scrollHeight - 12; const c = E.cols[E.c]; return !c || hautDe(z) + z.clientHeight >= Math.min((c.y + c.h) * E.k + t.offsetTop + 4, z.scrollHeight - 2); };
  const montrer = async (m, o = {}) => {
    const j = ++jeton; E.m = m;
    if (pose !== E.p) { const n = E.p; let L = []; pose = -1; E.cols = []; clearTimeout(E.net); z.classList.add("att"); f.style.width = D.L + "px"; f.style.height = D.H + "px"; try { await D.poser(f, n); } catch {} if (j !== jeton) return; try { L = await D.cols(n); } catch (e) { console.warn(e); } if (j !== jeton) return; pose = n; E.cols = L; E.H = D.hautDe?.(n) || D.H; f.style.height = E.H + "px"; z.classList.remove("att"); if (E.c >= L.length) E.c = E.c === 999 ? Math.max(0, L.length - 1) : 0; }
    if ((m === "col" || (m === "texte" && !D.flux)) && !E.cols.length) m = E.m = "page";
    p.dataset.m = m; tx.hidden = m !== "texte"; cadre.hidden = m !== "col";
    if (m === "page") { E.k = (pc ? !E.tout : z.clientWidth > z.clientHeight) ? large() : entiere(); taille(); z.scrollTo(0, 0); }
    if (m === "col" || (m === "texte" && !D.flux)) { const c = E.cols[E.c]; E.k = Math.min(18.5 / (D.corpsDe?.(E.p) || D.corps), (z.clientWidth - 26) / c.w); taille(); cadre.style.cssText = zone(c); glisser(z, (c.x + c.w / 2) * E.k - z.clientWidth / 2 + t.offsetLeft, c.y * E.k - 14 + t.offsetTop, o.doux); }
    if (m === "texte" && D.flux) { tx.style.fontSize = S.taille + "px"; if (!tx.dataset.pret) { tx.innerHTML = `<div class="rien" style="padding-inline:0"><b class="large">Ouverture…</b></div>`; const X = await D.flux().catch(() => null); if (j !== jeton) return; if (!X?.some(e => e.length)) { VISE = null; tx.innerHTML = `<div class="rien" style="padding-inline:0"><b class="large">Pas de texte à reprendre</b><p>${X ? "Ce PDF est fait d’images." : "Le texte de ce PDF ne se lit pas."} Touche « Page » en bas pour voir ses pages.</p></div>`; noter(); return dessinerBarre(); } tx.innerHTML = rendreFlux(X); tx.dataset.pret = 1; } const sec = $(`[data-pg="${E.p}"]`, tx); if (G.r && G.yp === E.p && !o.saut) reposer(G.r); else tx.scrollTop = E.p ? sec.offsetTop - 8 : 0; if (VISE) { const v = VISE; VISE = null; viser(tx, v); situer(); } }
    else if (m === "texte") { const x = await D.texte(E.p, E.cols[E.c], f); if (j !== jeton) return; tx.style.fontSize = S.taille + "px"; tx.innerHTML = `<div class="tailles"><button type="button" class="ic" data-j="t-" aria-label="Texte plus petit"><b style="font-size:16px">A</b></button><button type="button" class="ic" data-j="t+" aria-label="Texte plus grand"><b style="font-size:24px">A</b></button></div>${x.t ? `<h2 class="large">${esc(x.t)}</h2>` : ""}${x.P.map(q => `<p>${esc(q)}</p>`).join("")}`; glisser(tx, 0, 0); }
    noter(); dessinerBarre();
  };
  tx.addEventListener("scroll", () => { clearTimeout(E.si); E.si = setTimeout(situer, 120); }, { passive: true });
  const changer = (d, m = "page") => { const n = E.p + d; if (n < 0 || n >= D.n) return; E.p = n; E.c = 0; montrer(m); };
  const suite = () => {
    if (z.classList.contains("att")) return;
    if (!fin()) { const e = E.m === "texte" ? tx : z; const y = hautDe(e) + e.clientHeight - (E.m === "texte" ? 60 : 44), c = E.cols[E.c]; glisser(e, e.scrollLeft, e === z ? Math.min(y, Math.max((c.y + c.h) * E.k + t.offsetTop + 14 - z.clientHeight, c.y * E.k - 14 + t.offsetTop)) : y, 1); return; }
    if (E.c < E.cols.length - 1) { E.c++; montrer(E.m, { doux: 1 }); } else changer(1, E.m);
  };
  const precedent = () => { if (z.classList.contains("att")) return; if (E.c > 0) { E.c--; montrer(E.m, { doux: 1 }); } else if (E.p) { E.p--; E.c = 999; montrer(E.m); } };
  const J1 = { prec: () => precedent(), page: () => { situer(); E.tout = 1; montrer("page"); }, largeur: () => { situer(); E.tout = 0; montrer("page"); }, col: () => montrer("col"), texte: () => montrer(E.m === "texte" && !D.flux ? "col" : "texte"), arts: () => { const T = $$("h2[data-t]", tx); feuille(`${fTete(pl(T.length, "article"))}<div class="f-corps">${T.map((h, i) => `<button type="button" class="l" data-a="article" data-i="${i}"><b lang="en">${esc(h.textContent)}</b>${chev}</button>`).join("")}</div>`, { nom: "Articles" }); }, suite, av: () => changer(-1), ap: () => changer(1),
    plus: () => { if (E.m === "texte") return J1["t+"](); E.m = "libre"; p.dataset.m = "libre"; cadre.hidden = true; zoomer(E.k * 1.25, z.clientWidth / 2, z.clientHeight / 2); dessinerBarre(); }, moins: () => { if (E.m === "texte") return J1["t-"](); E.m = "libre"; p.dataset.m = "libre"; cadre.hidden = true; zoomer(E.k / 1.25, z.clientWidth / 2, z.clientHeight / 2); dessinerBarre(); },
    "t-": () => tailler(-2), "t+": () => tailler(2),
    pages: () => { feuille(`<div class="f-tete"><h2 class="h2">${pl(D.n, "page")}</h2><button type="button" class="ic" data-a="fermer" aria-label="Fermer">${P("croix")}</button></div><div class="f-corps"><div class="toutes">${Array.from({ length: D.n }, (_, i) => `<button type="button" data-a="pageJ" data-i="${i}" aria-pressed="${i === E.p}" aria-label="Page ${i + 1}"><span data-v="${i}">${D.vign(i)}</span>${i + 1}</button>`).join("")}</div></div>`, { nom: "Pages" }); D.remplir?.(F); } };
  E.aller = i => { E.p = i; E.c = 0; montrer(E.m === "texte" && D.flux ? "texte" : "page", { saut: 1 }); }; E.article = i => { const h = $(`h2[data-t="${i}"]`, tx), r = h?.previousElementSibling; if (h) glisser(tx, 0, (r?.matches(".rub") ? r : h).offsetTop - 14, 1); }; E.fait = J1; E.montrer = montrer;
  p.addEventListener("click", e => { const b = e.target.closest("[data-j]"); if (b && !b.disabled) J1[b.dataset.j](); });
  let att = 0; [z, tx].forEach(x => x.addEventListener("scroll", () => { clearTimeout(att); att = setTimeout(() => { if (E.m === "col" || E.m === "texte") { const b = $("[data-j=suite]", bar), n = E.cols.length, der = E.c >= n - 1; if (b) { const dit = fin() && der ? (E.p >= D.n - 1 ? "Fin" : `Page ${E.p + 2}`) : "Suite"; if (b.textContent !== dit) { b.textContent = dit; b.disabled = dit === "Fin"; } } } }, 90); }, { passive: true }));
  // les doigts : pincer pour zoomer, balayer pour changer, deux touches pour cadrer une colonne
  let q = null, gl = null, dt = null;
  const ici = (x, y) => { const r = z.getBoundingClientRect(), s = r.width / z.offsetWidth || 1; return [(x - r.left) / s, (y - r.top) / s, s]; };
  const milieu = e => { const [a, b] = e.touches, [x, y] = ici((a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2); return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), x, y }; };
  z.addEventListener("touchstart", e => { if (e.touches.length === 2) { const m = milieu(e); q = { d: m.d, k: E.k }; gl = null; E.m = "libre"; p.dataset.m = "libre"; cadre.hidden = true; } }, { passive: true });
  z.addEventListener("touchmove", e => { if (q && e.touches.length === 2) { e.preventDefault(); const m = milieu(e); zoomer(q.k * m.d / q.d, m.x, m.y); } }, { passive: false });
  z.addEventListener("touchend", e => { if (q && e.touches.length < 2) { q = null; if (E.k <= entiere() * 1.03) montrer("page"); else dessinerBarre(); } });
  z.addEventListener("wheel", e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); if (E.m !== "libre") { E.m = "libre"; p.dataset.m = "libre"; cadre.hidden = true; } zoomer(E.k * Math.exp(-e.deltaY / 240), ...ici(e.clientX, e.clientY)); clearTimeout(att); att = setTimeout(dessinerBarre, 140); }, { passive: false });
  z.addEventListener("pointerdown", e => { cancelAnimationFrame(z._g); clearTimeout(z._f); z._vise = null; if (e.isPrimary) gl = { x: e.clientX, y: e.clientY, t: e.timeStamp, sl: z.scrollLeft, st: z.scrollTop, s: e.pointerType === "mouse" }; });
  z.addEventListener("pointermove", e => { if (gl?.s && e.buttons && !e.target.closest("[data-j]")) { const dx = e.clientX - gl.x, dy = e.clientY - gl.y; if (gl.tire || Math.hypot(dx, dy) > 5) { gl.tire = 1; const s = ici(0, 0)[2]; z.scrollLeft = gl.sl - dx / s; z.scrollTop = gl.st - dy / s; } } });
  z.addEventListener("pointerup", e => {
    const g = gl; gl = null; if (!g || q) return; const dx = e.clientX - g.x, dy = e.clientY - g.y, [px, py] = ici(e.clientX, e.clientY);
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4 && E.m !== "libre" && (!g.s || !pc)) { if (E.m === "page") changer(dx < 0 ? 1 : -1); else if (z.classList.contains("att")) return; else if (dx < 0) { if (E.c < E.cols.length - 1) { E.c++; montrer("col", { doux: 1 }); } else changer(1, "col"); } else precedent(); return; }
    if (Math.hypot(dx, dy) > 9) return;
    if (dt && e.timeStamp - dt.t < 320 && Math.hypot(e.clientX - dt.x, e.clientY - dt.y) < 34) {
      dt = null; if (E.m === "col") return void montrer("page"); const X = (z.scrollLeft + px - t.offsetLeft) / E.k, Y = (z.scrollTop + py - t.offsetTop) / E.k, i = E.cols.findIndex(c => X >= c.x - 8 && X <= c.x + c.w + 8 && Y >= c.y - 8 && Y <= c.y + c.h + 8);
      if (i >= 0) { E.c = i; montrer("col"); } else if (E.k > entiere() * 1.4) montrer("page"); else { E.m = "libre"; p.dataset.m = "libre"; zoomer(entiere() * 3, px, py); dessinerBarre(); }
    } else dt = { t: e.timeStamp, x: e.clientX, y: e.clientY };
  });
  E.touche = e => { if (E.m === "texte" && D.flux && !"+=-".includes(e.key)) return; const k = e.key, a = { ArrowRight: "ap", ArrowLeft: "av", "+": "plus", "=": "plus", "-": "moins", "0": "largeur", " ": E.m === "page" || E.m === "libre" ? null : "suite" }[k]; if (!a) return; e.preventDefault(); if (E.m === "col" || E.m === "texte") { if (z.classList.contains("att")) return; if (k === "ArrowRight") { E.c < E.cols.length - 1 ? (E.c++, montrer(E.m, { doux: 1 })) : changer(1, E.m); return; } if (k === "ArrowLeft") return precedent(); } J1[a](); };
  if (pc) $(".jr-m", p).innerHTML = Array.from({ length: D.n }, (_, i) => `<button type="button" data-a="pageJ" data-i="${i}" aria-label="Page ${i + 1}"><span data-v="${i}">${D.vign(i)}</span>${i + 1}</button>`).join(""); if (pc) D.remplir?.($(".jr-m", p));
  p.redessine = () => { LJ = E; }; p.prendre = () => (E.m === "texte" ? tx : z).focus({ preventScroll: true }); z.tabIndex = tx.tabIndex = -1;
  let v0 = z.offsetWidth + "|" + z.offsetHeight; const ro = new ResizeObserver(() => { const v = z.offsetWidth + "|" + z.offsetHeight; if (v === v0) return; v0 = v; if (E.m === "texte" && D.flux) return void (tx.dataset.pret && reposer(G.r)); if (E.m !== "page" && E.m !== "col") return; const y = z.scrollTop / E.k; montrer(E.m).then(() => { z.scrollTop = y * E.k; }); }); ro.observe(z);
  let gx = null; tx.addEventListener("pointerdown", e => { gx = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY }; }); tx.addEventListener("pointerup", e => { if (!gx || D.flux) return; const dx = e.clientX - gx.x, dy = e.clientY - gx.y; gx = null; if (z.classList.contains("att") || Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy) * 1.4) return; if (dx > 0) precedent(); else if (E.c < E.cols.length - 1) { E.c++; montrer("texte", { doux: 1 }); } else changer(1, "texte"); });
  p.parti = () => { situer(); jeton++; ro.disconnect(); clearTimeout(E.net); if (LJ === E) LJ = null; D.fin?.(); }; montrer(E.m); return p;
};
Object.assign(ACT, { pageJ: b => { fermer(); LJ?.aller(+b.dataset.i); }, article: b => { fermer(); LJ?.article(+b.dataset.i); } });

/* ===== 25-pdf.js ===== */
/* ---------- un de ses propres PDF, lu sur l'appareil avec pdf.js ---------- */
const trouverColonnes = (I, L, H) => { // les lignes de même corps qui s'empilent forment une colonne
  const poids = {}; I.forEach(i => { const k = Math.round(i.h * 2) / 2; poids[k] = (poids[k] || 0) + i.s.length; }); const corps = +(Object.entries(poids).sort((a, b) => b[1] - a[1])[0]?.[0] || 0); if (!corps) return { corps: 10, C: [] };
  const T = I.filter(i => Math.abs(i.h - corps) < corps * .22).sort((a, b) => a.y - b.y), G = [], R = []; // d'abord les lignes, puis leurs morceaux de gauche à droite
  for (const i of T) { const g = G.at(-1); if (g && i.y - g.y < corps * .3) g.L.push(i); else G.push({ y: i.y, L: [i] }); }
  for (const g of G) { let r = null; for (const i of g.L.sort((a, b) => a.x - b.x)) { if (r && i.x - r.x2 < corps * .62) { r.s += (i.x - r.x2 > corps * .12 && !/\s$/.test(r.s) ? " " : "") + i.s; r.x2 = Math.max(r.x2, i.x + i.w); } else R.push(r = { x: i.x, x2: i.x + i.w, y: g.y, s: i.s }); } }
  const B = []; for (const r of R.sort((a, b) => a.y - b.y)) { let v = null, md = 1e9; for (const b of B) { const d = r.y - b.y2; if (d < corps * .6 || d > corps * 2.7 || (d > corps * 2.1 && R.some(o => o !== r && Math.abs(o.y - r.y) < corps * .3 && o.x < b.x2 && o.x2 > b.x))) continue; const c = Math.min(r.x2, b.x2) - Math.max(r.x, b.x); if (c > .6 * Math.min(r.x2 - r.x, b.x2 - b.x) && Math.abs(r.x - b.x) < corps * 3.2 && d < md) { v = b; md = d; } } if (v) { v.R.push(r); v.y2 = r.y; v.x = Math.min(v.x, r.x); v.x2 = Math.max(v.x2, r.x2); } else B.push({ x: r.x, x2: r.x2, y: r.y, y2: r.y, R: [r] }); }
  let C = B.filter(b => b.R.length >= 2 && b.x2 - b.x > corps * 6).map(b => ({ x: b.x - corps * .3, y: b.y - corps * 1.1, w: b.x2 - b.x + corps * .6, h: b.y2 - b.y + corps * 1.6, R: b.R }));
  C = C.filter(c => !C.some(o => o !== c && o.w * o.h > c.w * c.h && c.x >= o.x - 3 && c.x + c.w <= o.x + o.w + 3 && c.y >= o.y - 3 && c.y + c.h <= o.y + o.h + 3));
  const pris = new Set(C.flatMap(c => c.R)); for (const r of R) if (!pris.has(r)) { const c = C.find(c => r.x > c.x - corps && r.x2 < c.x + c.w + corps && r.y > c.y && r.y < c.y + c.h); if (c) c.R.push(r); } // une ligne justifiée coupée en deux
  for (const c of C) { const L = []; for (const r of c.R.sort((a, b) => a.y - b.y || a.x - b.x)) { const l = L.at(-1); if (l && Math.abs(l.y - r.y) < corps * .3) l.s += " " + r.s; else L.push({ x: r.x, y: r.y, s: r.s }); } c.R = L; }
  const rang = []; for (const c of C.sort((a, b) => a.y - b.y || a.x - b.x)) { const g = rang.find(g => Math.abs(g.y - c.y) < corps * 3 && g.L.some(o => Math.abs(o.x + o.w - c.x) < corps * 4 || Math.abs(c.x + c.w - o.x) < corps * 4)); if (g) g.L.push(c); else rang.push({ y: c.y, L: [c] }); }
  rang.forEach(g => { g.L.sort((a, b) => a.x - b.x); g.x = g.L[0].x; g.b = Math.max(...g.L.map(c => c.y + c.h)); });
  const gros = I.filter(i => i.h > corps * 1.25).sort((a, b) => b.y - a.y);
  for (const g of rang) { const x2 = Math.max(...g.L.map(c => c.x + c.w)), T = []; for (const i of gros) { if (i.y > g.L[0].y + corps || i.x + i.w < g.x || i.x > x2) continue; const u = T.at(-1); if (u && (Math.abs(i.h - u.h) > u.h * .15 || u.y - i.y > u.h * 1.7)) break; if (!u && C.some(c => c.y + c.h > i.y && c.y + c.h < g.L[0].y + corps && c.x < x2 && c.x + c.w > g.x)) break; T.push(i); } if (T.length) { g.y = T.at(-1).y - T.at(-1).h; g.L[0].t = T.sort((a, b) => Math.abs(a.y - b.y) > 3 ? a.y - b.y : a.x - b.x).map(i => i.s.trim()).join(" "); } } rang.sort((a, b) => { const c = Math.min(a.b, b.b) - Math.max(a.y, b.y); return c > .3 * Math.min(a.b - a.y, b.b - b.y) ? a.x - b.x : a.y - b.y; });
  return { corps, C: rang.flatMap(g => g.L) };
};
const pdfLib = () => { // le lecteur de PDF de l'app, chargé à la première ouverture
  if (!Promise.withResolvers) Promise.withResolvers = () => { let a, b; const p = new Promise((x, y) => { a = x; b = y; }); return { promise: p, resolve: a, reject: b }; };
  return chargerPdfJs();
};
const ouvreDoc = async (lib, data) => { const q = lib.getDocument({ data, isEvalSupported: false }); try { return await q.promise; } catch (e) { q.destroy().catch(() => {}); throw e; } }; // un PDF qui ne s'ouvre pas ne laisse pas son lecteur en mémoire
/* le texte de toutes les pages, avec les mots qu'il apprend au passage ; souffle() laisse la main entre deux pages */
const pagesFlux = async (doc, lib, souffle) => { const X = []; for (let p = 1; p <= doc.numPages; p++) { await souffle?.(); const pg = await doc.getPage(p); X.push(await pageFlux(pg, lib)); if (souffle) pg.cleanup(); } apprendreB(X.map(p => p.t).join("\n\n")); return X; };
const lireBrief = (id, vise) => {
  const b = BRIEFS.find(b => b.id === String(id)); if (!b) return dire("Ce brief n’est plus dans ta liste.");
  if (!b.f || !GH.pret) return briefSansPdf(b);
  ouvrirPdf({ name: `Brief du ${jm(b.d)}`, vise }, async () => { const t = await BRIEFS_APP.pdf(b.f, 1); verifierIndex(b); return t; }, () => S.jns[b.id] ||= { p: 0, m: "page", c: 0 });
};
const briefSansPdf = b => { // un brief noté à la main, ou la version d'exemple
  const r = tab(D["morning-brief"]?.briefs).find(x => String(x.id) === b.id), P1 = [b.r, r?.texte_indexe].filter(Boolean).join("\n").split(/\n+/).filter(l => l.trim());
  pousser(nomRetour(), `<div class="defile"><h1 class="titre large">${esc(b.t)}</h1><p class="muet">${maj1(long(b.d))}${b.f ? "" : ", sans PDF"}</p><div class="b-mot" style="font-size:${S.taille}px">${P1.map(l => `<p>${esc(l)}</p>`).join("") || "<p>Rien d’écrit pour ce brief.</p>"}</div></div>`, "", b.t).redessine = () => {};
};
const pourquoiPdf = e => e?.status === 0 ? ["Pas de connexion", "Ce PDF s’ouvrira dès que tu seras en ligne."] : e?.status === 404 ? ["PDF introuvable", "Il n’est plus à sa place dans ton dépôt privé."] : e?.status ? ["Ce PDF n’arrive pas", `${e.message}.`] : e?.name === "PasswordException" ? ["Ce PDF est protégé", "Il faut un mot de passe pour l’ouvrir."] : ["Ce PDF ne s’ouvre pas", "Le fichier est peut-être abîmé."];
/* f : un fichier choisi ici, ou { name, vise } avec donnees : une promesse (ou une fonction, pour pouvoir réessayer) qui rend le contenu */
const ouvrirPdf = async (f, donnees, garde) => {
  fermer(); const nom = f.name.replace(/\.pdf$/i, ""), dOu = nomRetour(), att = pousser(dOu, `<div class="defile"><div class="rien" style="padding-inline:0"><b class="large">Ouverture…</b><p>${esc(nom)}</p></div></div>`, "", nom); att.redessine = () => {};
  try {
    const lib = await pdfLib();
    const doc = await ouvreDoc(lib, await (typeof donnees === "function" ? donnees() : donnees) || await f.arrayBuffer()), P1 = await doc.getPage(1), v1 = P1.getViewport({ scale: 1 }), L = v1.width, H = v1.height, memo = {}, tache = { r: null };
    let tour = 0; const peindre = async (z, p, k) => { const moi = ++tour, pg = await doc.getPage(p + 1); if (moi !== tour) return; const v = pg.getViewport({ scale: 1 }), b = L / v.width, e = Math.min(k * b * Math.min(devicePixelRatio || 1, 3), Math.sqrt(13e6 / (v.width * v.height))), c = document.createElement("canvas"), vv = pg.getViewport({ scale: e }); c.width = vv.width; c.height = vv.height; c.style.cssText = `width:${v.width * b}px;height:${v.height * b}px;display:block;background:#fff`; try { tache.r?.cancel(); } catch {} tache.r = pg.render({ canvasContext: c.getContext("2d"), viewport: vv }); await tache.r.promise; z.replaceChildren(c); };
    const info = async p => memo[p] ||= (async () => { const pg = await doc.getPage(p + 1), v = pg.getViewport({ scale: 1 }), b = L / v.width, tc = await pg.getTextContent(), I = tc.items.filter(i => i.str?.trim()).map(i => { const m = lib.Util.transform(v.transform, i.transform); return { s: i.str, x: m[4] * b, y: m[5] * b, w: i.width * b, h: Math.hypot(m[2], m[3]) * b, droit: Math.abs(m[1]) < .01 }; }).filter(i => i.droit); return { ...trouverColonnes(I, L, H), H: v.height * b }; })();
    const vu = {}, mini = {}; const D = { garde, fin: () => { doc.destroy(); LECTURE.envoyer(); }, hautDe: p => vu[p]?.H, nom, n: doc.numPages, L, H, corps: 10, corpsDe: p => vu[p]?.corps || 10,
      poser: async (z, p) => { await peindre(z, p, 1.4 * (z.closest(".jr-v").clientWidth / L)); }, net: (z, p, k) => peindre(z, p, k).catch(() => {}),
      cols: async p => (vu[p] = await info(p)).C, vign: p => mini[p] ? `<img class="cv" style="aspect-ratio:auto" src="${mini[p]}" alt="">` : '<span class="cv vide-v"></span>',
      remplir: async z => { for (const s of $$("[data-v]", z)) { const p = +s.dataset.v; if (!s.isConnected) return; if (!mini[p]) { const pg = await doc.getPage(p + 1), v = pg.getViewport({ scale: 1 }), c = document.createElement("canvas"), vv = pg.getViewport({ scale: 240 / v.width }); c.width = vv.width; c.height = vv.height; await pg.render({ canvasContext: c.getContext("2d"), viewport: vv }).promise; mini[p] = c.toDataURL("image/jpeg", .8); } s.innerHTML = D.vign(p); } },
      texte: async (p, c) => { const P = [], x0 = c.x, G = c.R.slice(1).map((r, i) => r.y - c.R[i].y).sort((a, b) => a - b), pas = G[G.length >> 1] || 0; let y = null; for (const r of c.R) { const s = r.s.trim(), saut = y != null && r.y - y > pas * 1.3; y = r.y; if (saut) P.push(s); else if (P.length && /[a-zà-ÿ]-$/.test(P.at(-1))) P[P.length - 1] = P.at(-1).slice(0, -1) + s; else if (P.length && r.x - x0 < vu[p].corps * 1.2) P[P.length - 1] += " " + s; else P.push(s); } return { t: c.t || "", P }; } };
    if (garde) D.flux = () => D._f ||= pagesFlux(doc, lib).then(X => fluxDoc(X, MOTS_B)).catch(e => { D._f = null; throw e; });
    if (!PAGES.includes(att)) return void doc.destroy(); att.source = null; retour(); VISE = f.vise || null; lecteur(D, PAGES.at(-1)?.getAttribute("aria-label") === "Briefs" ? "Briefs" : dOu);
  } catch (e) { const [t, x] = pourquoiPdf(e); att.encore = typeof donnees === "function" ? () => { att.source = null; retour(); ouvrirPdf(f, donnees, garde); } : null; if (PAGES.includes(att)) $(".rien", att).innerHTML = `<b class="large">${t}</b><p>${esc(x)}</p>${att.encore && e?.status !== 404 ? '<button type="button" class="gros vide" data-a="pdfEncore">Réessayer</button>' : ""}`; }
};
ACT.pdfEncore = () => PAGES.at(-1)?.encore?.();

/* ===== 26-appel.js ===== */
/* ---------- avant un appel : tout ce qu'il faut savoir sur quelqu'un, à relire en deux minutes ---------- */
/* Quels contacts un évènement cite-t-il ? Son nom complet dans le titre ou les notes, ou son nom de famille s'il est seul à le
   porter dans ton réseau. Un nom de famille compte avec sa majuscule, et jamais derrière le prénom de quelqu'un d'autre. */
const DEVANT = /^(m|mr|mme|mrs|ms|dr|pr|call|appel|appeler|visio|cafe|coffee|dejeuner|lunch|diner|verre|entretien|interview|rdv|rendez-vous|point|echange|meeting|avec|with|et|and|chez|phone|zoom|teams|meet)$/;
const sansA = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, ""), motsN = s => ` ${sans(s).replace(/[^\p{L}\p{N}]+/gu, " ").trim()} `;
let NOMS_C = null; const CITES = new Map();
function nomsC() {
  if (NOMS_C?.v === VERSION_C) return NOMS_C; CITES.clear(); const F = new Map(); for (const c of TOUSC) { const f = motsN(c.fa); if (f.trim().length > 2) F.set(f, [...(F.get(f) || []), c]); }
  return NOMS_C = { v: VERSION_C, plein: TOUSC.map(c => [motsN(nomC(c.n)), c]).filter(x => x[0].trim().includes(" ")), seuls: [...F].filter(x => x[1].length === 1).map(([f, [c]]) => [f, c]) };
}
function contactsEv(e, d) {
  const N = nomsC(), brut = `${e.t}\n${noteDe(e, d) || ""}`, k = e.id + "|" + e.c + "|" + brut; if (CITES.has(k)) return CITES.get(k);
  const s = motsN(brut), t = sansA(brut), L = N.plein.filter(x => s.includes(x[0])).map(x => x[1]);
  for (const [f, c] of N.seuls) {
    if (!s.includes(f) || L.includes(c)) continue; const nom = sansA(c.fa);
    for (const m of t.matchAll(RegExp(`${AV}(?:${echapper(nom)}|${echapper(nom.toUpperCase())})${AP}`, "gu"))) {
      const av = t.slice(0, m.index), mot = av.match(/([\p{L}'’-]+)[ .]*$/u)?.[1] || "", seul = /(^|[\n.!?:;,(/–-])\s*$/.test(av); // au début d'une phrase, la majuscule ne prouve rien
      if (seul ? ["Networking", "Entretien"].includes(e.c) || /[,:(/–-]\s*$/.test(av) : !/^\p{Lu}/u.test(mot) || DEVANT.test(mot.toLowerCase()) || sans(mot) === sans(c.pr).split(/\s/)[0] || (mot.length === 1 && sans(mot) === sans(c.pr)[0])) { L.push(c); break; }
    }
  }
  const ou = c => s.indexOf(motsN(c.fa)); L.sort((a, b) => ou(a) - ou(b)); CITES.set(k, L); return L; // dans l'ordre où ils sont cités
}
const rappelR = e => !!e.rc || String(e.id).startsWith("relance-") || /^relancer?\b/i.test(e.t); // un rappel de relance n'est pas un rendez-vous
const finiE = (e, d) => d < AUJ || (d === AUJ && e.h2 != null && e.h2 <= mn());
/* le prochain rendez-vous avec quelqu'un, dans les deux mois : [évènement, jour] */
function prochainRdv(c) { for (let i = 0; i < 60; i++) { const d = plus(AUJ, i), e = occ(d, 1).find(e => !rappelR(e) && !finiE(e, d) && contactsEv(e, d).includes(c)); if (e) return [e, d]; } return null; }
function quandR([e, d]) { const n = ecart(AUJ, d); return `${n === 0 ? "Aujourd’hui" : n === 1 ? "Demain" : maj1(court(d))}${e.h1 != null ? `, ${hm(e.h1)}` : ""}`; }
/* dans la feuille d'un évènement (05-calendrier.js) : les personnes qu'il cite */
function appelEv(e, d) {
  if (rappelR(e)) return ""; const L = contactsEv(e, d); return !L.length ? "" : `<div class="ap-ev">${L.slice(0, 4).map(c => finiE(e, d) ? ligneC(c) : `<button type="button" class="l lc" data-a="appel" data-k="${esc(c.id)}" data-e="${esc(e.id)}" data-d="${d}">${tuile(c)}<span><b>Préparer l’appel</b><small>${esc([nomC(c.n), c.e].filter(Boolean).join(", "))}</small></span>${chev}</button>`).join("")}</div>`;
}
/* sur l'Accueil (07-accueil.js) : le rendez-vous des deux prochaines heures, ou le prochain de la journée. L : ceux d'aujourd'hui, m : l'heure */
function appelAccueil(L, m) {
  const R = L.filter(e => e.h2 > m && !rappelR(e)), e = R.find((e, i) => (!i || e.h1 - m <= 120) && contactsEv(e, AUJ).length); if (!e) return ""; const c = contactsEv(e, AUJ)[0];
  return `<button type="button" class="gros clair ap-acc" data-a="appel" data-k="${esc(c.id)}" data-e="${esc(e.id)}" data-d="${AUJ}">Préparer l’appel, ${esc(nomC(c.n))}</button>`;
}
/* la page */
const visioOk = e => e && ouLien(e) ? lienOk(urlSure(e.l)) : "";
function corpsAppel(c, rdv) {
  const X = c.x, s = stC(c), li = s === "LinkedIn", E = echanges(c), der = derE(c), no = [c.no, c.an].filter(Boolean).join("\n"), suite = li ? "" : suiteC(c), v = c.sk && VAL.find(v => v.sk === c.sk), autour = lignesChez(c.sk, c), art = dansBriefs(c.e, 4), e = rdv?.[0], d = rdv?.[1], ou1 = [c.v, X.lg === "EN" ? "en anglais" : X.lg === "FR" ? "en français" : "", X.rg === "Tu" ? "on se tutoie" : X.rg === "Vous" ? "on se vouvoie" : ""].filter(Boolean).join(", "), reg = (n, t) => t ? `<div class="reg haut"><span>${n}</span><b>${t}</b></div>` : "";
  const tot = e && (d === AUJ && e.h1 != null && e.h1 <= mn() && e.h2 > mn() ? "En ce moment" : (e.h1 != null && dans(d, e.h1)) || ""), bloc = (k, t, h) => h ? `<section class="r-s ap-${k}"><h2 class="h2">${t}</h2>${h}</section>` : "";
  const ou = `${reg("Statut", li || s === "À contacter" ? "" : esc(s))}${reg("Échange", der ? `${maj1(ilya(der))}, le ${jm(der)}` : "")}${reg("Ensuite", suite)}${E.length ? `<ol class="filc">${E.slice(0, 4).map(([d, t, y]) => `<li><time>${jm(d)}</time><span>${y ? `<small>${esc(y)}</small>` : ""}${esc(t)}</span></li>`).join("")}</ol>` : ""}${no ? `<p class="etiq">Tes notes</p><p class="notes">${esc(no)}</p>` : ""}`;
  const parcours = `${(X.pa || []).length ? listeP(X.pa) : ""}${reg("École", esc((X.ec || []).join(", ")))}${reg("Titres", esc((X.ce || []).join(", ")))}`;
  return `<header class="bleu ap-h">${e ? `<button type="button" class="ap-q" data-a="ev" data-id="${esc(e.id)}" data-d="${d}"><b class="large">${tot || quandR(rdv)}</b><span>${esc([tot ? quandR(rdv) : "", lieu(e)].filter(Boolean).join(", ") || e.t)}</span></button>` : ""}<h1 class="large">${esc(nomC(c.n))}</h1><p>${esc([c.p, c.e].filter(Boolean).join(", ") || "Poste non renseigné")}</p>${ou1 ? `<p class="ap-l">${esc(maj1(ou1))}</p>` : ""}</header>
  <div class="ap-g"><div>${bloc("ou", "Où vous en êtes", ou)}${bloc("pa", "Son parcours", parcours)}</div><div><section class="r-s ap-qu"><div class="tete2"><h2 class="h2" id="ap-qt">Tes questions</h2><small class="muet" id="ap-et" role="status"></small></div><textarea class="boite" id="ap-n" rows="4" placeholder="Ce que tu veux lui demander" aria-labelledby="ap-qt">${brutV(S.resPrep[c.id] || "")}</textarea></section>${bloc("so", esc(maisonC(c) || c.e || "Sa société"), `${v ? ligneVal(v, "1 jour", "En Bourse") : ""}${art}${autour}`)}</div></div>`;
}
function piedAppel(c, rdv) {
  const e = rdv?.[0], s = stC(c), vi = visioOk(e), tel = lienTel(c.x.tel), li = lienOk(c.k), B = [], passe = !e || (rdv[1] === AUJ && (e.h1 == null || e.h1 <= mn())); // « Call fait » attend que l'heure du rendez-vous soit venue
  if (vi) B.push(`<a class="gros" href="${esc(vi)}" target="_blank" rel="noopener noreferrer">${ICO_R.visio}Rejoindre</a>`); if (tel) B.push(`<a class="gros ${B.length ? "vide" : ""}" href="${esc(tel)}">${ICO_R.tel}Appeler</a>`);
  if (passe && !["Call fait", "Remercié"].includes(s)) B.push(`<button type="button" class="gros ${e && !B.length ? "" : "vide"}" data-a="appelFait">Call fait</button>`); if (li && B.length < 2) B.push(`<a class="gros vide" href="${esc(li)}" data-a="lienH" target="_blank" rel="noopener noreferrer">LinkedIn</a>`);
  return B.join("");
}
const pageAppel = (id, idE, dE) => {
  if (!CK.has(id)) return; const p = pousser(nomRetour(), `<div class="defile ap-c"></div><div class="ap-b"></div>`, "", "Préparer l’appel"); p.classList.add("plein", "appel"); let tn = 0, ts = 0;
  const etatN = () => { const z = $("#ap-et", p), s = PONT.synchro(); clearTimeout(ts); if (!z) return; z.textContent = s.t; if (s.k === "envoi") ts = setTimeout(etatN, 900); };
  const noter = () => { clearTimeout(tn); const z = $("#ap-n", p), t = z?.value ?? ""; if (!z || t === (S.resPrep[ID()] || "")) return; oublier(); if (t.trim()) S.resPrep[ID()] = t; else delete S.resPrep[ID()]; garder(); etatN(); };
  const ID = () => { if (!CK.has(id)) id = [...NEUFS_C.values()].find(c => c.de === id && CK.has(c.id))?.id || NEUFS_C.get(id)?.de || id; return id; }; // suivre une relation LinkedIn lui donne un nouvel identifiant, annuler le lui retire
  p.redessine = () => {
    noter(); const c = CK.get(ID()); if (!c) return void setTimeout(() => PAGES.at(-1) === p && retour()); const e = idE && ev(idE), rdv = e && occ(dE, 1).includes(e) ? [e, dE] : prochainRdv(c), z = $(".ap-c", p), y = z.scrollTop;
    z.innerHTML = corpsAppel(c, rdv); $(".ap-b", p).innerHTML = piedAppel(c, rdv); const n = $("#ap-n", p); haut(n); n.addEventListener("input", () => { haut(n); clearTimeout(tn); tn = setTimeout(noter, 900); }); n.addEventListener("blur", noter); z.scrollTop = y; marquer();
  };
  p.parti = () => { noter(); clearTimeout(ts); }; p.qui = ID; p.redessine();
};
Object.assign(ACT, {
  appel: b => { const { k, e, d } = b.dataset; if (PAGES.at(-1)?.qui?.() === k) return fermer(); fermer(); pageAppel(k, e, d); },
  appelFait: () => { const av = photo(), id = suivre(PAGES.at(-1).qui()); changerStatut(id, "Call fait"); redessine(); C.peint.clear(); ACT.noteC({ dataset: { k: id } }); dire("Statut : Call fait", av); }
});

/* ===== 26-index-briefs.js ===== */
/* ---------- préparer les briefs : titres, pages, rubriques et couverture de chacun, tirés de son PDF ----------
   Un PDF à la fois, du plus récent au plus ancien, quand l'app est ouverte et que tu ne touches à rien. Ce qui est fait est
   rangé par petits lots dans data/briefs-articles.json et n'est jamais refait, sauf si le PDF a été remplacé. */
const LOT_B = 6, COUV_B = 48, DEBUTS_B = 120, ARRET_B = { arret: 1 };
const aPreparer = () => GH.pret ? BRIEFS.filter(b => b.f && !BRIEFS_APP.rates.has(b.f) && (BRIEFS_APP.perimes.has(b.f) || !BRIEFS_APP.index(b.f))) : [];
const aRangerB = () => Object.keys(BRIEFS_APP.frais).length + Object.keys(BRIEFS_APP.textes).length; // préparés, mais l'enregistrement n'est pas passé
const resteB = () => { const n = aPreparer().length; return n ? `Encore ${pl(n, "brief")} à préparer pour chercher article par article.` : ""; };
const nbB = () => NART && !aPreparer().length ? [nbf(NART), NART > 1 ? "articles" : "article"] : [String(BRIEFS.length), BRIEFS.length > 1 ? "briefs" : "brief"]; // le nombre d'articles, seulement s'il est complet
const dormirB = ms => new Promise(ok => setTimeout(ok, ms));
const libreB = () => new Promise(ok => window.requestIdleCallback ? requestIdleCallback(ok, { timeout: 600 }) : setTimeout(ok, 40));
const interditB = () => FIN.signal.aborted || document.hidden || clos() || !!LJ || navigator.onLine === false;
const tranquilleB = async () => { for (;;) { if (interditB()) throw ARRET_B; if (Date.now() - VERROU.derniere > 2500 && !F.classList.contains("la")) return libreB(); await dormirB(500); } };

const couperB = (s, n) => s.length <= n ? s : s.slice(0, n).replace(/\s+\S*$/, "");
const articlesDe = X => { // [page, rubrique, titre, premiers mots], dans l'ordre des titres de rendreFlux
  const A = []; X.forEach((E, p) => E.forEach((e, i) => { if (e.k === "h") A.push([p, E[i - 1]?.k === "r" ? couperB(net(E[i - 1].s), 60) : "", couperB(net(e.s).trim(), 220), ""]); else if (A.length && !A.at(-1)[3] && (e.k === "p" || e.k === "b") && net(e.s).trim().length > 14) A.at(-1)[3] = couperB(net(e.s).trim(), 80); })); return A;
};
const premierePage = async doc => { // une petite image, assez nette pour reconnaître la page
  const pg = await doc.getPage(1), v = pg.getViewport({ scale: 1 }), vv = pg.getViewport({ scale: 200 / v.width }), c = document.createElement("canvas"); c.width = 200; c.height = Math.min(320, Math.round(vv.height)); const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height);
  await pg.render({ canvasContext: x, viewport: vv }).promise; let u = ""; for (const q of [.6, .5, .4, .3, .2]) { u = c.toDataURL("image/jpeg", q); if (u.length < 7000) break; } c.width = c.height = 0; return u.length < 12000 ? u : "";
};
/* Un brief : lit son PDF et range le résultat dans BRIEFS_APP.frais. o.vif : tu attends, on ne souffle pas ; o.neuf : le PDF vient de changer */
const indexerB = async (b, o = {}) => {
  const souffle = o.vif ? null : tranquilleB, lib = await pdfLib().catch(() => { throw { status: 0 }; }), avant = BRIEFS_APP.index(b.f), t = o.buf || await BRIEFS_APP.pdf(b.f, false, !!avant), s = await BRIEFS_APP.empreinte(t), neuf = o.neuf || (!!avant?.s && avant.s !== s);
  const doc = await ouvreDoc(lib, t).catch(e => { throw /worker/i.test(e?.message) ? { status: 0 } : { s, name: e?.name }; }); // le lecteur n'a pas pu démarrer : ce n'est pas la faute du PDF
  try {
    const P1 = await pagesFlux(doc, lib, souffle); await souffle?.(); const X = fluxDoc(P1, MOTS_B), A = articlesDe(X); await souffle?.(); const couv = await premierePage(doc).catch(() => "");
    let T = neuf ? "" : texteB(b); if (!T) { T = P1.slice(0, 80).map(p => p.t + "\n\n").join("").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim(); if (T) BRIEFS_APP.textes[b.f] = { date: b.d, texte: T }; } // le même texte que texteDuPdf()
    const O = placerB(A, T, P1.map(p => lettresB(p.t).length)), mots = X.flat().reduce((n, e) => n + (e.s || e.L?.flat().join(" ") || "").split(/\s+/).length, 0);
    BRIEFS_APP.frais[b.f] = { s, np: doc.numPages, m: REGLES.minutes(P1[0]?.t) || REGLES.minutes(T) || Math.max(1, Math.round(mots / 230)), nt: T.length, couv, art: A.map((a, i) => [...a, O[i]]) }; BRIEFS_APP.perimes.delete(b.f);
  } finally { doc.destroy(); }
};
/* Enregistrer : le texte d'abord (l'index s'y réfère), puis l'index */
const rangerIndex = async () => {
  const T = BRIEFS_APP.textes, d = D["briefs-articles"]; if (Object.keys(T).length) {
    BRIEFS_APP.textes = {}; try { await enregistrerTextes(T); } catch (e) { BRIEFS_APP.textes = { ...T, ...BRIEFS_APP.textes }; throw e; }
    textesLus(); // la recherche regarde tout de suite dans ces textes
    let bouge = 0; for (const r of tab(D["morning-brief"]?.briefs)) { const t = r?.fichier_pdf && T[cheminPdf(r)]; if (!t) continue; const av = JSON.stringify(r); enrichirBrief(r, t.texte); if (JSON.stringify(r) !== av) bouge = 1; } if (bouge) sauver("morning-brief");
  }
  const N = BRIEFS_APP.frais; if (!d || !Object.keys(N).length) return; BRIEFS_APP.frais = {}; Object.assign(d.briefs ??= {}, N);
  const L = BRIEFS_APP.liste().filter(b => b.fichier_pdf).sort((a, b) => b.date.localeCompare(a.date)).map(cheminPdf); if (L.length && !M["morning-brief"]?.erreur) for (const k of Object.keys(d.briefs)) { const i = L.indexOf(k); if (i < 0) delete d.briefs[k]; else { if (i >= COUV_B) d.briefs[k].couv = ""; if (i >= DEBUTS_B) tab(d.briefs[k].art).forEach(a => { a[3] = ""; }); } } // le fichier est lu à chaque ouverture, il doit rester petit : les plus vieux briefs ne gardent que leurs titres, et la date en guise de couverture
  sauver("briefs-articles");
};
/* ce qui est à l'écran suit, sans rien redessiner d'autre */
const rafraichirBrief = b => {
  const r = tab(D["morning-brief"]?.briefs).find(r => r?.fichier_pdf && cheminPdf(r) === b.f); if (r) Object.assign(b, BRIEFS_APP.fiche(r)); poserArt();
  const p = PAGES.find(p => $("#br-l", p)), z = p && $(`.cou[data-k="${CSS.escape(b.id)}"]`, p), une = b === BRIEFS[0]; if (z) z.outerHTML = couv1(b); if (p && une && $(".une-g", p)) $(".une-g", p).outerHTML = uneG(); if (p && $("#br-prep", p)) $("#br-prep", p).textContent = resteB(); else if (p) p.redessine();
  const u = une && $("#v-accueil .une-du"); if (u) u.outerHTML = bandeBrief();
};
const preparerBriefs = async () => {
  if (BRIEFS_APP.en || interditB() || M["briefs-articles"]?.erreur || Date.now() < BRIEFS_APP.pause || (!aPreparer().length && !aRangerB())) return; BRIEFS_APP.en = true; let n = 0;
  try {
    await tranquilleB(); if (!await lireTextes()) throw { status: 0 };
    for (let b; (b = aPreparer()[0]);) {
      try { await tranquilleB(); await indexerB(b); }
      catch (e) { if (e.arret || [0, 401, 403, 429].includes(e.status) || e.status >= 500) throw e; if (e.status === 404) BRIEFS_APP.rates.add(b.f); else BRIEFS_APP.frais[b.f] = { e: 1, s: e.s, art: [] }; BRIEFS_APP.perimes.delete(b.f); } // absent : on réessaiera un autre jour ; illisible : on ne le rouvre plus pour rien
      if (FIN.signal.aborted) break; rafraichirBrief(b); if (++n % LOT_B === 0) await rangerIndex();
    }
  } catch (e) { if (!e.arret) BRIEFS_APP.pause = Date.now() + 3e5; } // pas de réseau : dans cinq minutes
  finally { await rangerIndex().catch(() => { BRIEFS_APP.pause = Date.now() + 3e5; }); BRIEFS_APP.en = false; }
};
setInterval(preparerBriefs, 4000);
/* À l'ouverture d'un brief : si son PDF a été remplacé depuis, son index est à refaire */
const verifierIndex = async b => { const x = BRIEFS_APP.index(b.f), g = BRIEFS_APP.tampons.get(b.f); if (x?.s && g && g.s !== x.s) BRIEFS_APP.perimes.add(b.f); };

/* ---------- ajouter un brief : le PDF part dans documents/briefs/<date>.pdf, comme dans la Bibliothèque d'avant ---------- */
let AJB = null;
const dejaB = d => BRIEFS_APP.liste().find(b => b.date.slice(0, 10) === d), cheminB = d => `documents/briefs/${d}.pdf`;
const feuilleB = () => {
  AJB.L.forEach(x => { x.dit = x.la === x.d || dejaB(x.d) ? x.d : ""; }); // ce que la feuille annonce : on ne remplace rien d'autre
  const L = AJB.L, D1 = L.map(x => x.d), double = new Set(D1).size < D1.length;
  feuille(`${fTete(L.length > 1 ? `Ajouter ${L.length} briefs` : "Ajouter un brief")}<div class="f-corps">${L.map((x, i) => `<div class="aj-b"><b>${esc(x.f.name)}</b><label class="pa compris"><span>${maj1(long(x.d))}</span><input type="date" data-c="briefD" data-k="${i}" value="${x.d}" aria-label="Date du brief"></label>${x.err ? `<p class="souci">${esc(x.err)}</p>` : x.la === x.d ? `<p class="souci">Un PDF est déjà rangé à cette date dans ton dépôt. Il sera remplacé si tu continues.</p>` : dejaB(x.d) ? `<p class="muet">Il remplacera le brief déjà rangé à cette date.</p>` : ""}</div>`).join("")}${double ? '<p class="souci">Deux fichiers ont la même date. Change l’une des deux.</p>' : ""}<button type="button" class="gros" data-a="briefOk" ${double ? "disabled" : ""}>${L.some(x => x.err) ? "Réessayer" : "Ajouter"}</button><p class="muet" id="aj-b-etat" role="status"></p></div>`, { nom: "Ajouter un brief" });
};
const rangerBrief = async x => {
  const chemin = await televerser(new File([x.f], `${x.d}.pdf`, { type: "application/pdf" }), "documents/briefs"), B = D["morning-brief"].briefs ??= []; let r = dejaB(x.d);
  if (r) { const o = { resume: "" }, t = TXT.donnees?.textes?.[r.fichier_pdf ? cheminPdf(r) : ""]?.texte; if (t) enrichirBrief(o, t); if (r.resume === o.resume) r.resume = ""; r.fichier_pdf = chemin; } // un résumé tiré de l'ancien PDF ne vaut plus ; un résumé écrit à la main reste
  else B.push(r = { id: uid("b-"), titre: `Morning brief du ${fDate(x.d)}`, date: x.d, tags: [], tickers: [], themes: [], resume: "", fichier_pdf: chemin, texte_indexe: "" });
  invaliderArbre(); BRIEFS_APP.tampons.delete(chemin); BRIEFS_APP.rates.delete(chemin); BRIEFS_APP.perimes.add(chemin); await sauver("morning-brief"); return r;
};
Object.assign(CH, {
  briefAj: i => {
    const L = [...i.files].filter(f => ext(f.name) === "pdf"); i.value = ""; if (!GH.pret) return dire("Ici, c’est un exemple. Connecte ton dépôt privé pour ajouter tes briefs."); if (!L.length) return dire("Choisis un fichier PDF.");
    AJB = { L: L.map(f => ({ f, d: dateDansNom(f.name) || (L.length > 1 ? iso(new Date(f.lastModified || Date.now())) : AUJ) })) }; touche = null; dansF = false; feuilleB();
  },
  briefD: i => { if (!AJB || AJB.en) return; if (i.value) AJB.L[+i.dataset.k].d = i.value; dansF = true; feuilleB(); }
});
ACT.briefOk = async b => {
  const A = AJB; if (!A || A.en) return; A.en = 1; b.disabled = true; const dit = t => { const z = $("#aj-b-etat"); if (z) z.textContent = t; }, tous = A.L.length, faits = [];
  if (navigator.onLine !== false) { // la liste d'ici peut être vieille : un brief ajouté entre-temps ne doit pas disparaître sans prévenir
    dit("Un instant…"); await chargerJeu("morning-brief"); const T = await lireArbre(GH.cfg.branche || "main").catch(() => []), P1 = new Set(T.map(t => t.path)), N = A.L.filter(x => x.dit !== x.d && (dejaB(x.d) || P1.has(cheminB(x.d)))); N.forEach(x => { x.la = x.d; });
    if (N.length) { A.en = 0; if ($("#aj-b-etat")) { dansF = true; feuilleB(); } else { AJB = null; dire("Ce brief n’est pas parti : un PDF est déjà rangé à cette date."); } return; }
  }
  await lireTextes();
  for (const [i, x] of [...A.L].entries()) {
    dit(tous > 1 ? `Envoi ${i + 1} sur ${tous}…` : "Envoi du PDF…");
    try { const r = await rangerBrief(x); faits.push(x); A.L.splice(A.L.indexOf(x), 1); if (tous === 1) { dit("Lecture des articles…"); try { await indexerB(BRIEFS_APP.fiche(r), { buf: await x.f.arrayBuffer(), vif: 1, neuf: 1 }); await rangerIndex(); } catch {} } } // le brief est rangé : si sa lecture échoue, elle reprendra plus tard
    catch (e) { x.err = e.status === 0 ? "Pas de connexion : ce brief n’est pas parti." : `Pas parti : ${e.message}`; }
  }
  A.en = 0; const la = $("#aj-b-etat"); if (A.L.length) { if (faits.length) NEUF.enAttente = true; if (la) { dansF = true; feuilleB(); } else NEUF.ui.dire(A.L[0].err); return; }
  AJB = null; if (la) fermer(); NEUF.relire(); NEUF.ui.dire(faits.length > 1 ? `${faits.length} briefs ajoutés` : `Brief du ${jm(faits[0].d)} ajouté`);
};

/* ===== 27-tri.js ===== */
/* ---------- trier ses documents : un à la fois, comme les offres ---------- */
/* À droite : dans le dossier proposé. À gauche : plus tard. Chaque choix est gardé tout de suite (S.dm, puis brouillon chiffré) ;
   l'envoi part en une fois quand on s'arrête, à la fin, ou quand l'app passe derrière. */
const LOURD = 8e6; // au-delà, l'aperçu attend qu'on le demande
const apercuD = async (d, L) => { // la première page, l'image, ou les premières lignes ; null : rien à montrer
  const t = MIMES[d.e]; if (!t) return null; const o = await FICHIERS.octets(d.id);
  if (t.startsWith("image/")) { const i = new Image(); i.src = URL.createObjectURL(new Blob([o], { type: t })); i.alt = ""; i.draggable = false; await i.decode(); return i; }
  if (t !== "application/pdf") { const x = document.createElement("pre"); x.textContent = new TextDecoder().decode(o.slice(0, 1500)); return x; }
  const lib = await pdfLib(), doc = await ouvreDoc(lib, o);
  try { const pg = await doc.getPage(1), v = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: L * Math.min(devicePixelRatio || 1, 2) / v.width }), c = document.createElement("canvas"); c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise; return c; } finally { doc.destroy(); }
};
const pileD = () => {
  const L = attendD().sort((a, b) => fichD(a).localeCompare(fichD(b), "fr", { numeric: true })).map(d => d.id); if (!L.length) return;
  const p = pousser(nomRetour(), `${pc ? '<h1 class="titre large">Trier tes documents</h1>' : ""}<div class="pile td"></div>${pc ? '<aside class="file td-f"></aside>' : ""}<span class="sens g">Plus tard</span><span class="sens d"></span>`, '<button type="button" class="lien rev" data-a="tdRev" hidden>Annuler</button>', "Tri des documents");
  p.tri = 1; p.L = L; const T = p.T = {}; p.ordre = []; p.recents = []; p.vus = new Map(); FICHIERS.calme = 2e4;
  p.parti = () => { FICHIERS.calme = 2500; FICHIERS.envoyer(); for (const x of p.vus.values()) x.then(i => i?.src && URL.revokeObjectURL(i.src), () => {}); };
  const voir = d => { if (!p.vus.has(d.id)) { const x = apercuD(d, Math.min($(".pile", p).clientWidth, 640)); x.catch(() => p.vus.delete(d.id)); p.vus.set(d.id, x); if (p.vus.size > 5) { const [k, v] = p.vus.entries().next().value; p.vus.delete(k); v.then(i => i?.src && URL.revokeObjectURL(i.src), () => {}); } } return p.vus.get(d.id); };
  p.apercu = async force => {
    const i = L.findIndex(k => !(k in T)), d = DK.get(L[i]), z = $(".td-ap", p); if (!d || !z) return;
    if (!MIMES[d.e]) return void (z.innerHTML = `${tuileD(d)}<span>Pas d’aperçu<b>${partage() ? "Ouvrir dans une autre app" : "Télécharger"}</b></span>`), void (z.dataset.a = "docSort");
    if (d.t > LOURD && !force && !p.vus.has(d.id)) return void (z.innerHTML = `${tuileD(d)}<span><b>Voir l’aperçu</b>${esc(fTaille(d.t))}</span>`), void (z.dataset.a = "tdVoir");
    z.dataset.a = "docLire"; z.innerHTML = "<span>Aperçu…</span>";
    try { const x = await voir(d); if (z.isConnected && x) { z.replaceChildren(x); z.classList.add("la"); } }
    catch (e) { if (z.isConnected) z.innerHTML = `${tuileD(d)}<span>${e?.message === "Pas de connexion" ? "Pas de connexion" : "Aperçu impossible"}</span>`; return; }
    const s = DK.get(L.slice(i + 1).find(k => !(k in T))); if (s && MIMES[s.e] && s.t < 3e6 && z.isConnected) voir(s).catch(() => {}); // la carte suivante est déjà prête
  };
  p.redessine = () => {
    const i = L.findIndex(k => !(k in T)), n = Object.keys(T).length, z = $(".pile", p), nb = v => Object.values(T).filter(x => x.v === v).length, file = $(".file", p); $(".rev", p).hidden = !p.ordre.length;
    if (file) { file.innerHTML = L.map((k, j) => { const d = DK.get(k), t = T[k]; return `<div class="l ${j === i ? "la" : ""} ${t ? "fait" : ""}"><span class="ro">${t ? P({ r: "ok", t: "cal", s: "croix" }[t.v]) : ""}</span><span><b>${esc(nomD(d))}</b><small>${t ? esc({ r: nomsD(t.ch || TRI).at(-1), t: "Plus tard", s: "Supprimé" }[t.v]) : esc(detailD(d))}</small></span></div>`; }).join(""); const l = $(".la", file); if (l) file.scrollTop = l.offsetTop - file.offsetTop - 70; }
    if (i < 0) {
      const r = nb("r"), t = nb("t"), s = nb("s"); FICHIERS.envoyer();
      z.innerHTML = `<div class="prog"><i style="width:100%"></i></div><div class="rien" style="padding-inline:0"><b class="large">${t ? "C’est fini pour cette fois" : "Tout est rangé"}</b><p>${esc([r && pl(r, "document rangé", "documents rangés"), s && pl(s, "supprimé"), t && `${t} pour plus tard`].filter(Boolean).join(", "))}.</p><p class="td-e" role="status"></p><button type="button" class="gros" data-a="tdFin">Voir mes documents</button>${t ? `<button type="button" class="gros vide" data-a="tdEncore" style="margin-top:10px">${t > 1 ? `Reprendre les ${t}` : "Reprendre le dernier"}</button>` : ""}</div>`; p.suite({}); return;
    }
    const d = DK.get(L[i]), A = p.prop = proposeD(d, 4, p.recents), sur = A[0]?.[1] >= 1;
    z.innerHTML = `<div class="prog" role="img" aria-label="${n} sur ${L.length}"><i style="width:${n / L.length * 100}%"></i></div><div class="une td-c" data-k="docs" data-i="${i}"><p class="muet">${i + 1} sur ${L.length}</p><button type="button" class="td-ap" data-a="docLire" data-k="${esc(d.id)}" aria-label="Ouvrir le document"></button><h2 class="large">${esc(nomD(d))}</h2><p class="muet">${esc(detailD(d))}</p></div><p class="etiq">Ranger dans</p><div class="td-d">${A.map(([x], j) => `<button type="button" class="${!j && sur ? "fort" : ""}" data-a="tdR" data-d="${esc(x)}"><b>${esc(nomsD(x).at(-1))}</b>${x.includes("/") ? `<small>${esc(nomsD(x).slice(0, -1).join(", "))}</small>` : ""}${pc ? `<kbd>${j + 1}</kbd>` : ""}</button>`).join("")}</div><div class="td-x"><button type="button" data-a="tdAutre">Autre dossier</button><button type="button" data-a="tdTard">Plus tard</button><button type="button" class="sup" data-a="tdSup">Supprimer</button></div>`;
    p.apercu(); const u = $(".une", z), sg = $(".sens.g", p), sd = $(".sens.d", p); let s = null, tire = 0; sd.textContent = A[0] ? nomsD(A[0][0]).at(-1) : ""; sg.style.opacity = sd.style.opacity = 0;
    u.addEventListener("pointerdown", e => { tire = 0; s = { x: e.clientX, y: e.clientY }; });
    u.addEventListener("pointermove", e => { if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; if (!s.ok) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) return void (s = null); if (Math.abs(dx) < 10) return; s.ok = tire = 1; u.setPointerCapture(e.pointerId); u.classList.add("tire"); } s.dx = dx; u.style.transform = `translateX(${dx}px) rotate(${dx / 40}deg)`; sd.style.opacity = A[0] ? borne(dx / 100, 0, 1) : 0; sg.style.opacity = borne(-dx / 100, 0, 1); });
    const f = e => { if (s?.ok) { u.classList.remove("tire"); if (e.type === "pointerup" && Math.abs(s.dx) > 100 && (s.dx < 0 || A[0])) s.dx > 0 ? trancherD(p, "r", A[0][0]) : trancherD(p, "t"); else { u.style.transform = ""; sg.style.opacity = sd.style.opacity = 0; } } s = null; };
    u.addEventListener("pointerup", f); u.addEventListener("pointercancel", f); u.addEventListener("click", e => { if (tire) { e.stopPropagation(); e.preventDefault(); tire = 0; } }, true); // un glissé n'ouvre pas l'aperçu
  };
  p.suite = o => { // un envoi est parti, arrivé, ou revenu
    if (o.echec) { o.k.forEach(k => { delete T[k]; }); p.ordre = p.ordre.filter(x => !o.k.includes(x.k)); fermer(); return p.redessine(); }
    const z = $(".td-e", p), r = FICHIERS.reste().length; if (z) z.textContent = FICHIERS.panne && r ? "Hors ligne. L’enregistrement se fera dès que le réseau revient." : FICHIERS.envoi || r ? "Enregistrement…" : "C’est enregistré.";
  };
  p.redessine();
};
const trancherD = (p, v, ch) => { // r : rangé dans ch ; t : plus tard ; s : supprimé
  const u = $(".une", p), k = p.L.find(k => !(k in p.T)); if (!u || u.dataset.parti || !k) return; u.dataset.parti = 1; fermer(); oublier();
  u.style.transform = v === "s" ? "translateY(40%) scale(.92)" : `translateX(${v === "r" ? 115 : -115}%) rotate(${v === "r" ? 8 : -8}deg)`; u.style.opacity = 0;
  setTimeout(() => {
    p.ordre.push({ k, av: S.dm[k] }); p.T[k] = { v, ch }; if (v === "r") { S.dm[k] = versD(DK.get(k), ch); p.recents = [ch, ...p.recents.filter(x => x !== ch)].slice(0, 4); } if (v === "s") S.dm[k] = null;
    garder(); nTri = compte0(); p.redessine(); barre();
  }, 200);
};
Object.assign(ACT, {
  tdR: b => trancherD(PAGES.at(-1), "r", b.dataset.d), tdTard: () => trancherD(PAGES.at(-1), "t"), tdVoir: () => PAGES.at(-1).apercu(1),
  tdAutre: () => { const p = PAGES.at(-1); choisirD("Ranger dans", ch => trancherD(p, "r", ch), { sauf: dansTri }); },
  tdSup: () => { const p = PAGES.at(-1); supprimerD(p.L.find(k => !(k in p.T)), () => trancherD(p, "s")); },
  tdRev: () => { const p = PAGES.at(-1), x = p.ordre?.pop(); if (!x) return; fermer(); delete p.T[x.k]; x.av === undefined ? delete S.dm[x.k] : S.dm[x.k] = x.av; garder(); nTri = compte0(); p.redessine(); barre(); },
  tdFin: () => { retour(); }, tdEncore: () => { const p = PAGES.at(-1); p.L = p.L.filter(k => p.T[k]?.v === "t"); const s = p.source; p.source = null; retour(); pileD(); if (PAGES.at(-1)?.tri) PAGES.at(-1).source = s; }
});
addEventListener("keydown", e => { // ordinateur : 1 à 4 pour un dossier, flèches comme les offres
  const p = PAGES.at(-1); if (!p?.tri || clos() || F.classList.contains("la") || e.altKey || /INPUT|TEXTAREA|SELECT/.test(cible(e).tagName)) return;
  if (e.key.toLowerCase() === "z" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); return ACT.tdRev(); } if (e.metaKey || e.ctrlKey) return;
  const j = e.key === "ArrowRight" ? 0 : /^[1-4]$/.test(e.key) ? +e.key - 1 : -1; if (j >= 0 && p.prop?.[j]) { e.preventDefault(); trancherD(p, "r", p.prop[j][0]); } else if (e.key === "ArrowLeft") { e.preventDefault(); trancherD(p, "t"); }
});

/* ===== 28-retour.js ===== */
/* ---------- le « Retour » du navigateur, d'Android ou de la souris ferme ce qui est ouvert, au lieu de quitter l'app ---------- */
/* Chaque niveau ouvert (un autre écran que l'Accueil, une page, une fiche) pose une entrée dans l'historique : { hub : combien
   de niveaux, rang : sa place }. Rien d'autre n'y est écrit. Un niveau fermé à l'écran laisse une entrée morte, que « Retour »
   saute. L'app installée sur iPhone n'a pas de bouton « Retour » : elle garde ses gestes, on n'y touche pas. */
if (navigator.standalone !== true) {
  const socle = p => !!p.dataset.ong || (pc && p === PAGES[0] && (p.classList.contains("racine") || place[0] === "@")); // l'écran choisi dans le menu
  const niveau = () => (F.classList.contains("la") ? 1 + FP.length : 0) + PAGES.filter(p => !socle(p)).length + (ong !== "accueil" || PAGES.some(socle) ? 1 : 0);
  const reculer = () => { const p = PAGES.at(-1); if (F.classList.contains("la")) FP.length ? ACT.fRetour() : fermer(); else if (p && !socle(p)) retour(); else NEUF.ui.vers("accueil"); };
  const suivre = () => {
    if (clos() || !NEUF.ui) return; const n = niveau(); let e = history.state;
    if (e?.hub == null) { NEUF.rang = (NEUF.rang ?? -1) + 1; e = { hub: NEUF.rang ? n : 0, rang: NEUF.rang }; history.replaceState(e, ""); }
    if (e.hub > n) history.replaceState({ hub: n, rang: e.rang }, ""); else for (let h = e.hub; h < n; ) history.pushState({ hub: ++h, rang: ++NEUF.rang }, "");
  };
  if (history.state?.hub != null) NEUF.rang = history.state.rang; // page relue
  const oeil = new MutationObserver(suivre); oeil.observe(F, { attributes: true, attributeFilter: ["class"], childList: true }); oeil.observe($("#pages"), { childList: true }); oeil.observe($("#barre"), { childList: true });
  FIN.signal.addEventListener("abort", () => oeil.disconnect()); setTimeout(suivre, 0);
  addEventListener("popstate", e => {
    const s = e.state; if (s?.hub == null) return void setTimeout(suivre, 0); // un lien « #/… » d'une vue d'avant
    const arriere = s.rang < NEUF.rang; NEUF.rang = s.rang; if (clos()) return;
    if (!arriere) return suivre(); // « Suivant » ne rouvre rien
    if (dialogue()) { document.querySelector("dialog[open]").close(); return suivre(); }
    if (niveau() <= s.hub) return history.back(); // entrée morte
    for (let i = 0; i < 9 && niveau() > s.hub; i++) reculer(); suivre();
  });
}

/* ===== 99-depart.js ===== */
/* ---------- départ ---------- */

racine.addEventListener("click", e => { if (e.timeStamp < fige && !(pc && e.target.closest?.("#barre"))) { e.preventDefault(); e.stopPropagation(); } }, true); // un double appui n'agit pas sur ce qui vient de s'ouvrir
racine.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b || b.disabled || b.type === "checkbox") return; if (!F.contains(b) && b.id !== "voile") touche = b; ACT[b.dataset.a]?.(b, e); });
racine.addEventListener("change", e => { const i = e.target; if (i.dataset.a === "faite") { oublier(); const c = i.dataset.id, k = S.faits.indexOf(c); i.checked ? k < 0 && S.faits.push(c) : k >= 0 && S.faits.splice(k, 1); garder(); setTimeout(() => { C.peint.clear(); RENDU[ong](); }, 260); } else if (i.dataset.a) ACT[i.dataset.a]?.(i, e); else if (i.dataset.c && (doigt || i.dataset.tape) && /^(date|time)$/.test(i.type)) { if (i.value) i.parentElement.firstChild.textContent = i.type === "date" ? maj1(court(i.value)) : i.value; i.dataset.change = 1; } // la roue reste ouverte : on valide quand elle se ferme
  else if (i.dataset.c) CH[i.dataset.c]?.(i); });
racine.addEventListener("pointerdown", e => { // une heure tapée au clavier est validée avant le clic, et le bouton qui bouge reçoit quand même ce clic
  const a = racine.activeElement, b = e.target.closest?.("#feuille [data-a]"), souris = e.pointerType === "mouse"; if (!a?.dataset?.change) return;
  if (!b) { const l = e.target.closest?.("#feuille label, #feuille input, #feuille textarea"); if (l && !l.contains(a) && !souris) a.blur(); return; } // au doigt, la fiche se redessine avant que le champ touché s'ouvre
  const s = ["a", "k"].filter(x => b.dataset[x] != null).map(x => `[data-${x}="${b.dataset[x]}"]`).join("");
  a.blur(); const n = $(s, F); if (!n || racine.elementFromPoint(e.clientX, e.clientY)?.closest("[data-a]") === b) return; let fait = 0; const k = x => { if (cible(x).closest?.("[data-a]")) fait = 1; }, z = x => { // au doigt le vrai clic arrive après : on l'attend, sinon l'action se ferait deux fois ; un doigt qui fait défiler n'appuie pas
    removeEventListener("pointerup", z); removeEventListener("pointercancel", z); if (x.type === "pointercancel" || Math.hypot(x.clientX - e.clientX, x.clientY - e.clientY) > 10) fait = 1;
    setTimeout(() => { removeEventListener("click", k, true); if (!fait && n.isConnected) n.click(); }, souris ? 0 : 400);
  };
  addEventListener("click", k, true); addEventListener("pointerup", z); addEventListener("pointercancel", z);
}, true);
racine.addEventListener("focusout", e => { const i = e.target, v = e.relatedTarget; if (i.dataset) delete i.dataset.tape; if (i.dataset?.change) { delete i.dataset.change; if (!i.value && /^ev[DH]$/.test(i.dataset.c)) ouvrirEv(); else if (!i.value && i.dataset.c === "ajD") relire(); else CH[i.dataset.c]?.(i);
  if (v?.id && !v.isConnected) setTimeout(() => { const n = $("#" + CSS.escape(v.id), F); if (n && !F.querySelector(":focus")) n.focus({ preventScroll: true }); }, 0); } }); // le champ où l'on allait vient d'être redessiné : on y va quand même
racine.addEventListener("input", e => { const i = e.target; if (i.dataset.i === "phrase") { if (i.value === N.txt) return; if (!i.value.trim()) N.f = {}; const a = lire(N.txt, N.base), b = lire(i.value, N.base); for (const k of ["d", "h1", "c", "du"]) if (a[k] !== b[k]) delete N.f[k]; if (a.h1 != null && b.h1 != null && a.c === b.c && a.h2 - a.h1 !== b.h2 - b.h1) delete N.f.du; N.txt = i.value; relire(); } else if (i.dataset.i === "rech") $("#trouves").innerHTML = resultats(i.value); else if (i.id === "ev-n" || i.id === "ev-t") haut(i); else if (i.dataset.i === "petit") $("#petit-ok").disabled = !i.value.trim(); });
racine.addEventListener("click", e => { const i = e.target; if (i.matches?.("input[type=date],input[type=time]") && matchMedia("(pointer:fine)").matches) try { i.showPicker(); } catch {} });
addEventListener("keydown", e => {
  const ci = cible(e);
  if (clos() || dialogue()) return; // rien ne marche derrière le verrou, ni derrière une fenêtre d'avant
  if (e.key === "Enter" && ci.id === "ev-t") { e.preventDefault(); ci.blur(); return; }
  if (/^(date|time)$/.test(ci.type)) { if (e.key === "Enter") { e.preventDefault(); ci.blur(); return; } if (e.key !== "Tab" && e.key !== "Escape") ci.dataset.tape = 1; }
  if (e.key === "Enter" && ci.id === "phrase") { e.preventDefault(); ACT.ajOk(); return; }
  if (e.key === "Enter" && ci.id === "si-n") { e.preventDefault(); $("#si-u").focus(); return; }
  if (e.key === "Enter" && ci.id === "si-u") { e.preventDefault(); ACT.siteOk(); return; }
  if (e.key.toLowerCase() === "z" && (e.metaKey || e.ctrlKey) && !/INPUT|TEXTAREA/.test(ci.tagName) && $("#toast").classList.contains("la") && dire.avant) { e.preventDefault(); ACT.annuler(); return; }
  if (ci.id === "rech" && (e.key === "Enter" || e.key === "ArrowDown")) { e.preventDefault(); const b = $("#trouves [data-a]"); if (e.key === "Enter" && !pc) ci.blur(); else if (b) e.key === "Enter" ? b.click() : b.focus(); return; }
  if (/^Arrow(Up|Down)$/.test(e.key) && ci.closest?.("#trouves")) { e.preventDefault(); const L = $$("#trouves [data-a]"), i = L.indexOf(ci) + (e.key === "ArrowDown" ? 1 : -1); (i < 0 ? $("#rech") : L[i] || L.at(-1)).focus(); return; }
  if (e.key === "Escape") { F.classList.contains("la") ? fermer() : PAGES.length && !(pc && PAGES.at(-1).classList.contains("racine")) && retour(); return; }
  const pg = PAGES.at(-1); if (pg && !F.classList.contains("la") && !/INPUT|TEXTAREA|SELECT/.test(ci.tagName) && !e.metaKey && !e.ctrlKey) { if (pg === LJ?.page) return void LJ.touche(e); const u = $(".une", pg), s = { ArrowLeft: 0, ArrowRight: 1 }[e.key]; if (u && s != null) { e.preventDefault(); trier(u.dataset.k, +u.dataset.i, s); return; } }
  if (/INPUT|TEXTAREA|SELECT/.test(ci.tagName) || (F.classList.contains("la") && !pc) || PAGES.length || ong !== "cal") return;
  const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); if (C.vue === "mois") ACT.calPas({ dataset: { k: s } }); else { allerJour(plus(C.d, C.vue === "semaine" ? 7 * s : s), 1); peindreSem(); } }
});
$("#v-accueil").addEventListener("scroll", teinte, { passive: true });
/* L'état de l'enregistrement : au bas du menu sur ordinateur, dans l'Accueil sur téléphone quand quelque chose cloche */
const peindreEtat = () => {
  const s = PONT.synchro(), t = `<button type="button" class="sync ${s.k}" data-a="etatS">${s.t}</button>`, mis = (z, h) => { if (z && z.html !== h) z.innerHTML = z.html = h; };
  mis($("#etat"), pc ? `${t}<button type="button" class="${ACTU.en ? "tourne" : ""}" data-a="relireTout" aria-label="Actualiser">${P("actu")}</button>` : ""); mis($("#rg-etat"), ligneC1());
  const z = $("#v-accueil .haut"); if (z) { if (!$(".e", z)) z.insertAdjacentHTML("beforeend", '<span class="e"></span>'); mis($(".e", z), pc || /ok|demo/.test(s.k) || (s.k === "envoi" && !ACTU.en) ? "" : t); } // un envoi ordinaire ne se remarque pas, et l'exemple a son bandeau
};
ACT.relireTout = () => { fermer(); PONT_GEN.actualiser(); };
const GRAND = () => innerWidth >= 1000 && innerHeight >= 560;
/* Où l'on est, pour revenir au même endroit quand les données sont relues */
const CLES_P = { Offres: "offres", "Réseau": "reseau", Briefs: "briefs", Patrimoine: "patrimoine", Documents: "documents", "Mes sites": "sites", "Réglages": "reglages" };
const position = () => { const p = PAGES[0], S1 = { ...S }; for (const d of PONT.domaines) for (const k of Object.keys(d.etat?.() || {})) delete S1[k]; return { S: S1, ong, vue: C.vue, d: C.d, y: $("#v-" + ong).scrollTop, page: p && CLES_P[p.getAttribute("aria-label")], py: p && $(".defile", p)?.scrollTop, n: p?.n, f: p?.f && { ...p.f }, ch: p?.ch }; };
const reprendre = q => {
  if (q.ong !== ong && !(pc && q.ong === "tout")) aller(q.ong); $("#v-" + ong).scrollTop = q.y;
  if (!q.page) return; pc ? ACT.lieu({ dataset: { k: q.page } }) : q.page === S.b4 ? ACT.onglet({ dataset: { k: q.page }, garde: 1 }) : PAGE[q.page]();
  const p = PAGES.at(-1); if (!p) return; if (q.f && p.f) { Object.assign(p.f, q.f); const i = $("[data-f]", p); if (i) i.value = q.f.q || ""; } if (q.n) p.n = q.n; if (q.ch != null) p.ch = q.ch; p.redessine?.(); const z = $(".defile", p); if (z) z.scrollTop = q.py || 0;
};
theme(); poserOng(); batirCal(); vueCal(reprise?.vue || S.vue || "semaine"); choisir(reprise?.d >= DEBUT ? reprise.d : AUJ); RENDU.accueil(); RENDU.marche(); RENDU.tout(); barre(); fond(); if (GRAND()) ecran(true, 1);
if (reprise) { HOTE.classList.add("sans-mvt"); reprendre(reprise); fige = 0; /* rien ne vient de s'ouvrir sous le doigt : le prochain appui compte */ setTimeout(() => HOTE.classList.remove("sans-mvt"), 60); }
peindreEtat();
let lg = "", ht = 0; const taille = new ResizeObserver(() => { const l = $("#tel").clientWidth + "|" + $("#vues").clientWidth, h = $("#jours").parentElement.clientHeight; if (l !== lg) { lg = l; if (ong === "cal" && C.vue === "mois") titreCal(); /* téléphone tourné : le mois reprend une hauteur qui tient */ caler(); if ($("#graph")) courbe(); } if (Math.abs(h - ht) > 30 && h) { ht = h; if (ong === "cal") { if (C.vue === "mois") $$("#jours > div").forEach(x => delete x.dataset.vu); C.peint.clear(); RENDU.cal(); } } }); taille.observe($("#tel")); taille.observe($("#vues")); taille.observe($(".corps"));
addEventListener("resize", () => { if (GRAND() !== pc) ecran(!pc, 1); else if (pc) mesurer(); });
setInterval(() => { if (document.hidden || (F.classList.contains("la") && !pc) || PAGES.length || $("#v-cal").classList.contains("prise") || $(".fantome")) return; if (ong === "accueil") RENDU.accueil(); else if (ong === "cal") { C.peint.clear(); peindre(rang(C.d), 1); peindreSem(); marquer(); } }, 6e4);

return {
  detruire: () => { FIN.abort(); taille.disconnect(); }, position, etat: peindreEtat, dire,
  // on ne refait rien sous les doigts : feuille ouverte, page de lecture ou de tri, champ en cours, bloc que l'on déplace
  occupe: () => F.classList.contains("la") || (dire.avant && $("#toast").classList.contains("la")) /* « Annuler » est encore proposé */ || PAGES.some(p => !p.classList.contains("racine") && !p.dataset.ong) || racine.activeElement?.matches?.(`input:not([type=checkbox])${pc ? ":not([data-f=briefs]:placeholder-shown)" : ""},textarea,select`) /* sur ordinateur, la recherche des briefs prend le curseur à l'ouverture : vide, elle ne retient rien */ || !!$(".fantome") || $("#v-cal").classList.contains("prise"),
  vers: k => { fermer(); if (pc) return ACT.lieu({ dataset: { k: k === "tout" ? "accueil" : k } }); while (PAGES.length) { PAGES.at(-1).source = null; retour(); } RENDU[k] ? k !== ong && aller(k) : k === S.b4 ? ACT.onglet({ dataset: { k } }) : PAGE[k](); barre(); },
  ancienne: id => { fermer(); if (!PAGES.at(-1)?.ancien) return void pageAncienne(id); NEUF.ancien(id); if (pc && COTE.some(c => c[0] === "@" + id)) { place = "@" + id; barre(); } }
};

}
