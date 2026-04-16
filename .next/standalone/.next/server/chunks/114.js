exports.id=114,exports.ids=[114],exports.modules={13361:(a,b,c)=>{"use strict";c.d(b,{Providers:()=>d});let d=(0,c(97954).registerClientReference)(function(){throw Error("Attempted to call Providers() from the server but Providers is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/shimonmimoun/ai-hub/src/components/Providers.tsx","Providers")},15730:(a,b,c)=>{Promise.resolve().then(c.bind(c,66845)),Promise.resolve().then(c.bind(c,82302)),Promise.resolve().then(c.bind(c,26467))},19710:(a,b,c)=>{Promise.resolve().then(c.t.bind(c,81170,23)),Promise.resolve().then(c.t.bind(c,23597,23)),Promise.resolve().then(c.t.bind(c,36893,23)),Promise.resolve().then(c.t.bind(c,89748,23)),Promise.resolve().then(c.t.bind(c,6060,23)),Promise.resolve().then(c.t.bind(c,7184,23)),Promise.resolve().then(c.t.bind(c,69576,23)),Promise.resolve().then(c.t.bind(c,73041,23)),Promise.resolve().then(c.t.bind(c,51384,23))},26467:(a,b,c)=>{"use strict";c.d(b,{Providers:()=>g});var d=c(21124),e=c(57461),f=c(66518);function g({children:a}){return(0,d.jsxs)(e.SessionProvider,{children:[a,(0,d.jsx)(f.l$,{position:"bottom-right",toastOptions:{style:{background:"#1a1a2e",color:"#f1f1f8",border:"1px solid rgba(99,102,241,0.3)",borderRadius:"12px",fontSize:"14px",fontFamily:"Inter, sans-serif"},success:{iconTheme:{primary:"#10b981",secondary:"#0a0a0f"}},error:{iconTheme:{primary:"#ef4444",secondary:"#0a0a0f"}}}})]})}},51472:(a,b,c)=>{"use strict";c.r(b),c.d(b,{default:()=>i,metadata:()=>h});var d=c(75338);c(61135);var e=c(13361),f=c(73352),g=c(69551);let h={title:{default:"CTO Hub — Community AI Assets for Modern Engineers",template:"%s | CTO Hub"},description:"Discover, share, and deploy community-proven AI hooks, steering files, MCP servers, powers, and agents. The definitive hub for CTO-grade AI engineering.",keywords:["AI","hooks","MCP","steering files","powers","agents","AI development","CTO"],authors:[{name:"CTO Hub Community"}],metadataBase:new URL(process.env.NEXTAUTH_URL||"http://localhost:3000"),openGraph:{type:"website",title:"CTO Hub — Community AI Assets",description:"Discover and share community-proven AI engineering assets",siteName:"CTO Hub"},twitter:{card:"summary_large_image",title:"CTO Hub",description:"Discover and share community-proven AI engineering assets"}};function i({children:a}){return(0,d.jsxs)("html",{lang:"en",suppressHydrationWarning:!0,children:[(0,d.jsxs)("head",{children:[(0,d.jsx)("link",{rel:"preconnect",href:"https://fonts.googleapis.com"}),(0,d.jsx)("link",{rel:"preconnect",href:"https://fonts.gstatic.com",crossOrigin:"anonymous"})]}),(0,d.jsx)("body",{children:(0,d.jsx)(e.Providers,{children:(0,d.jsxs)("div",{className:"app-wrapper",style:{display:"flex",flexDirection:"column",minHeight:"100vh"},children:[(0,d.jsx)(f.Navbar,{}),(0,d.jsx)("main",{style:{flex:1,paddingTop:"var(--navbar-height)"},children:a}),(0,d.jsx)(g.Footer,{})]})})})]})}},61135:()=>{},66845:(a,b,c)=>{"use strict";c.d(b,{Footer:()=>k});var d=c(21124),e=c(3991),f=c.n(e),g=c(97950),h=c(60210),i=c(80196);let j={Explore:[{href:"/hooks",label:"Hooks"},{href:"/steering",label:"Steering Files"},{href:"/mcp",label:"MCP Servers"},{href:"/powers",label:"Powers"},{href:"/agents",label:"Agents"},{href:"/specs",label:"Specs"}],Community:[{href:"/explore",label:"Browse All"},{href:"/submit",label:"Submit Asset"},{href:"/leaderboard",label:"Leaderboard"}],Platform:[{href:"/about",label:"About"},{href:"/docs",label:"Documentation"},{href:"/changelog",label:"Changelog"}]};function k(){return(0,d.jsxs)("footer",{style:{borderTop:"1px solid var(--border-subtle)",background:"var(--bg-secondary)",padding:"64px 0 32px",marginTop:"auto"},children:[(0,d.jsxs)("div",{className:"container",children:[(0,d.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:48,marginBottom:48},children:[(0,d.jsxs)("div",{children:[(0,d.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:16},children:[(0,d.jsx)("div",{style:{width:36,height:36,borderRadius:10,background:"var(--gradient-primary)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,boxShadow:"0 4px 15px rgba(99,102,241,0.4)"},children:"\uD83C\uDFD7️"}),(0,d.jsx)("span",{style:{fontSize:20,fontWeight:800,letterSpacing:"-0.03em"},className:"gradient-text",children:"CTO Hub"})]}),(0,d.jsx)("p",{style:{color:"var(--text-secondary)",fontSize:14,lineHeight:1.7,maxWidth:300},children:"The community hub for CTO-grade AI engineering assets. Discover, share, and deploy battle-tested hooks, steering files, MCP servers, and more."}),(0,d.jsx)("div",{style:{display:"flex",gap:8,marginTop:20},children:[{icon:g.A,href:"https://github.com",label:"GitHub"},{icon:h.A,href:"https://x.com",label:"Twitter"},{icon:i.A,href:"/",label:"Website"}].map(({icon:a,href:b,label:c})=>(0,d.jsx)("a",{href:b,target:"_blank",rel:"noopener noreferrer",className:"btn btn-icon btn-ghost btn-sm",title:c,children:(0,d.jsx)(a,{size:16})},c))})]}),Object.entries(j).map(([a,b])=>(0,d.jsxs)("div",{children:[(0,d.jsx)("h4",{style:{fontSize:12,fontWeight:700,color:"var(--text-muted)",textTransform:"uppercase",letterSpacing:"0.1em",marginBottom:16},children:a}),(0,d.jsx)("ul",{style:{listStyle:"none",display:"flex",flexDirection:"column",gap:8},children:b.map(({href:a,label:b})=>(0,d.jsx)("li",{children:(0,d.jsx)(f(),{href:a,style:{fontSize:14,color:"var(--text-secondary)",transition:"color var(--transition-fast)"},onMouseOver:a=>a.currentTarget.style.color="var(--text-primary)",onMouseOut:a=>a.currentTarget.style.color="var(--text-secondary)",children:b})},a))})]},a))]}),(0,d.jsxs)("div",{style:{borderTop:"1px solid var(--border-subtle)",paddingTop:24,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12},children:[(0,d.jsxs)("p",{style:{fontSize:13,color:"var(--text-muted)"},children:["\xa9 ",new Date().getFullYear()," CTO Hub. Built by engineers, for engineers."]}),(0,d.jsx)("div",{style:{display:"flex",gap:24},children:["Privacy","Terms","Contact"].map(a=>(0,d.jsx)(f(),{href:`/${a.toLowerCase()}`,style:{fontSize:13,color:"var(--text-muted)"},children:a},a))})]})]}),(0,d.jsx)("style",{children:`
        @media (max-width: 768px) {
          footer > .container > div:first-child {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `})]})}},69551:(a,b,c)=>{"use strict";c.d(b,{Footer:()=>d});let d=(0,c(97954).registerClientReference)(function(){throw Error("Attempted to call Footer() from the server but Footer is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/shimonmimoun/ai-hub/src/components/layout/Footer.tsx","Footer")},73352:(a,b,c)=>{"use strict";c.d(b,{Navbar:()=>d});let d=(0,c(97954).registerClientReference)(function(){throw Error("Attempted to call Navbar() from the server but Navbar is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.")},"/Users/shimonmimoun/ai-hub/src/components/layout/Navbar.tsx","Navbar")},75978:(a,b,c)=>{Promise.resolve().then(c.bind(c,69551)),Promise.resolve().then(c.bind(c,73352)),Promise.resolve().then(c.bind(c,13361))},82302:(a,b,c)=>{"use strict";c.d(b,{Navbar:()=>y});var d=c(21124),e=c(3991),f=c.n(e),g=c(42378),h=c(57461),i=c(38301),j=c(88285),k=c(46784),l=c(74097),m=c(64449),n=c(46422),o=c(55056),p=c(3663),q=c(8849),r=c(47268),s=c(85351),t=c(94684),u=c(97329),v=c(47089),w=c(6130);let x=[{href:"/explore",label:"Explore",icon:j.A},{href:"/hooks",label:"Hooks",icon:k.A},{href:"/steering",label:"Steering",icon:l.A},{href:"/mcp",label:"MCP Servers",icon:m.A},{href:"/powers",label:"Powers",icon:n.A},{href:"/agents",label:"Agents",icon:o.A},{href:"/specs",label:"Specs",icon:p.A}];function y(){let a=(0,g.usePathname)(),{data:b}=(0,h.useSession)(),[c,e]=(0,i.useState)(!1),[k,m]=(0,i.useState)(!1),[n,o]=(0,i.useState)(!1),[y,z]=(0,i.useState)(""),A=(0,i.useRef)(null),B=b?.user?.name?.charAt(0).toUpperCase()||"U";return(0,d.jsxs)("header",{className:"navbar",children:[(0,d.jsx)("style",{children:`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--navbar-height);
          z-index: 100;
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          background: rgba(10,10,15,0.85);
          border-bottom: 1px solid var(--border-subtle);
        }

        .navbar-inner {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 100%;
          max-width: 1440px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-right: 8px;
          flex-shrink: 0;
        }

        .navbar-logo {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: var(--gradient-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          box-shadow: 0 4px 15px rgba(99,102,241,0.4);
        }

        .navbar-brand-text {
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .navbar-nav {
          display: flex;
          align-items: center;
          gap: 2px;
          flex: 1;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 12px;
          border-radius: var(--radius-md);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
          white-space: nowrap;
        }

        .nav-link:hover {
          color: var(--text-primary);
          background: rgba(255,255,255,0.05);
        }

        .nav-link.active {
          color: var(--text-accent);
          background: rgba(99,102,241,0.1);
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-left: auto;
          flex-shrink: 0;
        }

        .search-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-full);
          padding: 6px 14px;
          width: 220px;
          transition: all var(--transition-fast);
        }

        .search-bar:focus-within {
          border-color: var(--accent-primary);
          background: rgba(99,102,241,0.05);
          width: 280px;
        }

        .search-bar input {
          background: none;
          border: none;
          outline: none;
          color: var(--text-primary);
          font-size: 13px;
          font-family: var(--font-sans);
          width: 100%;
        }

        .search-bar input::placeholder { color: var(--text-muted); }

        .user-menu-wrapper { position: relative; }

        .user-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px 6px 6px;
          border-radius: var(--radius-full);
          background: rgba(255,255,255,0.05);
          border: 1px solid var(--border-subtle);
          transition: all var(--transition-fast);
          cursor: pointer;
        }

        .user-btn:hover {
          background: rgba(255,255,255,0.08);
          border-color: var(--border-primary);
        }

        .dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          background: var(--bg-card);
          border: 1px solid var(--border-primary);
          border-radius: var(--radius-lg);
          padding: 8px;
          min-width: 220px;
          box-shadow: var(--shadow-lg);
          animation: fadeIn 0.15s ease;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: var(--radius-md);
          font-size: 14px;
          color: var(--text-secondary);
          transition: all var(--transition-fast);
          cursor: pointer;
          width: 100%;
          text-align: left;
        }

        .dropdown-item:hover {
          background: rgba(255,255,255,0.05);
          color: var(--text-primary);
        }

        .dropdown-divider {
          height: 1px;
          background: var(--border-subtle);
          margin: 6px 0;
        }

        .mobile-toggle {
          display: none;
          padding: 8px;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          transition: all var(--transition-fast);
        }

        .mobile-toggle:hover {
          background: rgba(255,255,255,0.05);
          color: var(--text-primary);
        }

        .mobile-nav {
          display: none;
          position: fixed;
          top: var(--navbar-height);
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-subtle);
          padding: 16px;
          overflow-y: auto;
          flex-direction: column;
          gap: 4px;
          z-index: 99;
        }

        .mobile-nav.open { display: flex; }

        @media (max-width: 1024px) {
          .navbar-nav { display: none; }
          .search-bar { display: none; }
          .mobile-toggle { display: flex; }
        }

        @media (max-width: 640px) {
          .navbar-brand-text { display: none; }
        }
      `}),(0,d.jsxs)("div",{className:"navbar-inner",children:[(0,d.jsxs)(f(),{href:"/",className:"navbar-brand",children:[(0,d.jsx)("div",{className:"navbar-logo",children:"\uD83C\uDFD7️"}),(0,d.jsx)("span",{className:"navbar-brand-text gradient-text",children:"CTO Hub"})]}),(0,d.jsx)("nav",{className:"navbar-nav",children:x.map(({href:b,label:c,icon:e})=>(0,d.jsxs)(f(),{href:b,className:`nav-link ${a===b||a.startsWith(b+"/")?"active":""}`,children:[(0,d.jsx)(e,{size:14}),c]},b))}),(0,d.jsxs)("div",{className:"navbar-actions",children:[(0,d.jsxs)("div",{className:"search-bar",children:[(0,d.jsx)(j.A,{size:14,style:{color:"var(--text-muted)",flexShrink:0}}),(0,d.jsx)("input",{placeholder:"Search assets...",value:y,onChange:a=>z(a.target.value),onKeyDown:a=>{"Enter"===a.key&&y.trim()&&(window.location.href=`/explore?search=${encodeURIComponent(y)}`)}})]}),b?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(f(),{href:"/submit",className:"btn btn-primary btn-sm",children:[(0,d.jsx)(q.A,{size:14}),"Submit"]}),(0,d.jsx)("button",{className:"btn btn-icon btn-ghost",title:"Notifications",children:(0,d.jsx)(r.A,{size:16})}),(0,d.jsxs)("div",{className:"user-menu-wrapper",ref:A,children:[(0,d.jsxs)("button",{className:"user-btn",onClick:()=>m(!k),children:[(0,d.jsx)("div",{className:"avatar avatar-sm",children:b.user?.image?(0,d.jsx)("img",{src:b.user.image,alt:b.user.name||""}):B}),(0,d.jsx)("span",{style:{fontSize:13,fontWeight:500,color:"var(--text-primary)"},children:b.user?.name?.split(" ")[0]}),(0,d.jsx)(s.A,{size:12,style:{color:"var(--text-muted)"}})]}),k&&(0,d.jsxs)("div",{className:"dropdown-menu",children:[(0,d.jsxs)("div",{style:{padding:"8px 12px 12px"},children:[(0,d.jsx)("div",{style:{fontSize:13,fontWeight:600,color:"var(--text-primary)"},children:b.user?.name}),(0,d.jsx)("div",{style:{fontSize:12,color:"var(--text-muted)"},children:b.user?.email})]}),(0,d.jsx)("div",{className:"dropdown-divider"}),(0,d.jsxs)(f(),{href:"/profile",className:"dropdown-item",onClick:()=>m(!1),children:[(0,d.jsx)(l.A,{size:14})," My Assets"]}),(0,d.jsxs)(f(),{href:"/collections",className:"dropdown-item",onClick:()=>m(!1),children:[(0,d.jsx)(p.A,{size:14})," Collections"]}),(0,d.jsxs)(f(),{href:"/settings",className:"dropdown-item",onClick:()=>m(!1),children:[(0,d.jsx)(t.A,{size:14})," Settings"]}),(0,d.jsx)("div",{className:"dropdown-divider"}),(0,d.jsxs)("button",{className:"dropdown-item",onClick:()=>(0,h.signOut)({callbackUrl:"/"}),style:{color:"var(--accent-danger)"},children:[(0,d.jsx)(u.A,{size:14})," Sign Out"]})]})]})]}):(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(f(),{href:"/auth/signin",className:"btn btn-ghost btn-sm",children:"Sign In"}),(0,d.jsx)(f(),{href:"/auth/register",className:"btn btn-primary btn-sm",children:"Get Started"})]}),(0,d.jsx)("button",{className:"mobile-toggle",onClick:()=>e(!c),children:c?(0,d.jsx)(v.A,{size:20}):(0,d.jsx)(w.A,{size:20})})]})]}),(0,d.jsxs)("nav",{className:`mobile-nav ${c?"open":""}`,children:[x.map(({href:b,label:c,icon:g})=>(0,d.jsxs)(f(),{href:b,className:`nav-link ${a===b?"active":""}`,onClick:()=>e(!1),style:{justifyContent:"flex-start",padding:"12px 16px"},children:[(0,d.jsx)(g,{size:16}),c]},b)),(0,d.jsx)("div",{style:{marginTop:16,padding:"0 8px"},children:(0,d.jsxs)("div",{className:"input-group",children:[(0,d.jsx)(j.A,{size:14,className:"input-icon"}),(0,d.jsx)("input",{className:"input",placeholder:"Search assets...",value:y,onChange:a=>z(a.target.value),onKeyDown:a=>{"Enter"===a.key&&y.trim()&&(window.location.href=`/explore?search=${encodeURIComponent(y)}`,e(!1))}})]})})]})]})}},88166:(a,b,c)=>{Promise.resolve().then(c.t.bind(c,54160,23)),Promise.resolve().then(c.t.bind(c,31603,23)),Promise.resolve().then(c.t.bind(c,68495,23)),Promise.resolve().then(c.t.bind(c,75170,23)),Promise.resolve().then(c.t.bind(c,77526,23)),Promise.resolve().then(c.t.bind(c,78922,23)),Promise.resolve().then(c.t.bind(c,29234,23)),Promise.resolve().then(c.t.bind(c,12263,23)),Promise.resolve().then(c.bind(c,82146))}};