const fs=require('node:fs');
const read=name=>fs.readFileSync(name,'utf8');
const pages=['christmas','thanksgiving','decker','rafa'].map(name=>read('demos/'+name+'.html')
 .replace('<head>',()=>'<head><script>'+read('guided/local.js')+'</script>')
 .replaceAll('sessionStorage','({getItem:()=>null,setItem:()=>{}})')
 .replaceAll('target="_top"','target="_self"'));
pages.push(read('guided/tasks.html'));
const script='const pages='+JSON.stringify(pages).replaceAll('<','\\u003c')+';\n'+read('guided/tours.js')+'\n'+read('guided/player.js');
fs.writeFileSync('Index.html',read('guided/gallery.html').replace('<!--PLAYER-->',()=>read('guided/player.html')).replace('// SCRIPT',()=>script));
