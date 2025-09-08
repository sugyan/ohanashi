import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [speaking, setSpeaking] = useState<string | null>(null)
  const [voicesReady, setVoicesReady] = useState(false)
  const [isSafari, setIsSafari] = useState(false)
  const [kyokoVoice, setKyokoVoice] = useState<SpeechSynthesisVoice | null>(null)

  const speeches = [
    {
      id: 'cinderella',
      text: 'むかしむかし、あるところに、シンデレラという美しい女の子が住んでいました。お父さんが死んでしまった後、意地悪な新しいお母さんと、二人のお姉さんと暮らしていました。シンデレラは毎日、お掃除や、お洗濯や、お料理をして働いていました。新しいお母さんとお姉さんたちは、きれいな服を着て遊んでいるのに、シンデレラは、ぼろぼろの服を着ていました。ある日、お城で、ダンスパーティーが開かれることになりました。新しいお母さんとお姉さんたちは、美しいドレスを着て出かけましたが、シンデレラは、お留守番です。一人で悲しんでいると、魔法使いのおばあさんが現れました。「泣いてはいけませんよ。ダンスパーティーに行きましょう」と、おばあさんは言いました。かぼちゃを、馬車に変えて、ねずみを、白いお馬に変えました。そして、シンデレラには、美しい水色のドレスと、ガラスの靴をくれました。「12時になったら、魔法は消えてしまいますよ。それまでに、帰ってきなさい」と、おばあさんは言いました。ダンスパーティーで、シンデレラは王子様と踊りました。王子様は、シンデレラのことが、とても好きになりました。楽しい時間は、あっという間に過ぎて、12時の鐘が鳴りました。シンデレラは、急いで階段を走って下りましたが、ガラスの靴を、一つ落としてしまいました。王子様は、靴を手に取って、「この靴の持ち主を、見つけ出すぞ」と言いました。家に帰った、シンデレラは、また元の、ぼろぼろの服になっていました。次の日、王子様は、ガラスの靴を持って、国中の女の人の、足に合わせて回りました。新しいお母さんの娘たちも、はいてみましたが、足に合いません。そこで、シンデレラが、はいてみると、ぴったりでした。王子様は、シンデレラが、ダンスパーティーの美しい女の人だと分かりました。二人は、結婚して、いつまでも幸せに暮らしましたとさ。',
      label: 'シンデレラ'
    },
    {
      id: 'matchgirl',
      text: '雪の降る、寒い大みそかの夜のことでした。小さな女の子が、はだしに、古いスリッパをはいて、街を歩いていました。手には、売りもののマッチを、たくさん持っています。でも、一日中歩き回っても、だれも、マッチを買ってくれませんでした。お家に帰ると、お父さんに叱られるので、女の子は、寒い道の角に座りました。雪が、どんどん降って、女の子の髪や服を、白く染めました。とても寒くて、女の子は、ぶるぶる震えていました。そこで、一本のマッチを、すってみることにしました。マッチが、ぱっと燃えると、あったかい、鉄のストーブが見えました。女の子は、足を伸ばそうとしましたが、マッチの火が消えると、ストーブも、消えてしまいました。もう一本、マッチをすると、今度は、おいしそうな、焼いた鳥のお肉が現れました。お肉には、きれいなフォークとナイフが刺さっていて、とても、おいしそうでした。でも、マッチが消えると、ご馳走も、消えてしまいました。三本目の、マッチをすると、大きくて美しい、クリスマスツリーが現れました。ツリーには、色とりどりの飾りと、たくさんのろうそくが、ついていました。女の子が、手を伸ばそうとしたとき、マッチの火が消えて、ツリーも消えました。四本目の、マッチをすると、明るい光が、空に向かって昇っていきました。そのとき、一つの星が、空から落ちました。「きっと、だれかが、天国に行ったのね」と、女の子は思いました。すると、目の前に、死んでしまった、おばあさんが現れました。おばあさんは、生きていた時と同じように、やさしく、にっこり笑っていました。「おばあさん」と、女の子は叫びました。「わたしも、一緒に連れて行って」。女の子は、残ったマッチを、全部すりました。すると、おばあさんの姿が、もっと、はっきり見えるようになりました。おばあさんは、女の子を抱きしめて、光に包まれた、あったかい天国へと、連れて行きました。次の朝、みんなは、道の角のところで、小さな女の子が、にっこり笑って眠っているのを、見つけました。女の子は、寒さも、悲しみもない、やすらかな場所にいるのでした。',
      label: 'マッチ売りの少女'
    },
    {
      id: 'mermaid',
      text: '深い海の底に、美しい人魚の国がありました。そこには、海の王様と、六人の人魚のお姫様が住んでいました。一番下の、人魚姫は、とても美しくて、いつも、人間の世界に、あこがれていました。「15歳になったら、海の上に出ても、いいよ」と、海の王様が言いました。ついに、人魚姫の、15歳のお誕生日が、やってきました。海の上に出た、人魚姫は、大きな船を見つけました。船では、王子様のお誕生日の、お祝いをしていました。人魚姫は、王子様の美しい姿を見て、とても好きになりました。その時、大きな嵐が、やってきて、船は沈みそうになりました。人魚姫は、王子様を助けて、浜辺まで運びました。王子様が、目を覚ます前に、人魚姫は、海に戻りました。王子様は、「きれいな声の女の人に、助けられた」と思いました。人魚姫は、どうしても、人間になりたくなりました。海の魔女のところへ行くと、魔女は言いました。「美しい声の、かわりに、足をあげましょう。でも、王子様が、他の人と結婚したら、あなたは、海の泡になってしまいます」。人魚姫は、魔女のお薬を飲んで、人間になりました。足は、もらいましたが、歩くたびに、痛みました。そして、声を失って、お話しすることが、できなくなりました。王子様は、人魚姫を、やさしく迎えました。でも、王子様は、自分を助けてくれた人を、探していました。人魚姫は、お話しできないので、自分が助けた人だと、伝えられません。ある日、隣の国から、お姫様がやってきました。王子様は、そのお姫様が、自分を助けてくれた人だと、間違えて思いました。王子様とお姫様は、結婚することになりました。人魚姫は、悲しみましたが、王子様の幸せを、願いました。結婚式の夜、人魚姫の、お姉さんたちが現れました。「この刃物で、王子様を刺せば、人魚に戻れる」と言いました。でも、人魚姫は、王子様を愛していたので、刃物を海に、投げ捨てました。朝のお日様が昇ると、人魚姫の体は、光る泡となって、空に昇っていきました。人魚姫の、やさしい心は、天使たちに分かってもらえて、空気の妖精に、なることができました。人魚姫は、ずっと、愛する王子様を、見守ることになりました。',
      label: '人魚姫'
    }
  ]

  useEffect(() => {
    // ブラウザ検出
    const userAgent = navigator.userAgent.toLowerCase()
    const safari = /safari/.test(userAgent) && !/chrome/.test(userAgent)
    setIsSafari(safari)

    if ('speechSynthesis' in window) {
      initializeVoices()
    }
  }, [])

  const initializeVoices = () => {
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices()
      
      // Kyoko音声を探す
      const kyoko = voices.find(voice => 
        voice.name.includes('Kyoko') && voice.lang.startsWith('ja')
      )
      
      setKyokoVoice(kyoko || null)

      if (voices.length > 0) {
        setVoicesReady(true)
        
        // Safari用: サイレント音声でスピーチ機能を初期化
        if (isSafari) {
          const utterance = new SpeechSynthesisUtterance('')
          utterance.volume = 0
          speechSynthesis.speak(utterance)
        }
      }
    }

    // 音声読み込み完了のイベントリスナー
    if ('onvoiceschanged' in speechSynthesis) {
      speechSynthesis.onvoiceschanged = loadVoices
    }

    // 即座に実行（Safari用）
    loadVoices()

    // リトライメカニズム（音声が読み込まれない場合）
    setTimeout(() => {
      if (!voicesReady) {
        loadVoices()
      }
    }, 1000)
  }

  const speak = (text: string, speechId: string) => {
    if (!('speechSynthesis' in window)) {
      alert('お使いのブラウザは音声読み上げに対応していません。')
      return
    }

    if (!voicesReady) {
      alert('音声の準備ができていません。しばらく待ってからお試しください。')
      return
    }

    // 現在の読み上げを停止
    window.speechSynthesis.cancel()
    
    setSpeaking(speechId)
    
    const utterance = new SpeechSynthesisUtterance(text)
    
    // Kyoko音声を使用
    if (kyokoVoice) {
      utterance.voice = kyokoVoice
      utterance.lang = kyokoVoice.lang
    } else {
      utterance.lang = 'ja-JP'
    }
    
    utterance.rate = 0.9
    utterance.pitch = 1.0
    utterance.volume = 1.0
    
    utterance.onstart = () => {
      console.log('Speech started')
    }
    
    utterance.onend = () => {
      console.log('Speech ended')
      setSpeaking(null)
    }
    
    utterance.onerror = (event) => {
      console.error('Speech error:', event.error)
      setSpeaking(null)
      
      alert('音声の読み上げに失敗しました。')
    }
    
    // Safari対応: 少し遅延を入れる
    if (isSafari) {
      setTimeout(() => {
        window.speechSynthesis.speak(utterance)
      }, 100)
    } else {
      window.speechSynthesis.speak(utterance)
    }
  }

  const stopSpeech = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setSpeaking(null)
    }
  }


  return (
    <div className="app">
      <h1>おはなし</h1>
      
      {!voicesReady && (
        <div className="status-message">
          音声機能を準備中...
        </div>
      )}
      
      <div className="button-container">
        {speeches.map((speech) => (
          <button
            key={speech.id}
            className={`speech-button ${speaking === speech.id ? 'speaking' : ''}`}
            onClick={() => speak(speech.text, speech.id)}
            disabled={!voicesReady || (speaking !== null && speaking !== speech.id)}
          >
            {speaking === speech.id ? '読み上げ中...' : speech.label}
          </button>
        ))}
      </div>
      
      {speaking && (
        <button className="stop-button" onClick={stopSpeech}>
          読み上げ停止
        </button>
      )}
    </div>
  )
}

export default App
