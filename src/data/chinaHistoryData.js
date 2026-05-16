// 中国历史时间轴数据 - 从夏朝到现代
// 数据格式：朝代 -> 统治者/皇帝 -> 重要历史事件

const chinaHistoryData = [
  {
    id: 'xia',
    name: '夏朝',
    nameEn: 'Xia Dynasty',
    startYear: -2070,
    endYear: -1600,
    color: '#c9a96e',
    description: '中国史书记载的第一个世袭制朝代，开启了"家天下"传统。',
    rulers: [
      { name: '禹', reign: '约前2070年', years: '-2070--2061', intro: '治水有功，建立夏朝' },
      { name: '启', reign: '约前2061年', years: '-2061--2041', intro: '禹之子，开创世袭制' },
      { name: '太康', reign: '', years: '-2041--2007', intro: '沉湎游乐，失国' },
      { name: '仲康', reign: '', years: '-2007--1978', intro: '太康弟' },
      { name: '相', reign: '', years: '-1978--1958', intro: '被寒浞所杀' },
      { name: '少康', reign: '', years: '-1928--1908', intro: '少康中兴' },
      { name: '桀', reign: '约前1675年', years: '-1688--1600', intro: '夏朝末代君主，暴虐无道' },
    ],
    events: [
      { year: '-2070', title: '禹建立夏朝', desc: '禹传位于启，世袭制开始' },
      { year: '-2041', title: '太康失国', desc: '太康耽于游乐，后羿夺权' },
      { year: '-1928', title: '少康中兴', desc: '少康复国，夏朝复兴' },
      { year: '-1600', title: '商汤灭夏', desc: '鸣条之战，夏朝灭亡' },
    ]
  },
  {
    id: 'shang',
    name: '商朝',
    nameEn: 'Shang Dynasty',
    startYear: -1600,
    endYear: -1046,
    color: '#cd7f32',
    description: '中国第一个有同时期文字记载的王朝，青铜文明达到高峰。',
    rulers: [
      { name: '汤', reign: '约前1600年', years: '-1600--1588', intro: '灭夏建商，仁德之君' },
      { name: '太甲', reign: '', years: '-1562--1544', intro: '初期昏庸，后改过自新' },
      { name: '盘庚', reign: '', years: '-1324--1292', intro: '迁都于殷，商朝复兴' },
      { name: '武丁', reign: '', years: '-1250--1192', intro: '武丁盛世，商朝鼎盛' },
      { name: '帝辛(纣)', reign: '', years: '-1075--1046', intro: '商朝末代君主' },
    ],
    events: [
      { year: '-1600', title: '鸣条之战', desc: '商汤灭夏，建立商朝' },
      { year: '-1324', title: '盘庚迁殷', desc: '迁都至殷（今安阳），商又称殷商' },
      { year: '-1250', title: '武丁盛世', desc: '商朝达到鼎盛时期' },
      { year: '-1046', title: '牧野之战', desc: '周武王伐纣，商朝灭亡' },
    ]
  },
  {
    id: 'western-zhou',
    name: '西周',
    nameEn: 'Western Zhou',
    startYear: -1046,
    endYear: -771,
    color: '#b8860b',
    description: '分封制与宗法制的确立时期，礼乐文明的开端。',
    rulers: [
      { name: '周武王(姬发)', reign: '前1046-前1043', years: '-1046--1043', intro: '伐纣灭商，建立周朝' },
      { name: '周成王(姬诵)', reign: '前1042-前1021', years: '-1042--1021', intro: '周公旦摄政，制礼作乐' },
      { name: '周康王(姬钊)', reign: '前1020-前996', years: '-1020--996', intro: '成康之治，天下安宁' },
      { name: '周昭王(姬瑕)', reign: '前995-前977', years: '-995--977', intro: '南征荆楚，丧命于汉水' },
      { name: '周穆王(姬满)', reign: '前976-前922', years: '-976--922', intro: '西征犬戎，周游天下' },
      { name: '周厉王(姬胡)', reign: '前877-前841', years: '-877--841', intro: '暴虐专断，国人暴动' },
      { name: '周宣王(姬静)', reign: '前827-前782', years: '-827--782', intro: '宣王中兴' },
      { name: '周幽王(姬宫涅)', reign: '前781-前771', years: '-781--771', intro: '烽火戏诸侯，西周灭亡' },
    ],
    events: [
      { year: '-1046', title: '牧野之战', desc: '武王伐纣，西周建立，定都镐京' },
      { year: '-1042', title: '周公摄政', desc: '周公旦辅佐成王，制礼作乐' },
      { year: '-841', title: '国人暴动', desc: '周厉王被逐，共和行政开始' },
      { year: '-771', title: '犬戎攻破镐京', desc: '周幽王被杀，平王东迁，西周结束' },
    ]
  },
  {
    id: 'eastern-zhou',
    name: '东周',
    nameEn: 'Eastern Zhou',
    startYear: -770,
    endYear: -256,
    color: '#a0866b',
    description: '王室衰微，诸侯争霸。分为春秋和战国两个时期，百家争鸣。',
    subPeriods: [
      {
        name: '春秋时期',
        startYear: -770,
        endYear: -476,
        description: '礼崩乐坏，诸侯争霸，百家争鸣开端',
        rulers: [
          { name: '周平王(姬宜臼)', reign: '前770-前720', years: '-770--720', intro: '东迁洛邑，东周开始' },
          { name: '周桓王(姬林)', reign: '前719-前697', years: '-719--697', intro: '与郑国交恶，威信扫地' },
          { name: '周庄王(姬佗)', reign: '前696-前682', years: '-696--682', intro: '在位期间诸侯势大' },
          { name: '周惠王(姬阆)', reign: '前676-前652', years: '-676--652', intro: '有子颓之乱' },
          { name: '周襄王(姬郑)', reign: '前651-前619', years: '-651--619', intro: '霸主齐桓公尊王攘夷' },
          { name: '周定王(姬瑜)', reign: '前606-前586', years: '-606--586', intro: '楚庄王问鼎中原' },
          { name: '周敬王(姬匄)', reign: '前519-前476', years: '-519--476', intro: '春秋时期结束' },
        ],
        events: [
          { year: '-770', title: '平王东迁', desc: '迁都洛邑(今洛阳)，东周开始' },
          { year: '-681', title: '齐桓公称霸', desc: '葵丘会盟，春秋首霸' },
          { year: '-632', title: '晋文公称霸', desc: '城濮之战，退避三舍' },
          { year: '-606', title: '楚庄王问鼎', desc: '问鼎中原，楚王称霸' },
          { year: '-551', title: '孔子诞生', desc: '儒家学派创始人孔子诞生' },
          { year: '-496', title: '吴越争霸', desc: '吴王阖闾、越王勾践争霸' },
        ]
      },
      {
        name: '战国时期',
        startYear: -475,
        endYear: -221,
        description: '七雄并立，各国变法图强，秦统一天下',
        rulers: [
          { name: '周元王(姬仁)', reign: '前475-前469', years: '-475--469', intro: '战国时期开始' },
          { name: '周赧王(姬延)', reign: '前314-前256', years: '-314--256', intro: '东周最后一位天子' },
        ],
        events: [
          { year: '-475', title: '战国开始', desc: '三家分晋，战国七雄格局形成' },
          { year: '-403', title: '三家分晋', desc: '韩赵魏三家分晋，标志战国开始' },
          { year: '-356', title: '商鞅变法', desc: '秦孝公任用商鞅变法，秦国崛起' },
          { year: '-278', title: '屈原投江', desc: '楚国大夫屈原投汨罗江自尽' },
          { year: '-260', title: '长平之战', desc: '秦将白起大败赵军，坑杀降卒40万' },
          { year: '-256', title: '周朝灭亡', desc: '秦灭周，东周结束' },
          { year: '-230', title: '秦灭韩国', desc: '秦统一战争开始' },
          { year: '-221', title: '秦始皇统一', desc: '秦灭六国，完成统一' },
        ]
      }
    ],
    events: [
      { year: '-770', title: '春秋争霸开始', desc: '周室衰微，诸侯争霸' },
      { year: '-551', title: '孔子诞生', desc: '儒家学派创始人' },
      { year: '-475', title: '战国时代', desc: '七雄并立，群雄逐鹿' },
      { year: '-221', title: '秦灭六国', desc: '秦始皇完成统一大业' },
    ]
  },
  {
    id: 'qin',
    name: '秦朝',
    nameEn: 'Qin Dynasty',
    startYear: -221,
    endYear: -207,
    color: '#8b0000',
    description: '中国第一个大一统王朝，建立了中央集权制度。虽二世而亡，但影响深远。',
    rulers: [
      { name: '秦始皇(嬴政)', reign: '前221-前210', years: '-221--210', intro: '统一六国，书同文车同轨，焚书坑儒' },
      { name: '秦二世(胡亥)', reign: '前210-前207', years: '-210--207', intro: '昏庸无能，赵高专权' },
      { name: '秦王子婴', reign: '前207', years: '-207--207', intro: '投降刘邦，秦朝灭亡' },
    ],
    events: [
      { year: '-221', title: '秦灭六国', desc: '秦始皇完成统一，建立秦朝' },
      { year: '-221', title: '书同文车同轨', desc: '统一文字、货币、度量衡、车轨' },
      { year: '-214', title: '修筑长城', desc: '连接战国长城，抵御匈奴' },
      { year: '-213', title: '焚书坑儒', desc: '思想控制，焚烧百家书籍' },
      { year: '-209', title: '陈胜吴广起义', desc: '大泽乡起义，秦末农民战争爆发' },
      { year: '-207', title: '秦朝灭亡', desc: '刘邦入咸阳，子婴投降' },
    ]
  },
  {
    id: 'han',
    name: '汉朝',
    nameEn: 'Han Dynasty',
    startYear: -202,
    endYear: 220,
    color: '#c41e3a',
    description: '中国历史上最强盛的王朝之一，"汉族""汉字"由此而来。分为西汉和东汉。',
    subPeriods: [
      {
        name: '西汉',
        startYear: -202,
        endYear: 9,
        description: '定都长安，经"文景之治"到汉武帝达到鼎盛',
        rulers: [
          { name: '汉高祖(刘邦)', reign: '前202-前195', years: '-202--195', intro: '建立汉朝，休养生息' },
          { name: '汉惠帝(刘盈)', reign: '前195-前188', years: '-195--188', intro: '吕后专权，无为而治' },
          { name: '汉文帝(刘恒)', reign: '前180-前157', years: '-180--157', intro: '文景之治，轻徭薄赋' },
          { name: '汉景帝(刘启)', reign: '前157-前141', years: '-157--141', intro: '文景之治，削藩平乱' },
          { name: '汉武帝(刘彻)', reign: '前141-前87', years: '-141--87', intro: '北击匈奴，开疆拓土，独尊儒术' },
          { name: '汉昭帝(刘弗陵)', reign: '前87-前74', years: '-87--74', intro: '霍光辅政，与民休息' },
          { name: '汉宣帝(刘询)', reign: '前74-前49', years: '-74--49', intro: '宣帝中兴，汉朝极盛' },
          { name: '汉元帝(刘奭)', reign: '前49-前33', years: '-49--33', intro: '柔仁好儒，西汉由盛转衰' },
          { name: '汉成帝(刘骜)', reign: '前33-前7', years: '-33--7', intro: '沉溺酒色，外戚专权' },
          { name: '王莽', reign: '9-23', years: '9-23', intro: '篡汉建立新朝，改制失败' },
        ],
        events: [
          { year: '-202', title: '刘邦称帝', desc: '楚汉之争胜利，建立西汉定都长安' },
          { year: '-200', title: '白登之围', desc: '刘邦被匈奴围于平城白登山' },
          { year: '-154', title: '七国之乱', desc: '吴王刘濞等七国反叛，周亚夫平定' },
          { year: '-141', title: '武帝即位', desc: '汉武帝即位，西汉进入鼎盛时期' },
          { year: '-138', title: '张骞出使西域', desc: '开辟丝绸之路' },
          { year: '-119', title: '漠北之战', desc: '卫青霍去病大胜匈奴' },
          { year: '-100', title: '司马迁著《史记》', desc: '中国第一部纪传体通史' },
          { year: '9', title: '王莽篡汉', desc: '王莽建立新朝，西汉灭亡' },
        ]
      },
      {
        name: '东汉',
        startYear: 25,
        endYear: 220,
        description: '定都洛阳，光武中兴，后期外戚宦官交替专权',
        rulers: [
          { name: '光武帝(刘秀)', reign: '25-57', years: '25-57', intro: '光武中兴，复兴汉室' },
          { name: '汉明帝(刘庄)', reign: '58-75', years: '58-75', intro: '明章之治，佛教传入' },
          { name: '汉章帝(刘炟)', reign: '76-88', years: '76-88', intro: '明章之治，宽厚治国' },
          { name: '汉和帝(刘肇)', reign: '89-105', years: '89-105', intro: '蔡伦改进造纸术' },
          { name: '汉安帝(刘祜)', reign: '107-125', years: '107-125', intro: '外戚宦官开始专权' },
          { name: '汉顺帝(刘保)', reign: '126-144', years: '126-144', intro: '外戚梁冀专权' },
          { name: '汉桓帝(刘志)', reign: '147-167', years: '147-167', intro: '党锢之祸开始' },
          { name: '汉灵帝(刘宏)', reign: '168-189', years: '168-189', intro: '宦官当道，黄巾起义' },
          { name: '汉献帝(刘协)', reign: '189-220', years: '189-220', intro: '东汉末代皇帝，被曹丕废黜' },
        ],
        events: [
          { year: '25', title: '光武中兴', desc: '刘秀称帝，定都洛阳，东汉建立' },
          { year: '67', title: '佛教传入', desc: '白马寺建立，佛教正式传入中国' },
          { year: '105', title: '蔡伦造纸', desc: '蔡伦改进造纸术，影响世界文明' },
          { year: '166', title: '第一次党锢之祸', desc: '宦官迫害士人，政治腐败' },
          { year: '184', title: '黄巾起义', desc: '张角领导太平道起义，东汉名存实亡' },
          { year: '189', title: '董卓之乱', desc: '董卓入京，天下大乱' },
          { year: '208', title: '赤壁之战', desc: '孙刘联军大败曹操，三分天下' },
          { year: '220', title: '曹丕篡汉', desc: '曹丕废献帝，东汉灭亡' },
        ]
      }
    ],
    events: [
      { year: '-202', title: '西汉建立', desc: '刘邦称帝，西汉开始' },
      { year: '-138', title: '丝绸之路', desc: '张骞出使西域，开通丝绸之路' },
      { year: '105', title: '造纸术发明', desc: '蔡伦改进造纸术' },
      { year: '184', title: '黄巾起义', desc: '东汉末年的农民大起义' },
      { year: '220', title: '三国鼎立', desc: '东汉灭亡，进入三国时期' },
    ]
  },
  {
    id: 'three-kingdoms',
    name: '三国',
    nameEn: 'Three Kingdoms',
    startYear: 220,
    endYear: 280,
    color: '#2e8b57',
    description: '魏、蜀、吴三国鼎立时期，英雄辈出的时代。',
    subPeriods: [
      {
        name: '曹魏',
        startYear: 220,
        endYear: 266,
        description: '曹操奠基，曹丕称帝，定都洛阳',
        rulers: [
          { name: '魏文帝(曹丕)', reign: '220-226', years: '220-226', intro: '逼汉献帝禅让，建立魏国' },
          { name: '魏明帝(曹叡)', reign: '227-239', years: '227-239', intro: '抵御蜀吴，托孤司马懿' },
          { name: '曹芳', reign: '240-254', years: '240-254', intro: '司马懿发动高平陵之变' },
          { name: '曹髦', reign: '254-260', years: '254-260', intro: '不甘傀儡，率众讨司马昭被杀' },
          { name: '曹奂', reign: '260-266', years: '260-266', intro: '末代皇帝，禅让于司马炎' },
        ],
        events: [
          { year: '220', title: '曹魏建立', desc: '曹丕逼汉献帝禅让，建立曹魏' },
          { year: '249', title: '高平陵之变', desc: '司马懿发动政变，控制曹魏大权' },
          { year: '263', title: '魏灭蜀', desc: '邓艾钟会伐蜀，后主刘禅投降' },
          { year: '266', title: '西晋代魏', desc: '司马炎废曹奂，建立西晋' },
        ]
      },
      {
        name: '蜀汉',
        startYear: 221,
        endYear: 263,
        description: '刘备建立，以"汉"为国号，定都成都',
        rulers: [
          { name: '昭烈帝(刘备)', reign: '221-223', years: '221-223', intro: '自称汉室宗亲，建立蜀汉' },
          { name: '后主(刘禅)', reign: '223-263', years: '223-263', intro: '诸葛亮辅政，后期宠信宦官' },
        ],
        events: [
          { year: '221', title: '蜀汉建立', desc: '刘备称帝，延续汉统' },
          { year: '222', title: '夷陵之战', desc: '刘备伐吴惨败，退守白帝城' },
          { year: '223', title: '白帝城托孤', desc: '刘备临终托孤于诸葛亮' },
          { year: '225', title: '七擒孟获', desc: '诸葛亮南征，平定南中' },
          { year: '228', title: '六出祁山', desc: '诸葛亮北伐曹魏，病逝五丈原' },
          { year: '263', title: '蜀汉灭亡', desc: '邓艾灭蜀，刘禅投降' },
        ]
      },
      {
        name: '东吴',
        startYear: 222,
        endYear: 280,
        description: '孙权建立，定都建业（南京）',
        rulers: [
          { name: '大帝(孙权)', reign: '222-252', years: '222-252', intro: '承父兄基业，鼎立江东' },
          { name: '孙亮', reign: '252-258', years: '252-258', intro: '年幼即位，被废黜' },
          { name: '孙休', reign: '258-264', years: '258-264', intro: '诛杀权臣孙綝' },
          { name: '孙皓', reign: '264-280', years: '264-280', intro: '末代皇帝，暴虐无道' },
        ],
        events: [
          { year: '222', title: '东吴建立', desc: '孙权称王，建立东吴' },
          { year: '229', title: '孙权称帝', desc: '孙权正式称帝' },
          { year: '230', title: '卫温赴夷洲', desc: '孙权派卫温到达台湾（夷洲）' },
          { year: '280', title: '西晋灭吴', desc: '王濬楼船下益州，东吴灭亡' },
        ]
      }
    ],
    events: [
      { year: '220', title: '曹魏建立', desc: '东汉灭亡，三国时代开始' },
      { year: '221', title: '蜀汉建立', desc: '刘备在成都称帝' },
      { year: '222', title: '东吴建立', desc: '孙权称帝建立东吴' },
      { year: '208', title: '赤壁之战', desc: '奠定三国鼎立格局' },
      { year: '280', title: '三国归晋', desc: '西晋灭吴，统一中国' },
    ]
  },
  {
    id: 'jin',
    name: '晋朝',
    nameEn: 'Jin Dynasty',
    startYear: 266,
    endYear: 420,
    color: '#6b8e23',
    description: '司马氏建立的统一王朝，分为西晋和东晋。',
    subPeriods: [
      {
        name: '西晋',
        startYear: 266,
        endYear: 316,
        description: '短暂统一，八王之乱后元气大伤',
        rulers: [
          { name: '晋武帝(司马炎)', reign: '266-290', years: '266-290', intro: '灭吴统一，太康繁荣' },
          { name: '晋惠帝(司马衷)', reign: '290-306', years: '290-306', intro: '"何不食肉糜"，白痴皇帝' },
          { name: '晋怀帝(司马炽)', reign: '307-311', years: '307-311', intro: '永嘉之乱被俘' },
          { name: '晋愍帝(司马邺)', reign: '313-316', years: '313-316', intro: '西晋末代皇帝' },
        ],
        events: [
          { year: '266', title: '西晋建立', desc: '司马炎代魏建晋' },
          { year: '280', title: '西晋灭吴', desc: '三国外孙皓投降，全国统一' },
          { year: '291', title: '八王之乱', desc: '司马氏宗室混战，西晋衰落' },
          { year: '311', title: '永嘉之乱', desc: '匈奴刘曜攻破洛阳，俘晋怀帝' },
          { year: '316', title: '西晋灭亡', desc: '匈奴攻陷长安，西晋结束' },
        ]
      },
      {
        name: '东晋',
        startYear: 317,
        endYear: 420,
        description: '偏安江南，门阀政治，淝水之战以少胜多',
        rulers: [
          { name: '晋元帝(司马睿)', reign: '317-323', years: '317-323', intro: '南渡建立东晋，王导执政' },
          { name: '晋明帝(司马绍)', reign: '323-325', years: '323-325', intro: '平定王敦之乱' },
          { name: '晋成帝(司马衍)', reign: '325-342', years: '325-342', intro: '苏峻之乱，庾亮执政' },
          { name: '晋穆帝(司马聃)', reign: '344-361', years: '344-361', intro: '幼年即位，褚太后摄政' },
          { name: '晋孝武帝(司马曜)', reign: '372-396', years: '372-396', intro: '谢安执政，淝水之战大胜' },
          { name: '晋恭帝(司马德文)', reign: '418-420', years: '418-420', intro: '禅让于刘裕，东晋灭亡' },
        ],
        events: [
          { year: '317', title: '东晋建立', desc: '司马睿在建康称帝，东晋开始' },
          { year: '383', title: '淝水之战', desc: '谢玄以少胜多大败前秦苻坚' },
          { year: '399', title: '孙恩卢循起义', desc: '东晋末年大规模农民起义' },
          { year: '420', title: '刘宋代晋', desc: '刘裕废晋恭帝，东晋灭亡' },
        ]
      }
    ],
    events: [
      { year: '266', title: '西晋建立', desc: '司马炎代魏' },
      { year: '291', title: '八王之乱', desc: '西晋宗室混战' },
      { year: '316', title: '西晋灭亡', desc: '永嘉之乱后西晋亡' },
      { year: '317', title: '东晋南渡', desc: '司马睿建康称帝' },
      { year: '383', title: '淝水之战', desc: '东晋大败前秦' },
      { year: '420', title: '进入南北朝', desc: '刘宋代晋，南北朝开始' },
    ]
  },
  {
    id: 'southern-northern',
    name: '南北朝',
    nameEn: 'Southern & Northern Dynasties',
    startYear: 420,
    endYear: 589,
    color: '#8b5a2b',
    description: '南朝与北朝对峙时期，佛教兴盛，民族融合加速。',
    subPeriods: [
      {
        name: '南朝',
        description: '宋齐梁陈四朝更迭',
        startYear: 420,
        endYear: 589,
        rulers: [
          { name: '宋武帝(刘裕)', reign: '420-422', years: '420-422', intro: '南朝宋建立者，寒门出身' },
          { name: '齐高帝(萧道成)', reign: '479-482', years: '479-482', intro: '南朝齐建立者' },
          { name: '梁武帝(萧衍)', reign: '502-549', years: '502-549', intro: '崇信佛教，侯景之乱' },
          { name: '陈武帝(陈霸先)', reign: '557-559', years: '557-559', intro: '南朝陈建立者' },
          { name: '陈后主(陈叔宝)', reign: '583-589', years: '583-589', intro: '荒淫误国，隋灭陈' },
        ],
        events: [
          { year: '420', title: '刘宋代晋', desc: '南北朝时期开始' },
          { year: '479', title: '萧道成代宋', desc: '南朝齐建立' },
          { year: '502', title: '梁朝建立', desc: '萧衍建立梁朝' },
          { year: '548', title: '侯景之乱', desc: '侯景叛乱，南朝衰落' },
          { year: '557', title: '陈朝建立', desc: '陈霸先建立陈朝' },
          { year: '589', title: '隋灭陈', desc: '隋朝统一南北' },
        ]
      },
      {
        name: '北朝',
        description: '北魏统一北方，后分裂为东魏西魏，被北齐北周取代',
        startYear: 386,
        endYear: 581,
        rulers: [
          { name: '北魏道武帝(拓跋珪)', reign: '386-409', years: '386-409', intro: '北魏开国皇帝' },
          { name: '北魏孝文帝(元宏)', reign: '471-499', years: '471-499', intro: '推行汉化改革，迁都洛阳' },
          { name: '北齐文宣帝(高洋)', reign: '550-559', years: '550-559', intro: '北齐建立者' },
          { name: '北周武帝(宇文邕)', reign: '560-578', years: '560-578', intro: '灭佛运动，统一北方' },
        ],
        events: [
          { year: '386', title: '北魏建立', desc: '拓跋珪称帝，建立北魏' },
          { year: '493', title: '孝文帝改革', desc: '迁都洛阳，全面汉化' },
          { year: '534', title: '北魏分裂', desc: '分裂为东魏和西魏' },
          { year: '550', title: '北齐建立', desc: '高洋取代东魏建立北齐' },
          { year: '577', title: '北周灭北齐', desc: '北周统一北方' },
          { year: '581', title: '隋代北周', desc: '杨坚代周建立隋朝' },
        ]
      }
    ],
    events: [
      { year: '420', title: '南北朝开始', desc: '刘裕建立宋朝（南朝宋）' },
      { year: '493', title: '孝文帝改革', desc: '北魏全面汉化改革' },
      { year: '589', title: '隋统一南北', desc: '隋灭陈，南北朝结束' },
    ]
  },
  {
    id: 'sui',
    name: '隋朝',
    nameEn: 'Sui Dynasty',
    startYear: 581,
    endYear: 618,
    color: '#d4a017',
    description: '承上启下的重要王朝，开创科举制和大运河，但二世而亡。',
    rulers: [
      { name: '隋文帝(杨坚)', reign: '581-604', years: '581-604', intro: '统一南北，开皇之治，创立科举' },
      { name: '隋炀帝(杨广)', reign: '604-618', years: '604-618', intro: '开凿大运河，三征高句丽，暴政亡国' },
    ],
    events: [
      { year: '581', title: '隋朝建立', desc: '杨坚代周建隋，定都长安' },
      { year: '589', title: '隋灭陈统一', desc: '隋灭南朝陈，结束南北朝分裂' },
      { year: '605', title: '开凿大运河', desc: '隋炀帝开凿大运河，贯通南北' },
      { year: '605', title: '创立科举制', desc: '隋炀帝正式设立进士科' },
      { year: '612', title: '三征高句丽', desc: '隋炀帝三次远征高句丽均失败' },
      { year: '618', title: '隋朝灭亡', desc: '江都兵变，隋炀帝被杀' },
    ]
  },
  {
    id: 'tang',
    name: '唐朝',
    nameEn: 'Tang Dynasty',
    startYear: 618,
    endYear: 907,
    color: '#d4af37',
    description: '中国历史上最强盛的王朝之一，经济繁荣、文化昌盛、对外开放。长安是当时世界最大的城市。',
    rulers: [
      { name: '唐高祖(李渊)', reign: '618-626', years: '618-626', intro: '太原起兵，建立唐朝' },
      { name: '唐太宗(李世民)', reign: '626-649', years: '626-649', intro: '贞观之治，千古明君' },
      { name: '唐高宗(李治)', reign: '650-683', years: '650-683', intro: '永徽之治，武则天参政' },
      { name: '武则天', reign: '690-705', years: '690-705', intro: '中国唯一女皇帝，改国号为周' },
      { name: '唐玄宗(李隆基)', reign: '712-756', years: '712-756', intro: '开元盛世，安史之乱' },
      { name: '唐肃宗(李亨)', reign: '756-762', years: '756-762', intro: '安史之乱中即位' },
      { name: '唐代宗(李豫)', reign: '762-779', years: '762-779', intro: '平定安史之乱' },
      { name: '唐德宗(李适)', reign: '779-805', years: '779-805', intro: '削藩与藩镇割据' },
      { name: '唐宪宗(李纯)', reign: '805-820', years: '805-820', intro: '元和中兴，削藩有成' },
      { name: '唐宣宗(李忱)', reign: '847-859', years: '847-859', intro: '大中之治，晚唐中兴' },
      { name: '唐僖宗(李儇)', reign: '874-888', years: '874-888', intro: '黄巢起义爆发' },
      { name: '唐哀帝(李柷)', reign: '904-907', years: '904-907', intro: '唐朝末代皇帝' },
    ],
    events: [
      { year: '618', title: '唐朝建立', desc: '李渊长安称帝，建立唐朝' },
      { year: '626', title: '玄武门之变', desc: '李世民杀太子建成、齐王元吉' },
      { year: '630', title: '唐灭东突厥', desc: '北方边患基本消除，四夷宾服' },
      { year: '641', title: '文成公主入藏', desc: '唐蕃和亲，促进汉藏交流' },
      { year: '690', title: '武周建立', desc: '武则天称帝，改唐为周' },
      { year: '712', title: '开元盛世', desc: '唐玄宗即位，唐朝进入全盛时期' },
      { year: '755', title: '安史之乱', desc: '安禄山叛乱，唐朝由盛转衰' },
      { year: '875', title: '黄巢起义', desc: '大规模农民起义，重创唐朝' },
      { year: '907', title: '唐朝灭亡', desc: '朱温篡唐建立后梁' },
    ]
  },
  {
    id: 'five-dynasties',
    name: '五代十国',
    nameEn: 'Five Dynasties & Ten Kingdoms',
    startYear: 907,
    endYear: 960,
    color: '#a67c52',
    description: '唐朝灭亡后的分裂时期，北方五代更替，南方十国并立。',
    rulers: [
      { name: '后梁太祖(朱温)', reign: '907-912', years: '907-912', intro: '唐朝节度使，篡唐建梁' },
      { name: '后唐庄宗(李存勖)', reign: '923-926', years: '923-926', intro: '灭后梁，统一北方大部' },
      { name: '后晋高祖(石敬瑭)', reign: '936-942', years: '936-942', intro: '割让幽云十六州给契丹' },
      { name: '后汉高祖(刘知远)', reign: '947-948', years: '947-948', intro: '后汉建立，国祚最短' },
      { name: '后周世宗(柴荣)', reign: '954-959', years: '954-959', intro: '励精图治，为北宋统一奠基' },
    ],
    events: [
      { year: '907', title: '五代开始', desc: '朱温篡唐，后梁建立' },
      { year: '916', title: '契丹建国', desc: '耶律阿保机建立辽朝' },
      { year: '936', title: '石敬瑭割燕云', desc: '割让幽云十六州给辽，贻害无穷' },
      { year: '960', title: '北宋建立', desc: '赵匡胤陈桥兵变，建立北宋' },
    ]
  },
  {
    id: 'northern-song',
    name: '北宋',
    nameEn: 'Northern Song',
    startYear: 960,
    endYear: 1127,
    color: '#e6a817',
    description: '文化经济高度发达，但重文轻武，军事积弱。',
    rulers: [
      { name: '宋太祖(赵匡胤)', reign: '960-976', years: '960-976', intro: '陈桥兵变，杯酒释兵权' },
      { name: '宋太宗(赵光义)', reign: '976-997', years: '976-997', intro: '灭北汉，基本统一全国' },
      { name: '宋真宗(赵恒)', reign: '997-1022', years: '997-1022', intro: '澶渊之盟，宋辽和平' },
      { name: '宋仁宗(赵祯)', reign: '1022-1063', years: '1022-1063', intro: '仁宗盛治，包拯范仲淹' },
      { name: '宋神宗(赵顼)', reign: '1067-1085', years: '1067-1085', intro: '支持王安石变法' },
      { name: '宋哲宗(赵煦)', reign: '1085-1100', years: '1085-1100', intro: '新旧党争激烈' },
      { name: '宋徽宗(赵佶)', reign: '1100-1126', years: '1100-1126', intro: '书画大家，靖康之耻' },
      { name: '宋钦宗(赵桓)', reign: '1126-1127', years: '1126-1127', intro: '靖康之变被金人掳走' },
    ],
    events: [
      { year: '960', title: '陈桥兵变', desc: '赵匡胤黄袍加身，建立北宋' },
      { year: '1004', title: '澶渊之盟', desc: '宋辽签订和约，百年和平' },
      { year: '1043', title: '庆历新政', desc: '范仲淹推行新政' },
      { year: '1069', title: '王安石变法', desc: '王安石推行熙宁变法' },
      { year: '1120', title: '方腊起义', desc: '北宋末年大规模农民起义' },
      { year: '1127', title: '靖康之耻', desc: '金兵攻破开封，徽钦二帝被俘' },
    ]
  },
  {
    id: 'southern-song',
    name: '南宋',
    nameEn: 'Southern Song',
    startYear: 1127,
    endYear: 1279,
    color: '#cc9a22',
    description: '偏安江南，经济文化继续发展，最终被蒙古所灭。',
    rulers: [
      { name: '宋高宗(赵构)', reign: '1127-1162', years: '1127-1162', intro: '南渡建立南宋，杀岳飞求和' },
      { name: '宋孝宗(赵昚)', reign: '1162-1189', years: '1162-1189', intro: '乾淳之治，北伐中原' },
      { name: '宋宁宗(赵扩)', reign: '1194-1224', years: '1194-1224', intro: '开禧北伐失败' },
      { name: '宋理宗(赵昀)', reign: '1224-1264', years: '1224-1264', intro: '联蒙灭金，端平入洛' },
      { name: '宋度宗(赵禥)', reign: '1264-1274', years: '1264-1274', intro: '贾似道专权' },
      { name: '宋恭帝(赵㫰)', reign: '1274-1276', years: '1274-1276', intro: '临安被元军攻破' },
      { name: '宋末帝(赵昺)', reign: '1278-1279', years: '1278-1279', intro: '崖山之战，跳海殉国' },
    ],
    events: [
      { year: '1127', title: '南宋建立', desc: '赵构在应天府称帝，后定都临安' },
      { year: '1141', title: '绍兴和议', desc: '宋金和议，岳飞被冤杀于风波亭' },
      { year: '1161', title: '采石矶大捷', desc: '虞允文大败金兵' },
      { year: '1234', title: '宋蒙灭金', desc: '宋蒙联军灭亡金朝' },
      { year: '1279', title: '崖山之战', desc: '陆秀夫背幼帝跳海，南宋灭亡' },
    ]
  },
  {
    id: 'liao',
    name: '辽朝',
    nameEn: 'Liao Dynasty',
    startYear: 916,
    endYear: 1125,
    color: '#4a7d8c',
    description: '契丹族建立的王朝，统治中国北方，与北宋对峙。',
    rulers: [
      { name: '辽太祖(耶律阿保机)', reign: '907-926', years: '907-926', intro: '统一契丹各部，建立辽朝' },
      { name: '辽太宗(耶律德光)', reign: '927-947', years: '927-947', intro: '得幽云十六州，改国号辽' },
      { name: '辽圣宗(耶律隆绪)', reign: '982-1031', years: '982-1031', intro: '萧太后摄政，辽朝鼎盛' },
      { name: '辽天祚帝(耶律延禧)', reign: '1101-1125', years: '1101-1125', intro: '被金朝所灭' },
    ],
    events: [
      { year: '916', title: '辽朝建立', desc: '耶律阿保机统一契丹称帝' },
      { year: '1004', title: '澶渊之盟', desc: '辽宋签订和约' },
      { year: '1125', title: '辽朝灭亡', desc: '金灭辽，辽朝灭亡' },
    ]
  },
  {
    id: 'jin-dynasty',
    name: '金朝',
    nameEn: 'Jin Dynasty',
    startYear: 1115,
    endYear: 1234,
    color: '#5c8a8c',
    description: '女真族建立的王朝，灭辽灭北宋，统治中国北方。',
    rulers: [
      { name: '金太祖(完颜阿骨打)', reign: '1115-1123', years: '1115-1123', intro: '统一女真各部，建立金朝' },
      { name: '金太宗(完颜吴乞买)', reign: '1123-1135', years: '1123-1135', intro: '灭辽灭北宋，掳徽钦二帝' },
      { name: '金世宗(完颜雍)', reign: '1161-1189', years: '1161-1189', intro: '大定之治，金朝鼎盛' },
      { name: '金章宗(完颜璟)', reign: '1189-1208', years: '1189-1208', intro: '文化昌盛，明昌之治' },
      { name: '金哀宗(完颜守绪)', reign: '1224-1234', years: '1224-1234', intro: '被宋蒙联军所灭' },
    ],
    events: [
      { year: '1115', title: '金朝建立', desc: '完颜阿骨打建立金朝' },
      { year: '1125', title: '金灭辽', desc: '金朝灭辽' },
      { year: '1127', title: '靖康之变', desc: '金兵攻破开封，北宋灭亡' },
      { year: '1141', title: '绍兴和议', desc: '金宋和议，划定边界' },
      { year: '1234', title: '金朝灭亡', desc: '宋蒙联军灭金' },
    ]
  },
  {
    id: 'yuan',
    name: '元朝',
    nameEn: 'Yuan Dynasty',
    startYear: 1271,
    endYear: 1368,
    color: '#2266aa',
    description: '蒙古族建立的统一王朝，疆域空前辽阔，横跨欧亚。',
    rulers: [
      { name: '元世祖(忽必烈)', reign: '1260-1294', years: '1260-1294', intro: '建立元朝，灭南宋统一全国' },
      { name: '元成宗(铁穆耳)', reign: '1294-1307', years: '1294-1307', intro: '守成之君' },
      { name: '元武宗(海山)', reign: '1307-1311', years: '1307-1311', intro: '滥赏亲信，财政危机' },
      { name: '元仁宗(爱育黎拔力八达)', reign: '1311-1320', years: '1311-1320', intro: '推行汉法，延祐复科' },
      { name: '元英宗(硕德八剌)', reign: '1320-1323', years: '1320-1323', intro: '至治改革，南坡之变被杀' },
      { name: '元文宗(图帖睦尔)', reign: '1328-1329,1330-1332', years: '1328-1332', intro: '两度即位，文化昌盛' },
      { name: '元顺帝(妥懽帖睦尔)', reign: '1333-1368', years: '1333-1368', intro: '元朝末代皇帝' },
    ],
    events: [
      { year: '1206', title: '成吉思汗建立蒙古', desc: '铁木真统一蒙古各部' },
      { year: '1271', title: '元朝建立', desc: '忽必烈改国号为"大元"' },
      { year: '1279', title: '崖山之战', desc: '元灭南宋，统一全国' },
      { year: '1351', title: '红巾军起义', desc: '元末农民大起义爆发' },
      { year: '1368', title: '元朝灭亡', desc: '明军攻入大都，元顺帝北逃' },
    ]
  },
  {
    id: 'ming',
    name: '明朝',
    nameEn: 'Ming Dynasty',
    startYear: 1368,
    endYear: 1644,
    color: '#cc3333',
    description: '中国历史上最后一个由汉族建立的大一统王朝，郑和下西洋、修筑长城。',
    rulers: [
      { name: '明太祖(朱元璋)', reign: '1368-1398', years: '1368-1398', intro: '布衣天子，洪武之治，反腐惩贪' },
      { name: '明惠帝(朱允炆)', reign: '1398-1402', years: '1398-1402', intro: '建文削藩，靖难之役' },
      { name: '明成祖(朱棣)', reign: '1402-1424', years: '1402-1424', intro: '靖难夺位，迁都北京，永乐盛世' },
      { name: '明仁宗(朱高炽)', reign: '1424-1425', years: '1424-1425', intro: '仁宣之治，在位仅一年' },
      { name: '明宣宗(朱瞻基)', reign: '1425-1435', years: '1425-1435', intro: '仁宣之治，三杨辅政' },
      { name: '明英宗(朱祁镇)', reign: '1435-1449,1457-1464', years: '1435-1464', intro: '土木堡之变被俘，夺门之变复辟' },
      { name: '明代宗(朱祁钰)', reign: '1449-1457', years: '1449-1457', intro: '于谦保卫北京' },
      { name: '明宪宗(朱见深)', reign: '1464-1487', years: '1464-1487', intro: '成化年间设立西厂' },
      { name: '明孝宗(朱祐樘)', reign: '1487-1505', years: '1487-1505', intro: '弘治中兴，勤政爱民' },
      { name: '明武宗(朱厚照)', reign: '1505-1521', years: '1505-1521', intro: '荒嬉无度，应州大捷' },
      { name: '明世宗(朱厚熜)', reign: '1521-1567', years: '1521-1567', intro: '嘉靖修道，严嵩专权，倭寇猖獗' },
      { name: '明穆宗(朱载坖)', reign: '1567-1572', years: '1567-1572', intro: '隆庆开关，俺答封贡' },
      { name: '明神宗(朱翊钧)', reign: '1572-1620', years: '1572-1620', intro: '万历怠政，张居正改革' },
      { name: '明光宗(朱常洛)', reign: '1620', years: '1620-1620', intro: '在位一月暴亡，红丸案' },
      { name: '明熹宗(朱由校)', reign: '1620-1627', years: '1620-1627', intro: '魏忠贤专权' },
      { name: '明思宗(朱由检)', reign: '1627-1644', years: '1627-1644', intro: '崇祯勤政但无力回天，煤山自缢' },
    ],
    events: [
      { year: '1368', title: '明朝建立', desc: '朱元璋在应天称帝，建立明朝' },
      { year: '1405', title: '郑和七下西洋', desc: '郑和率领庞大船队远航' },
      { year: '1421', title: '迁都北京', desc: '明成祖正式迁都北京' },
      { year: '1449', title: '土木堡之变', desc: '明英宗被瓦剌俘获' },
      { year: '1572', title: '张居正改革', desc: '万历年间推行一条鞭法等改革' },
      { year: '1644', title: '明朝灭亡', desc: '李自成攻入北京，崇祯自缢' },
    ]
  },
  {
    id: 'qing',
    name: '清朝',
    nameEn: 'Qing Dynasty',
    startYear: 1644,
    endYear: 1912,
    color: '#1a6b3c',
    description: '中国最后一个封建王朝，满族建立。历经康乾盛世，后因闭关锁国而衰落。',
    rulers: [
      { name: '清太祖(努尔哈赤)', reign: '1616-1626', years: '1616-1626', intro: '统一女真，建立后金' },
      { name: '清太宗(皇太极)', reign: '1626-1643', years: '1626-1643', intro: '改国号为清，为入关奠基' },
      { name: '清世祖(顺治)', reign: '1644-1661', years: '1644-1661', intro: '入关定鼎，统一全国' },
      { name: '清圣祖(康熙)', reign: '1661-1722', years: '1661-1722', intro: '智擒鳌拜，平定三藩，统一台湾' },
      { name: '清世宗(雍正)', reign: '1722-1735', years: '1722-1735', intro: '摊丁入亩，密折制度' },
      { name: '清高宗(乾隆)', reign: '1735-1796', years: '1735-1796', intro: '十全老人，康乾盛世顶峰' },
      { name: '清仁宗(嘉庆)', reign: '1796-1820', years: '1796-1820', intro: '白莲教起义，清朝由盛转衰' },
      { name: '清宣宗(道光)', reign: '1820-1850', years: '1820-1850', intro: '鸦片战争，签订南京条约' },
      { name: '清文宗(咸丰)', reign: '1850-1861', years: '1850-1861', intro: '太平天国运动，英法联军' },
      { name: '清穆宗(同治)', reign: '1861-1874', years: '1861-1874', intro: '同治中兴，洋务运动开始' },
      { name: '清德宗(光绪)', reign: '1874-1908', years: '1874-1908', intro: '戊戌变法，义和团运动' },
      { name: '宣统帝(溥仪)', reign: '1908-1912', years: '1908-1912', intro: '末代皇帝，辛亥革命退位' },
    ],
    events: [
      { year: '1644', title: '清军入关', desc: '吴三桂引清军入关，清朝开始统治全国' },
      { year: '1683', title: '统一台湾', desc: '施琅率军收复台湾' },
      { year: '1689', title: '尼布楚条约', desc: '中俄签订第一个边界条约' },
      { year: '1715', title: '平定准噶尔', desc: '康熙平定准噶尔叛乱' },
      { year: '1840', title: '鸦片战争', desc: '英国发动鸦片战争，中国近代史开端' },
      { year: '1842', title: '南京条约', desc: '中国第一个不平等条约' },
      { year: '1851', title: '太平天国', desc: '洪秀全领导太平天国运动' },
      { year: '1861', title: '洋务运动', desc: '自强求富，近代化开端' },
      { year: '1894', title: '甲午战争', desc: '中日甲午战争，北洋水师覆灭' },
      { year: '1898', title: '戊戌变法', desc: '康有为梁启超推动维新变法' },
      { year: '1900', title: '义和团运动', desc: '八国联军侵华' },
      { year: '1911', title: '辛亥革命', desc: '武昌起义，清朝统治瓦解' },
      { year: '1912', title: '清帝退位', desc: '溥仪退位，封建帝制终结' },
    ]
  },
  {
    id: 'republic',
    name: '中华民国',
    nameEn: 'Republic of China',
    startYear: 1912,
    endYear: 2026,
    color: '#2b5797',
    description: '亚洲第一个共和国。1949年前统治大陆，后迁台延续至今，当前实际管辖台澎金马地区。',
    leaders: [
      { name: '孙中山', reign: '1912', years: '1912-1912', intro: '临时大总统，创立民国' },
      { name: '袁世凯', reign: '1912-1916', years: '1912-1916', intro: '民国总统，复辟帝制失败' },
      { name: '黎元洪', reign: '1916-1917', years: '1916-1917', intro: '北洋时期总统' },
      { name: '段祺瑞', reign: '1916-1926', years: '1916-1926', intro: '皖系军阀执政' },
      { name: '蒋介石', reign: '1927-1975', years: '1927-1975', intro: '北伐统一，抗战领袖，迁台治理' },
      { name: '严家淦', reign: '1975-1978', years: '1975-1978', intro: '继任总统' },
      { name: '蒋经国', reign: '1978-1988', years: '1978-1988', intro: '推动十大建设，解除戒严' },
      { name: '李登辉', reign: '1988-2000', years: '1988-2000', intro: '首任民选总统，推动民主化' },
      { name: '陈水扁', reign: '2000-2008', years: '2000-2008', intro: '首次政党轮替' },
      { name: '马英九', reign: '2008-2016', years: '2008-2016', intro: '推动两岸交流' },
      { name: '蔡英文', reign: '2016-2024', years: '2016-2024', intro: '首位女性总统' },
      { name: '赖清德', reign: '2024-至今', years: '2024-2026', intro: '现任总统' },
    ],
    events: [
      { year: '1911', title: '辛亥革命', desc: '武昌起义，推翻清朝统治' },
      { year: '1912', title: '中华民国成立', desc: '孙中山就任临时大总统' },
      { year: '1915', title: '新文化运动', desc: '陈独秀创办《新青年》' },
      { year: '1919', title: '五四运动', desc: '反帝反封建的爱国运动' },
      { year: '1921', title: '中共成立', desc: '中国共产党在上海成立' },
      { year: '1926', title: '北伐战争', desc: '国民革命军北伐统一全国' },
      { year: '1931', title: '九一八事变', desc: '日本侵占东北' },
      { year: '1934', title: '长征', desc: '红军两万五千里长征' },
      { year: '1937', title: '全面抗战', desc: '七七事变，全民族抗战开始' },
      { year: '1945', title: '抗战胜利', desc: '日本投降，抗日战争胜利' },
      { year: '1949', title: '国民政府迁台', desc: '国共内战，国民政府迁至台北' },
      { year: '1987', title: '解严', desc: '蒋经国宣布解除戒严，开启民主化' },
      { year: '1996', title: '首次总统直选', desc: '台湾首次全民直选总统' },
    ]
  },
  {
    id: 'prc',
    name: '中华人民共和国',
    nameEn: "People's Republic of China",
    startYear: 1949,
    endYear: 2026,
    color: '#dc143c',
    description: '中国共产党领导的社会主义国家，实现了从站起来、富起来到强起来的伟大飞跃。',
    leaders: [
      { name: '毛泽东', reign: '1949-1976', years: '1949-1976', intro: '新中国缔造者，领导社会主义建设' },
      { name: '邓小平', reign: '1978-1997', years: '1978-1997', intro: '改革开放总设计师' },
      { name: '江泽民', reign: '1989-2002', years: '1993-2003', intro: '三个代表重要思想' },
      { name: '胡锦涛', reign: '2002-2012', years: '2003-2013', intro: '科学发展观，和谐社会' },
      { name: '习近平', reign: '2012-至今', years: '2013-2026', intro: '新时代中国特色社会主义' },
    ],
    events: [
      { year: '1949', title: '新中国成立', desc: '毛泽东在天安门城楼宣布中华人民共和国成立' },
      { year: '1950', title: '抗美援朝', desc: '中国人民志愿军赴朝作战' },
      { year: '1953', title: '一五计划', desc: '第一个五年计划开始实施' },
      { year: '1964', title: '第一颗原子弹', desc: '中国第一颗原子弹爆炸成功' },
      { year: '1971', title: '恢复联合国席位', desc: '中国恢复在联合国合法席位' },
      { year: '1978', title: '改革开放', desc: '十一届三中全会，改革开放开始' },
      { year: '1997', title: '香港回归', desc: '香港回归祖国' },
      { year: '1999', title: '澳门回归', desc: '澳门回归祖国' },
      { year: '2001', title: '加入WTO', desc: '中国正式加入世界贸易组织' },
      { year: '2003', title: '神舟五号', desc: '中国首次载人航天成功' },
      { year: '2008', title: '北京奥运会', desc: '第29届夏季奥运会成功举办' },
      { year: '2010', title: 'GDP超日本', desc: '中国成为世界第二大经济体' },
      { year: '2013', title: '一带一路', desc: '"一带一路"倡议提出' },
      { year: '2020', title: '全面脱贫', desc: '中国全面建成小康社会' },
      { year: '2021', title: '建党百年', desc: '中国共产党成立100周年' },
    ]
  }
];

