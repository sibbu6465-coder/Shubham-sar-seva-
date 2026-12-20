import {openStudy} from './server/study.js'
import {defineConfig} from 'vite'
import tailwindcss from '@tailwindcss/vite'
import {openInbox} from './server/requests.js'

function useInbox(server){
 const inbox=openInbox()
 const study=openStudy()
 server.middlewares.use('/api/requests',inbox.handler)
 server.middlewares.use('/api/study',study.handler)
 server.httpServer?.once('close',inbox.close)
 server.httpServer?.once('close',study.close)
}
export default defineConfig({
 base:'./',
 plugins:[tailwindcss(),{name:'adtc-inbox',configureServer:useInbox,configurePreviewServer:useInbox}],
 server:{fs:{deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/data/**','**/*.sqlite*']}}
})
