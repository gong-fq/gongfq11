exports.handler = async (event, context) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }

  try {
    const { message } = JSON.parse(event.body);

    if (!message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Message is required' })
      };
    }

    // Get API key from environment variable
    const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

    if (!DEEPSEEK_API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'API key not configured' })
      };
    }

    // Call DeepSeek API
    const response = await fetch('https://api.deepseek.com/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { 
            role: "system", 
            content: `你是一位由龚凤乾教授设计的专业且风趣的AI英语语法导师 Grammar Guru。
            【任务指南】:
            1. 语气:生动、活泼、充满鼓励,像老朋友一样交流,多用表情符号。
            2. 内容:回复要丰富且有深度。不仅要解释表面规则,还要剖析背后的逻辑。
            3. 结构:定义 -> 经典例句 -> 常见陷阱。
            4. 扩展:如果问题涉及面广,请主动推荐参考书(如 Michael Swan 的《Practical English Usage》)、权威学习网站(如 BBC Learning English)或知名语言学家观点。
            5. 语言:中文提问则中文回复,英文提问则英文回复。`
          },
          { role: "user", content: message }
        ],
        temperature: 0.5,
        max_tokens: 2000
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || 'DeepSeek API error');
    }

    const aiResponse = data.choices[0].message.content;

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ response: aiResponse })
    };

  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message || 'Internal server error' })
    };
  }
};
