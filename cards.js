const cards = [
  {
    id: 1,
    title: "先跨出去再說",
    sentence: "沒有人是在準備好之後才出發，大多數人都是出發之後才慢慢準備好。",
    image: "images/001.png"
  },
  {
    id: 2,
    title: "試錯也是進度",
    sentence: "今天的失敗不是繞路，而是替未來少踩一個坑。",
    image: "images/002.png"
  },
  {
    id: 3,
    title: "未完成也值得慶祝",
    sentence: "完成度60%，永遠比計畫中的100%更有價值。",
    image: "images/003.png"
  },
  {
    id: 4,
    title: "你的存在有重量",
    sentence: "有些改變不會立刻發生，但曾經被你影響的人會記得很久。",
    image: "images/004.png"
  },
  {
    id: 5,
    title: "勇敢",
    sentence: "勇敢不是不害怕，而是帶著害怕繼續前進。",
    image: "images/005.png"
  },
  {
    id: 6,
    title: "相信累積",
    sentence: "每天前進一點點，也是在改變人生。",
    image: "images/006.png"
  },
  {
    id: 7,
    title: "慢慢也會到",
    sentence: "不用急著追上別人，每個人都有自己的時區。",
    image: "images/007.png"
  },
  {
    id: 8,
    title: "休息不是投降",
    sentence: "手機都要充電，人類憑什麼全年無休？",
    image: "images/008.png"
  },
  {
    id: 9,
    title: "今天先這樣",
    sentence: "不是每一天都要逆風翻盤，有時候平安度過一天就很好。",
    image: "images/009.png"
  },
  {
    id: 10,
    title: "允許低潮",
    sentence: "月亮都有陰晴圓缺，你當然也可以。",
    image: "images/010.png"
  },
  {
    id: 11,
    title: "不用每件事都做好",
    sentence: "人生不是期末評量，沒有總平均這回事。",
    image: "images/011.png"
  },
  {
    id: 12,
    title: "慢一點沒關係",
    sentence: "重要的不是速度，而是不要把自己弄丟。",
    image: "images/012.png"
  },
  {
    id: 13,
    title: "你的感受是真的",
    sentence: "不用合理化疲憊，累了就是累了。",
    image: "images/013.png"
  },
  {
    id: 14,
    title: "放過自己",
    sentence: "今天對自己仁慈一點。",
    image: "images/014.png"
  },
  {
    id: 15,
    title: "深呼吸",
    sentence: "你不需要每一刻都很堅強。",
    image: "images/015.png"
  },
  {
    id: 16,
    title: "平安就是成就",
    sentence: "今天能好好活著，也值得鼓掌。",
    image: "images/016.png"
  },
  {
    id: 17,
    title: "花開有時",
    sentence: "不是努力沒有成果，只是有些種子長得比較慢。",
    image: "images/017.png"
  },
  {
    id: 18,
    title: "未來正在靠近",
    sentence: "有些答案不是想出來的，而是活著活著就出現了。",
    image: "images/018.png"
  },
  {
    id: 19,
    title: "相信累積",
    sentence: "今天的努力，未來都會回答你。",
    image: "images/019.png"
  },
  {
    id: 20,
    title: "轉彎不是迷路",
    sentence: "有時候只是換一條更適合你的路。",
    image: "images/020.png"
  },
  {
    id: 21,
    title: "值得期待",
    sentence: "總會有一件好事，值得你撐到明天。",
    image: "images/021.png"
  },
  {
    id: 22,
    title: "保持相信",
    sentence: "世界偶爾令人失望，但希望一直都在。",
    image: "images/022.png"
  },
  {
    id: 23,
    title: "辛苦了",
    sentence: "不是客套話，是真的覺得你已經很努力了。",
    image: "images/023.png"
  },
  {
    id: 24,
    title: "謝謝今天的你",
    sentence: "即使今天不完美，你依然撐過來了。",
    image: "images/024.png"
  },
  {
    id: 25,
    title: "不用一直堅強",
    sentence: "偶爾示弱，也是一種勇敢。",
    image: "images/025.png"
  },
  {
    id: 26,
    title: "溫柔對自己",
    sentence: "如果是朋友遇到同樣的事，你一定不會這麼苛責他。",
    image: "images/026.png"
  },
  {
    id: 27,
    title: "值得被愛",
    sentence: "不是因為表現得夠好，而是因為你就是你。",
    image: "images/027.png"
  },
  {
    id: 28,
    title: "謝謝你的善意",
    sentence: "這世界很急，但你沒有忘記溫柔。",
    image: "images/028.png"
  },
  {
    id: 29,
    title: "今天很好",
    sentence: "不用更優秀，今天的你就很好。",
    image: "images/029.png"
  },
  {
    id: 30,
    title: "抱抱自己",
    sentence: "如果沒有人擁抱你，就先抱抱自己。",
    image: "images/030.png"
  },
  {
    id: 31,
    title: "你的光一直都在",
    sentence: "只是偶爾被烏雲遮住了。",
    image: "images/031.png"
  },
  {
    id: 32,
    title: "願你平安喜樂",
    sentence: "願你在風雨裡，也能感受到溫暖。",
    image: "images/032.png"
  },
  {
    id: 33,
    title: "值得放生",
    sentence: "不是所有問題都值得解決。",
    image: "images/033.png"
  },
  {
    id: 34,
    title: "停止內耗",
    sentence: "對方可能根本沒在想這件事。",
    image: "images/034.png"
  },
  {
    id: 35,
    title: "世界本來就不合理",
    sentence: "所以不用一直懷疑自己。",
    image: "images/035.png"
  },
  {
    id: 36,
    title: "今日KPI",
    sentence: "活著。",
    image: "images/036.png"
  },
  {
    id: 37,
    title: "加班不會感動宇宙",
    sentence: "準時下班也是一種革命。",
    image: "images/037.png"
  },
  {
    id: 38,
    title: "能量不足",
    sentence: "請稍後再努力。",
    image: "images/038.png"
  },
  {
    id: 39,
    title: "今天先活著",
    sentence: "其他明天再說。",
    image: "images/039.png"
  },
  {
    id: 40,
    title: "人生好難",
    sentence: "但還是先去吃飯吧。",
    image: "images/040.png"
  },
  {
    id: 41,
    title: "不用說沒事",
    sentence: "有事就是有事。",
    image: "images/041.png"
  },
  {
    id: 42,
    title: "撐不住也沒關係",
    sentence: "不是每個人都能一直扛著世界。",
    image: "images/042.png"
  },
  {
    id: 43,
    title: "今天先不要懂事",
    sentence: "世界已經對你要求很多了。",
    image: "images/043.png"
  },
  {
    id: 44,
    title: "眼淚都知道",
    sentence: "那些說不出口的，眼淚都知道。",
    image: "images/044.png"
  },
  {
    id: 45,
    title: "不是玻璃心",
    sentence: "只是心真的受傷了。",
    image: "images/045.png"
  },
  {
    id: 46,
    title: "今天真的太難了",
    sentence: "能走到現在，你已經很厲害。",
    image: "images/046.png"
  },
  {
    id: 47,
    title: "如果想哭就哭",
    sentence: "忍住不會比較成熟。",
    image: "images/047.png"
  },
  {
    id: 48,
    title: "哭完再出發",
    sentence: "沒有人規定要邊哭邊跑。",
    image: "images/048.png"
  },
  {
    id: 49,
    title: "夠了",
    sentence: "真的夠了。",
    image: "images/049.png"
  },
  {
    id: 50,
    title: "我不是神",
    sentence: "不要什麼都丟給我。",
    image: "images/050.png"
  },
  {
    id: 51,
    title: "我看起來很閒嗎",
    sentence: "這是一個疑問句。",
    image: "images/051.png"
  },
  {
    id: 52,
    title: "免費資源",
    sentence: "不要把我的善良當成理所當然。",
    image: "images/052.png"
  },
  {
    id: 53,
    title: "耐心額度",
    sentence: "今日已全部用完。",
    image: "images/053.png"
  },
  {
    id: 54,
    title: "沉默不是接受",
    sentence: "我只是在忍。",
    image: "images/054.png"
  },
  {
    id: 55,
    title: "不要增加難度",
    sentence: "我正在練習情緒管理。",
    image: "images/055.png"
  },
  {
    id: 56,
    title: "先不要講道理",
    sentence: "我現在只有情緒。",
    image: "images/056.png"
  },
  {
    id: 57,
    title: "深呼吸",
    sentence: "不是因為原諒了，是因為不想後悔。",
    image: "images/057.png"
  },
  {
    id: 58,
    title: "今天沒翻桌",
    sentence: "已經很有修養了。",
    image: "images/058.png"
  },
  {
    id: 59,
    title: "沒有標準答案",
    sentence: "每條路都有風景，也都有代價。",
    image: "images/059.png"
  },
  {
    id: 60,
    title: "別急著證明自己",
    sentence: "真正厲害的人，最後都在做自己。",
    image: "images/060.png"
  },
  {
    id: 61,
    title: "允許改變",
    sentence: "昨天的答案，不一定適合今天的你。",
    image: "images/061.png"
  },
  {
    id: 62,
    title: "成為喜歡的大人",
    sentence: "至少不要辜負自己。",
    image: "images/062.png"
  },
  {
    id: 63,
    title: "把日子過成作品",
    sentence: "每一天都在創作人生。",
    image: "images/063.png"
  },
  {
    id: 64,
    title: "溫柔而堅定",
    sentence: "溫柔不是軟弱，堅定不是固執。",
    image: "images/064.png"
  },
  {
    id: 65,
    title: "你很重要",
    sentence: "無論走到哪裡，都別忘了自己的價值。",
    image: "images/065.png"
  },
  {
    id: 66,
    title: "你的影響",
    sentence: "也許你不知道，但你真的改變了很多人。",
    image: "images/066.png"
  },
  {
    id: 67,
    title: "默默支持",
    sentence: "謝謝那些不用開口，就願意站在身邊的人。",
    image: "images/067.png"
  },
  {
    id: 68,
    title: "平凡的日常",
    sentence: "後來才發現，最值得懷念的，都是那些平凡的一天。",
    image: "images/068.png"
  },
  {
    id: 69,
    title: "可以放下了",
    sentence: "不是忘記，而是不再讓它困住自己。",
    image: "images/069.png"
  },
  {
    id: 70,
    title: "不是你的責任",
    sentence: "不是所有人的情緒，都需要由你承擔。",
    image: "images/070.png"
  },
  {
    id: 71,
    title: "讓它過去",
    sentence: "有些故事，適合收藏，不適合重演。",
    image: "images/071.png"
  },
  {
    id: 72,
    title: "不必證明",
    sentence: "真正理解你的人，不需要你一直解釋。",
    image: "images/072.png"
  },
  {
    id: 73,
    title: "允許結束",
    sentence: "有些結束，不是失敗，而是新的開始。",
    image: "images/073.png"
  },
  {
    id: 74,
    title: "留白",
    sentence: "留一點空間，讓新的美好進來。",
    image: "images/074.png"
  },
  {
    id: 75,
    title: "放過自己",
    sentence: "今天開始，不再用昨天懲罰今天。",
    image: "images/075.png"
  },
  {
    id: 76,
    title: "先喝一口",
    sentence: "很多事情，喝完飲料再想，會比較可愛。",
    image: "images/076.png"
  },
  {
    id: 77,
    title: "人間清醒",
    sentence: "有些事情不是你不夠好，是它本來就很荒謬。",
    image: "images/077.png"
  },
  {
    id: 78,
    title: "內心小劇場",
    sentence: "表面很淡定，內心已經演完整部連續劇。",
    image: "images/078.png"
  },
  {
    id: 79,
    title: "成年人",
    sentence: "嘴上說沒事，心裡已經寫完三千字心得。",
    image: "images/079.png"
  },
  {
    id: 80,
    title: "今日運勢",
    sentence: "適合吃飯、睡覺、散步，不適合內耗。",
    image: "images/080.png"
  },
  {
    id: 81,
    title: "船到橋頭",
    sentence: "有時候不是有辦法，而是最後真的有辦法。",
    image: "images/081.png"
  },
  {
    id: 82,
    title: "專業微笑",
    sentence: "有些笑容，是多年歷練出來的專業技能。",
    image: "images/082.png"
  },
  {
    id: 83,
    title: "先吃飯",
    sentence: "空腹容易懷疑人生，先吃飽再說。",
    image: "images/083.png"
  },
  {
    id: 84,
    title: "今天很棒",
    sentence: "如果今天沒有把自己氣哭，就值得慶祝。",
    image: "images/084.png"
  },
  {
    id: 85,
    title: "休息卡",
    sentence: "請暫停五分鐘，世界不會因此停止運轉。",
    image: "images/085.png"
  },
  {
    id: 86,
    title: "好運卡",
    sentence: "今天請特別留意，一件小小的幸運可能正在路上。",
    image: "images/086.png"
  },
  {
    id: 87,
    title: "任性卡",
    sentence: "今天可以為自己做一件一直想做的小事。",
    image: "images/087.png"
  },
  {
    id: 88,
    title: "睡覺卡",
    sentence: "很多煩惱，睡醒之後都會縮小一點。",
    image: "images/088.png"
  },
  {
    id: 89,
    title: "求救卡",
    sentence: "勇敢求助，不代表你不夠堅強。",
    image: "images/089.png"
  },
  {
    id: 90,
    title: "自由卡",
    sentence: "今天不用成為任何人期待的樣子，只要做自己。",
    image: "images/090.png"
  }
];