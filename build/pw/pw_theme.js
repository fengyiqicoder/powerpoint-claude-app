/* PW layer: the Design > Themes gallery. Each of PowerPoint for the web's 48 theme names is drawn here as a colour
   scheme (10 theme colours), a heading/body font pair and one of this app's own background treatments with four
   variants. No artwork is copied: backgrounds are this app's simple shapes. Engine themes are added to THEMES. */
const PW_THEME_DEFAULT="Office Theme";
/* name: [dark background?, dk2, lt2, accent1..6, heading font, body font, decoration] */
const PW_THEME_TBL={
 "Archway":[0,"2B2F36","EDE9E3","6C7A89","A0522D","8B5A3C","C2A878","5B6C82","7F7F7F","Gill Sans MT","Gill Sans MT","frame"],
 "Axis":[0,"1F2F3F","E7ECEF","3F7FBF","58B0C9","4C8C6C","C89B3A","8E5B9B","C0504D","Century Gothic","Century Gothic","bar"],
 "Bjorn":[0,"2E2E2E","EFEFEF","D4A017","2F6690","3A7D44","B33F40","5C6B73","8D6E63","Segoe UI Light","Segoe UI","band"],
 "Dark Gradient":[1,"0F1C2E","D9E2EC","4FB3BF","8C7AE6","F78FB3","F5CD79","63CDDA","CF6A87","Segoe UI","Segoe UI","orb"],
 "Dune":[0,"5B4636","F3EBDD","C9784A","A6693D","6E8B74","D9A441","7A6A8A","9C6B5E","Georgia","Georgia","band"],
 "Editorial":[0,"1A1A1A","F2F2F2","C0392B","2C3E50","7F8C8D","D35400","16A085","8E44AD","Georgia","Arial","header"],
 "Film Burn":[1,"201715","F1E3D3","E3742B","F1B24A","C0392B","8E5B3E","D5A574","5E3B2E","Impact","Arial","corner"],
 "Helena":[0,"3A3042","F4EFF2","A2577A","D08C60","6C8EAD","7FA37C","B5838D","595959","Garamond","Garamond","frame"],
 "Lines":[0,"262626","F2F2F2","3B7DD8","EE6C4D","2A9D8F","E9C46A","8D6CAB","6C757D","Arial","Arial","header"],
 "Modulo":[0,"24364B","E8EDF2","2D6CDF","F25F5C","FFB400","00A6A6","6F5BD3","7A869A","Segoe UI","Segoe UI","corner"],
 "Orange Experience":[0,"3D2B1F","FFF1E6","F26B21","FDB913","D6451B","8C5A3C","F59E68","6B6B6B","Arial","Arial","band"],
 "School Days":[0,"2F3B52","FFF8E7","E94F37","3F88C5","44BBA4","F6AE2D","9D4EDD","393E41","Comic Sans MS","Arial","bar"],
 "Shoji":[0,"3A3A3A","F5F1E8","8C5A2B","B33B24","5E7B63","C9A227","4A5D73","7D6E5D","Georgia","Georgia","frame"],
 "Accent Box":[0,"1E2B3A","EEF2F6","00A6ED","7FB800","F6511D","FFB400","0D2C54","6C757D","Arial","Arial","corner"],
 "Dash":[0,"222222","F4F4F4","E63946","1D3557","457B9D","F4A261","2A9D8F","8D99AE","Trebuchet MS","Trebuchet MS","bar"],
 "Vanilla":[0,"4A3F35","FBF6EC","C8A97E","9C6644","7F5539","B08968","DDB892","6B705C","Georgia","Georgia","band"],
 "Chronicle":[0,"262626","F1EFEA","9E2A2B","335C67","E09F3E","540B0E","FFF3B0","6D6875","Georgia","Georgia","header"],
 "Portal":[1,"101820","DCE6F0","00B4D8","90E0EF","F72585","7209B7","4CC9F0","CAF0F8","Segoe UI","Segoe UI","orb"],
 "Dylan":[0,"2B2D42","EDF2F4","EF233C","D90429","8D99AE","2B2D42","F4A259","5B8E7D","Arial","Arial","bar"],
 "Juxtapose":[0,"1B1B1E","F3F3F3","373F51","008DD5","F56476","E43F6F","DFBBB1","6C6F7F","Segoe UI","Segoe UI","corner"],
 "Boho Vogue":[0,"4B3832","F7EDE2","D4A373","CCD5AE","A44A3F","E9C46A","6B705C","B5838D","Georgia","Georgia","orb"],
 "Venice Beach":[0,"264653","F1FAEE","2A9D8F","E9C46A","F4A261","E76F51","457B9D","A8DADC","Trebuchet MS","Trebuchet MS","band"],
 "Gradient Rise":[1,"14213D","E5E5E5","FCA311","4361EE","F72585","4CC9F0","7209B7","B5179E","Segoe UI","Segoe UI","orb"],
 "Bohemian":[0,"40332B","F6EFE4","B5651D","7D8F69","C08552","5E6472","E4C590","8C5E58","Georgia","Georgia","frame"],
 "Office Theme":[0,"0E2841","E8E8E8","156082","E97132","196B24","0F9ED5","A02B93","4EA72E","Aptos Display","Aptos","none"],
 "Office 2013 - 2022 Theme":[0,"44546A","E7E6E6","4472C4","ED7D31","A5A5A5","FFC000","5B9BD5","70AD47","Calibri Light","Calibri","none"],
 "Atlas":[0,"2C3E50","ECF0F1","F07F09","9F2936","1B587C","4E8542","604878","C19859","Rockwell","Rockwell","header"],
 "Madison":[0,"1F3A5F","EEF1F5","3D5A80","98C1D9","EE6C4D","293241","E0FBFC","6D597A","Garamond","Garamond","frame"],
 "Ion":[1,"1E5155","EBEBEB","B01513","EA6312","E6B729","6AAC90","5F9C9D","9E5E9B","Century Gothic","Century Gothic","bar"],
 "Organic":[0,"212121","F3F1E7","83992A","3C9770","44709D","A23C33","D97828","DEB340","Garamond","Garamond","corner"],
 "Frame":[0,"323232","E3DED1","40BAD2","FAB900","90BB23","EE7008","1AB39F","D5393D","Corbel","Corbel","frame"],
 "Ion Boardroom":[1,"1E5155","EBEBEB","B31166","E33D6F","E45F3C","E9943A","9B6BF2","D53DD0","Century Gothic","Century Gothic","bar"],
 "Mesh":[1,"2C2C2C","D6D6D6","6F6F74","A7B789","BEAE98","92A9B9","9C8265","8D6974","Century Gothic","Century Gothic","orb"],
 "Retrospect":[0,"637052","CCDDEA","E48312","BD582C","865640","9B8357","C2BC80","94A088","Calibri Light","Calibri","band"],
 "Slice":[1,"146194","CDDBE5","052F61","A50E82","14967C","6A9E1F","E87D37","C62324","Century Gothic","Century Gothic","corner"],
 "Savon":[0,"1F497D","DBE9F7","1CADE4","2683C6","27CED7","42BA97","3E8853","62A39F","Garamond","Garamond","bar"],
 "Banded":[0,"564B3C","DEDACC","FFC000","A5D028","08CC78","F24099","828288","F56617","Corbel","Corbel","band"],
 "Quotable":[0,"262626","DFDCB7","00C6BB","6FEBA0","B6DF5E","EFB251","EF755F","ED515C","Century Gothic","Century Gothic","frame"],
 "Wood Type":[0,"5E4B36","EDE6D7","D34817","9B2D1F","A28E6A","956251","918485","855D5D","Rockwell Condensed","Rockwell","header"],
 "Basis":[0,"4D5A61","E1DFD6","A6B727","DF5327","FE9E00","418AB3","D7D447","818183","Corbel","Corbel","corner"],
 "Integral":[0,"335B74","DFE3E5","1CADE4","2683C6","27CED7","42BA97","3E8853","62A39F","Tw Cen MT Condensed","Tw Cen MT","header"],
 "Wisp":[0,"4E3B30","FBEEC9","A53010","DE7E18","9F8351","728653","92AA4C","6AAC91","Century Gothic","Century Gothic","orb"],
 "Dividend":[0,"3B3C40","E6E9EC","4D1434","903163","B2324B","969FA7","66B1CE","40619D","Gill Sans MT","Gill Sans MT","band"],
 "Celestial":[1,"1A1A2E","E8E8F0","AC3EC1","477BD1","46B298","90BA4C","DD9D31","E25247","Calibri Light","Calibri","orb"],
 "Parallax":[0,"3D3D3D","EBEBEB","30ACEC","80C34F","E29D3E","D64A3B","D64787","A666E1","Corbel","Corbel","corner"],
 "Metropolitan":[0,"444D26","D4D2D0","50B4C8","A8B97F","9B9256","657689","7A855D","84AC9D","Calibri Light","Calibri Light","header"],
 "Facet":[0,"2C3C43","EBEBEB","90C226","54A021","E6B91E","E76618","C42F1A","918655","Trebuchet MS","Trebuchet MS","corner"],
 "View":[0,"484B4F","E3DFDA","6F6F74","92A9B9","A7B789","B9A489","8D6374","9B7362","Century Schoolbook","Century Schoolbook","frame"],
};
const PW_THEME_ORDER=Object.keys(PW_THEME_TBL);
function pwVariantShift(hex,v){if(v<=1||typeof hexToHsl!=="function")return hex;const [h,s,l]=hexToHsl(hex);return hslToHex((h+[0,0,.08,.5,.75][v])%1,s,l)}
function pwThemeDef(name,variant=1){const r=PW_THEME_TBL[name]||PW_THEME_TBL[PW_THEME_DEFAULT];const dark=!!r[0]^(variant===4&&!r[0]);
  const acc=r.slice(3,9).map(c=>pwVariantShift(c,variant===4?1:variant));const dk2=r[1],lt2=r[2];
  const bg=dark?(variant===4?"1E1E1E":dk2):(variant===3?lt2:"FFFFFF"),fg=dark?"FFFFFF":"000000";
  const t={id:`pw:${name}:${variant}`,name,bg,fg,muted:typeof mix==="function"?mix(fg,bg,.42):"6B7280",accent:acc[0],accent2:typeof mix==="function"?mix(acc[0],bg,.78):acc[0],card:typeof mix==="function"?mix(fg,bg,dark?.9:.95):"F3F5FA",
    hf:r[9],bf:r[10],deco:r[11]==="none"?"none":r[11],pal:[dark?dk2:"FFFFFF",dark?"FFFFFF":"000000",lt2,dk2,...acc],pwName:name,pwVar:variant};
  return t}
