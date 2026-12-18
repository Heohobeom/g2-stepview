import {mkdirSync,readdirSync,copyFileSync,writeFileSync} from 'node:fs'
mkdirSync('docs/assets',{recursive:true})
for(const file of readdirSync('dist/assets'))copyFileSync('dist/assets/'+file,'docs/assets/'+file)
copyFileSync('dist/index.html','docs/index.html')
copyFileSync('glance.ehpk','docs/glance.ehpk')
writeFileSync('docs/.nojekyll','')