// 扩展数据：将子朝代合并到扁平结构中便于渲染
function flattenHistoryData(data) {
  const flatList = [];
  
  data.forEach(dynasty => {
    if (dynasty.subPeriods) {
      flatList.push({
        id: dynasty.id,
        name: dynasty.name,
        nameEn: dynasty.nameEn,
        startYear: dynasty.startYear,
        endYear: dynasty.endYear,
        color: dynasty.color,
        description: dynasty.description,
        rulers: dynasty.rulers || [],
        events: dynasty.events || [],
        isParent: true,
        subPeriods: dynasty.subPeriods.map(sp => ({
          ...sp,
          parentId: dynasty.id,
          parentColor: dynasty.color,
        }))
      });
      dynasty.subPeriods.forEach(sp => {
        flatList.push({
          id: sp.name,
          parentId: dynasty.id,
          name: sp.name,
          startYear: sp.startYear || dynasty.startYear,
          endYear: sp.endYear || dynasty.endYear,
          color: dynasty.color,
          description: sp.description,
          rulers: sp.rulers || [],
          events: sp.events || [],
          isParent: false,
        });
      });
    } else {
      flatList.push({
        id: dynasty.id,
        name: dynasty.name,
        nameEn: dynasty.nameEn,
        startYear: dynasty.startYear,
        endYear: dynasty.endYear,
        color: dynasty.color,
        description: dynasty.description,
        rulers: dynasty.rulers || [],
        leaders: dynasty.leaders || [],
        events: dynasty.events || [],
        isParent: false,
      });
    }
  });
  
  return flatList;
}

const flatHistory = flattenHistoryData(chinaHistoryData);

export { chinaHistoryData, flatHistory };
export default chinaHistoryData;
