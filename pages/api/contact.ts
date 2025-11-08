import type {NextApiRequest, NextApiResponse} from 'next'

export default function handler(req: NextApiRequest, res: NextApiResponse){
  if(req.method !== 'POST') return res.status(405).end()
  const body = req.body || {}
  // For multipart/formdata we get a raw body string in Next dev — parse lightly
  // In production integrate with a CRM (HubSpot/Salesforce) here using their API
  console.log('contact form received', body)
  // Simulate success
  return res.status(200).json({status:'ok'})
}