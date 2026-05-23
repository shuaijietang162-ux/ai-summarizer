import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="container">
    <h1>AI 网页总结器</h1>
    
    <input 
      id="urlInput" 
      type="text" 
      placeholder="请输入网页链接..."
    />

    <button id="summarizeBtn">
      开始总结
    </button>

    <div id="result">
      AI 总结会显示在这里...
    </div>
  </div>
`

const button = document.querySelector('#summarizeBtn')
button.addEventListener('click', async () => {
  const url = document.querySelector('#urlInput').value
  const result = document.querySelector('#result')

  result.textContent = 'AI 正在思考中...'

  try {
    const response = await fetch('http://localhost:3000/summarize', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ url }),
    })

    const data = await response.json()

    result.textContent = data.summary
  } catch (error) {
    result.textContent = '调用失败，请检查后端是否运行。'
    console.error(error)
  }
})