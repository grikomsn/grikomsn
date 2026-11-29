import{R,j,x,H,p,t}from"./page-613r4hnh.js";import{Y,nA,z,iA,oA,sA}from"./page-tbck9hgw.js";import{w}from"./page-4cnbg6y5.js";import{e,C}from"./page-znv32fcp.js";var T=e(w(),1);var u={name:"grikomsn",version:"2.1.0",description:"Griko Nibras in your terminal: npx grikomsn",homepage:"https://nibras.co",repository:{type:"git",url:"git+https://github.com/grikomsn/multiverse.git",directory:"apps/cli"},license:"MIT",author:"Griko Nibras (https://nibras.co)",type:"module",bin:{grikomsn:"dist/cli.js"},files:["dist"],engines:{node:">=22"},scripts:{start:"bun scripts/dev.ts",build:"bun scripts/build.ts","build:web":"bun scripts/build-web.ts",prepublishOnly:"bun scripts/build.ts",lint:"eslint .",typecheck:"tsc && tsc -p tsconfig.test.json",test:"bun test"},devDependencies:{"@multiverse/config":"workspace:*","@multiverse/content":"workspace:*","@multiverse/sanity":"workspace:*","@multiverse/ui":"workspace:*","@types/node":"catalog:","@types/react":"catalog:","@wterm/core":"catalog:","@wterm/dom":"catalog:",eslint:"catalog:",ink:"catalog:",react:"catalog:",sharp:"catalog:",typescript:"catalog:"},keywords:["grikomsn","griko","nibras","card","cli","ink"]};var I="\x1B[38;5;178m",f="\x1B[1m",P="\x1B[2m",N="\x1B[0m";function y(n,{color:o=!1,short:h=!1}={}){let l=(s,a)=>o?s+a+N:a,c=[["Website",n.website],...n.email?[["Email",n.email]]:[],...n.scheduleUrl?[["Call",n.scheduleUrl]]:[],["Resume",`${n.website}/resume`],...n.profiles.filter((s)=>s.featured).map((s)=>[s.label,s.url])],m=Math.max(...c.map(([s])=>s.length)),k=c.map(([s,a])=>`  ${l(I,s.padEnd(m))}  ${a}`),g=[l(f,n.name),[n.headline,n.location].filter(Boolean).join(" · "),"",p(n).join(""),"",...k];if(h)return g.join(`
`)+`
`;let b=n.experience.filter((s)=>!s.end);return[g,b.length>0&&[l(f,"Now"),...b.map((s)=>`  ${s.roles.join(", ")} at ${s.organization}`)],n.projects.length>0&&[l(f,"Apps and things"),...n.projects.flatMap((s)=>{let a=H(s),i=s.summary??s.tagline;return[`  ${s.name}${a?` (${a.title})`:""}${s.url?l(P,`  ${s.url}`):""}`,...i?[`    ${i}`]:[]]})],n.posts.length>0&&[l(f,"Latest posts"),...n.posts.map((s)=>`  ${l(P,R(s.date))}  ${s.title}
              ${s.url}`)],[l(f,"For AI tools"),`  ${n.website}/llms.txt`,`  ${n.website}/mcp`]].filter((s)=>s!==!1).map((s)=>s.join(`
`)).join(`

`)+`
`}var M=`${u.name} ${u.version}
${u.description}

Usage
  npx ${u.name} [options]

Options
  --plain        Print the card as text. This is the default in a pipe.
  --json         Print the card's facts as JSON.
  --theme <name> Start in the "light" or the "dark" theme. The default is the terminal's.
  --no-motion    Show still pictures. NO_MOTION=1 does the same.
  --no-mouse     Do not read the mouse. The m key turns it on and off.
  --offline      Do not read today's facts from nibras.co. Use the copy in the package.
  -v, --version  Print the version.
  -h, --help     Print this text.

Keys and mouse
  ↑ ↓      Move the cursor            ⏎      Open the row in the browser
  ← →      Change the page            c      Copy the row's address
  /        Search                     t      Change the theme
  space    Press the face             q esc  Quit
  m        Turn the mouse off, to select text. Shift and a drag also selects.
  A click opens a row or a page, the wheel moves a list, and the face likes a click.
`;function A(n){try{return T.parseArgs({args:n,options:{plain:{type:"boolean"},json:{type:"boolean"},theme:{type:"string"},"no-motion":{type:"boolean"},"no-mouse":{type:"boolean"},offline:{type:"boolean"},version:{type:"boolean",short:"v"},help:{type:"boolean",short:"h"}}}).values}catch(o){process.stderr.write(`${o instanceof Error?o.message:String(o)}

${M}`);return}}async function _(n){let o=A(n);if(!o)return 2;if(o.help)return process.stdout.write(M),0;if(o.version)return process.stdout.write(`${u.version}
`),0;if(o.theme!==void 0&&o.theme!=="light"&&o.theme!=="dark")return process.stderr.write(`--theme takes "light" or "dark", not "${o.theme}".
`),2;let h=j(),c=((o.plain||o.json||!z()||!h)&&!o.offline?await x(h?2000:8000):void 0)??h;if(!c)return process.stderr.write(`The card has no facts: nibras.co did not answer. Try again later.
`),1;if(o.json)return process.stdout.write(JSON.stringify(c,null,2)+`
`),0;if(o.plain||!z())return process.stdout.write(y(c,{color:Y()>0})),0;let m=Y();if(m===0)process.env.FORCE_COLOR="0";let[k,{render:g},{App:b},{Screen:v},{tapInput:s}]=await Promise.all([o.theme?o.theme==="dark":sA().then((r)=>r??!0),(C("4jbpf54q"),import("./index-4jbpf54q.js")),(C("nzmcqkwt"),import("./app-nzmcqkwt.js")),(C("ceek2w2d"),import("./screen-ceek2w2d.js")),(C("z5s7960z"),import("./pointer-z5s7960z.js"))]),a=!o["no-motion"]&&!nA(),i=new v({terminal:process.stdout,depth:m,fps:iA(),motion:a}),d=s(process.stdin,()=>i.touch());d.subscribe((r)=>{if(r.kind==="focus")i.focus(r.on)}),i.start({pointer:!o["no-mouse"]});let O=(r)=>{d.close(),i.close(),console.error(r),process.exit(1)},S=()=>{i.close(),process.exit(1)},E=["SIGTERM","SIGHUP"];process.once("uncaughtException",O);for(let r of E)process.once(r,S);try{await g(t(b,{card:c,dark:k,depth:m,motion:a,braille:oA(),offline:o.offline===!0,pointer:!o["no-mouse"],stage:i,input:d}),{stdout:i,stdin:d.stream,debug:!0,patchConsole:!1,kittyKeyboard:{mode:"disabled"}}).waitUntilExit()}finally{d.close(),i.close(),process.off("uncaughtException",O);for(let r of E)process.off(r,S)}return process.stdout.write(y(c,{color:m>0,short:!0})),0}export{_ as main};
