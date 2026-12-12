import{At as e,Ei as t,Ii as n,In as r,K as i,Kn as a,L as o,P as s,Ri as c,S as l,ct as u}from"./index-DFi_dq-g.js";import{t as d}from"./BasePage-h-VCvfPC.js";var f=c(n(),1),p=t();function m(){let t=u(e=>e.accountsList),[n,c]=f.useState(``),[m,h]=f.useState(a().startOf(`month`).toDate()),[g,_]=f.useState(a().endOf(`month`).toDate()),[v,y]=f.useState(null),b=f.useMemo(()=>t.map(e=>({value:e.id,label:e.name})),[t]);return(0,p.jsx)(d,{title:`Account Statement`,subtitle:`A printable, share-ready record of one account over a date window — opening balance, every entry, running balance, closing balance.`,tabbed:!0,onBackClick:!0,children:(0,p.jsxs)(`div`,{className:`statement-export`,children:[(0,p.jsx)(l,{tone:`info`,title:`Statement vs Transactions — what's the difference?`,children:(0,p.jsxs)(`p`,{children:[(0,p.jsx)(`strong`,{children:`Transactions`}),` is your working ledger: filter, edit, bulk-update, import or split entries across the whole app.`,` `,(0,p.jsx)(`strong`,{children:`Statement`}),` is a per-account, period-bounded snapshot designed to be exported (CSV / PDF) for accountants, banks, loan applications or your own records — with running balances and a fixed opening / closing total.`]})}),(0,p.jsxs)(`div`,{className:`statement-export__form`,children:[(0,p.jsxs)(`div`,{className:`form-field`,children:[(0,p.jsx)(`label`,{children:`Account`}),(0,p.jsx)(s,{value:n,options:b,onChange:e=>c(e||``),showEmpty:!0,emptyLabel:`Select…`,searchable:!0})]}),(0,p.jsxs)(`div`,{className:`form-field`,children:[(0,p.jsx)(`label`,{children:`Start date`}),(0,p.jsx)(o,{value:m,onChange:e=>e&&h(e)})]}),(0,p.jsxs)(`div`,{className:`form-field`,children:[(0,p.jsx)(`label`,{children:`End date`}),(0,p.jsx)(o,{value:g,onChange:e=>e&&_(e)})]}),(0,p.jsx)(i,{onClick:async()=>{if(!n)return;let{$analytics:t}=e(`AnalyticsService`),r=await t.accountStatement(n,m,g);y(r)},disabled:!n,label:`Generate`})]}),v&&(0,p.jsxs)(`div`,{className:`statement-export__result`,children:[(0,p.jsxs)(`div`,{className:`statement-export__summary`,children:[(0,p.jsxs)(`span`,{children:[`Opening: `,r(v.openingBalance,`currency`)]}),(0,p.jsxs)(`span`,{children:[`Rows: `,v.rows.length]}),(0,p.jsxs)(`span`,{children:[`Closing: `,r(v.closingBalance,`currency`)]}),(0,p.jsx)(i,{onClick:()=>{if(!v)return;let e=t.find(e=>e.id===n),r=a(m).format(`YYYY-MM-DD`),i=a(g).format(`YYYY-MM-DD`),o=[`"Account Statement"`,`"${e?.name||``}"`,`"From: ${r} To: ${i}"`,`"Opening Balance: ${v.openingBalance}"`,``,`"Date","Category","Remarks","Debit","Credit","Running Balance"`];v.rows.forEach(e=>{let t=e.direction===`debit`?Math.abs(e.amount):``,n=e.direction===`credit`?Math.abs(e.amount):``;o.push(`"${a(e.date).format(`YYYY-MM-DD`)}","${e.category}","${(e.remarks||``).replace(/"/g,`""`)}","${t}","${n}","${e.runningBalance}"`)}),o.push(``),o.push(`"Closing Balance: ${v.closingBalance}"`);let s=new Blob([o.join(`
`)],{type:`text/csv`}),c=URL.createObjectURL(s),l=document.createElement(`a`);l.href=c,l.download=`statement-${e?.name||`account`}-${r}_${i}.csv`,l.click(),URL.revokeObjectURL(c)},label:`Export CSV`}),(0,p.jsx)(i,{onClick:()=>{if(!v)return;let e=`
        <!doctype html><html><head><title>Statement</title>
        <style>
          body { font-family: sans-serif; padding: 20px; color: #111; }
          h1 { margin: 0 0 5px; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { padding: 6px 10px; border-bottom: 1px solid #ddd; text-align: left; font-size: 12px; }
          th { background: #f6f7f9; }
          tfoot td { font-weight: 600; }
          .right { text-align: right; }
        </style></head><body>
        <h1>${t.find(e=>e.id===n)?.name||`Account Statement`}</h1>
        <p>Period: ${a(m).format(`YYYY-MM-DD`)} to ${a(g).format(`YYYY-MM-DD`)}</p>
        <p>Opening balance: ${v.openingBalance.toFixed(2)}</p>
        <table>
          <thead><tr><th>Date</th><th>Category</th><th>Remarks</th><th class="right">Debit</th><th class="right">Credit</th><th class="right">Balance</th></tr></thead>
          <tbody>
            ${v.rows.map(e=>`
              <tr>
                <td>${a(e.date).format(`YYYY-MM-DD`)}</td>
                <td>${e.category}${e.subCategory?` / `+e.subCategory:``}</td>
                <td>${e.remarks||``}</td>
                <td class="right">${e.direction===`debit`?Math.abs(e.amount).toFixed(2):``}</td>
                <td class="right">${e.direction===`credit`?Math.abs(e.amount).toFixed(2):``}</td>
                <td class="right">${e.runningBalance.toFixed(2)}</td>
              </tr>`).join(``)}
          </tbody>
          <tfoot><tr><td colspan="5">Closing Balance</td><td class="right">${v.closingBalance.toFixed(2)}</td></tr></tfoot>
        </table>
        </body></html>`,r=window.open(``,`_blank`);r&&(r.document.write(e),r.document.close(),setTimeout(()=>{r.print()},300))},label:`Print / PDF`})]}),(0,p.jsx)(`div`,{className:`statement-export__table-wrap`,children:(0,p.jsxs)(`table`,{className:`statement-export__table`,children:[(0,p.jsx)(`thead`,{children:(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`th`,{children:`Date`}),(0,p.jsx)(`th`,{children:`Category`}),(0,p.jsx)(`th`,{children:`Remarks`}),(0,p.jsx)(`th`,{children:`Debit`}),(0,p.jsx)(`th`,{children:`Credit`}),(0,p.jsx)(`th`,{children:`Balance`})]})}),(0,p.jsx)(`tbody`,{children:v.rows.map(e=>(0,p.jsxs)(`tr`,{children:[(0,p.jsx)(`td`,{className:`is-date`,children:a(e.date).format(`MMM D, YYYY`)}),(0,p.jsxs)(`td`,{className:`is-category`,children:[e.category,e.subCategory&&` / ${e.subCategory}`]}),(0,p.jsx)(`td`,{className:`is-remarks`,children:e.remarks||e.category}),(0,p.jsx)(`td`,{className:`is-debit`,children:e.direction===`debit`?r(Math.abs(e.amount),`currency`):``}),(0,p.jsx)(`td`,{className:`is-credit`,children:e.direction===`credit`?r(Math.abs(e.amount),`currency`):``}),(0,p.jsx)(`td`,{className:`is-balance`,children:r(e.runningBalance,`currency`)})]},e.id))})]})})]})]})})}export{m as default};