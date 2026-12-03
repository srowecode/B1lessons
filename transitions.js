/* ==========================================================================
   transitions.js — Transitional Expressions Library for Opinion Exchange
   Contains 45 categories (7 expressions each = 315 expressions total)
   Fields: eng, jpn, linking, formality, exampleEng, exampleJpn
   ========================================================================== */

const transitionCategories = {
    "1": {
        "category": "Adding Ideas",
        "categoryJpn": "アイデアの追加",
        "items": [
            {
                "eng": "What’s more, ...",
                "jpn": "さらに / おまけに",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "The new app is completely free. What’s more, it works offline without an internet connection.",
                "exampleJpn": "その新しいアプリは完全無料です。さらに、インターネット接続なしでもオフラインで動作します。"
            },
            {
                "eng": "Plus, ...",
                "jpn": "それに / 加えて",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Working from a cafe gives me a nice change of scenery. Plus, the coffee there is great.",
                "exampleJpn": "カフェで仕事をすると良い気分転換になります。それに、そこのコーヒーはとても美味しいです。"
            },
            {
                "eng": "... as well as ...",
                "jpn": "〜だけでなく…も / 〜に加えて",
                "linking": "Mid-Sentence + Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Good project managers need strong communication skills as well as technical knowledge.",
                "exampleJpn": "優秀なプロジェクトマネージャーには、技術的な知識だけでなく高いコミュニケーション能力も必要です。"
            },
            {
                "eng": "In addition, ...",
                "jpn": "さらに / 加えて",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "The update improves system security. In addition, it reduces battery usage by twenty percent.",
                "exampleJpn": "今回のアップデートはシステムのセキュリティを向上させます。加えて、バッテリー消費を20%削減します。"
            },
            {
                "eng": "Besides, ...",
                "jpn": "それに / そもそも",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "It’s too late to start a new task now. Besides, everyone looks exhausted.",
                "exampleJpn": "今から新しい作業を始めるには遅すぎます。それに、みんな疲れ切っているように見えます。"
            },
            {
                "eng": "Also",
                "jpn": "また / 〜も",
                "linking": "Mid-Sentence / Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "She speaks fluent English, and she also knows basic Mandarin.",
                "exampleJpn": "彼女は流暢な英語を話し、また基本的な中国語も知っています。"
            },
            {
                "eng": "On top of that, ...",
                "jpn": "その上 / さらに",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Online shopping saves me a trip downtown. On top of that, it’s much easier to compare prices.",
                "exampleJpn": "ネットショッピングのおかげで街まで出かける手間が省けます。その上、価格の比較もずっと簡単です。"
            }
        ]
    },
    "2": {
        "category": "Contrasting Ideas",
        "categoryJpn": "アイデアの対比・逆接",
        "items": [
            {
                "eng": "Despite ...",
                "jpn": "〜にもかかわらず",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Despite the high price, the new smartwatch sold out on its first day.",
                "exampleJpn": "高い価格にもかかわらず、その新しいスマートウォッチは初日に完売しました。"
            },
            {
                "eng": "On the other hand, ...",
                "jpn": "一方で / 他方では",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Fitness trackers motivate people to exercise. On the other hand, checking stats all day can cause stress.",
                "exampleJpn": "フィットネストラッカーは運動のやる気を引き出します。一方で、一日中数値を確認することはストレスの原因にもなります。"
            },
            {
                "eng": "At the same time, ...",
                "jpn": "同時に / その一方で",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Health apps are very convenient. At the same time, we should be careful with our personal data.",
                "exampleJpn": "健康管理アプリはとても便利です。その一方で、個人データの扱いには注意すべきです。"
            },
            {
                "eng": "However, ...",
                "jpn": "しかしながら / とはいえ",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Remote work eliminates commuting time. However, it can make spontaneous teamwork more difficult.",
                "exampleJpn": "リモートワークは通勤時間をなくしてくれます。しかしながら、偶発的なチーム連携をより難しくすることもあります。"
            },
            {
                "eng": "Even though ...",
                "jpn": "〜であるにもかかわらず / たとえ〜でも",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Even though I bought a smart ring, I still forget to get enough sleep on weekdays.",
                "exampleJpn": "スマートリングを買ったにもかかわらず、平日はまだ十分な睡眠をとるのを忘れてしまいます。"
            },
            {
                "eng": "Still, ...",
                "jpn": "それでもやはり / とはいえ",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Tipping can feel confusing for tourists. Still, it is an important part of restaurant culture in some countries.",
                "exampleJpn": "チップは旅行者にとって分かりにくく感じることがあります。それでもやはり、一部の国では外食文化の重要な一部です。"
            },
            {
                "eng": "Although ...",
                "jpn": "〜だけれども / 〜とはいえ",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Although food delivery apps are convenient, extra service fees add up quickly.",
                "exampleJpn": "フードデリバリーアプリは便利だけれども、追加のサービス料があっという間にかさみます。"
            }
        ]
    },
    "3": {
        "category": "Conceding a Point",
        "categoryJpn": "譲歩・相手の意見を一旦認める",
        "items": [
            {
                "eng": "Fair enough, but ...",
                "jpn": "なるほど一理ありますが、〜 / 確かにそうですが、〜",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "Fair enough, but working in the office five days a week would hurt team morale.",
                "exampleJpn": "確かに一理ありますが、週5日の出社にするとチームの士気が下がってしまうでしょう。"
            },
            {
                "eng": "While I agree on ..., ...",
                "jpn": "〜については同意しますが、…",
                "linking": "+ Noun / -ing, then + Clause",
                "formality": "Polite / Formal",
                "exampleEng": "While I agree on the need for security, blocking all external tools slows down our developers.",
                "exampleJpn": "セキュリティの必要性については同意しますが、すべての外部ツールを制限すると開発者の作業が遅くなります。"
            },
            {
                "eng": "You have a good point, but ...",
                "jpn": "いいご指摘ですが、〜",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "You have a good point, but training junior staff is much easier when people sit together.",
                "exampleJpn": "いいご指摘ですが、若手の育成は近くに座っている方がずっとやりやすいです。"
            },
            {
                "eng": "I get that, but ...",
                "jpn": "言いたいことは分かりますが、〜",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "I get that, but not everyone has a quiet room to work from at home.",
                "exampleJpn": "言いたいことは分かりますが、全員が自宅に静かな仕事部屋を持っているわけではありません。"
            },
            {
                "eng": "That may be true, but ...",
                "jpn": "そうかもしれませんが、〜",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "That may be true, but hybrid schedules give employees a much healthier work-life balance.",
                "exampleJpn": "そうかもしれませんが、ハイブリッド勤務の方が社員はより健全なワークライフバランスを保てます。"
            },
            {
                "eng": "Sure, ..., but ...",
                "jpn": "確かに〜ですが、でも…",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "Sure, in-person chats are faster, but online messages leave a clear written record.",
                "exampleJpn": "確かに対面の会話の方が早いですが、オンラインのメッセージには明確な記録が残ります。"
            },
            {
                "eng": "I see your point, though ...",
                "jpn": "おっしゃることは分かりますが、〜",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I see your point, though commuting two hours every day wastes valuable energy.",
                "exampleJpn": "おっしゃることは分かりますが、毎日2時間通勤するのは貴重なエネルギーの無駄になります。"
            }
        ]
    },
    "4": {
        "category": "Giving Reasons & Causes",
        "categoryJpn": "理由・原因を述べる",
        "items": [
            {
                "eng": "Thanks to ...",
                "jpn": "〜のおかげで",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Thanks to cloud backups, we didn’t lose any files when my laptop crashed.",
                "exampleJpn": "クラウドバックアップのおかげで、ノートパソコンが故障したときもファイルを1つも失いませんでした。"
            },
            {
                "eng": "Since ...",
                "jpn": "〜なので / 〜だから",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Since summers have become much hotter, many commuters wear lighter clothes to the office.",
                "exampleJpn": "夏がずっと暑くなったので、多くの通勤者がより涼しい服装で出社しています。"
            },
            {
                "eng": "Now that ...",
                "jpn": "今や〜なので / 〜になったからには",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Now that rainy season has started, trains are much more crowded in the morning.",
                "exampleJpn": "梅雨に入ったので、朝の電車はずっと混雑しています。"
            },
            {
                "eng": "Due to ...",
                "jpn": "〜が原因で / 〜のため",
                "linking": "+ Noun / -ing",
                "formality": "Polite / Formal",
                "exampleEng": "Due to heavy snow, several domestic flights were delayed this morning.",
                "exampleJpn": "大雪のため、今朝はいくつかの国内線が遅延しました。"
            },
            {
                "eng": "Because ...",
                "jpn": "なぜなら〜だから / 〜なので",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I prefer autumn because the air is crisp and comfortable for outdoor walks.",
                "exampleJpn": "空気が爽やかで屋外の散歩に心地よいので、私は秋が好きです。"
            },
            {
                "eng": "Given that ...",
                "jpn": "〜ということを考慮すると / 〜なので",
                "linking": "+ Clause",
                "formality": "Polite / Formal",
                "exampleEng": "Given that energy costs are rising, better office insulation is a smart investment.",
                "exampleJpn": "光熱費が上昇していることを考慮すると、オフィスの断熱性を高めるのは賢明な投資です。"
            },
            {
                "eng": "Because of ...",
                "jpn": "〜のせいで / 〜のために",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Many employees feel drained in June because of the high humidity.",
                "exampleJpn": "高い湿度のせいで、6月は多くの社員が疲れを感じます。"
            }
        ]
    },
    "5": {
        "category": "Showing Results & Effects",
        "categoryJpn": "結果・影響を述べる",
        "items": [
            {
                "eng": "That’s why ...",
                "jpn": "そういうわけで〜 / だから〜なのです",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "Long flights release a huge amount of carbon. That’s why our team switched to quarterly video summits.",
                "exampleJpn": "長距離フライトは大量の二酸化炭素を排出します。だから私たちのチームは四半期ごとのビデオ会議に切り替えました。"
            },
            {
                "eng": "..., which means (that) ...",
                "jpn": "…、つまり〜ということです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "We chose a hotel right next to the venue, which means we won’t need taxis at all.",
                "exampleJpn": "会場の真横のホテルを選んだので、つまりタクシーを一切使う必要がありません。"
            },
            {
                "eng": "Therefore, ...",
                "jpn": "したがって / それゆえに",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Rail travel produces far fewer emissions than flying. Therefore, our company encourages taking the bullet train.",
                "exampleJpn": "鉄道移動は飛行機よりも排出量がはるかに少ないです。したがって、当社では新幹線の利用を推奨しています。"
            },
            {
                "eng": "Because of this, ...",
                "jpn": "このため / これが理由で",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Clients now care deeply about sustainability. Because of this, green travel policies help win contracts.",
                "exampleJpn": "現在、顧客は持続可能性を非常に重視しています。このため、環境に配慮した出張規定は契約獲得に役立ちます。"
            },
            {
                "eng": "..., so ...",
                "jpn": "…、だから〜",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "One-day overseas trips are exhausting and wasteful, so we combine several client visits into one trip.",
                "exampleJpn": "日帰りに近い海外出張は疲れる上に無駄が多いので、複数の顧客訪問を1回の出張にまとめています。"
            },
            {
                "eng": "For this reason, ...",
                "jpn": "このような理由から",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Paper brochures are usually thrown away after conferences. For this reason, we switched to QR codes.",
                "exampleJpn": "紙のパンフレットはたいていカンファレンス後に捨てられてしまいます。このような理由から、当社はQRコードに切り替えました。"
            },
            {
                "eng": "As a result, ...",
                "jpn": "その結果として",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "We cut unnecessary domestic flights in half. As a result, we saved both money and carbon emissions.",
                "exampleJpn": "不要な国内線フライトを半分に減らしました。その結果として、経費と二酸化炭素排出量の両方を削減できました。"
            }
        ]
    },
    "6": {
        "category": "Expressing Purpose & Goals",
        "categoryJpn": "目的・目標を表す",
        "items": [
            {
                "eng": "So I can / could ...",
                "jpn": "〜できるように",
                "linking": "+ Base Verb",
                "formality": "Casual",
                "exampleEng": "I started taking an online Python course so I can automate my weekly reports.",
                "exampleJpn": "週次レポートを自動化できるように、オンラインのPython講座を受講し始めました。"
            },
            {
                "eng": "In order to ...",
                "jpn": "〜するために",
                "linking": "+ Base Verb",
                "formality": "Polite / Formal",
                "exampleEng": "In order to stay competitive in IT, engineers need to keep learning new skills.",
                "exampleJpn": "IT業界で競争力を維持するためには、エンジニアは新しいスキルを学び続ける必要があります。"
            },
            {
                "eng": "Just to make sure (that) ...",
                "jpn": "念のため〜を確認するために / 確実に〜するように",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I review my flashcards on the train just to make sure that I don’t forget new vocabulary.",
                "exampleJpn": "新しい単語を忘れないよう確実に定着させるために、電車の中でフラッシュカードを復習しています。"
            },
            {
                "eng": "For ...",
                "jpn": "〜のために / 〜目的で",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Our company provides a yearly budget for buying books and taking certification exams.",
                "exampleJpn": "当社では書籍の購入や資格試験の受験のために年間予算を支給しています。"
            },
            {
                "eng": "To ...",
                "jpn": "〜するために",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "Many mid-career professionals attend evening workshops to expand their career options.",
                "exampleJpn": "多くの中堅ビジネスパーソンが、キャリアの選択肢を広げるために夜間のワークショップに参加しています。"
            },
            {
                "eng": "The main goal is to ...",
                "jpn": "主な目標は〜することです",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "When we run internal study groups, the main goal is to share practical know-how across teams.",
                "exampleJpn": "社内勉強会を開催する際、主な目標はチーム間で実践的なノウハウを共有することです。"
            },
            {
                "eng": "So that ...",
                "jpn": "〜できるように / 〜するために",
                "linking": "+ Clause (with can / could / will)",
                "formality": "Neutral",
                "exampleEng": "Recorded lectures are uploaded every Friday so that busy employees can study at their own pace.",
                "exampleJpn": "忙しい社員が自分のペースで学習できるように、録画された講義が毎週金曜日にアップロードされます。"
            }
        ]
    },
    "7": {
        "category": "Setting Conditions",
        "categoryJpn": "条件を設定する",
        "items": [
            {
                "eng": "Depending on ...",
                "jpn": "〜次第で / 〜によって",
                "linking": "+ Noun / wh-Clause",
                "formality": "Neutral",
                "exampleEng": "Depending on how strong the typhoon is, the company might close the office tomorrow.",
                "exampleJpn": "台風の勢力がどれほど強いかに応じて、会社は明日オフィスを閉鎖するかもしれません。"
            },
            {
                "eng": "Unless ...",
                "jpn": "〜でない限り",
                "linking": "+ Affirmative Clause",
                "formality": "Neutral",
                "exampleEng": "Emergency drills aren’t very effective unless everyone takes them seriously.",
                "exampleJpn": "全員が真剣に取り組まない限り、防災訓練はあまり効果がありません。"
            },
            {
                "eng": "Only if ...",
                "jpn": "〜の場合に限り",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Trains will resume normal service only if safety inspections are completed.",
                "exampleJpn": "安全点検が完了した場合に限り、電車は通常運行を再開します。"
            },
            {
                "eng": "As long as ...",
                "jpn": "〜である限り / 〜さえすれば",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "As long as we keep backup servers in another region, our service can stay online during storms.",
                "exampleJpn": "別の地域にバックアップサーバーを維持している限り、嵐の間もサービスを稼働させ続けられます。"
            },
            {
                "eng": "If ...",
                "jpn": "もし〜なら",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "If the power goes out at home, a portable battery can keep your phone charged for days.",
                "exampleJpn": "もし自宅が停電しても、ポータブル電源があれば数日間スマホを充電し続けられます。"
            },
            {
                "eng": "In case ...",
                "jpn": "〜に備えて / 万が一〜の場合には",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I always keep extra water and snacks under my desk in case an earthquake stops the trains.",
                "exampleJpn": "地震で電車が止まった場合に備えて、私はいつもデスクの下に予備の水と軽食を置いています。"
            },
            {
                "eng": "Even if ...",
                "jpn": "たとえ〜だとしても",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Even if weather forecasts look calm in the morning, sudden heavy rain can hit in the evening.",
                "exampleJpn": "たとえ朝の天気予報が穏やかそうに見えても、夕方に突然の豪雨が降ることがあります。"
            }
        ]
    },
    "8": {
        "category": "Explaining Methods & Means",
        "categoryJpn": "手段・方法を説明する",
        "items": [
            {
                "eng": "With / Without ...",
                "jpn": "〜を使って / 〜なしで",
                "linking": "+ Noun",
                "formality": "Neutral",
                "exampleEng": "With interactive quizzes, students stay much more focused than in one-way lectures.",
                "exampleJpn": "双方向のクイズを使うことで、受講生は一方通行の講義よりもずっと集中力を保てます。"
            },
            {
                "eng": "Using ...",
                "jpn": "〜を使って",
                "linking": "+ Noun",
                "formality": "Neutral",
                "exampleEng": "Using spaced-repetition apps is one of the fastest ways to memorize technical terms.",
                "exampleJpn": "間隔反復アプリを使うことは、専門用語を暗記する最も早い方法の一つです。"
            },
            {
                "eng": "Via ...",
                "jpn": "〜経由で / 〜を通じて",
                "linking": "+ Noun",
                "formality": "Neutral",
                "exampleEng": "Students can submit assignments and ask questions directly via the learning portal.",
                "exampleJpn": "受講生は学習ポータル経由で直接課題の提出や質問ができます。"
            },
            {
                "eng": "By ...",
                "jpn": "〜することによって",
                "linking": "+ -ing",
                "formality": "Neutral",
                "exampleEng": "I improved my listening skills by shadowing short English podcasts every morning.",
                "exampleJpn": "毎朝短い英語のポッドキャストをシャドーイングすることによって、リスニング力を伸ばしました。"
            },
            {
                "eng": "With the help of ...",
                "jpn": "〜の助けを借りて",
                "linking": "+ Noun",
                "formality": "Neutral",
                "exampleEng": "With the help of an experienced tutor, she passed the cloud certification exam on her first try.",
                "exampleJpn": "経験豊富な講師の助けを借りて、彼女はクラウド資格試験に一発で合格しました。"
            },
            {
                "eng": "By using ...",
                "jpn": "〜を活用することで",
                "linking": "+ Noun",
                "formality": "Neutral",
                "exampleEng": "By using shared digital whiteboards, remote learners can brainstorm together in real time.",
                "exampleJpn": "共有デジタルホワイトボードを活用することで、オンライン受講生もリアルタイムで一緒にアイデア出しができます。"
            },
            {
                "eng": "Through ...",
                "jpn": "〜を通して / 〜によって",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Most engineers learn best through hands-on projects rather than reading thick manuals.",
                "exampleJpn": "ほとんどのエンジニアは、分厚いマニュアルを読むよりも実践的なプロジェクトを通して最もよく学びます。"
            }
        ]
    },
    "9": {
        "category": "Sequencing & Ordering Ideas",
        "categoryJpn": "順序・手順を整理する",
        "items": [
            {
                "eng": "First of all, ...",
                "jpn": "まず第一に",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "First of all, new hires should get access to all their team channels on day one.",
                "exampleJpn": "まず第一に、新入社員は初日にすべてのチームチャンネルへアクセスできるようにすべきです。"
            },
            {
                "eng": "To begin with, ...",
                "jpn": "手始めに / まず最初に",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "To begin with, we give every newcomer a relaxed office tour and introduce them to nearby teams.",
                "exampleJpn": "まず最初に、すべての新入社員にリラックスしたオフィス案内を行い、近くのチームに紹介します。"
            },
            {
                "eng": "After that, ...",
                "jpn": "その後に",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "New engineers set up their laptops in the morning. After that, they join a welcome lunch.",
                "exampleJpn": "新しいエンジニアは午前中にPCのセットアップを行います。その後に、歓迎ランチに参加します。"
            },
            {
                "eng": "At the same stage, ...",
                "jpn": "同じ段階で",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "HR explains company benefits during week one. At the same stage, IT reviews security rules.",
                "exampleJpn": "1週目に人事が福利厚生を説明します。同じ段階で、IT部門がセキュリティ規則を確認します。"
            },
            {
                "eng": "Meanwhile, ...",
                "jpn": "その間に / 一方で",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Trainees practice on sample tasks during week two. Meanwhile, their mentors check in daily.",
                "exampleJpn": "研修生は2週目にサンプル課題で練習します。その間、メンターが毎日状況を確認します。"
            },
            {
                "eng": "Eventually, ...",
                "jpn": "やがて / 最終的には",
                "linking": "Sentence Linker / Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "Everyone feels nervous in a new job, but eventually the daily workflow becomes second nature.",
                "exampleJpn": "新しい職場では誰もが緊張しますが、やがて日々の業務の流れが自然と身につきます。"
            },
            {
                "eng": "Finally, ...",
                "jpn": "最後に / ついに",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Finally, at the end of the first month, we hold a casual feedback session with the manager.",
                "exampleJpn": "最後に、1ヶ月目の終わりにマネージャーとのカジュアルなフィードバック面談を行います。"
            }
        ]
    },
    "10": {
        "category": "Time & Long-Term Perspective",
        "categoryJpn": "時間軸・長期的視点で述べる",
        "items": [
            {
                "eng": "At first, ...",
                "jpn": "最初は / 初めのうちは",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "At first, installing major OS updates feels annoying because it interrupts your work.",
                "exampleJpn": "最初は、大規模なOSのアップデートは作業が中断されるので面倒に感じます。"
            },
            {
                "eng": "Right away",
                "jpn": "今すぐに / 直ちに",
                "linking": "End of Clause",
                "formality": "Casual",
                "exampleEng": "I rarely install brand-new updates right away because early versions sometimes have bugs.",
                "exampleJpn": "初期バージョンにはバグがあることもあるため、最新のアップデートをすぐにインストールすることはめったにありません。"
            },
            {
                "eng": "In the short term, ...",
                "jpn": "短期的には",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "In the short term, redesigning a user interface often confuses loyal users.",
                "exampleJpn": "短期的には、ユーザーインターフェースの刷新は既存ユーザーを混乱させることがよくあります。"
            },
            {
                "eng": "In the long run, ...",
                "jpn": "長い目で見れば / 長期的には",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "In the long run, regular security patches save companies from costly data breaches.",
                "exampleJpn": "長い目で見れば、定期的なセキュリティパッチは多額の損害を伴う情報漏洩から企業を守ってくれます。"
            },
            {
                "eng": "Over time, ...",
                "jpn": "時間が経つにつれて",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Over time, older smartphones slow down as new apps demand more memory.",
                "exampleJpn": "時間が経つにつれて、新しいアプリがより多くのメモリを必要とするため古いスマホは動作が遅くなります。"
            },
            {
                "eng": "Sooner or later, ...",
                "jpn": "遅かれ早かれ / いずれは",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Sooner or later, every company has to upgrade its legacy software.",
                "exampleJpn": "遅かれ早かれ、どの企業も古いシステムをアップグレードしなければなりません。"
            },
            {
                "eng": "Ultimately, ...",
                "jpn": "最終的には / 結局のところ",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Ultimately, software updates should make daily tasks simpler, not more complicated.",
                "exampleJpn": "最終的には、ソフトウェアの更新は日々の業務をより複雑にするのではなく、よりシンプルにするべきです。"
            }
        ]
    },
    "11": {
        "category": "Giving Examples",
        "categoryJpn": "具体例を挙げる",
        "items": [
            {
                "eng": "..., including ...",
                "jpn": "…、〜を含めて",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Documentaries cover important global topics, including climate change and wildlife protection.",
                "exampleJpn": "ドキュメンタリーは、気候変動や野生動物の保護を含め、重要な世界的テーマを扱います。"
            },
            {
                "eng": "For instance, ...",
                "jpn": "例えば",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Foreign dramas teach us about daily customs. For instance, Korean shows often highlight family meals.",
                "exampleJpn": "海外ドラマは日常の習慣を教えてくれます。例えば、韓国の番組では家族での食事がよく描かれます。"
            },
            {
                "eng": "A good example of this is ...",
                "jpn": "この良い例は〜です",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Hit movies can boost local tourism. A good example of this is filming locations in New Zealand.",
                "exampleJpn": "ヒット映画は地域の観光を活性化させます。この良い例がニュージーランドのロケ地です。"
            },
            {
                "eng": "..., like ...",
                "jpn": "…、例えば〜のような",
                "linking": "+ Noun / -ing",
                "formality": "Casual",
                "exampleEng": "Watching uplifting movies, like sports dramas, always motivates me before a big week.",
                "exampleJpn": "スポーツドラマのような前向きになれる映画を観ると、忙しい週の前にいつもやる気が出ます。"
            },
            {
                "eng": "For example, ...",
                "jpn": "例えば",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Too much screen time affects our health. For example, late-night streaming can ruin sleep quality.",
                "exampleJpn": "長時間の画面視聴は健康に影響します。例えば、深夜の動画視聴は睡眠の質を下げてしまいます。"
            },
            {
                "eng": "Take ..., for example.",
                "jpn": "例えば〜を例に挙げてみましょう。",
                "linking": "Insert Noun",
                "formality": "Neutral",
                "exampleEng": "Shows can spark real social debates. Take recent workplace dramas, for example.",
                "exampleJpn": "番組が現実の社会的議論を巻き起こすことがあります。例えば最近の職場ドラマを例に挙げてみましょう。"
            },
            {
                "eng": "..., such as ...",
                "jpn": "…、〜などの",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Streaming platforms offer helpful features, such as dual subtitles for language learners.",
                "exampleJpn": "配信プラットフォームは、語学学習者向けの同時字幕などの便利な機能を提供しています。"
            }
        ]
    },
    "12": {
        "category": "Clarifying & Rephrasing",
        "categoryJpn": "言い換え・明確化",
        "items": [
            {
                "eng": "Simply put, ...",
                "jpn": "簡単に言うと / 要するに",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Simply put, standardized tests measure test-taking speed rather than real creativity.",
                "exampleJpn": "簡単に言うと、共通テストは本来の創造性ではなく問題を解く速さを測っています。"
            },
            {
                "eng": "..., or rather, ...",
                "jpn": "…、というよりむしろ〜",
                "linking": "+ Noun / Corrected Phrase",
                "formality": "Neutral",
                "exampleEng": "Students aren’t lazy, or rather, they are exhausted from memorizing endless facts.",
                "exampleJpn": "生徒たちは怠けているのではなく、というよりむしろ膨大な知識の暗記で疲れ切っているのです。"
            },
            {
                "eng": "Basically, ...",
                "jpn": "要するに / 基本的に",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Basically, one bad exam day shouldn’t decide a student’s entire future.",
                "exampleJpn": "要するに、たった1日の試験の不調で生徒の将来すべてが決まるべきではありません。"
            },
            {
                "eng": "To clarify, ...",
                "jpn": "誤解のないように言うと / 明確にすると",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "To clarify, I’m not against exams completely—I just think project work should count too.",
                "exampleJpn": "誤解のないように言うと、私は試験自体に全面反対なのではなく、プロジェクト課題も評価に入れるべきだと思うのです。"
            },
            {
                "eng": "In other words, ...",
                "jpn": "言い換えれば / つまり",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Employers want problem solvers. In other words, practical skills matter more than test scores.",
                "exampleJpn": "企業は問題解決ができる人材を求めています。言い換えれば、テストの点数より実践的なスキルの方が重要なのです。"
            },
            {
                "eng": "What I mean is (that) ...",
                "jpn": "私が言いたいのは〜ということです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "What I mean is that fair grading is important, even if written exams aren’t perfect.",
                "exampleJpn": "私が言いたいのは、筆記試験が完璧ではないとしても、公平な採点基準は重要だということです。"
            },
            {
                "eng": "I mean, ...",
                "jpn": "というか / つまりその",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Some people freeze up during big tests. I mean, I used to get stomachaches before finals.",
                "exampleJpn": "大きな試験になると頭が真っ白になる人もいます。というか、私も期末試験の前よくお腹が痛くなっていました。"
            }
        ]
    },
    "13": {
        "category": "Focusing & Specifying",
        "categoryJpn": "焦点を絞る・具体的に述べる",
        "items": [
            {
                "eng": "Mostly ...",
                "jpn": "主に〜 / 大部分は〜",
                "linking": "Mid-Sentence / + Phrase",
                "formality": "Casual",
                "exampleEng": "On weekdays, I eat mostly home-cooked vegetables and grilled fish.",
                "exampleJpn": "平日は、主に自炊した野菜や焼き魚を食べています。"
            },
            {
                "eng": "..., in particular.",
                "jpn": "…、とりわけ / 特に。",
                "linking": "End of Phrase / Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Plant-based menus have become much more popular—among younger diners, in particular.",
                "exampleJpn": "植物由来のメニューは以前よりずっと人気が高まっています。とりわけ若い世代の間で顕著です。"
            },
            {
                "eng": "Strictly speaking, ...",
                "jpn": "厳密に言うと",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Strictly speaking, 'low-calorie' doesn’t always mean a meal is nutritious.",
                "exampleJpn": "厳密に言うと、「低カロリー」だからといって必ずしも栄養バランスが良いとは限りません。"
            },
            {
                "eng": "..., especially ...",
                "jpn": "…、特に〜",
                "linking": "+ Noun / Phrase / Clause",
                "formality": "Neutral",
                "exampleEng": "Skipping lunch hurts my concentration, especially when I have afternoon meetings.",
                "exampleJpn": "昼食を抜くと集中力が落ちます。特に午後に会議があるときはなおさらです。"
            },
            {
                "eng": "Focusing on ..., ...",
                "jpn": "〜に焦点を当てると、…",
                "linking": "+ Noun / -ing, then + Clause",
                "formality": "Neutral",
                "exampleEng": "Focusing on protein and fiber, you can stay full longer without snacking on sweets.",
                "exampleJpn": "タンパク質と食物繊維に焦点を当てると、甘いお菓子をつままずに満腹感を長く保てます。"
            },
            {
                "eng": "Specifically, ...",
                "jpn": "具体的には",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Many restaurants now label allergens clearly. Specifically, they list wheat, dairy, and nuts.",
                "exampleJpn": "今は多くのレストランがアレルゲンを明確に表示しています。具体的には、小麦・乳製品・ナッツ類を記載しています。"
            },
            {
                "eng": "Mainly ...",
                "jpn": "主に〜",
                "linking": "Mid-Sentence / + Phrase",
                "formality": "Neutral",
                "exampleEng": "I switched to herbal tea in the afternoon mainly to sleep better at night.",
                "exampleJpn": "主に夜の睡眠の質を上げるために、午後はハーブティーに切り替えました。"
            }
        ]
    },
    "14": {
        "category": "Emphasizing Key Points",
        "categoryJpn": "重要ポイントを強調する",
        "items": [
            {
                "eng": "The bottom line is (that) ...",
                "jpn": "要するに一番大事なのは〜だ / 結論としては〜",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "The bottom line is that employees perform better when they feel psychologically safe.",
                "exampleJpn": "結論として一番大事なのは、心理的安全性があるときに社員はより高いパフォーマンスを発揮するということです。"
            },
            {
                "eng": "It’s crucial that ...",
                "jpn": "〜することが極めて重要です",
                "linking": "+ Clause",
                "formality": "Polite / Formal",
                "exampleEng": "It’s crucial that managers notice early signs of burnout on their teams.",
                "exampleJpn": "マネージャーがチームの燃え尽き症候群の初期サインに気づくことが極めて重要です。"
            },
            {
                "eng": "I’d like to highlight ...",
                "jpn": "〜を強調したいと思います",
                "linking": "+ Noun / that-Clause",
                "formality": "Polite / Formal",
                "exampleEng": "I’d like to highlight the importance of disconnecting from work messages after hours.",
                "exampleJpn": "業務時間外に仕事のメッセージから離れることの重要性を強調したいと思います。"
            },
            {
                "eng": "Above all, ...",
                "jpn": "何よりもまず / とりわけ",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Flexible hours and fair pay matter, but above all, people need a supportive boss.",
                "exampleJpn": "柔軟な勤務時間や適正な給与も大切ですが、何よりもまず、支えてくれる上司が必要です。"
            },
            {
                "eng": "Keep in mind that ...",
                "jpn": "〜ということを念頭に置いておきましょう",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Keep in mind that everyone handles workplace pressure differently.",
                "exampleJpn": "職場のプレッシャーへの対処法は人それぞれ異なるということを念頭に置いておきましょう。"
            },
            {
                "eng": "The main point is (that) ...",
                "jpn": "要点は〜ということです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "The main point is that taking paid leave should be encouraged, not judged.",
                "exampleJpn": "要点は、有給休暇の取得は批判されるのではなく推奨されるべきだということです。"
            },
            {
                "eng": "It’s essential to ...",
                "jpn": "〜することが不可欠です",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "It’s essential to take short breaks away from your screen every couple of hours.",
                "exampleJpn": "2時間ごとに画面から離れて短い休憩をとることが不可欠です。"
            }
        ]
    },
    "15": {
        "category": "Generalizing",
        "categoryJpn": "一般化する・全体傾向を述べる",
        "items": [
            {
                "eng": "Typically, ...",
                "jpn": "通常は / 一般的には",
                "linking": "Sentence Linker / Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "Typically, people notice a person’s smile and posture within the first few seconds.",
                "exampleJpn": "通常、人は最初の数秒以内に相手の笑顔や姿勢に気づきます。"
            },
            {
                "eng": "For the most part, ...",
                "jpn": "大部分は / おおむね",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "For the most part, smart business-casual clothes work well in modern IT offices.",
                "exampleJpn": "おおむね、現代のITオフィスでは清潔感のあるビジネスカジュアルが適しています。"
            },
            {
                "eng": "In general, ...",
                "jpn": "一般的に / 概して",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "In general, calm and attentive listeners leave a very trustworthy first impression.",
                "exampleJpn": "一般的に、落ち着いて熱心に話を聞く人はとても信頼できる第一印象を残します。"
            },
            {
                "eng": "Normally, ...",
                "jpn": "普段は / 普通は",
                "linking": "Sentence Linker / Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "Normally, I turn on my camera a minute early to check my lighting before a client call.",
                "exampleJpn": "普段は、クライアントとの通話前に照明を確認するため1分早くカメラをオンにします。"
            },
            {
                "eng": "Generally, ...",
                "jpn": "一般的に / たいてい",
                "linking": "Sentence Linker / Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "People generally feel more relaxed when the host greets them warmly at reception.",
                "exampleJpn": "ホストが受付で温かく迎えてくれると、たいていの人はよりリラックスできます。"
            },
            {
                "eng": "On the whole, ...",
                "jpn": "全体として見れば / 概して",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "On the whole, reliability matters much more than wearing an expensive suit.",
                "exampleJpn": "全体として見れば、高価なスーツを着ることよりも信頼性の方がはるかに重要です。"
            },
            {
                "eng": "Usually, ...",
                "jpn": "たいていは / 普段は",
                "linking": "Sentence Linker / Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "Usually, a quick polite apology is enough to fix a minor misunderstanding.",
                "exampleJpn": "たいていは、素早く丁寧に謝れば小さな誤解は十分に解消できます。"
            }
        ]
    },
    "16": {
        "category": "Comparing & Showing Differences",
        "categoryJpn": "比較・違いを示す",
        "items": [
            {
                "eng": "In the same way, ...",
                "jpn": "同じように / 同様に",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Designers care deeply about clean layouts. In the same way, developers care about clean code.",
                "exampleJpn": "デザイナーは整理されたレイアウトを大切にします。同じように、開発者はきれいなコードを大切にします。"
            },
            {
                "eng": "Just like ...",
                "jpn": "ちょうど〜と同じように",
                "linking": "+ Noun / Clause",
                "formality": "Casual",
                "exampleEng": "Just like macOS, modern Linux desktops are surprisingly easy for beginners to set up.",
                "exampleJpn": "macOSと同じように、最近のLinuxデスクトップは初心者でも驚くほど簡単に設定できます。"
            },
            {
                "eng": "Different from ...",
                "jpn": "〜とは違って",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Different from mobile OS platforms, desktop systems make multitasking across windows effortless.",
                "exampleJpn": "モバイルOSとは違って、デスクトップ環境では複数ウィンドウでのマルチタスクが簡単に行えます。"
            },
            {
                "eng": "Compared to ...",
                "jpn": "〜と比べると",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Compared to Windows, Mac laptops tend to have longer battery life out of the box.",
                "exampleJpn": "Windowsと比べると、MacのノートPCは購入直後からバッテリー持ちが長い傾向があります。"
            },
            {
                "eng": "Unlike ...",
                "jpn": "〜とは異なり",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Unlike closed ecosystems, open-source software lets you customize almost everything.",
                "exampleJpn": "閉じたエコシステムとは異なり、オープンソースソフトウェアはほぼすべてをカスタマイズできます。"
            },
            {
                "eng": "Similar to ...",
                "jpn": "〜と同様に / 〜と似て",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Similar to choosing a smartphone, picking an OS depends on the apps you use daily.",
                "exampleJpn": "スマホ選びと同様に、OS選びも日常的に使うアプリによって決まります。"
            },
            {
                "eng": "Similarly, ...",
                "jpn": "同様に",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Cloud storage syncs your photos automatically. Similarly, browser profiles keep bookmarks in sync.",
                "exampleJpn": "クラウドストレージは写真を自動同期します。同様に、ブラウザのプロファイルもブックマークを同期してくれます。"
            }
        ]
    },
    "17": {
        "category": "Making Exceptions",
        "categoryJpn": "例外を述べる",
        "items": [
            {
                "eng": "Other than ...",
                "jpn": "〜以外は",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Other than urgent security incidents, our team makes major decisions together.",
                "exampleJpn": "緊急のセキュリティ障害以外は、私たちのチームでは重要な決定を全員で行います。"
            },
            {
                "eng": "Excluding ...",
                "jpn": "〜を除いて",
                "linking": "+ Noun / -ing",
                "formality": "Polite / Formal",
                "exampleEng": "Excluding budget approvals, squad leaders have full authority over daily sprint tasks.",
                "exampleJpn": "予算承認を除いて、スクワッドリーダーは日々のスプリント業務に関する全権限を持っています。"
            },
            {
                "eng": "Except for ...",
                "jpn": "〜を除けば",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Everyone voted for the new design except for two members from QA.",
                "exampleJpn": "QAチームの2名を除けば、全員が新しいデザイン案に賛成票を投じました。"
            },
            {
                "eng": "Regardless of ...",
                "jpn": "〜にかかわらず",
                "linking": "+ Noun / wh-Clause",
                "formality": "Polite / Formal",
                "exampleEng": "Regardless of job title, anyone can raise concerns if the data looks risky.",
                "exampleJpn": "役職にかかわらず、データにリスクが見られる場合は誰でも懸念を提起できます。"
            },
            {
                "eng": "..., except (that) ...",
                "jpn": "…、ただ〜という点を除けば",
                "linking": "+ Noun / that-Clause",
                "formality": "Neutral",
                "exampleEng": "Consensus decision-making builds strong buy-in, except that it can be slow in a crisis.",
                "exampleJpn": "合意形成型の意思決定は高い納得感を生みますが、ただ緊急時には時間がかかるという難点があります。"
            },
            {
                "eng": "Aside from ...",
                "jpn": "〜は別として / 〜を除いて",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Aside from minor scheduling issues, the product launch went smoothly.",
                "exampleJpn": "ちょっとした日程調整の問題は別として、製品のローンチは順調に進みました。"
            },
            {
                "eng": "Apart from ...",
                "jpn": "〜を除けば / 〜のほかに",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Apart from customer surveys, we also check real usage logs before changing features.",
                "exampleJpn": "顧客アンケートのほかに、機能を変更する前には実際の利用ログも確認しています。"
            }
        ]
    },
    "18": {
        "category": "Ending Lists",
        "categoryJpn": "列挙を締めくくる",
        "items": [
            {
                "eng": "..., to name a few.",
                "jpn": "…など（ほんの数例を挙げると）。",
                "linking": "End of List",
                "formality": "Neutral",
                "exampleEng": "Eco-friendly habits include bringing a reusable bottle, unplugging chargers, and biking, to name a few.",
                "exampleJpn": "エコな習慣には、マイボトルの持参や充電器のプラグを抜くこと、自転車移動などがあります。"
            },
            {
                "eng": "... and things like that.",
                "jpn": "…などなど / …といったもの。",
                "linking": "End of List",
                "formality": "Casual",
                "exampleEng": "I try to recycle glass jars, cardboard boxes, old batteries, and things like that.",
                "exampleJpn": "空き瓶や段ボール箱、古い乾電池といったものをなるべくリサイクルするようにしています。"
            },
            {
                "eng": "... and the list goes on.",
                "jpn": "…など、挙げればきりがありません。",
                "linking": "End of List",
                "formality": "Casual",
                "exampleEng": "Single-use plastics show up in coffee lids, lunch wrappers, grocery bags, and the list goes on.",
                "exampleJpn": "使い捨てプラスチックはコーヒーの蓋やお弁当の包装、レジ袋など、挙げればきりがありません。"
            },
            {
                "eng": "... et cetera (etc.).",
                "jpn": "…など（エトセトラ）。",
                "linking": "End of List",
                "formality": "Neutral",
                "exampleEng": "Our office cut waste by switching to digital invoices, refillable pens, recycled paper, etc.",
                "exampleJpn": "うちのオフィスは電子請求書や詰め替え式のペン、再生紙などに切り替えてゴミを減らしました。"
            },
            {
                "eng": "..., among other things.",
                "jpn": "…など（他にもいろいろありますが）。",
                "linking": "End of List",
                "formality": "Neutral",
                "exampleEng": "Solar panels, LED lighting, and smart thermostats, among other things, lowered our electricity bill.",
                "exampleJpn": "太陽光パネルやLED照明、スマート温度計などのおかげで、電気代が下がりました。"
            },
            {
                "eng": "... and so on.",
                "jpn": "…など。",
                "linking": "End of List",
                "formality": "Neutral",
                "exampleEng": "Secondhand apps are great for buying furniture, jackets, textbooks, and so on.",
                "exampleJpn": "フリマアプリは家具やジャケット、参考書などを買うのにとても便利です。"
            },
            {
                "eng": "... and that sort of thing.",
                "jpn": "…やそういった類いのもの。",
                "linking": "End of List",
                "formality": "Casual",
                "exampleEng": "At weekend flea markets, people swap vintage clothes, handmade crafts, and that sort of thing.",
                "exampleJpn": "週末のフリーマーケットでは、古着やハンドメイド雑貨やそういった類いのものを交換し合っています。"
            }
        ]
    },
    "19": {
        "category": "Summarizing & Concluding",
        "categoryJpn": "要約・結論を述べる",
        "items": [
            {
                "eng": "In short, ...",
                "jpn": "手短に言うと / 要するに",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "In short, subscription software lowers upfront costs but requires careful budget tracking.",
                "exampleJpn": "要するに、サブスク型ソフトは初期費用を抑えられますが、丁寧な予算管理が必要です。"
            },
            {
                "eng": "All in all, ...",
                "jpn": "全体として / 総合的に見て",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "All in all, cloud tools make collaboration much smoother for distributed teams.",
                "exampleJpn": "総合的に見て、クラウドツールは拠点の離れたチームの共同作業をずっとスムーズにします。"
            },
            {
                "eng": "In summary, ...",
                "jpn": "要約すると",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "In summary, automatic updates and cloud backups justify the monthly fee for business users.",
                "exampleJpn": "要約すると、自動更新とクラウドバックアップがあることで法人利用の月額料金は十分に元が取れます。"
            },
            {
                "eng": "In conclusion, ...",
                "jpn": "結論として",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "In conclusion, companies should audit unused SaaS licenses at least twice a year.",
                "exampleJpn": "結論として、企業は少なくとも年に2回は未使用のSaaSライセンスを棚卸しすべきです。"
            },
            {
                "eng": "To sum up, ...",
                "jpn": "まとめると",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "To sum up, I prefer one-time purchases for personal hobbies and subscriptions for work tools.",
                "exampleJpn": "まとめると、個人の趣味には買い切り型を、仕事用ツールにはサブスク型を私は好みます。"
            },
            {
                "eng": "To recap, ...",
                "jpn": "振り返ると / おさらいすると",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "To recap, pricing, data privacy, and vendor lock-in are our three main concerns.",
                "exampleJpn": "おさらいすると、価格・データプライバシー・ベンダーロックインが主な3つの懸念点です。"
            },
            {
                "eng": "Overall, ...",
                "jpn": "全体的に見て",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Overall, modern SaaS platforms save our IT support team hours of manual maintenance.",
                "exampleJpn": "全体的に見て、最新のSaaSプラットフォームは社内ITサポートの手作業の保守時間を何時間も削減してくれます。"
            }
        ]
    },
    "20": {
        "category": "Stating an Opinion",
        "categoryJpn": "自分の意見を述べる",
        "items": [
            {
                "eng": "It seems to me that ...",
                "jpn": "私には〜のように思えます",
                "linking": "+ Clause",
                "formality": "Polite / Formal",
                "exampleEng": "It seems to me that asking a warm, simple question is the easiest way to break the ice.",
                "exampleJpn": "温かくシンプルな質問をすることが、場を和ませる一番簡単な方法のように思えます。"
            },
            {
                "eng": "Personally, I think / feel ...",
                "jpn": "個人的には、〜と思います／感じます",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Personally, I feel much more comfortable talking to strangers in small groups than in big crowds.",
                "exampleJpn": "個人的には、大人数の場よりも少人数のグループの方が初対面の人とずっと話しやすいと感じます。"
            },
            {
                "eng": "From my point of view, ...",
                "jpn": "私の視点からすると",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "From my point of view, listening carefully matters more than telling clever stories.",
                "exampleJpn": "私の視点からすると、気の利いた話をするよりも注意深く耳を傾けることの方が大切です。"
            },
            {
                "eng": "I think (that) ...",
                "jpn": "〜だと思います",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I think that talking about local food or travel is the safest topic at networking events.",
                "exampleJpn": "交流会では、地元の食べ物や旅行について話すのが一番無難な話題だと思います。"
            },
            {
                "eng": "If you ask me, ...",
                "jpn": "私に言わせれば / 個人的には",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "If you ask me, a genuine smile puts people at ease faster than any formal greeting.",
                "exampleJpn": "私に言わせれば、どんな形式的な挨拶よりも心からの笑顔の方が相手を早く安心させます。"
            },
            {
                "eng": "As I see it, ...",
                "jpn": "私の見方では",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "As I see it, networking is about building real trust, not just collecting business cards.",
                "exampleJpn": "私の見方では、人脈作りとは単に名刺を集めることではなく本当の信頼を築くことです。"
            },
            {
                "eng": "In my opinion, ...",
                "jpn": "私の意見では",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "In my opinion, you should avoid personal questions about age or salary when first meeting someone.",
                "exampleJpn": "私の意見では、初対面のときには年齢や給与などの個人的な質問は避けるべきです。"
            }
        ]
    },
    "21": {
        "category": "Speaking Frankly & Correcting Misconceptions",
        "categoryJpn": "率直に述べる・誤解を正す",
        "items": [
            {
                "eng": "Actually, ...",
                "jpn": "実は / 実際には",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "People think quiet members dislike teamwork. Actually, many introverts love focused one-on-one collaboration.",
                "exampleJpn": "静かなメンバーはチームワークが苦手だと思われがちですが、実は内向的な人の多くは集中した1対1の協力を好みます。"
            },
            {
                "eng": "In reality, ...",
                "jpn": "実際には / 現実は",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Loud meetings look productive on the surface. In reality, careful preparation produces better ideas.",
                "exampleJpn": "賑やかな会議は一見生産的に見えます。しかし実際には、事前準備をしっかり行う方が良いアイデアを生みます。"
            },
            {
                "eng": "To be honest, ...",
                "jpn": "正直に言うと",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "To be honest, open-plan offices can be exhausting when you need deep concentration.",
                "exampleJpn": "正直に言うと、深く集中したいときにオープンプランのオフィスはとても疲れます。"
            },
            {
                "eng": "The truth is (that) ...",
                "jpn": "実のところ〜なのです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "The truth is that balanced teams need both energetic speakers and thoughtful listeners.",
                "exampleJpn": "実のところ、バランスの取れたチームには活発な話し手と思慮深い聞き手の両方が必要なのです。"
            },
            {
                "eng": "Frankly, ...",
                "jpn": "率直に言って",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Frankly, forcing everyone to brainstorm on the spot puts reflective thinkers at a disadvantage.",
                "exampleJpn": "率直に言って、その場ですぐに全員へアイデア出しを強制するのは熟考型の人に不利に働きます。"
            },
            {
                "eng": "In fact, ...",
                "jpn": "実際のところ / むしろ",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Shy engineers aren’t uninterested in the project. In fact, they often share their best insights in writing.",
                "exampleJpn": "控えめなエンジニアはプロジェクトに無関心なわけではありません。むしろ、文章で最高の洞察を共有してくれることがよくあります。"
            },
            {
                "eng": "Honestly, ...",
                "jpn": "正直なところ",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Honestly, sending the agenda a day early helps everyone contribute more confidently.",
                "exampleJpn": "正直なところ、前日にアジェンダを送っておくだけで全員がもっと自信を持って発言できるようになります。"
            }
        ]
    },
    "22": {
        "category": "Hedging & Adding Nuance",
        "categoryJpn": "断定を避ける・ニュアンスを添える",
        "items": [
            {
                "eng": "To some extent, ...",
                "jpn": "ある程度までは",
                "linking": "Sentence Linker / End of Clause",
                "formality": "Polite / Formal",
                "exampleEng": "To some extent, workplace politics are unavoidable in any large organization.",
                "exampleJpn": "ある程度までは、どんな大企業であっても社内政治は避けられないものです。"
            },
            {
                "eng": "In a way, ...",
                "jpn": "ある意味では",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "In a way, informal hallway chats help align departments faster than formal memos.",
                "exampleJpn": "ある意味では、廊下でのちょっとした立ち話の方が公式な文書よりも早く部署間の認識を揃えてくれます。"
            },
            {
                "eng": "It depends on ...",
                "jpn": "〜によります / 〜次第です",
                "linking": "+ Noun / wh-Clause",
                "formality": "Neutral",
                "exampleEng": "Whether after-work drinks feel fun or stressful really depends on the team culture.",
                "exampleJpn": "仕事終わりの飲み会が楽しいかストレスになるかは、本当にチームの文化次第です。"
            },
            {
                "eng": "Not necessarily.",
                "jpn": "必ずしもそうとは限りません。",
                "linking": "Standalone / Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "Does self-promotion always look arrogant? Not necessarily—sharing results clearly helps your team too.",
                "exampleJpn": "自己アピールは常に傲慢に見えるでしょうか？必ずしもそうとは限りません。成果を明確に共有することはチームのためにもなります。"
            },
            {
                "eng": "Up to a point, ...",
                "jpn": "ある程度までは",
                "linking": "Sentence Linker / End of Clause",
                "formality": "Neutral",
                "exampleEng": "Up to a point, building alliances across teams is just smart communication.",
                "exampleJpn": "ある程度までは、他部署と協力関係を築くことは単なる賢いコミュニケーションです。"
            },
            {
                "eng": "It’s hard to say for sure, but ...",
                "jpn": "一概には言えませんが、〜",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "It’s hard to say for sure, but transparent promotion criteria seem to reduce office rumors.",
                "exampleJpn": "一概には言えませんが、透明性の高い昇進基準は社内の噂話を減らしてくれるように思えます。"
            },
            {
                "eng": "Broadly speaking, ...",
                "jpn": "大まかに言えば / 広く見れば",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Broadly speaking, flat organizations have less hierarchy, though informal influence still exists.",
                "exampleJpn": "大まかに言えば、フラットな組織は上下関係が少ないものの、非公式な影響力は依然として存在します。"
            }
        ]
    },
    "23": {
        "category": "Expressing Certainty & Obviousness",
        "categoryJpn": "確信・明白さを表す",
        "items": [
            {
                "eng": "Without a doubt, ...",
                "jpn": "間違いなく / 疑いようもなく",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Without a doubt, continuous upskilling keeps your career resilient in the tech industry.",
                "exampleJpn": "間違いなく、継続的なスキルアップはIT業界でしなやかなキャリアを保つ鍵になります。"
            },
            {
                "eng": "Clearly, ...",
                "jpn": "明らかに",
                "linking": "Sentence Linker / Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "Clearly, a four-year university degree alone is no longer enough for a forty-year career.",
                "exampleJpn": "明らかに、4年制大学の学位だけではもはや40年間のキャリアを乗り切るには不十分です。"
            },
            {
                "eng": "I’m positive (that) ...",
                "jpn": "〜だと確信しています",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "I’m positive that studying fifteen minutes every day beats cramming once a month.",
                "exampleJpn": "月に一度詰め込むよりも、毎日15分勉強する方が効果的だと確信しています。"
            },
            {
                "eng": "Certainly.",
                "jpn": "確かに / もちろんです。",
                "linking": "Standalone / Mid-Sentence",
                "formality": "Polite / Formal",
                "exampleEng": "Learning a second language takes effort, but it certainly opens international job opportunities.",
                "exampleJpn": "第二言語の習得には努力が要りますが、確かに海外での仕事のチャンスを広げてくれます。"
            },
            {
                "eng": "Of course.",
                "jpn": "もちろんです / 言うまでもなく",
                "linking": "Standalone / Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Of course, companies that fund employee training tend to retain talented staff longer.",
                "exampleJpn": "言うまでもなく、社員研修に投資する企業は優秀な人材をより長く維持できる傾向があります。"
            },
            {
                "eng": "Definitely.",
                "jpn": "間違いなく / 絶対に",
                "linking": "Standalone / Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "Teaching a new skill to a junior colleague definitely deepens your own understanding.",
                "exampleJpn": "後輩に新しいスキルを教えることは、間違いなく自分自身の理解も深めてくれます。"
            },
            {
                "eng": "Obviously, ...",
                "jpn": "明らかに / 当然ながら",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Obviously, balancing evening classes with a full-time job requires good time management.",
                "exampleJpn": "当然ながら、フルタイムの仕事と夜間の講座を両立するには上手な時間管理が必要です。"
            }
        ]
    },
    "24": {
        "category": "High Probability & Expectations",
        "categoryJpn": "高い可能性・予測を表す",
        "items": [
            {
                "eng": "It looks like ...",
                "jpn": "〜のようです / 〜になりそうです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "It looks like physical stores are turning into showrooms where shoppers test products before ordering online.",
                "exampleJpn": "実店舗は、買い物客がネット注文の前に商品を試すショールームへと変わりつつあるようです。"
            },
            {
                "eng": "Chances are (that) ...",
                "jpn": "おそらく〜でしょう / 多分〜だ",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "If a store has long checkout lines, chances are customers will just buy the item on their phones.",
                "exampleJpn": "もしレジに長い列ができていたら、おそらく客はその場でスマホから商品を買ってしまうでしょう。"
            },
            {
                "eng": "I’m pretty sure (that) ...",
                "jpn": "たぶん間違いなく〜だと思います",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "I’m pretty sure that cashierless checkout will become standard in convenience stores soon.",
                "exampleJpn": "レジなし決済は、もうすぐコンビニで当たり前になるだろうとかなり確信しています。"
            },
            {
                "eng": "I expect (that) ...",
                "jpn": "〜だと予想しています",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I expect that drone and robot deliveries will expand in suburban neighborhoods first.",
                "exampleJpn": "ドローンやロボットによる配達は、まず郊外の住宅地から広がると予想しています。"
            },
            {
                "eng": "Probably",
                "jpn": "おそらく / 多分",
                "linking": "Mid-Sentence / Standalone",
                "formality": "Neutral",
                "exampleEng": "Luxury boutiques will probably survive because customers value personal service.",
                "exampleJpn": "高級ブティックは顧客が対面のおもてなしを重視するため、おそらく生き残るでしょう。"
            },
            {
                "eng": "There’s a good chance (that) ...",
                "jpn": "〜する可能性が高いです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "There’s a good chance that virtual fitting rooms will reduce clothing return rates.",
                "exampleJpn": "バーチャル試着室によって衣料品の返品率が下がる可能性は高いです。"
            },
            {
                "eng": "It’s very likely that ...",
                "jpn": "〜である可能性が非常に高いです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "It’s very likely that successful retailers will blend online apps with local pickup counters.",
                "exampleJpn": "成功する小売企業は、オンラインアプリと店舗受け取りカウンターを融合させる可能性が非常に高いです。"
            }
        ]
    },
    "25": {
        "category": "Doubt & Low or Zero Probability",
        "categoryJpn": "疑念・低い可能性を表す",
        "items": [
            {
                "eng": "I wouldn’t count on ...",
                "jpn": "〜はあまり当てにしない方がいいと思います",
                "linking": "+ Noun / -ing",
                "formality": "Casual",
                "exampleEng": "I wouldn’t count on spotting a modern deepfake video with the naked eye.",
                "exampleJpn": "最新のディープフェイク動画を肉眼で見抜けるとはあまり当てにしない方がいいと思います。"
            },
            {
                "eng": "It’s out of the question.",
                "jpn": "それは問題外です / あり得ません。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Approving a large bank transfer based only on a voice call? It’s out of the question.",
                "exampleJpn": "音声通話だけを根拠に多額の振り込みを承認するなんて、問題外です。"
            },
            {
                "eng": "I doubt (that) ...",
                "jpn": "〜だとは思いにくいです / おそらく〜ないでしょう",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I doubt that watermarks alone will stop bad actors from spreading fake images.",
                "exampleJpn": "電子透かしだけで悪意ある人たちによる偽画像の拡散を止められるとは思えません。"
            },
            {
                "eng": "I find it hard to believe (that) ...",
                "jpn": "〜だとはにわかには信じがたいです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I find it hard to believe that viral screenshots online are genuine without checking the source.",
                "exampleJpn": "情報源を確認せずに、ネットで拡散されているスクリーンショットが本物だとは信じがたいです。"
            },
            {
                "eng": "It’s unlikely that ...",
                "jpn": "〜である可能性は低いです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "It’s unlikely that laws will ever catch up completely with fast-moving AI tools.",
                "exampleJpn": "急速に進化するAIツールに法整備が完全に追いつく可能性は低いでしょう。"
            },
            {
                "eng": "There’s no way (that) ...",
                "jpn": "絶対に〜のはずがありません",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "There’s no way that every social media post can be fact-checked manually in real time.",
                "exampleJpn": "すべてのSNS投稿をリアルタイムで人の手でファクトチェックすることなんて絶対に不可能です。"
            },
            {
                "eng": "There’s a slim chance that ...",
                "jpn": "〜する可能性はごくわずかです",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Without digital literacy training, there’s a slim chance that users will avoid sophisticated scams.",
                "exampleJpn": "デジタルリテラシー教育なしでは、ユーザーが巧妙な詐欺を避けられる可能性はごくわずかです。"
            }
        ]
    },
    "26": {
        "category": "Estimating, Guessing & Assuming",
        "categoryJpn": "概算・推測・仮定を述べる",
        "items": [
            {
                "eng": "Off the top of my head, ...",
                "jpn": "パッと思いつく限りでは",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Off the top of my head, my household pays around four thousand yen a month for streaming.",
                "exampleJpn": "パッと思いつく限りでは、我が家は動画配信に月4,000円ほど払っています。"
            },
            {
                "eng": "Approximately ...",
                "jpn": "およそ〜 / 約〜",
                "linking": "+ Number / Amount",
                "formality": "Polite / Formal",
                "exampleEng": "Approximately half of my coworkers rotate their streaming subscriptions every few months.",
                "exampleJpn": "私の同僚のおよそ半数が、数ヶ月ごとに配信サブスクを入れ替えています。"
            },
            {
                "eng": "I assume (that) ...",
                "jpn": "〜だろうと思います / 〜だと推測します",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I assume that platforms add cheaper ad-supported plans to keep budget-conscious viewers.",
                "exampleJpn": "プラットフォームが安価な広告付きプランを追加するのは、節約志向の視聴者をつなぎ留めるためだと思います。"
            },
            {
                "eng": "More or less",
                "jpn": "だいたい / おおむね",
                "linking": "End of Phrase / Standalone",
                "formality": "Casual",
                "exampleEng": "All the major streaming apps offer the same basic features, more or less.",
                "exampleJpn": "主要な配信アプリはどれも、だいたい同じような基本機能を備えています。"
            },
            {
                "eng": "Roughly ...",
                "jpn": "ざっと〜 / 大まかに言って〜",
                "linking": "+ Number / Amount",
                "formality": "Neutral",
                "exampleEng": "I spend roughly twenty minutes scrolling through menus before picking a movie.",
                "exampleJpn": "映画を1本選ぶ前に、ざっと20分はメニューをスクロールしてしまいます。"
            },
            {
                "eng": "If I had to guess, I’d say ...",
                "jpn": "あえて推測するなら、〜だと思います",
                "linking": "+ Clause / Amount",
                "formality": "Neutral",
                "exampleEng": "If I had to guess, I’d say most subscribers actively watch fewer than five shows a year.",
                "exampleJpn": "あえて推測するなら、大半の契約者が熱心に観る番組は年間5作品未満だと思います。"
            },
            {
                "eng": "Around / About ...",
                "jpn": "約〜 / 〜くらい",
                "linking": "+ Number / Amount",
                "formality": "Neutral",
                "exampleEng": "Around three services is the maximum I am willing to pay for at one time.",
                "exampleJpn": "一度に課金してもいいと思えるのは、3サービスくらいが上限です。"
            }
        ]
    },
    "27": {
        "category": "Citing Evidence & Drawing Conclusions",
        "categoryJpn": "根拠を示す・結論を導く",
        "items": [
            {
                "eng": "Research shows (that) ...",
                "jpn": "調査・研究によると〜です",
                "linking": "+ Clause",
                "formality": "Polite / Formal",
                "exampleEng": "Research shows that most users click 'Accept All' without reading privacy policies.",
                "exampleJpn": "調査によると、大半のユーザーはプライバシーポリシーを読まずに「すべて同意」をクリックしています。"
            },
            {
                "eng": "As you can see from ..., ...",
                "jpn": "〜から分かる通り、…",
                "linking": "+ Noun, then + Clause",
                "formality": "Neutral",
                "exampleEng": "As you can see from recent data leaks, storing unnecessary customer data is a major liability.",
                "exampleJpn": "最近の情報漏洩事例から分かる通り、不要な顧客データを保持することは大きなリスクになります。"
            },
            {
                "eng": "Based on ...",
                "jpn": "〜に基づいて",
                "linking": "+ Noun / wh-Clause",
                "formality": "Neutral",
                "exampleEng": "Shopping apps recommend products based on your search history and location.",
                "exampleJpn": "ショッピングアプリは検索履歴や位置情報に基づいて商品をおすすめしてきます。"
            },
            {
                "eng": "So we can see (that) ...",
                "jpn": "したがって〜ということが分かります",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Ad-blocker usage keeps rising, so we can see that people feel tired of intrusive tracking.",
                "exampleJpn": "広告ブロッカーの利用が増え続けていることから、人々が過度な追跡にうんざりしていると分かります。"
            },
            {
                "eng": "According to ...",
                "jpn": "〜によると",
                "linking": "+ Noun (Source/Person)",
                "formality": "Neutral",
                "exampleEng": "According to consumer surveys, transparent data settings build stronger brand loyalty.",
                "exampleJpn": "消費者調査によると、透明性の高いデータ設定はブランドへの信頼をより強固にします。"
            },
            {
                "eng": "This shows (that) ...",
                "jpn": "このことは〜を示しています",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Shoppers abandon carts when asked for too much info. This shows that privacy affects sales.",
                "exampleJpn": "入力項目が多すぎると客はカゴ落ちします。このことはプライバシーへの配慮が売上に直結することを示しています。"
            },
            {
                "eng": "From what I’ve read / heard, ...",
                "jpn": "私が読んだ／聞いたところによると",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "From what I’ve read, third-party cookies are gradually being replaced by stricter privacy rules.",
                "exampleJpn": "私が読んだところによると、サードパーティCookieはより厳格なプライバシー規制へと徐々に置き換わっています。"
            }
        ]
    },
    "28": {
        "category": "Limited Knowledge & Remembering",
        "categoryJpn": "知識の限定・記憶をたどる",
        "items": [
            {
                "eng": "If I’m not mistaken, ...",
                "jpn": "私の記憶が確かならば / 思い違いでなければ",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "If I’m not mistaken, exchanging business cards with both hands is standard etiquette in Japan.",
                "exampleJpn": "思い違いでなければ、日本では両手で名刺を交換するのが基本的なマナーです。"
            },
            {
                "eng": "From what I’ve seen, ...",
                "jpn": "私が目にした限りでは",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "From what I’ve seen, European colleagues value clear boundaries between work hours and vacation.",
                "exampleJpn": "私が目にした限りでは、ヨーロッパの同僚たちは勤務時間と休暇の明確な境界線を大切にしています。"
            },
            {
                "eng": "My memory is a bit fuzzy, but ...",
                "jpn": "記憶が少し曖昧なのですが、〜",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "My memory is a bit fuzzy, but I think dinner meetings in Spain usually start quite late.",
                "exampleJpn": "記憶が少し曖昧なのですが、スペインでの会食はたいていかなり遅い時間に始まったと思います。"
            },
            {
                "eng": "To the best of my knowledge, ...",
                "jpn": "私の知る限りでは",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "To the best of my knowledge, using first names right away is common in Australian offices.",
                "exampleJpn": "私の知る限りでは、オーストラリアの職場では初対面からファーストネームで呼び合うのが一般的です。"
            },
            {
                "eng": "As far as I know, ...",
                "jpn": "私が知っている限りでは",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "As far as I know, bringing a small local gift makes a warm impression when visiting overseas clients.",
                "exampleJpn": "私が知っている限りでは、海外の取引先を訪問する際に地元の小さなお土産を持参すると好印象になります。"
            },
            {
                "eng": "I clearly remember ...",
                "jpn": "〜を今でもはっきり覚えています",
                "linking": "+ -ing / Noun / that-Clause",
                "formality": "Neutral",
                "exampleEng": "I clearly remember feeling surprised by how direct feedback was at my first global meeting.",
                "exampleJpn": "初めてのグローバル会議で、フィードバックがとても率直だったことに驚いたのをはっきり覚えています。"
            },
            {
                "eng": "If I remember correctly, ...",
                "jpn": "確か私の記憶では",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "If I remember correctly, it’s polite to wait until the host invites everyone to start eating.",
                "exampleJpn": "確か私の記憶では、ホストが全員に食事を勧めるまで待つのが丁寧なマナーだったはずです。"
            }
        ]
    },
    "29": {
        "category": "Speaking Hypothetically",
        "categoryJpn": "仮定の話をする",
        "items": [
            {
                "eng": "Suppose ...",
                "jpn": "仮に〜だとしてみましょう",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Suppose you could work from any city for a month—where would you set up your desk?",
                "exampleJpn": "仮に1ヶ月間どの都市からでも働けるとしたら、どこにデスクを構えますか？"
            },
            {
                "eng": "What would you do if ...?",
                "jpn": "もし〜だったらどうしますか？",
                "linking": "+ Past Simple Clause",
                "formality": "Neutral",
                "exampleEng": "What would you do if the Wi-Fi went down ten minutes before a client presentation?",
                "exampleJpn": "もしクライアント向けプレゼンの10分前にWi-Fiが切れたらどうしますか？"
            },
            {
                "eng": "Let’s say (that) ...",
                "jpn": "例えば〜だとしましょう",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "Let’s say that your team lives in three time zones; async updates become essential.",
                "exampleJpn": "例えばチームが3つのタイムゾーンに分かれて暮らしているとしましょう。その場合、非同期の連絡が不可欠になります。"
            },
            {
                "eng": "In that case, ...",
                "jpn": "その場合は",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Hotel desks can be uncomfortable. In that case, a day pass at a coworking space is worth it.",
                "exampleJpn": "ホテルの机は作業しづらいことがあります。その場合は、コワーキングスペースの1日利用券を使う価値があります。"
            },
            {
                "eng": "What if ...?",
                "jpn": "もし〜だったらどうでしょうか？",
                "linking": "+ Present or Past Clause",
                "formality": "Neutral",
                "exampleEng": "What if companies offered a monthly coworking allowance instead of renting huge offices?",
                "exampleJpn": "もし企業が巨大なオフィスを借りる代わりに、毎月のコワーキング手当を支給したらどうでしょうか？"
            },
            {
                "eng": "Assuming (that) ...",
                "jpn": "〜だと仮定すると",
                "linking": "+ Clause",
                "formality": "Polite / Formal",
                "exampleEng": "Assuming that tax and visa rules are clear, working abroad temporarily can refresh creativity.",
                "exampleJpn": "税務やビザの規定がクリアだと仮定すれば、一時的に海外から働くことは創造性のリフレッシュになります。"
            },
            {
                "eng": "Imagine ...",
                "jpn": "〜を想像してみてください",
                "linking": "+ -ing / Noun / that-Clause",
                "formality": "Neutral",
                "exampleEng": "Imagine finishing your afternoon code review and walking straight onto a quiet beach.",
                "exampleJpn": "午後のコードレビューを終えて、そのまま静かなビーチへ散歩に出かけるところを想像してみてください。"
            }
        ]
    },
    "30": {
        "category": "Weighing Pros & Cons",
        "categoryJpn": "メリットとデメリットを比較する",
        "items": [
            {
                "eng": "The downside is (that) ...",
                "jpn": "難点は〜ということです",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "Business trips are exciting, but the downside is that jet lag ruins your sleep schedule.",
                "exampleJpn": "出張はワクワクしますが、難点は時差ボケで睡眠リズムが崩れてしまうことです。"
            },
            {
                "eng": "One big plus is (that) ...",
                "jpn": "大きなメリットの一つは〜です",
                "linking": "+ Clause / Noun",
                "formality": "Casual",
                "exampleEng": "One big plus is that meeting clients face-to-face builds trust much faster than email.",
                "exampleJpn": "大きなメリットの一つは、クライアントと直接会うことでメールよりずっと早く信頼関係を築けることです。"
            },
            {
                "eng": "There are pros and cons on both sides.",
                "jpn": "どちらの側にもメリットとデメリットがあります。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Should we attend international trade shows in person or online? There are pros and cons on both sides.",
                "exampleJpn": "海外の見本市には現地参加すべきかオンライン参加にすべきか、どちらにも一長一短があります。"
            },
            {
                "eng": "One drawback is (that) ...",
                "jpn": "欠点の一つは〜です",
                "linking": "+ Clause / Noun",
                "formality": "Neutral",
                "exampleEng": "One drawback is that unread emails pile up quickly while you are in transit.",
                "exampleJpn": "欠点の一つは、移動中に未読メールがあっという間に溜まってしまうことです。"
            },
            {
                "eng": "The main advantage is (that) ...",
                "jpn": "主な利点は〜ということです",
                "linking": "+ Clause / Noun",
                "formality": "Neutral",
                "exampleEng": "The main advantage is seeing how overseas branches actually operate on the ground.",
                "exampleJpn": "主な利点は、海外支社が現場で実際にどう運営されているかを直接見られることです。"
            },
            {
                "eng": "On the one hand, ... On the other hand, ...",
                "jpn": "一方では〜。他方では…。",
                "linking": "Sentence Linkers",
                "formality": "Neutral",
                "exampleEng": "On the one hand, travel broadens your perspective. On the other hand, it takes time away from family.",
                "exampleJpn": "一方では、出張は視野を広げてくれます。他方では、家族と過ごす時間を奪ってしまいます。"
            },
            {
                "eng": "The upside is (that) ...",
                "jpn": "良い面は〜ということです",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "Airport delays are frustrating, though the upside is that you get quiet time to read.",
                "exampleJpn": "空港での遅延はイライラしますが、良い面は読書をする静かな時間が取れることです。"
            }
        ]
    },
    "31": {
        "category": "Expressing Agreement & Alignment",
        "categoryJpn": "同意・共感を示す",
        "items": [
            {
                "eng": "I completely agree.",
                "jpn": "完全に同意します。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Shared goals help different departments work smoothly. I completely agree.",
                "exampleJpn": "共通の目標があると異なる部署間でもスムーズに連携できますね。完全に同意します。"
            },
            {
                "eng": "That’s a great point.",
                "jpn": "それは素晴らしい視点ですね。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "That’s a great point—inviting engineers to early sales calls prevents unrealistic promises.",
                "exampleJpn": "それは素晴らしい視点ですね。初期の商談にエンジニアを呼べば無理な約束を防げます。"
            },
            {
                "eng": "I feel the same way.",
                "jpn": "私も同じように感じます。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Jargon often confuses colleagues from other teams, and I feel the same way.",
                "exampleJpn": "専門用語は他部署の同僚を混乱させることがよくありますが、私も同じように感じます。"
            },
            {
                "eng": "I couldn’t agree more.",
                "jpn": "全くもって同感です。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Clear documentation saves hours of back-and-forth emails. I couldn’t agree more.",
                "exampleJpn": "明確なドキュメントがあれば何時間ものメールのやり取りを省けます。全くもって同感です。"
            },
            {
                "eng": "Exactly!",
                "jpn": "まさにその通りです！",
                "linking": "Standalone",
                "formality": "Casual",
                "exampleEng": "Exactly! When design and engineering talk early, we avoid costly rework later.",
                "exampleJpn": "まさにその通りです！デザインと開発が早い段階で話し合えば、後の手戻りを防げます。"
            },
            {
                "eng": "Along the same lines, ...",
                "jpn": "同じ方向性の話として / 同様の観点で",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Along the same lines, rotating a liaison member each quarter keeps both teams aligned.",
                "exampleJpn": "同様の観点で、四半期ごとに橋渡し役をローテーションすると両チームの連携が保てます。"
            },
            {
                "eng": "Just as you mentioned, ...",
                "jpn": "ちょうどおっしゃった通り、〜",
                "linking": "Sentence Linker",
                "formality": "Polite / Formal",
                "exampleEng": "Just as you mentioned, mutual respect is key when priorities clash between departments.",
                "exampleJpn": "ちょうどおっしゃった通り、部署間で優先順位がぶつかるときこそ相互理解が鍵になります。"
            }
        ]
    },
    "33": {
        "category": "Polite Disagreement",
        "categoryJpn": "丁寧に反対意見を述べる",
        "items": [
            {
                "eng": "That’s one way to look at it, but ...",
                "jpn": "そういう見方もありますが、〜",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "That’s one way to look at it, but AI-generated art still relies on human artists’ past work.",
                "exampleJpn": "そういう見方もありますが、AI生成アートは依然として人間のアーティストの過去作品に依存しています。"
            },
            {
                "eng": "I understand where you’re coming from, though ...",
                "jpn": "おっしゃる意図は分かりますが、〜",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I understand where you’re coming from, though audiences connect more with lived human emotion.",
                "exampleJpn": "おっしゃる意図は分かりますが、観客はやはり人間が実体験から描く感情により強く共感します。"
            },
            {
                "eng": "I’m afraid I disagree.",
                "jpn": "恐れ入りますが、私は意見が異なります。",
                "linking": "Standalone",
                "formality": "Polite / Formal",
                "exampleEng": "Some people claim AI will replace novelists completely, but I’m afraid I disagree.",
                "exampleJpn": "AIが小説家を完全に置き換えると言う人もいますが、恐れ入りますが私はそうは思いません。"
            },
            {
                "eng": "I’m not sure I agree with that.",
                "jpn": "それには少し同意しかねます。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Is typing a prompt the same as painting a canvas? I’m not sure I agree with that.",
                "exampleJpn": "プロンプトの入力はキャンバスに絵を描くのと同じでしょうか？それには少し同意しかねます。"
            },
            {
                "eng": "I see what you mean, but ...",
                "jpn": "おっしゃる意味は分かりますが、〜",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "I see what you mean, but creators deserve fair credit and compensation for training data.",
                "exampleJpn": "おっしゃる意味は分かりますが、クリエイターには学習データに対する正当なクレジットと対価が払われるべきです。"
            },
            {
                "eng": "I’m not really convinced about that.",
                "jpn": "その点についてはあまり納得していません。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Studios say AI scripts will be just as original, yet I’m not really convinced about that.",
                "exampleJpn": "スタジオ側はAI脚本も同じくらい独創的になると言いますが、その点にはあまり納得していません。"
            },
            {
                "eng": "I look at it a bit differently.",
                "jpn": "私は少し違う見方をしています。",
                "linking": "Standalone",
                "formality": "Polite / Formal",
                "exampleEng": "Rather than seeing AI as an enemy of designers, I look at it a bit differently—as a rough-draft tool.",
                "exampleJpn": "AIをデザイナーの敵と見るよりも、私は少し違う見方をしており、下書き用の補助ツールだと捉えています。"
            }
        ]
    },
    "34": {
        "category": "Asking for Explanations & Clarification",
        "categoryJpn": "説明や明確化を求める",
        "items": [
            {
                "eng": "How come ...?",
                "jpn": "どうして〜なのですか？",
                "linking": "+ Statement-Order Clause",
                "formality": "Casual",
                "exampleEng": "How come everyone leaves their cameras off during Monday morning stand-ups?",
                "exampleJpn": "どうして月曜朝のスタンドアップ会議ではみんなカメラをオフにしているのですか？"
            },
            {
                "eng": "What do you mean by ...?",
                "jpn": "〜というのはどういう意味ですか？",
                "linking": "+ Noun / Quoted Word",
                "formality": "Neutral",
                "exampleEng": "What do you mean by 'smart casual' on Fridays—are clean sneakers acceptable?",
                "exampleJpn": "金曜日の「スマートカジュアル」というのはどういう意味ですか？きれいなスニーカーなら大丈夫でしょうか？"
            },
            {
                "eng": "Could you walk me through ...?",
                "jpn": "〜の手順を一通り教えていただけますか？",
                "linking": "+ Noun",
                "formality": "Neutral",
                "exampleEng": "Could you walk me through how we request approval for overtime hours?",
                "exampleJpn": "残業申請の承認手順を一通り教えていただけますか？"
            },
            {
                "eng": "Could you tell me a bit more about ...?",
                "jpn": "〜についてもう少し詳しく教えていただけますか？",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Could you tell me a bit more about the unwritten rules for CC’ing senior managers?",
                "exampleJpn": "上級管理職をCCに入れる際の暗黙のルールについて、もう少し詳しく教えていただけますか？"
            },
            {
                "eng": "Sorry, I didn’t quite catch that.",
                "jpn": "すみません、うまく聞き取れませんでした。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Sorry, I didn’t quite catch that—should we book the meeting room through Slack or Outlook?",
                "exampleJpn": "すみません、うまく聞き取れませんでした。会議室の予約はSlackとOutlookのどちらで行うべきですか？"
            },
            {
                "eng": "Could you clarify ...?",
                "jpn": "〜について明確にしていただけますか？",
                "linking": "+ Noun / wh-Clause",
                "formality": "Polite / Formal",
                "exampleEng": "Could you clarify whether core working hours still apply when working from home?",
                "exampleJpn": "在宅勤務の際にもコアタイムが適用されるのか明確にしていただけますか？"
            },
            {
                "eng": "Could you explain why ...?",
                "jpn": "なぜ〜なのか説明していただけますか？",
                "linking": "+ Statement-Order Clause",
                "formality": "Neutral",
                "exampleEng": "Could you explain why client files must be stored on the internal drive instead of personal folders?",
                "exampleJpn": "なぜクライアントのファイルは個人フォルダではなく社内ドライブに保存すべきなのか説明していただけますか？"
            }
        ]
    },
    "35": {
        "category": "Checking Comprehension & Verifying Facts",
        "categoryJpn": "理解度の確認・事実確認",
        "items": [
            {
                "eng": "Just to double-check, ...?",
                "jpn": "念のための確認ですが、〜ですか？",
                "linking": "+ Question / Clause — Fact-Check",
                "formality": "Neutral",
                "exampleEng": "Just to double-check, you’d like to shadow a senior engineer before handling live tickets?",
                "exampleJpn": "念のための確認ですが、本番チケットを担当する前に先輩エンジニアの業務を見学したいということですね？"
            },
            {
                "eng": "Did I get that right?",
                "jpn": "私の理解で合っていますか？",
                "linking": "Standalone — Fact-Check",
                "formality": "Neutral",
                "exampleEng": "First we deploy to staging, and then QA runs automated tests—did I get that right?",
                "exampleJpn": "まずステージング環境に反映し、それからQAが自動テストを回すのですね。この理解で合っていますか？"
            },
            {
                "eng": "Is everything clear so far?",
                "jpn": "ここまではすべて明確でしょうか？",
                "linking": "Standalone — Speaker Check",
                "formality": "Neutral",
                "exampleEng": "That covers the code review checklist. Is everything clear so far?",
                "exampleJpn": "コードレビューのチェックリストについては以上です。ここまではすべて明確でしょうか？"
            },
            {
                "eng": "Is this information accurate?",
                "jpn": "この情報は正確でしょうか？",
                "linking": "Standalone — Fact-Check",
                "formality": "Polite / Formal",
                "exampleEng": "The internal wiki says we still use version two—is this information accurate?",
                "exampleJpn": "社内Wikiにはまだバージョン2を使っていると書かれていますが、この情報は正確でしょうか？"
            },
            {
                "eng": "Does that make sense?",
                "jpn": "分かりましたでしょうか？ / 納得いきますか？",
                "linking": "Standalone — Speaker Check",
                "formality": "Neutral",
                "exampleEng": "We pair junior hires with a buddy from another squad so they can ask casual questions. Does that make sense?",
                "exampleJpn": "気軽に質問できるよう、新入社員には別チームのバディをつけています。イメージつきますでしょうか？"
            },
            {
                "eng": "Could you confirm whether ...?",
                "jpn": "〜かどうか確認していただけますか？",
                "linking": "+ Clause — Fact-Check",
                "formality": "Polite / Formal",
                "exampleEng": "Could you confirm whether trainees need admin permissions for Friday’s workshop?",
                "exampleJpn": "金曜日のワークショップで研修生に管理者権限が必要かどうか確認していただけますか？"
            },
            {
                "eng": "Do you follow me?",
                "jpn": "話についてこられていますか？",
                "linking": "Standalone — Speaker Check",
                "formality": "Casual",
                "exampleEng": "If this branch fails the test, the pipeline stops automatically—do you follow me?",
                "exampleJpn": "このブランチがテストに落ちると、パイプラインが自動で止まります。ここまで大丈夫ですか？"
            }
        ]
    },
    "36": {
        "category": "Active Listening & Confirming Understanding",
        "categoryJpn": "相槌・傾聴・理解の確認",
        "items": [
            {
                "eng": "I know exactly what you mean.",
                "jpn": "おっしゃること、すごくよく分かります。",
                "linking": "Standalone",
                "formality": "Casual",
                "exampleEng": "Misreading the tone of a short Slack message is stressful—I know exactly what you mean.",
                "exampleJpn": "短いSlackメッセージの語気を深読みしてしまうのは疲れますよね。おっしゃること、すごくよく分かります。"
            },
            {
                "eng": "Let me make sure I understand: ...",
                "jpn": "正しく理解できているか確認させてください。〜",
                "linking": "+ Clause",
                "formality": "Polite / Formal",
                "exampleEng": "Let me make sure I understand: your team felt left out when the deadline changed suddenly.",
                "exampleJpn": "正しく理解できているか確認させてください。締め切りが急に変更された際、そちらのチームは蚊帳の外に置かれたと感じたのですね。"
            },
            {
                "eng": "Right, that makes sense.",
                "jpn": "なるほど、それは納得です。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "You delayed the release to fix a payment bug—right, that makes sense.",
                "exampleJpn": "決済バグを直すためにリリースを遅らせたのですね。なるほど、それは納得です。"
            },
            {
                "eng": "So, in other words, ...?",
                "jpn": "つまり言い換えると、〜ということですか？",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "So, in other words, both of us want quality, and we only disagree on the timeline?",
                "exampleJpn": "つまり言い換えると、お互い品質を重視していて、スケジュール感だけが食い違っているということですか？"
            },
            {
                "eng": "I see. / Got it.",
                "jpn": "なるほど。 / 分かりました。",
                "linking": "Standalone",
                "formality": "Neutral / Casual",
                "exampleEng": "I see—you were waiting for the final API specs from our side before starting.",
                "exampleJpn": "なるほど、着手する前にこちらからの最終API仕様書を待っていらっしゃったのですね。"
            },
            {
                "eng": "So what you’re saying is (that) ...",
                "jpn": "つまりおっしゃりたいのは〜ということですね",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "So what you’re saying is that a quick five-minute call could have prevented this mix-up.",
                "exampleJpn": "つまりおっしゃりたいのは、5分サッと電話していればこの行き違いは防げたということですね。"
            },
            {
                "eng": "Really? What happened next?",
                "jpn": "本当ですか？それで次はどうなったのですか？",
                "linking": "Standalone",
                "formality": "Casual",
                "exampleEng": "Two departments booked the exact same client demo slot? Really? What happened next?",
                "exampleJpn": "2つの部署が全く同じクライアントデモの枠を予約してしまったんですか？本当ですか？それで次はどうなったのですか？"
            }
        ]
    },
    "37": {
        "category": "Buying Time & Finding Words",
        "categoryJpn": "考える時間を作る・言葉を探す",
        "items": [
            {
                "eng": "Give me a second.",
                "jpn": "ちょっと待ってくださいね。",
                "linking": "Standalone",
                "formality": "Casual",
                "exampleEng": "Give me a second—I want to sketch how this feature could work on the whiteboard.",
                "exampleJpn": "ちょっと待ってくださいね。この機能がどう動くかホワイトボードに描いてみます。"
            },
            {
                "eng": "It’s on the tip of my tongue.",
                "jpn": "喉まで出かかっているのですが。",
                "linking": "Standalone",
                "formality": "Casual",
                "exampleEng": "There’s a great design term for this layout... it’s on the tip of my tongue.",
                "exampleJpn": "このレイアウトを表すぴったりのデザイン用語があるのですが…喉まで出かかっています。"
            },
            {
                "eng": "Hold that thought.",
                "jpn": "そのアイデア、少し覚えておいてください。",
                "linking": "Standalone",
                "formality": "Casual",
                "exampleEng": "Hold that thought! Let’s write down Maria’s idea first so we don’t lose it.",
                "exampleJpn": "そのアイデア、少し取っておいてください！忘れないうちにまずマリアの案を書き留めましょう。"
            },
            {
                "eng": "What’s the word for ...?",
                "jpn": "〜は英語で何と言いましたっけ？",
                "linking": "+ Noun / Pronoun",
                "formality": "Neutral",
                "exampleEng": "What’s the word for testing two versions of a webpage at the same time—A/B testing?",
                "exampleJpn": "Webページの2つの案を同時に試すことは何と言いましたっけ、A/Bテストですかね？"
            },
            {
                "eng": "Hang on a moment.",
                "jpn": "少々お待ちください。",
                "linking": "Standalone",
                "formality": "Casual",
                "exampleEng": "Hang on a moment—let me pull up the customer feedback notes from last month.",
                "exampleJpn": "少々お待ちください。先月の顧客フィードバックのメモを画面に出しますね。"
            },
            {
                "eng": "How should I put it?",
                "jpn": "何と言えばいいでしょうかね。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Our current onboarding flow feels—how should I put it?—a bit overwhelming for beginners.",
                "exampleJpn": "現在の初回登録フローは、何と言えばいいでしょうか、初心者には少し情報量が多すぎる気がします。"
            },
            {
                "eng": "That’s a good question—let me think.",
                "jpn": "いい質問ですね、少し考えさせてください。",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "How can we encourage quieter members to share wild ideas? That’s a good question—let me think.",
                "exampleJpn": "控えめなメンバーにも自由な発想を出してもらうにはどうすべきか…いい質問ですね、少し考えさせてください。"
            }
        ]
    },
    "38": {
        "category": "Interrupting Politely",
        "categoryJpn": "丁寧に話を遮る・割り込む",
        "items": [
            {
                "eng": "Quick question before we move on—...",
                "jpn": "次に進む前に1点だけ手短に質問ですが、〜",
                "linking": "+ Question",
                "formality": "Neutral",
                "exampleEng": "Quick question before we move on—who owns the action item for updating the client?",
                "exampleJpn": "次に進む前に1点だけ手短に質問ですが、クライアントへの連絡タスクは誰が担当しますか？"
            },
            {
                "eng": "Do you mind if I jump in here?",
                "jpn": "ここで少し口を挟んでもよろしいですか？",
                "linking": "Standalone",
                "formality": "Casual",
                "exampleEng": "Do you mind if I jump in here? Remote participants can’t see the chart you’re pointing at.",
                "exampleJpn": "ここで少し口を挟んでもいいですか？リモート参加者から、今指しているグラフが見えていません。"
            },
            {
                "eng": "Excuse me for interrupting, ...",
                "jpn": "お話の途中に失礼いたしますが、〜",
                "linking": "+ Clause",
                "formality": "Polite / Formal",
                "exampleEng": "Excuse me for interrupting, we only have five minutes left before the next room booking.",
                "exampleJpn": "お話の途中に失礼いたしますが、次の会議室予約まで残り5分しかありません。"
            },
            {
                "eng": "Sorry to cut in, but ...",
                "jpn": "遮ってすみませんが、〜",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "Sorry to cut in, but your microphone muted itself a moment ago.",
                "exampleJpn": "遮ってすみませんが、さっきからマイクがミュートになってしまっています。"
            },
            {
                "eng": "Sorry to interrupt, but ...",
                "jpn": "お話し中すみませんが、〜",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Sorry to interrupt, but could this status update be shared by email instead of a full meeting?",
                "exampleJpn": "お話し中すみませんが、この進捗報告は全員参加の会議ではなくメール共有にできませんか？"
            },
            {
                "eng": "I’d like to add a quick point, if I may.",
                "jpn": "よろしければ1点だけ手短に補足させてください。",
                "linking": "Standalone",
                "formality": "Polite / Formal",
                "exampleEng": "I’d like to add a quick point, if I may—the legal team already approved that clause yesterday.",
                "exampleJpn": "よろしければ1点だけ手短に補足させてください。その条項は昨日すでに法務部が承認済みです。"
            },
            {
                "eng": "Could I just add something here?",
                "jpn": "ここで少し付け加えてもよろしいですか？",
                "linking": "Standalone",
                "formality": "Neutral",
                "exampleEng": "Could I just add something here? Keeping meetings to thirty minutes really improved our focus.",
                "exampleJpn": "ここで少し付け加えてもよろしいですか？会議を30分に絞ったことで私たちの集中力は本当に上がりました。"
            }
        ]
    },
    "39": {
        "category": "Introducing & Shifting Topics",
        "categoryJpn": "話題の導入・転換",
        "items": [
            {
                "eng": "Moving on to ..., ...",
                "jpn": "〜に話題を移すと、…",
                "linking": "+ Noun, then + Clause",
                "formality": "Neutral",
                "exampleEng": "Moving on to team rituals, virtual coffee breaks help remote workers feel less isolated.",
                "exampleJpn": "チームの習慣に話題を移すと、オンライン雑談休憩はリモート社員の孤独感を和らげるのに役立ちます。"
            },
            {
                "eng": "I’d like to bring up ...",
                "jpn": "〜という話題を取り上げたいと思います",
                "linking": "+ Noun",
                "formality": "Neutral",
                "exampleEng": "I’d like to bring up how hard it is for new hires to bond without casual office chats.",
                "exampleJpn": "オフィスでの雑談がない中で新入社員が打ち解けるのがいかに難しいかを取り上げたいと思います。"
            },
            {
                "eng": "Regarding ..., ...",
                "jpn": "〜に関しては、…",
                "linking": "+ Noun, then + Clause",
                "formality": "Polite / Formal",
                "exampleEng": "Regarding communication tools, clear rules on response times prevent constant stress.",
                "exampleJpn": "コミュニケーションツールに関しては、返信時間の明確なルールがあることで常時のストレスを防げます。"
            },
            {
                "eng": "On another note, ...",
                "jpn": "話は変わりますが、〜",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Async documentation is working well. On another note, we should plan an in-person meetup twice a year.",
                "exampleJpn": "非同期ドキュメントはうまく機能しています。話は変わりますが、年2回は対面の懇親会を企画すべきです。"
            },
            {
                "eng": "Let’s start with ...",
                "jpn": "まずは〜から始めましょう",
                "linking": "+ Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "Let’s start with small wins—celebrating finished tasks publicly in Slack boosts morale.",
                "exampleJpn": "まずは小さな取り組みから始めましょう。完了した仕事をSlackで称え合うだけでも士気が上がります。"
            },
            {
                "eng": "Next, let’s look at ...",
                "jpn": "次に、〜を見てみましょう",
                "linking": "+ Noun / wh-Clause",
                "formality": "Neutral",
                "exampleEng": "Next, let’s look at how managers can check workload fairly when they can’t see desks.",
                "exampleJpn": "次に、デスクが見えない環境でマネージャーがどうやって公平に業務量を把握できるか見てみましょう。"
            },
            {
                "eng": "When it comes to ..., ...",
                "jpn": "〜のこととなると、…",
                "linking": "+ Noun / -ing, then + Clause",
                "formality": "Neutral",
                "exampleEng": "When it comes to building trust remotely, keeping promises matters more than staying online late.",
                "exampleJpn": "リモートで信頼を築くこととなると、遅くまでオンラインでいることより約束を守ることの方が重要です。"
            }
        ]
    },
    "40": {
        "category": "Digressing & Returning to the Point",
        "categoryJpn": "脱線・本題に戻る",
        "items": [
            {
                "eng": "Before I forget, ...",
                "jpn": "忘れないうちに言っておくと、〜",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Quiet pods are essential in open offices. Before I forget, good acoustic panels help a lot too.",
                "exampleJpn": "オープンオフィスには集中ブースが不可欠です。忘れないうちに言うと、吸音パネルもかなり効果があります。"
            },
            {
                "eng": "Going back to what I was saying, ...",
                "jpn": "先ほどの話に戻ると、〜",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Going back to what I was saying, hot-desking works well only if lockers and monitors are easy to use.",
                "exampleJpn": "先ほどの話に戻ると、フリーアドレスはロッカーや外部モニターが使いやすくて初めてうまく機能します。"
            },
            {
                "eng": "Speaking of ..., ...",
                "jpn": "〜といえば、…",
                "linking": "+ Noun / \"which\", then + Clause",
                "formality": "Neutral",
                "exampleEng": "Natural light improves focus. Speaking of which, plants around the office make the room feel calmer.",
                "exampleJpn": "自然光は集中力を高めます。それに関連して言えば、オフィスに観葉植物があると空間が落ち着きます。"
            },
            {
                "eng": "Getting back on track, ...",
                "jpn": "話を本題に戻すと、〜",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Getting back on track, office design should support both quiet coding and quick team huddles.",
                "exampleJpn": "話を本題に戻すと、オフィス設計は静かなコーディングと素早い打ち合わせの両方を支えるべきです。"
            },
            {
                "eng": "By the way, ...",
                "jpn": "ところで",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Standing desks are great for posture. By the way, our new lounge coffee machine is amazing.",
                "exampleJpn": "昇降デスクは姿勢にとても良いです。ところで、新しいラウンジのコーヒーマシンは最高ですね。"
            },
            {
                "eng": "Anyway, ...",
                "jpn": "それはさておき / とにかく",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "We spent ten minutes debating chair brands! Anyway, comfort is worth investing in.",
                "exampleJpn": "椅子のブランドについて10分も議論してしまいました！とにかく、座り心地には投資する価値があります。"
            },
            {
                "eng": "That reminds me—...",
                "jpn": "それで思い出しましたが、〜",
                "linking": "+ Clause",
                "formality": "Casual",
                "exampleEng": "Relaxed dress codes boost morale. That reminds me—our casual Friday survey results came out today.",
                "exampleJpn": "柔軟な服装規定は士気を高めます。それで思い出しましたが、カジュアルフライデーの調査結果が今日出ていました。"
            }
        ]
    },
    "42": {
        "category": "Giving Advice & Recommendations",
        "categoryJpn": "アドバイス・提案をする",
        "items": [
            {
                "eng": "It might be a good idea to ...",
                "jpn": "〜すると良いかもしれません",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "For a client lunch, it might be a good idea to book a quiet table away from the kitchen.",
                "exampleJpn": "クライアントとの会食なら、厨房から離れた静かな席を予約すると良いかもしれません。"
            },
            {
                "eng": "I’d recommend ...",
                "jpn": "〜することをおすすめします",
                "linking": "+ -ing / Noun",
                "formality": "Polite / Formal",
                "exampleEng": "I’d recommend checking dietary restrictions in advance when hosting international guests.",
                "exampleJpn": "海外からのゲストをもてなす際は、事前に食事制限を確認しておくことをおすすめします。"
            },
            {
                "eng": "You might want to ...",
                "jpn": "〜した方がいいかもしれませんよ",
                "linking": "+ Base Verb",
                "formality": "Casual",
                "exampleEng": "That bistro gets packed by noon, so you might want to head out ten minutes early.",
                "exampleJpn": "あのビストロは正午には満席になるので、10分早めに出た方がいいかもしれませんよ。"
            },
            {
                "eng": "One option would be to ...",
                "jpn": "一つの選択肢としては〜することです",
                "linking": "+ Base Verb",
                "formality": "Polite / Formal",
                "exampleEng": "One option would be to choose a restaurant with set lunch courses so ordering stays simple.",
                "exampleJpn": "注文がスムーズに進むよう、ランチコースのあるお店を選ぶのも一つの選択肢です。"
            },
            {
                "eng": "Why don’t we ...?",
                "jpn": "〜してみませんか？",
                "linking": "+ Base Verb",
                "formality": "Casual",
                "exampleEng": "Why don’t we try the new Thai restaurant across from the station after Friday’s release?",
                "exampleJpn": "金曜日のリリースが終わったら、駅前の新しいタイ料理店に行ってみませんか？"
            },
            {
                "eng": "It’s worth ...",
                "jpn": "〜する価値があります",
                "linking": "+ -ing",
                "formality": "Neutral",
                "exampleEng": "Even if there’s a short line, that handmade pasta shop is definitely worth waiting for.",
                "exampleJpn": "少し行列ができていても、あの生パスタのお店は間違いなく並んで待つ価値があります。"
            },
            {
                "eng": "Make sure (that) ...",
                "jpn": "必ず〜するようにしてください",
                "linking": "+ Clause",
                "formality": "Neutral",
                "exampleEng": "Make sure that you ask for an itemized receipt if it’s a company expense.",
                "exampleJpn": "会社の経費にする場合は、必ず明細付きの領収書をもらうようにしてください。"
            }
        ]
    },
    "54": {
        "category": "Describing Past Habits & States",
        "categoryJpn": "過去の習慣・状態を述べる",
        "items": [
            {
                "eng": "In those days, ...",
                "jpn": "当時は / あの頃は",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Before 2020, almost everyone commuted daily. In those days, video calls were mainly for overseas branches.",
                "exampleJpn": "2020年以前はほぼ全員が毎日通勤していました。当時は、ビデオ通話は主に海外支社との連絡用でした。"
            },
            {
                "eng": "I didn’t use to ...",
                "jpn": "以前は〜していませんでした",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "I didn’t use to care much about desk ergonomics until I started working from home.",
                "exampleJpn": "在宅勤務を始めるまでは、デスクの人間工学などあまり気にしていませんでした。"
            },
            {
                "eng": "Things were very different back in ...",
                "jpn": "〜当時は状況が全く違っていました",
                "linking": "+ Year / Decade",
                "formality": "Neutral",
                "exampleEng": "Things were very different back in the 2010s, when asking to work from home felt unusual.",
                "exampleJpn": "在宅勤務を申し出ることが珍しかった2010年代当時は、状況が全く違っていました。"
            },
            {
                "eng": "Back then, ...",
                "jpn": "あの頃は / 当時は",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "We used paper approval stamps for every contract. Back then, someone had to go to the office just to stamp forms.",
                "exampleJpn": "以前はすべての契約書に紙の決裁印を使っていました。当時は、押印のためだけに出社する人が必要でした。"
            },
            {
                "eng": "Growing up, ...",
                "jpn": "子どもの頃は / 育った環境では",
                "linking": "Sentence Linker + Past Clause",
                "formality": "Casual",
                "exampleEng": "Growing up, I always assumed office jobs meant riding packed rush-hour trains every morning.",
                "exampleJpn": "子どもの頃は、会社員の仕事といえば毎朝満員電車に揺られるものだとばかり思っていました。"
            },
            {
                "eng": "I used to ...",
                "jpn": "以前はよく〜していました",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "I used to spend nearly two hours a day commuting before our company went hybrid.",
                "exampleJpn": "会社がハイブリッド勤務になる前は、1日2時間近くを通勤に費やしていました。"
            },
            {
                "eng": "When I was younger, I would always ...",
                "jpn": "もっと若かった頃は、いつも〜していたものです",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "When I was younger, I would always stay late at my desk just to look busy.",
                "exampleJpn": "もっと若かった頃は、忙しそうに見せるためだけにいつも遅くまでデスクに残っていたものです。"
            }
        ]
    },
    "55": {
        "category": "Describing Trends & Changes",
        "categoryJpn": "トレンド・変化を述べる",
        "items": [
            {
                "eng": "Compared to five years ago, ...",
                "jpn": "5年前と比べると",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Compared to five years ago, AI assistants can summarize long technical documents in seconds.",
                "exampleJpn": "5年前と比べると、AIアシスタントは長い技術文書を数秒で要約できるようになりました。"
            },
            {
                "eng": "Little by little, ... / Gradually, ...",
                "jpn": "少しずつ / 徐々に",
                "linking": "Sentence Linker",
                "formality": "Casual / Neutral",
                "exampleEng": "Gradually, AI tools are becoming standard features inside everyday office software.",
                "exampleJpn": "徐々に、AIツールは日常的なオフィスソフトの標準機能になりつつあります。"
            },
            {
                "eng": "It’s getting harder / easier to ...",
                "jpn": "〜するのがだんだん難しく／簡単になってきています",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "It’s getting easier to prototype web apps quickly, even for small startup teams.",
                "exampleJpn": "小規模なスタートアップのチームでも、Webアプリの試作品を素早く作るのがだんだん簡単になってきています。"
            },
            {
                "eng": "Nowadays, ... / These days, ...",
                "jpn": "最近では / 今日では",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "These days, many developers use AI coding assistants to catch simple syntax errors.",
                "exampleJpn": "最近では、多くの開発者が単純な構文ミスを見つけるためにAIコーディング支援を使っています。"
            },
            {
                "eng": "More and more people are ...",
                "jpn": "ますます多くの人が〜しています",
                "linking": "+ -ing",
                "formality": "Neutral",
                "exampleEng": "More and more people are using voice assistants to draft emails and translate messages.",
                "exampleJpn": "ますます多くの人が、メールの下書きやメッセージの翻訳にAIアシスタントを活用しています。"
            },
            {
                "eng": "Over the past few years, ...",
                "jpn": "ここ数年の間に",
                "linking": "Sentence Linker + Present Perfect Clause",
                "formality": "Neutral",
                "exampleEng": "Over the past few years, generative AI has transformed customer support chatbots.",
                "exampleJpn": "ここ数年の間に、生成AIはカスタマーサポートのチャットボットを大きく変革しました。"
            },
            {
                "eng": "There has been a big increase / drop in ...",
                "jpn": "〜が大幅に増加／減少しています",
                "linking": "+ Noun",
                "formality": "Polite / Formal",
                "exampleEng": "There has been a big increase in demand for engineers who understand AI security.",
                "exampleJpn": "AIセキュリティを理解しているエンジニアへの需要が大幅に増加しています。"
            }
        ]
    },
    "57": {
        "category": "Expressing Preferences & Priorities",
        "categoryJpn": "好み・優先順位を表す",
        "items": [
            {
                "eng": "I’d rather ... than ...",
                "jpn": "…するよりもむしろ〜したいです",
                "linking": "+ Base Verb ... + Base Verb",
                "formality": "Neutral",
                "exampleEng": "I’d rather watch one episode after dinner than stay up until 2 AM binge-watching.",
                "exampleJpn": "夜中の2時までイッキ見して夜更かしするよりも、夕食後に1話だけ観る方がいいです。"
            },
            {
                "eng": "I prefer ... to ...",
                "jpn": "…よりも〜の方が好きです",
                "linking": "+ Noun / -ing ... + Noun / -ing",
                "formality": "Neutral",
                "exampleEng": "I prefer watching sci-fi blockbusters at a cinema to streaming them on a small laptop.",
                "exampleJpn": "SF大作映画は小さなノートPCで配信視聴するよりも、映画館で観る方が好きです。"
            },
            {
                "eng": "Given the choice, I’d ...",
                "jpn": "もし選べるなら、〜します",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "Given the choice, I’d watch foreign movies with original audio and subtitles.",
                "exampleJpn": "もし選べるなら、外国映画はオリジナルの音声と字幕で観ます。"
            },
            {
                "eng": "I’m more into ...",
                "jpn": "どちらかというと〜の方が好きです",
                "linking": "+ Noun / -ing",
                "formality": "Casual",
                "exampleEng": "I’m more into short mystery series than hundred-episode dramas.",
                "exampleJpn": "100話もある長編ドラマより、どちらかというと短いミステリーシリーズの方が好きです。"
            },
            {
                "eng": "Instead of ..., ...",
                "jpn": "〜する代わりに、…",
                "linking": "+ Noun / -ing, then + Clause",
                "formality": "Neutral",
                "exampleEng": "Instead of flipping through channels randomly, I keep a watchlist of friend recommendations.",
                "exampleJpn": "なんとなくチャンネルを切り替え続ける代わりに、友人のおすすめリストを作っています。"
            },
            {
                "eng": "Rather than ..., ...",
                "jpn": "〜するよりもむしろ、…",
                "linking": "+ Noun / -ing, then + Clause",
                "formality": "Polite / Formal",
                "exampleEng": "Rather than relying only on CGI, great directors focus on strong characters first.",
                "exampleJpn": "CGだけに頼るよりもむしろ、優れた監督はまず魅力的な人物描写に力を入れます。"
            },
            {
                "eng": "My top priority is ...",
                "jpn": "私の最優先事項は〜です",
                "linking": "+ Noun / -ing / to + Verb",
                "formality": "Polite / Formal",
                "exampleEng": "On weeknights, my top priority is getting seven hours of sleep, so I turn off the TV by eleven.",
                "exampleJpn": "平日の夜は7時間睡眠をとることが最優先なので、11時までにテレビを消しています。"
            }
        ]
    },
    "59": {
        "category": "High-Frequency Habits",
        "categoryJpn": "高頻度の習慣を表す",
        "items": [
            {
                "eng": "I tend to ...",
                "jpn": "私は〜する傾向があります / つい〜しがちです",
                "linking": "+ Base Verb",
                "formality": "Neutral",
                "exampleEng": "I tend to take a twenty-minute brisk walk during my lunch break to clear my head.",
                "exampleJpn": "頭をすっきりさせるために、昼休みに20分間の早歩きをするようにしています。"
            },
            {
                "eng": "Nine times out of ten, ...",
                "jpn": "十中八九 / ほとんどいつも",
                "linking": "Sentence Linker",
                "formality": "Casual",
                "exampleEng": "Nine times out of ten, stretching for five minutes fixes my stiff shoulders.",
                "exampleJpn": "ほとんどの場合、5分間ストレッチをするだけで肩こりが楽になります。"
            },
            {
                "eng": "More often than not, ...",
                "jpn": "たいていの場合 / 多くの場合",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "More often than not, I cook dinner at home on weekdays instead of ordering takeout.",
                "exampleJpn": "たいていの場合、平日はテイクアウトを頼まずに自宅で夕食を作っています。"
            },
            {
                "eng": "As a general rule, ...",
                "jpn": "原則として / 基本的に",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "As a general rule, I avoid caffeine after three o’clock so I can fall asleep easily.",
                "exampleJpn": "寝つきを良くするために、原則として午後3時以降はカフェインを控えています。"
            },
            {
                "eng": "Pretty regularly",
                "jpn": "かなり定期的に",
                "linking": "End of Clause",
                "formality": "Casual",
                "exampleEng": "My coworkers and I go jogging around the palace park pretty regularly.",
                "exampleJpn": "同僚たちと、皇居周辺の公園をかなり定期的にジョギングしています。"
            },
            {
                "eng": "Most of the time, ...",
                "jpn": "たいていの場合は / 普段は",
                "linking": "Sentence Linker",
                "formality": "Neutral",
                "exampleEng": "Most of the time, I take the stairs up to the fourth floor instead of waiting for the elevator.",
                "exampleJpn": "普段はエレベーターを待たずに、4階まで階段を使うようにしています。"
            },
            {
                "eng": "I have a habit of ...",
                "jpn": "私には〜する習慣（癖）があります",
                "linking": "+ -ing",
                "formality": "Neutral",
                "exampleEng": "I have a habit of drinking a full glass of water right after waking up.",
                "exampleJpn": "朝起きてすぐにコップ1杯の水を飲む習慣があります。"
            }
        ]
    },
    "60": {
        "category": "Low-Frequency Habits",
        "categoryJpn": "低頻度の習慣・たまにする行動",
        "items": [
            {
                "eng": "Every so often",
                "jpn": "時折 / たまに",
                "linking": "Sentence Linker / End of Clause",
                "formality": "Casual",
                "exampleEng": "Every so often, our department organizes a casual coffee chat with another team.",
                "exampleJpn": "時折、うちの部署では他部署とのカジュアルなコーヒー雑談会を開いています。"
            },
            {
                "eng": "From time to time",
                "jpn": "時々 / 折に触れて",
                "linking": "Sentence Linker / End of Clause",
                "formality": "Neutral",
                "exampleEng": "Even close teammates misunderstand each other in chat messages from time to time.",
                "exampleJpn": "仲の良いチームメイト同士でも、チャットでは時々誤解が生じることがあります。"
            },
            {
                "eng": "Once in a blue moon",
                "jpn": "ごくまれに / めったにないことですが",
                "linking": "End of Clause",
                "formality": "Casual",
                "exampleEng": "Our whole remote division gathers at headquarters only once in a blue moon.",
                "exampleJpn": "フルリモートの事業部全員が本社に集まるのは、本当にごくまれな機会だけです。"
            },
            {
                "eng": "Occasionally, ...",
                "jpn": "時折 / たまに",
                "linking": "Sentence Linker / Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "Occasionally, I grab lunch with colleagues from accounting to hear different perspectives.",
                "exampleJpn": "違う視点の話を聞くために、たまに経理部の同僚とランチに行きます。"
            },
            {
                "eng": "Rarely / Hardly ever",
                "jpn": "めったに〜ない / ほとんど〜ない",
                "linking": "Mid-Sentence",
                "formality": "Neutral",
                "exampleEng": "I hardly ever send work messages on weekends because everyone needs real downtime.",
                "exampleJpn": "誰もがしっかり休む時間を必要としているため、週末に仕事の連絡を送ることはほとんどありません。"
            },
            {
                "eng": "Every now and then",
                "jpn": "時々 / たまに",
                "linking": "Sentence Linker / End of Clause",
                "formality": "Casual",
                "exampleEng": "Every now and then, celebrating a finished project after work helps strengthen team bonds.",
                "exampleJpn": "たまに仕事終わりにプロジェクト完了のお祝いをすると、チームの絆が深まります。"
            },
            {
                "eng": "Once in a while",
                "jpn": "たまには / 時々",
                "linking": "Sentence Linker / End of Clause",
                "formality": "Neutral",
                "exampleEng": "Working from home is efficient, though meeting in person once in a while builds warmer relationships.",
                "exampleJpn": "在宅勤務は効率的ですが、たまには対面で会う方がより温かい人間関係を築けます。"
            }
        ]
    }
};

