import {cpSync,copyFileSync,writeFileSync} from 'node:fs'
cpSync('dist','docs',{recursive:true})
copyFileSync('glance.ehpk','docs/glance.ehpk')
writeFileSync('docs/.nojekyll','')