/* add every theme x variant to the engine's theme list */
(function(){if(typeof THEMES==="undefined")return;for(const n of PW_THEME_ORDER)for(let v=1;v<=4;v++)THEMES.push(pwThemeDef(n,v))})();
/* the 10 colours of the colour menus: Background 1, Text 1, Background 2, Text 2, Accent 1-6 */
function pwThemePalette(t){if(t.pal)return t.pal.map(x=>x.toUpperCase());const bg=t.bg,fg=t.fg;return [bg,fg,t.card||mix(fg,bg,.9),t.muted||mix(fg,bg,.4),t.accent,mix(t.accent,"F59E0B",.6),mix(t.accent,"10B981",.6),mix(t.accent,"EF4444",.6),mix(t.accent,"8B5CF6",.6),mix(t.accent,fg,.5)].map(x=>x.toUpperCase())}
const PW_HUE=[[0,"Red","红色"],[.04,"Orange","橙色"],[.11,"Gold","金色"],[.17,"Yellow","黄色"],[.25,"Green","绿色"],[.45,"Teal","青绿色"],[.55,"Blue","蓝色"],[.72,"Purple","紫色"],[.88,"Pink","粉红色"],[.97,"Red","红色"]];
function pwNameColor(hex){if(typeof hexToHsl!=="function")return {en:"#"+hex,zh:"#"+hex};const [h,s,l]=hexToHsl(hex);
  if(s<.12){if(l>.95)return {en:"White",zh:"白色"};if(l<.06)return {en:"Black",zh:"黑色"};if(l>.8)return {en:"Light Gray",zh:"浅灰色"};if(l<.3)return {en:"Dark Gray",zh:"深灰色"};return {en:"Gray",zh:"灰色"}}
  let b=PW_HUE[0];for(const x of PW_HUE)if(h>=x[0])b=x;let en=b[1],zh=b[2];if(en==="Orange"&&l<.35){en="Brown";zh="褐色"}if(en==="Gold"&&s<.45&&l>.5){en="Tan";zh="茶色"}
  if(l<.3&&!/Brown/.test(en)){en="Dark "+en;zh="深"+zh.replace("色","")}else if(l>.75){en="Light "+en;zh="浅"+zh.replace("色","")}return {en,zh}}