// Thematic mapping from each Opinion Exchange lesson ID (45 lessons) to its category ID
const lessonTransitionMap = {
    "1": 20,
    "3": 15,
    "5": 60,
    "8": 57,
    "10": 26,
    "12": 11,
    "15": 30,
    "17": 28,
    "19": 5,
    "22": 1,
    "24": 24,
    "26": 27,
    "29": 4,
    "31": 7,
    "33": 18,
    "36": 9,
    "38": 34,
    "40": 35,
    "43": 55,
    "45": 33,
    "47": 25,
    "50": 42,
    "52": 13,
    "54": 2,
    "57": 31,
    "59": 36,
    "61": 21,
    "64": 54,
    "66": 39,
    "68": 29,
    "71": 8,
    "73": 23,
    "75": 12,
    "78": 38,
    "80": 17,
    "82": 37,
    "85": 16,
    "87": 10,
    "89": 19,
    "92": 59,
    "94": 14,
    "96": 6,
    "99": 40,
    "101": 3,
    "103": 22
};

// Helper to fetch the 7 transitional expressions (and category metadata) for any Opinion Exchange lesson
function getTransitionsForLesson(lessonId) {
    const catId = lessonTransitionMap[lessonId];
    if (catId && transitionCategories[catId]) {
        return transitionCategories[catId].items;
    }
    return [];
}

function getTransitionCategoryForLesson(lessonId) {
    const catId = lessonTransitionMap[lessonId];
    if (catId && transitionCategories[catId]) {
        return {
            id: catId,
            category: transitionCategories[catId].category,
            categoryJpn: transitionCategories[catId].categoryJpn,
            items: transitionCategories[catId].items
        };
    }
    return null;
}
