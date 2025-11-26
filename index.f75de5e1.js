"use strict";
// write your code here
const rows = document.querySelectorAll("tbody tr");
const thead = document.querySelectorAll("thead tr, tfoot tr");
thead.forEach((theader)=>{
    const th = theader.querySelectorAll("th")[1];
    const clone = th.cloneNode(true);
    const th4 = theader.querySelectorAll("th")[3];
    th4.insertAdjacentElement("afterEnd", clone);
});
rows.forEach((row)=>{
    const td = row.querySelectorAll("td")[1];
    const clone = td.cloneNode(true);
    const td4 = row.querySelectorAll("td")[3];
    td4.insertAdjacentElement("afterEnd", clone);
});

//# sourceMappingURL=index.f75de5e1.js.map
