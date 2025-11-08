import fs from 'fs'
import path from 'path'
import {GetServerSideProps} from 'next'

const Sitemap = ()=>null
export default Sitemap

export const getServerSideProps: GetServerSideProps = async ({res}) =>{
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const dataDir = path.join(process.cwd(),'data')
  const products = JSON.parse(fs.readFileSync(path.join(dataDir,'products.json'),'utf8'))
  const posts = JSON.parse(fs.readFileSync(path.join(dataDir,'posts.json'),'utf8'))

  const staticPages = ['','products','resources','about','contact']
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  staticPages.forEach(p=>{
    xml += '<url><loc>' + `${baseUrl}/${p}` + '</loc></url>\n'
  })
  products.forEach((p:any)=>{ xml += '<url><loc>'+`${baseUrl}/products/${p.slug}`+'</loc></url>\n' })
  posts.forEach((p:any)=>{ xml += '<url><loc>'+`${baseUrl}/resources/${p.slug || p.slug}`+'</loc></url>\n' })
  xml += '</urlset>'

  res.setHeader('Content-Type','text/xml')
  res.write(xml)
  res.end()
  return {props:{}}
}