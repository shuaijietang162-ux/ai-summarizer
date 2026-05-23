import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: 'https://api.deepseek.com',
})

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed',
    })
  }

  const { url } = req.body

  try {
    const response = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'user',
          content: `请总结这个网页内容：${url}`,
        },
      ],
    })

    res.status(200).json({
      summary: response.choices[0].message.content,
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      error: 'AI 调用失败',
    })
  }
}