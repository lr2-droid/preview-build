import{t}from"./CaretDown.es-CSB7kAB1.js";import{a,c}from"./parts-CSlpfyKY.js";import{a as r}from"./i18n-DaWeBEuU.js";import{t as i}from"./jsx-runtime-b0fGhdPW.js";var e=`2.1.10`,o=`MIT License

Copyright (c) 2020 Phosphor Icons

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,s=`19.3.1`,n=`MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,l=`19.3.1`,u=`MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,d=`0.28.0`,f=`MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,p=i(),m=[];async function h(){let t=async t=>{let a=await fetch(`./fonts/${t}`);if(!a.ok)throw Error(`A font licence did not load`);return a.text()},[a,c]=await Promise.all([t(`OFL-archivo.txt`),t(`OFL.txt`)]);return[{name:`React`,version:l,licence:`MIT`,text:u},{name:`React DOM`,version:s,licence:`MIT`,text:n},{name:`Scheduler`,version:d,licence:`MIT`,text:f},{name:`Phosphor Icons`,version:e,licence:`MIT`,text:o},{name:`Rubik`,version:`6.0.0`,licence:`SIL Open Font License 1.1`,text:c},{name:`Archivo`,version:`6.0.1`,licence:`SIL Open Font License 1.1`,text:a}]}function g(){let{t}=r();return p.jsx(a,{load:h,rows:5,children:a=>p.jsxs(`div`,{className:`page licences`,children:[p.jsx(c,{to:`settings`}),p.jsxs(`header`,{children:[p.jsx(`h1`,{children:t(`licences.title`)}),p.jsx(`p`,{className:`sub`,children:t(`licences.sub`)})]}),p.jsx(_,{title:t(`licences.interface`),all:a}),p.jsx(_,{title:t(`licences.engine`),all:m})]})})}function _({title:a,all:c}){let{t:i}=r();return p.jsxs(`section`,{children:[p.jsx(`h2`,{children:a}),!c.length&&p.jsx(`p`,{className:`soft`,children:i(`licences.engine.none`)}),p.jsx(`ul`,{className:`rows`,children:c.map(a=>p.jsx(`li`,{children:p.jsxs(`details`,{className:`more-box`,children:[p.jsxs(`summary`,{children:[p.jsxs(`span`,{children:[p.jsx(`strong`,{dir:`ltr`,children:a.name}),p.jsx(`small`,{children:i(`licences.by`,{licence:a.licence,version:a.version})})]}),p.jsx(t,{className:`turn`,size:18,weight:`bold`,"aria-hidden":`true`})]}),p.jsx(`pre`,{dir:`ltr`,lang:`en`,children:a.text.trim()})]})},a.name))})]})}export{g as Licences};