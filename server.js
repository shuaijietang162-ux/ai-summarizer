import express from 'express'
import dotenv from 'dotenv'
import OpenAI from 'openai'
import cors from 'cors'
import axios from 'axios'
import * as cheerio from 'cheerio'

dotenv.config()

const app = express()
async function fetchPageContent(url) {
  const res = await axios.get(url)
  const $ = cheerio.load(res.data)

  // 删除无关内容
  $('script').remove()
  $('style').remove()

  // 提取正文
  const text = $('body').text()

  return text.replace(/\s+/g, ' ').trim()
}
app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
  res.send('Backend is running!')
})

const openai = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: 'https://api.deepseek.com'
})

app.post('/summarize', async (req, res) => {
  const { url } = req.body
  const content = await fetchPageContent(url)

  try {
    const response = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'user',
          content: `请总结这个网页内容：\n\n${content.slice(0, 8000)}`,
        },
      ],
    })

    res.json({
      summary: response.choices[0].message.content,
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({
      error: 'AI 调用失败',
    })
  }
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})