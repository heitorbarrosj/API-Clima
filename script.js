  let chaveIA = "chaveai_123"
async function clicarBotao(){
    let chave = "chaveopenweathermap123"
  

    let caixa = document.querySelector(".caixa-media")
    let cidade = document.querySelector(".input-cidade").value

    console.log(cidade)

    let endereco = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chave}&units=metric&lang=pt_br`

    let respostaServidor = await fetch(endereco)
    let dadosJson = await respostaServidor.json()

    caixa.innerHTML = `
        <h2 class="cidade">${dadosJson.name}</h2>
        <p class="temp">${Math.floor(dadosJson.main.temp)} °C</p>
        <img class="icone" src="https://openweathermap.org/img/wn/${dadosJson.weather[0].icon}.png">
        <p class="umidade"> Umidade: ${dadosJson.main.humidity}%</p>
        <button class="botao-ia" onclick="pedirSugestaoRoupa()">Sugestao de roupa</button>
        <p class="resposta-ia">Resposta da IA</p>
    `

}

async function pedirSugestaoRoupa () {
    let temperatura = document.querySelector(".temp").textContent
    let umidade  = document.querySelector(".umidade").textContent
    let cidade   = document.querySelector(".cidade").textContent

    let resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type" : "application/json",
            "Authorization" : "Bearer " + chaveIA
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-120b",
            messages: [
           {
             "role": "user",
             "content": `´Me de uma sujestão de wual roupa usar hoje levando em consideração que estou na cidade de: ${cidade},
              a temperatura atual é: ${temperatura}
              e a umidade está em: ${umidade}
              Me de a resposta em duas frases curtas.`
           },
         ]
        })
    })
    let dados = await resposta.json()
    document.querySelector(".resposta-ia").innerHTML = dados.choices[0].message.content
    console.log(dados)

}