function pwThemeColorNames(t){const P=pwThemePalette(t);const role=[["Background 1","背景 1"],["Text 1","文字 1"],["Background 2","背景 2"],["Text 2","文字 2"],["Accent 1","个性色 1"],["Accent 2","个性色 2"],["Accent 3","个性色 3"],["Accent 4","个性色 4"],["Accent 5","个性色 5"],["Accent 6","个性色 6"]];
  const fixed=t.pwName===PW_THEME_DEFAULT&&(t.pwVar||1)===1?["White","Black","Light Gray","Dark Blue","Dark Teal","Orange","Green","Blue","Purple","Green"]:null;
  const fixedZh=["白色","黑色","浅灰色","深蓝色","深青色","橙色","绿色","蓝色","紫色","绿色"];
  return P.map((hex,i)=>{const n=fixed?{en:fixed[i],zh:fixedZh[i]}:pwNameColor(hex);return {en:`${n.en}, ${role[i][0]}`,zh:`${n.zh}, ${role[i][1]}`,short:n}})}
/* Office-style theme colour/font sets for Design > Variants > Colors / Fonts */
const PW_FONT_SETS=[["Office","Aptos Display","Aptos"],["Office 2013 - 2022","Calibri Light","Calibri"],["Office 2007 - 2010","Cambria","Calibri"],["Calibri","Calibri","Calibri"],["Arial","Arial","Arial"],["Corbel","Corbel","Corbel"],["Candara","Candara","Candara"],["Franklin Gothic","Franklin Gothic Medium","Franklin Gothic Book"],["Century Gothic","Century Gothic","Century Gothic"],["Tw Cen MT","Tw Cen MT","Tw Cen MT"],["Cambria","Cambria","Cambria"],["Garamond","Garamond","Garamond"],["Georgia","Georgia","Georgia"],["Gill Sans MT","Gill Sans MT","Gill Sans MT"],["Rockwell","Rockwell","Rockwell"],["Trebuchet MS","Trebuchet MS","Trebuchet MS"],["Verdana","Verdana","Verdana"]];
