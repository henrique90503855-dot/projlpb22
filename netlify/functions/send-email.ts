import type { Handler, HandlerEvent } from '@netlify/functions'
import nodemailer from 'nodemailer'

interface ContactPayload {
  email: string
  message: string
}

const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? ''

const corsHeaders = (origin: string) => ({
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN || origin,
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
})

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

const handler: Handler = async (event: HandlerEvent) => {
  const origin = event.headers.origin ?? ''

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders(origin), body: '' }
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: corsHeaders(origin),
      body: JSON.stringify({ error: 'Método não permitido.' }),
    }
  }

  let payload: ContactPayload
  try {
    payload = JSON.parse(event.body ?? '{}') as ContactPayload
  } catch {
    return {
      statusCode: 400,
      headers: corsHeaders(origin),
      body: JSON.stringify({ error: 'Body inválido.' }),
    }
  }

  const email = payload.email?.trim()
  const message = payload.message?.trim()
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!email || !message) {
    return {
      statusCode: 422,
      headers: corsHeaders(origin),
      body: JSON.stringify({ error: 'Preencha o e-mail e a mensagem.' }),
    }
  }

  if (!emailRegex.test(email) || email.length > 254 || message.length > 3000) {
    return {
      statusCode: 422,
      headers: corsHeaders(origin),
      body: JSON.stringify({ error: 'Verifique o e-mail e o tamanho da mensagem.' }),
    }
  }

  const requiredEnv = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_EMAIL']
  const missingEnv = requiredEnv.filter((key) => !process.env[key])
  if (missingEnv.length > 0) {
    console.error('Variáveis de ambiente ausentes:', missingEnv.join(', '))
    return {
      statusCode: 500,
      headers: corsHeaders(origin),
      body: JSON.stringify({ error: 'O serviço de contato ainda não está configurado.' }),
    }
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  try {
    await transporter.sendMail({
      from: `NovaDireção <${process.env.SMTP_USER}>`,
      replyTo: email,
      to: process.env.CONTACT_EMAIL,
      subject: '[NovaDireção] Nova mensagem pela Landing Page',
      text: `E-mail de contato: ${email}\n\nMensagem:\n${message}`,
      html: `
        <h2>Nova mensagem de contato</h2>
        <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `,
    })

    return {
      statusCode: 200,
      headers: corsHeaders(origin),
      body: JSON.stringify({ message: 'E-mail enviado com sucesso.' }),
    }
  } catch (error) {
    console.error('Erro ao enviar e-mail:', error)
    return {
      statusCode: 500,
      headers: corsHeaders(origin),
      body: JSON.stringify({ error: 'Falha ao enviar o e-mail. Tente novamente mais tarde.' }),
    }
  }
}

export { handler }
