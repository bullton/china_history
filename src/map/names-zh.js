const EXACT = {
  // ── 现代国家与地区 ──
  'china': '中国', 'taiwan': '台湾', 'hong kong': '香港', 'macau': '澳门', 'hainan': '海南',
  'india': '印度', 'pakistan': '巴基斯坦', 'bangladesh': '孟加拉国', 'nepal': '尼泊尔', 'bhutan': '不丹',
  'sri lanka': '斯里兰卡', 'maldives': '马尔代夫', 'afghanistan': '阿富汗', 'iran': '伊朗', 'iraq': '伊拉克',
  'syria': '叙利亚', 'lebanon': '黎巴嫩', 'israel': '以色列', 'jordan': '约旦', 'saudi arabia': '沙特阿拉伯',
  'yemen': '也门', 'oman': '阿曼', 'united arab emirates': '阿联酋', 'qatar': '卡塔尔', 'bahrain': '巴林',
  'kuwait': '科威特', 'turkey': '土耳其', 'cyprus': '塞浦路斯', 'georgia': '格鲁吉亚', 'armenia': '亚美尼亚',
  'azerbaijan': '阿塞拜疆', 'kazakhstan': '哈萨克斯坦', 'uzbekistan': '乌兹别克斯坦', 'turkmenistan': '土库曼斯坦',
  'kyrgyzstan': '吉尔吉斯斯坦', 'tajikistan': '塔吉克斯坦', 'mongolia': '蒙古', 'japan': '日本', 'korea': '朝鲜半岛',
  'north korea': '朝鲜', 'south korea': '韩国', 'vietnam': '越南', 'laos': '老挝', 'cambodia': '柬埔寨',
  'thailand': '泰国', 'myanmar': '缅甸', 'burma': '缅甸', 'malaysia': '马来西亚', 'singapore': '新加坡',
  'indonesia': '印度尼西亚', 'philippines': '菲律宾', 'brunei': '文莱', 'timor-leste': '东帝汶',
  'papua new guinea': '巴布亚新几内亚', 'australia': '澳大利亚', 'new zealand': '新西兰', 'fiji': '斐济',
  'tonga': '汤加', 'samoa': '萨摩亚', 'tuvalu': '图瓦卢', 'kiribati': '基里巴斯', 'nauru': '瑙鲁',
  'palau': '帕劳', 'marshall islands': '马绍尔群岛', 'micronesia': '密克罗尼西亚', 'vanuatu': '瓦努阿图',
  'solomon islands': '所罗门群岛', 'new caledonia': '新喀里多尼亚', 'french polynesia': '法属波利尼西亚',
  'guam': '关岛', 'american samoa': '美属萨摩亚', 'niue': '纽埃', 'cook islands': '库克群岛',
  'wallis and futuna islands': '瓦利斯和富图纳', 'antarctica': '南极洲', 'greenland': '格陵兰',
  'iceland': '冰岛', 'norway': '挪威', 'sweden': '瑞典', 'finland': '芬兰', 'denmark': '丹麦',
  'germany': '德国', 'france': '法国', 'spain': '西班牙', 'portugal': '葡萄牙', 'italy': '意大利',
  'greece': '希腊', 'netherlands': '荷兰', 'belgium': '比利时', 'luxembourg': '卢森堡', 'switzerland': '瑞士',
  'austria': '奥地利', 'hungary': '匈牙利', 'romania': '罗马尼亚', 'bulgaria': '保加利亚', 'serbia': '塞尔维亚',
  'croatia': '克罗地亚', 'slovenia': '斯洛文尼亚', 'bosnia and herzegovina': '波黑', 'montenegro': '黑山',
  'north macedonia': '北马其顿', 'albania': '阿尔巴尼亚', 'poland': '波兰', 'czech republic': '捷克',
  'slovakia': '斯洛伐克', 'ukraine': '乌克兰', 'belarus': '白俄罗斯', 'white russia': '白俄罗斯',
  'lithuania': '立陶宛', 'latvia': '拉脱维亚', 'estonia': '爱沙尼亚', 'moldova': '摩尔多瓦',
  'ireland': '爱尔兰', 'united kingdom': '英国', 'russia': '俄罗斯', 'ussr': '苏联',
  'united states': '美国', 'united states of america': '美国', 'canada': '加拿大', 'mexico': '墨西哥',
  'guatemala': '危地马拉', 'belize': '伯利兹', 'honduras': '洪都拉斯', 'el salvador': '萨尔瓦多',
  'nicaragua': '尼加拉瓜', 'costa rica': '哥斯达黎加', 'panama': '巴拿马', 'cuba': '古巴', 'haiti': '海地',
  'dominican republic': '多米尼加共和国', 'jamaica': '牙买加', 'puerto rico': '波多黎各', 'bahamas': '巴哈马',
  'trinidad and tobago': '特立尼达和多巴哥', 'barbados': '巴巴多斯', 'grenada': '格林纳达',
  'dominica': '多米尼克', 'antigua and barbuda': '安提瓜和巴布达', 'saint kitts and nevis': '圣基茨和尼维斯',
  'saint lucia': '圣卢西亚', 'saint vincent and the grenadines': '圣文森特和格林纳丁斯',
  'montserrat': '蒙特塞拉特', 'anguilla': '安圭拉', 'guadeloupe': '瓜德罗普', 'martinique': '马提尼克',
  'saint martin': '圣马丁', 'saint barthelemy': '圣巴泰勒米', 'french guiana': '法属圭亚那',
  'netherlands antilles': '荷属安的列斯', 'aruba': '阿鲁巴', 'curaçao': '库拉索', 'bermuda': '百慕大',
  'colombia': '哥伦比亚', 'venezuela': '委内瑞拉', 'ecuador': '厄瓜多尔', 'peru': '秘鲁', 'bolivia': '玻利维亚',
  'brazil': '巴西', 'paraguay': '巴拉圭', 'uruguay': '乌拉圭', 'chile': '智利', 'argentina': '阿根廷',
  'guyana': '圭亚那', 'suriname': '苏里南', 'egypt': '埃及', 'libya': '利比亚', 'tunisia': '突尼斯',
  'algeria': '阿尔及利亚', 'morocco': '摩洛哥', 'sudan': '苏丹', 'south sudan': '南苏丹',
  'ethiopia': '埃塞俄比亚', 'eritrea': '厄立特里亚', 'djibouti': '吉布提', 'somalia': '索马里',
  'kenya': '肯尼亚', 'uganda': '乌干达', 'tanzania, united republic of': '坦桑尼亚', 'rwanda': '卢旺达',
  'burundi': '布隆迪', 'democratic republic of the congo': '刚果（金）', 'congo': '刚果',
  'central african republic': '中非共和国', 'chad': '乍得', 'cameroon': '喀麦隆', 'nigeria': '尼日利亚',
  'niger': '尼日尔', 'benin': '贝宁', 'togo': '多哥', 'ghana': '加纳', 'ivory coast': '科特迪瓦',
  'burkina faso': '布基纳法索', 'mali': '马里', 'senegal': '塞内加尔', 'guinea': '几内亚',
  'guinea-bissau': '几内亚比绍', 'sierra leone': '塞拉利昂', 'liberia': '利比里亚', 'mauritania': '毛里塔尼亚',
  'gambia': '冈比亚', 'cape verde': '佛得角', 'angola': '安哥拉', 'zambia': '赞比亚', 'zimbabwe': '津巴布韦',
  'mozambique': '莫桑比克', 'malawi': '马拉维', 'madagascar': '马达加斯加', 'namibia': '纳米比亚',
  'botswana': '博茨瓦纳', 'south africa': '南非', 'lesotho': '莱索托', 'eswatini': '埃斯瓦蒂尼',
  'swaziland': '斯威士兰', 'comoros': '科摩罗', 'mauritius': '毛里求斯', 'seychelles': '塞舌尔',
  'gabon': '加蓬', 'equatorial guinea': '赤道几内亚', 'zaire': '扎伊尔', 'tibet': '西藏', 'xinjiang': '新疆',
  'manchuria': '满洲', 'quebec': '魁北克', 'new south wales': '新南威尔士', 'mesopotamia (gb)': '美索不达米亚（英国）',
  'australia (uk)': '澳大利亚（英国）', 'new zealand (uk)': '新西兰（英国）',

  // ── 古代与古典 ──
  'ur': '乌尔', 'elam': '埃兰', 'hittites': '赫梯', 'urartu': '乌拉尔图', 'bactria': '巴克特里亚',
  'magadha': '摩揭陀', 'kalinga': '羯陵伽', 'kush': '库什', 'kushites': '库什人', 'meroe': '麦罗埃',
  'makurra': '马库拉', 'alwa': '阿尔瓦', 'axum': '阿克苏姆', 'numidia': '努米底亚', 'carthaginian empire': '迦太基帝国',
  'ptolemaic kingdom': '托勒密王国', 'seleucid kingdom': '塞琉古王国', 'empire of alexander': '亚历山大帝国',
  'achaemenid empire': '阿契美尼德帝国', 'parthian empire': '帕提亚帝国', 'parthia': '帕提亚',
  'sasanian empire': '萨珊帝国', 'sasanian dependencies': '萨珊属地', 'rome': '罗马', 'roman empire': '罗马帝国',
  'western roman empire': '西罗马帝国', 'eastern roman empire': '东罗马帝国', 'byzantine empire': '拜占庭帝国',
  'roman republic': '罗马共和国', 'mauryan empire': '孔雀帝国', 'gupta empire': '笈多帝国', 'kushan empire': '贵霜帝国',
  'satavahanihara': '百乘王朝', 'vakataka': '伐迦陀迦', 'palas': '波罗王朝', 'rashtrakuta': '罗湿陀罗拘陀',
  'chalukyas': '遮娄其', 'western chalukyas': '西遮娄其', 'gurjara pratihara': '瞿折罗-普腊蒂哈腊',
  'chola empire': '朱罗帝国', 'cholas': '朱罗', 'vijayanagara': '维查耶纳伽尔', 'saka kingdom': '塞种王国',
  'scythians': '斯基泰人', 'sarmates': '萨尔马提亚人', 'cimerians': '辛梅里安人', 'saces': '塞人',
  'yuezhi': '月氏', 'xiongnu': '匈奴', 'ruanruan': '柔然', 'göktürks': '突厥',
  'western gokturk khaganate': '西突厥汗国', 'uyghurs': '回鹘', 'khitans': '契丹', 'karluks': '葛逻禄',
  'karkhanids': '喀喇汗国', 'oghuz': '乌古斯', 'oghuz turks': '乌古斯突厥', 'khazars': '可萨',
  'volga bulgars': '伏尔加保加尔', 'bulgar khanate': '保加尔汗国', 'avars': '阿瓦尔人', 'magyars': '马扎尔人',
  'peshemegs': '佩切涅格人', 'cuman-kipchak confederation': '库曼-钦察联盟', 'cuman khanates': '库曼诸汗国',
  'kimek-kipchak khaganate': '基马克-钦察汗国', 'cumans': '库曼人', 'kipchaks': '钦察人',
  'hunnic empire': '匈人帝国', 'han': '汉', 'han empire': '汉帝国', 'han zhao': '汉赵',
  'qin': '秦', 'tang empire': '唐帝国', 'song empire': '宋帝国', 'sui empire': '隋帝国', 'ming empire': '明帝国',
  'ming chinese empire': '大明帝国', 'jin': '金', 'jin empire': '金帝国', 'liao': '辽', 'xixia': '西夏',
  'zhou states': '周代诸侯国', 'sixteen kingdoms': '十六国', 'toba wei': '北魏', 'balhae': '渤海国',
  'koguryo': '高句丽', 'gojoseon': '古朝鲜', 'yamato': '大和', 'tokugawa shogunate': '德川幕府',
  'empire of japan': '大日本帝国', 'imperial japan': '日本帝国', 'tibetan empire': '吐蕃帝国', 'tufan empire': '吐蕃',
  'zhangzhung kingdom': '象雄王国', 'nan chao': '南诏', 'đại việt': '大越', 'champa': '占婆', 'funan': '扶南',
  'khmer empire': '高棉帝国', 'ayutthaya': '阿瑜陀耶', 'sukhothai': '素可泰', 'kingdom of sukhotai': '素可泰王国',
  'rattanakosin kingdom': '拉达那哥欣王国', 'pagan': '蒲甘', 'bagan': '蒲甘', 'srivijaya empire': '三佛齐帝国',
  'majapahit': '满者伯夷', 'ava': '阿瓦', 'pagas': '帕甘', 'harapunchai': '哈里奔猜',

  // ── 中亚、中东与草原帝国 ──
  'abbasid caliphate': '阿拔斯哈里发国', 'umayyad caliphate': '倭马亚哈里发国', 'fatimid caliphate': '法蒂玛哈里发国',
  'almoravid dynasty': '穆拉比特王朝', 'almohad caliphate': '阿尔摩哈德哈里发国', 'idrisid caliphate': '伊德里斯哈里发国',
  'aghlabid emirate': '阿格拉布埃米尔国', 'zayyanid caliphate': '齐亚尼德哈里发国', 'hafsid caliphate': '哈夫斯哈里发国',
  'samanid empire': '萨曼帝国', 'saffarids': '萨法尔王朝', 'ghaznavid emirate': '伽色尼埃米尔国',
  'seljuk empire': '塞尔柱帝国', 'seljuk caliphate': '塞尔柱哈里发国', 'khwarazmian dynasty': '花剌子模王朝',
  'mamluke sultanate': '马穆鲁克苏丹国', 'sultanate of delhi': '德里苏丹国', 'mughal empire': '莫卧儿帝国',
  'timurid empire': '帖木儿帝国', 'timurid emirates': '帖木儿诸埃米尔国', 'ilkhanate': '伊儿汗国',
  'chagatai khanate': '察合台汗国', 'golden horde': '金帐汗国', 'khanate of the golden horde': '金帐汗国',
  'white horde': '白帐汗国', 'blue horde': '蓝帐汗国', 'nogai horde': '诺盖汗国', 'great khanate': '大汗国',
  'mongol empire': '蒙古帝国', 'mongols': '蒙古人', 'kara khitai khaganate': '西辽（喀喇契丹）',
  'khiva khanate': '希瓦汗国', 'kazan khanate': '喀山汗国', 'crimean khanate': '克里米亚汗国',
  'khanate of sibir': '西伯利亚汗国', 'quazaq khanate': '哈萨克汗国', 'bukara khanate': '布哈拉汗国',
  'buwayhid emirates': '白益诸埃米尔国', 'buyid emirate': '白益埃米尔国', 'saffarid emirates': '萨法尔诸埃米尔国',
  'suren kingdom': '苏伦王国', 'himyarite kingdom': '希木叶尔王国', 'hadramaut': '哈德拉毛',
  'emirate of córdoba': '科尔多瓦埃米尔国', 'caliphate of córdoba': '科尔多瓦哈里发国',
  'emirate of the white sheep turks': '白羊王朝', 'emirate of bin shal\'an': '本·沙兰埃米尔国',
  'soomra emirate': '苏姆拉埃米尔国', 'ottoman empire': '奥斯曼帝国', 'safavid empire': '萨法维帝国',
  'turan': '图兰', 'persia': '波斯', 'arabia': '阿拉伯', 'arabia (nejd)': '阿拉伯（内志）', 'nejd': '内志',
  'hejaz': '汉志', 'arabian pastoral nomads': '阿拉伯游牧民',

  // ── 欧洲 ──
  'roman britain': '罗马不列颠', 'holy roman empire': '神圣罗马帝国', 'frankish kingdom': '法兰克王国',
  'carolingian empire': '加洛林帝国', 'east francia': '东法兰克', 'west francia': '西法兰克',
  'visigoths': '西哥特人', 'visigothic kingdom': '西哥特王国', 'ostrogoths': '东哥特人', 'vandals': '汪达尔人',
  'franks': '法兰克人', 'norsemen': '诺斯人', 'normans': '诺曼人', 'celts': '凯尔特人',
  'celtiberians': '凯尔特伊比利亚人', 'germanic tribes': '日耳曼部落', 'slavic tribes': '斯拉夫部落',
  'slavonic tribes': '斯拉夫部落', 'proto-slavs': '原始斯拉夫人', 'magyars': '马扎尔人',
  'kalmar union': '卡尔马联盟', 'denmark-norway': '丹麦-挪威', 'sweden–norway': '瑞典-挪威',
  'poland-lithuania': '波兰-立陶宛', 'polish–lithuanian commonwealth': '波兰立陶宛联邦',
  'austro-hungarian empire': '奥匈帝国', 'austrian empire': '奥地利帝国', 'austria hungary': '奥匈帝国',
  'german empire': '德意志帝国', 'prussia': '普鲁士', 'castile': '卡斯蒂利亚', 'castille': '卡斯蒂利亚',
  'kingdom of france': '法兰西王国', 'kingdom of hungary': '匈牙利王国', 'imperial hungary': '匈牙利帝国',
  'grand duchy of moscow': '莫斯科大公国', 'grand duchy of finland': '芬兰大公国',
  'tsardom of muscovy': '莫斯科沙皇国', 'kievan rus': '基辅罗斯', 'kyivan rus': '基辅罗斯',
  'principality of novgorod': '诺夫哥罗德公国', 'principality of vladimir-suzdal': '弗拉基米尔-苏兹达尔公国',
  'other rus principalities': '罗斯诸公国', 'novgorod': '诺夫哥罗德', 'ryazan': '梁赞',
  'venice': '威尼斯', 'papal states': '教宗国', 'milan': '米兰', 'genoa': '热那亚', 'florence': '佛罗伦萨',
  'naples': '那不勒斯', 'sicily': '西西里', 'sardinia': '撒丁', 'corsica': '科西嘉', 'savoy': '萨伏依',
  'burgundy': '勃艮第', 'brittany': '布列塔尼', 'flanders': '佛兰德', 'bohemia': '波希米亚',
  'bavaria': '巴伐利亚', 'saxony': '萨克森', 'brandenburg': '勃兰登堡', 'hanover': '汉诺威',
  'württemberg': '符腾堡', 'hesse': '黑森', 'baden': '巴登', 'lorraine': '洛林', 'alsace': '阿尔萨斯',
  'portugal (uk)': '葡萄牙（英国）', 'spain (uk)': '西班牙（英国）', 'sicily (uk)': '西西里（英国）',
  'ireland (uk)': '爱尔兰（英国）', 'scotland (uk)': '苏格兰（英国）', 'wales (uk)': '威尔士（英国）',

  // ── 殖民与近代 ──
  'british raj': '英属印度', 'british east india company': '英国东印度公司', 'british protectorate': '英国保护国',
  'british east africa': '英属东非', 'british somaliland': '英属索马里兰', 'cape colony': '开普殖民地',
  'rhodesia': '罗得西亚', 'northern rhodesia': '北罗得西亚', 'southern rhodesia': '南罗得西亚',
  'transvaal': '德兰士瓦', 'union of south africa': '南非联邦', 'anglo-egyptian sudan': '英埃苏丹',
  'french west africa': '法属西非', 'french equatorial africa': '法属赤道非洲', 'french indochina': '法属印度支那',
  'french indo-china': '法属印度支那', 'french cameroons': '法属喀麦隆', 'french somaliland': '法属索马里兰',
  'belgian congo': '比属刚果', 'portuguese east africa': '葡属东非', 'portuguese guinea': '葡属几内亚',
  'german south-west africa': '德属西南非洲', 'german e. africa (tanganyika)': '德属东非（坦噶尼喀）',
  'italian somaliland': '意属索马里兰', 'dutch east indies': '荷属东印度', 'netherlands indies': '荷属印度',
  'dutch guinea': '荷属圭亚那', 'portuguese brazil': '葡属巴西', 'dutch brazil': '荷属巴西',
  'viceroyalty of new spain': '新西班牙总督区', 'viceroyalty of peru': '秘鲁总督区',
  'viceroyalty of brazil': '巴西总督区', 'viceroyalty of new granada': '新格拉纳达总督区',
  'viceroyalty of the río de la plata': '拉普拉塔总督区',
  'united provinces of the río de la plata': '拉普拉塔联合省', 'kingdom of brazil': '巴西王国',
  'rupert\'s land': '鲁珀特土地', 'luisiana': '路易斯安那', 'new south wales (uk)': '新南威尔士（英国）',
  'queensland (uk)': '昆士兰（英国）', 'south australia (uk)': '南澳大利亚（英国）',
  'western australia (uk)': '西澳大利亚（英国）', 'northern territory (uk)': '北领地（英国）',
  'tasmania (uk)': '塔斯马尼亚（英国）', 'dominion of newfoundland': '纽芬兰自治领',
  'united kingdom of great britain and ireland': '大不列颠及爱尔兰联合王国',
  'republic of turkey': '土耳其共和国', 'siam': '暹罗', 'manchukuo': '满洲国',

  // ── 美洲 ──
  'inuit': '因纽特人', 'inupiaq': '因纽皮雅特人', 'inupiat': '因纽皮雅特人', 'inuvialuit': '因纽瓦卢伊特人',
  'thule': '图勒人', 'dorset': '多塞特文化', 'cree': '克里人', 'cheyenne': '夏延人', 'apache': '阿帕奇人',
  'comanche': '科曼奇人', 'hopi': '霍皮人', 'pueblos': '普韦布洛人', 'cherokee': '切罗基人',
  'huron': '休伦人', 'maya city-states': '玛雅城邦', 'maya states': '玛雅诸国',
  'maya chiefdoms and states': '玛雅酋邦与诸国', 'aztec empire': '阿兹特克帝国', 'inca empire': '印加帝国',
  'tiahuanaco empire': '蒂瓦纳科帝国', 'huari empire': '瓦里帝国', 'wari': '瓦里', 'anasazi': '阿纳萨齐',
  'mogollon': '莫戈永文化', 'hopewell culture': '霍普韦尔文化', 'mound builders': '筑丘人',
  'paleo-siberian hunter-gatherers': '古西伯利亚狩猎采集者', 'arctic marine mammal hunters': '北极海洋哺乳动物猎手',
  'plain bison hunters': '平原野牛猎手', 'pampas cultures': '潘帕斯诸文化', 'patagonian shellfish and marine mammal hunters': '巴塔哥尼亚贝类与海兽猎手',
  'andean hunter-gatherers': '安第斯狩猎采集者', 'amazon hunter-gatherers': '亚马孙狩猎采集者',
  'caribbean hunter-gatherers': '加勒比狩猎采集者', 'mesoamerican hunter-gatherers and maïze farmers': '中美洲狩猎采集者与玉米农',
  'savanna hunter-gatherers': '稀树草原狩猎采集者', 'subarctic forest hunter-gatherers': '亚寒带森林狩猎采集者',
  'desert hunter-gatherers': '沙漠狩猎采集者', 'eastern north american hunter-gatherers': '北美东部狩猎采集者',
  'archaic amerindian hunter-gatherers': '古美洲狩猎采集者', 'plateau fichers and hunter gatherers': '高原渔猎采集者',
  'north american pacific foraging, hunting and fishing peoples': '北美太平洋沿岸渔猎采集诸族',
  'central asian khanates': '中亚诸汗国', 'saharan pastoral nomads': '撒哈拉游牧民',
  'saharan nomadic tribes': '撒哈拉游牧部落', 'tuareg nomadic tribes': '图阿雷格游牧部落',
  'west african cereal farmers': '西非谷物农', 'austro-asiatic rice cultures': '南亚语系稻作文化',
  'manioc farmers': '木薯农', 'maize farmers': '玉米农', 'ethiopian highland farmers': '埃塞俄比亚高原农',
  'papuan neolithic farmers': '巴布亚新石器农人', 'proto-altaic pastoralists': '原始阿尔泰游牧民',
  'iranian pastoralists': '伊朗游牧民', 'tungusic tribes': '通古斯部落', 'siberians': '西伯利亚诸族',
  'berber tribes': '柏柏尔部落', 'berbers': '柏柏尔人', 'bedouins': '贝都因人',
  'cushites': '库什人', 'khoisan': '科伊桑人', 'bantu': '班图人', 'bantu peoples': '班图诸族',
  'polynesians': '波利尼西亚人', 'austronesians': '南岛人', 'malays': '马来人', 'papuans': '巴布亚人',
  'papuan': '巴布亚人', 'aboriginal tribes': '原住民部落',
  'australian aboriginal hunter-gatherers': '澳洲原住民狩猎采集者',
  'tasmanian hunter-gatherers': '塔斯马尼亚狩猎采集者', 'ainu': '阿伊努人', 'jōmon': '绳文人',
  'okhotsk culture': '鄂霍次克文化', 'saami': '萨米人', 'sami': '萨米人', 'samis': '萨米人',
  'samoyèdes': '萨莫耶德人', 'permians': '彼尔姆人', 'nenets': '涅涅茨人', 'chukchi': '楚科奇人',
  'tungus': '通古斯人', 'ainu people': '阿伊努人', 'koraks': '科里亚克人', 'yukaghir': '尤卡吉尔人',
  'guisan': '桂桑人', 'guanches': '关切人', 'merina kingdom': '梅里纳王国', 'malagasy': '马尔加什人',
  'vazimba': '瓦津巴人', 'tupis': '图皮人', 'quechua': '克丘亚人', 'aymara kingdoms': '艾马拉诸国',
  'mapuche': '马普切人', 'wallmapu (mapuche)': '瓦尔马普（马普切）', 'charrua': '查鲁亚人',
  'charrúa': '查鲁亚人', 'tehuelche': '特维尔切人', 'aónikenk (tehuelche)': '特维尔切人（阿奥尼肯克）',

  // ── 非洲 ──
  'mali': '马里', 'songhai': '桑海', 'empire of ghana': '加纳帝国', 'kanem-bornu': '卡涅姆-博尔努',
  'kanem': '卡涅姆', 'sokoto caliphate': '索科托哈里发国', 'fulani empire': '富拉尼帝国', 'oyo': '奥约',
  'benin': '贝宁', 'kongo': '刚果王国', 'luba': '卢巴', 'lozi': '洛齐', 'mwenemutapa': '莫诺莫塔帕',
  'zimbabwe': '津巴布韦', 'funj': '丰吉', 'darfur': '达尔富尔', 'adal': '阿达勒', 'ifat': '伊法特',
  'abyssinia': '阿比西尼亚', 'kamerun': '德属喀麦隆', 'tukular caliphate': '图库勒哈里发国',
  'mossi states': '莫西诸国', 'hausa states': '豪萨诸国', 'kaarta': '卡尔塔', 'segu': '塞古',
  'azandes': '阿赞德人', 'mandes': '曼德人', 'oromo': '奥罗莫人', 'sultinate of zanzibar': '桑给巴尔苏丹国',
  'sultanate of zanzibar': '桑给巴尔苏丹国', 'muscat and oman': '马斯喀特和阿曼', 'sultinate of utetera': '乌特特拉苏丹国',
  'sultanate of utetera': '乌特特拉苏丹国', 'beja people': '贝扎人', 'blemmys': '布莱米人',
  'nubians': '努比亚人', 'daju': '达朱人', 'shilluk': '希卢克人',

  // ── 其它高频 ──
  'semites': '闪米特人', 'arabs': '阿拉伯人', 'arameans': '阿拉米人', 'dravidians': '达罗毗荼人',
  'vedic aryans': '吠陀雅利安人', 'tibetans': '吐蕃人', 'tibeto-burmanese': '藏缅人',
  'proto-tibetan cultures': '原始藏文化', 'sinic': '华夏', 'hindu kingdoms': '印度教诸王国',
  'minor hindu kingdoms': '印度教小国', 'hindu states': '印度教诸国', 'islamic states': '伊斯兰诸国',
  'islamic city-states': '伊斯兰城邦', 'islamic and hindu states': '伊斯兰与印度教诸国',
  'hindu kingdoms and republics': '印度教王国与共和国', 'minor hindu and buddhist kingdoms': '印度教与佛教小国',
  'minor hindu and buddhist states': '印度教与佛教小国', 'rajput kingdoms': '拉杰普特诸王国',
  'rajput clans and small states': '拉杰普特部族与小国', 'rajputs': '拉杰普特人', 'rajputana': '拉杰普塔纳',
  'maratha confederacy': '马拉塔联盟', 'mahratta states': '马拉塔诸国', 'sikhs': '锡克人',
  'sind': '信德', 'bengal': '孟加拉', 'lahore': '拉合尔', 'kanauj': '曲女城', 'bundlekhand': '本德尔坎德',
  'rajastan': '拉贾斯坦', 'kashmir': '克什米尔', 'nepal': '尼泊尔', 'bhutan': '不丹', 'assam': '阿萨姆',
  'ahom': '阿豪姆', 'shan states': '掸邦诸国', 'thai kingdoms': '泰人诸王国', 'thai': '泰人',
  'burmese kingdoms': '缅人诸王国', 'burmese': '缅人', 'koreans': '朝鲜人', 'japanese': '日本人',
  'chinese warlords': '中国军阀', 'post-ming warlords': '明末军阀', 'warlords': '军阀',
  'xinjiang': '新疆', 'tibet': '西藏', 'mongolia': '蒙古', 'manchuria': '满洲', 'sinkiang': '新疆',
  'united states of america (usa)': '美国', 'confederate states': '美利坚联盟国',
  'hunters-gatherers': '狩猎采集者', 'hunter-gatherers': '狩猎采集者',
  '1': '未命名区域',
};

const EXACT_MORE = {
  'taino': '泰诺人', 'guanahatabeyes': '瓜纳哈塔贝人', 'ute': '犹他人', 'koryaks': '科里亚克人',
  'itelmen': '伊捷尔缅人', 'blackfoot': '黑脚族', "t'atsaot'ine": '塔察奥蒂内人', 'athabaskan': '阿萨巴斯卡人',
  'athabascan': '阿萨巴斯卡人', 'kiowa': '基奥瓦人', 'alans': '阿兰人', 'caucasian alans': '高加索阿兰人',
  'blemmyes': '布莱米人', 'pegu': '勃固', 'teton': '特顿人', 'swedes': '瑞典人', 'pratiharas': '普腊蒂哈拉王朝',
  'malacca': '马六甲', 'byelarus': '白俄罗斯', 'chauhans': '乔汉王朝', 'touareg': '图阿雷格人',
  'tuaregs': '图阿雷格人', 'rio de oro': '里奥德奥罗', 'finnmark': '芬马克', 'golkonda': '戈尔孔达',
  'golconda': '戈尔孔达', 'mon-khmer': '孟-高棉人', 'gharra': '加拉', 'gros ventre': '大腹族',
  'komi': '科米人', 'futa toro': '富塔托罗', 'missouri': '密苏里人', 'solankis': '索兰基王朝',
  'kurykans': '骨利干', 'scotland': '苏格兰', 'mahra': '马赫拉', 'chuds': '楚德人',
  'northern paiute': '北派尤特人', 'bashkirs': '巴什基尔人', 'afanasevo': '阿凡纳谢沃文化',
  'flathead': '弗拉特黑德人', 'aaniiih': '阿尼人', 'oudh': '阿瓦德', 'bundelkhand': '本德尔坎德',
  'colchis': '科尔基斯', 'mandan': '曼丹人', 'santee': '桑蒂人', 'couture complex': '库蒂尔文化',
  'cahitas': '卡希塔人', 'burgundians': '勃艮第人', 'frisians': '弗里西亚人', 'illyrians': '伊利里亚人',
  'babylonia': '巴比伦', 'navajo': '纳瓦霍人', 'goryeo': '高丽', 'berar': '贝拉尔', 'multan': '木尔坦',
  'lunda': '隆达人', 'yugoslavia': '南斯拉夫', 'naskapi innu': '纳斯卡皮因纽人', 'crow': '克罗人',
  'iowa': '艾奥瓦人', 'silla': '新罗', 'geats': '耶阿特人', 'annam': '安南',
  'czechoslovakia': '捷克斯洛伐克', 'britany': '布列塔尼', 'aragón': '阿拉贡', 'ahmadnagar': '艾哈迈德讷格尔',
  'sámi': '萨米人', 'eyaq': '埃亚克', 'kashmir and ladakh': '克什米尔与拉达克', 'funnel-beaker': '漏斗杯文化',
  'laurel complex': '劳雷尔文化', 'point peninsula': '半岛角文化', 'porter': '波特文化',
  'city-states': '城邦', 'norte chico': '北奇科文明', 'valdivia': '瓦尔迪维亚文化', 'kerma': '克尔玛',
  'namazga': '纳马兹加文化', 'minoan': '米诺斯文明', 'cycladic': '基克拉泽斯文明',
  'indus valley civilization': '印度河流域文明', 'arakan': '阿拉干', 'gaya': '伽耶', 'yayoi': '弥生时代',
  'nazca': '纳斯卡文化', 'dacia': '达契亚', 'moche': '莫切文化', 'paleo-inuit': '古因纽特人',
  'simhala': '僧伽罗', 'teotihuacan': '特奥蒂瓦坎', 'paekche': '百济', 'monte albán': '蒙特阿尔班',
  'copena': '科佩纳文化', 'goodall focus': '古德尔文化', 'saugeen complex': '索金文化', 'miller': '米勒文化',
  'yueban': '悦般', 'boihaenum': '波伊海努姆', 'curonians': '库尔兰人', 'dumonii': '杜姆诺尼人',
  'shellfish gatherers': '贝类采集者', 'quapaw': '夸保人', 'hail': '哈伊勒', 'pallavas': '帕拉瓦王朝',
  'lombard principalities': '伦巴德诸公国', 'houma': '霍马人', 'mercia': '麦西亚', 'tuscany': '托斯卡纳',
  'shirvan': '希尔万', 'finns': '芬兰人', 'tepehuane': '特佩瓦内人', 'danes': '丹麦人', 'pyu state': '骠国',
  'trucial oman': '特鲁西尔阿曼', 'omaha': '奥马哈人', 'pandya state': '潘地亚国', 'miami': '迈阿密族',
  'saba': '示巴', 'cochin china': '交趾支那', 'spanish morocco': '西属摩洛哥', 'chola': '朱罗',
  'timucua': '蒂穆夸人', 'malaya': '马来亚', 'england and ireland': '英格兰与爱尔兰',
  'caucasian albania': '高加索阿尔巴尼亚', 'andronovo': '安德罗诺沃文化', 'parhae': '渤海国',
  'pskov': '普斯科夫', 'cappadocia': '卡帕多细亚', 'muscat': '马斯喀特', 'yuchi': '尤奇人',
  'dacians': '达契亚人', 'hindu shahis': '印度教沙希', 'lan na': '兰纳', 'chandellas': '昌德拉王朝',
  'pallava state': '帕拉瓦国', 'northmen': '诺斯人', 'chickasaw': '奇卡索人', 'vasconia': '巴斯科尼亚',
  'vallabhi': '伐腊毗', 'modena': '摩德纳', 'kawahsu': '卡瓦苏', 'griqualand west': '西格里夸兰',
  'dënéndeh': '德内人土地', 'león': '莱昂', 'mbailundu': '姆拜伦杜', 'thuringia': '图林根',
  'winebago': '温尼贝戈人', 'xecora': '谢科拉', 'surasena': '苏罗娑那', 'lombardy': '伦巴第',
  'orange free state': '奥兰治自由邦', 'spanish sahara': '西属撒哈拉', 'veracruz civilization': '韦拉克鲁斯文明',
  'walapai': '瓦拉派人', 'saxons': '萨克森人', 'basutoland': '巴苏陀兰', 'kamarupa': '迦摩缕波',
  'bagirmi': '巴吉尔米', 'essex': '埃塞克斯', 'muskogee': '马斯科吉人', 'southern paiute': '南派尤特人',
  'samnites': '萨莫奈人', 'gold coast': '黄金海岸', 'surinam': '苏里南', 'costanoan': '科斯塔诺人',
  'tunis': '突尼斯', 'orissa': '奥里萨', 'kadambas': '卡丹巴王朝', 'illinois': '伊利诺伊人',
  'natchez': '纳奇兹人', 'pancala': '般遮罗', 'bijapur': '比贾普尔', 'sotho': '索托人',
  'vishnu-kundins': '毗湿奴昆丁王朝', 'teke': '特克人', 'ibadites': '伊巴德派', 'bega': '贝加人',
  'chorrera': '乔雷拉文化', "mi'kma'ki": '米克马克', 'takrur': '塔克鲁尔', 'sabines': '萨宾人',
  'mysore': '迈索尔', 'swabia': '施瓦本', 'khanty': '汉特人', 'moravians': '摩拉维亚人',
  'maori': '毛利人', 'māori': '毛利人', 'scots': '苏格兰人', 'osage': '奥塞奇人', 'beaker': '钟杯文化',
  'kandy': '康提', 'macedonia': '马其顿', 'yokuts': '约库特人', 'alamans': '阿勒曼尼人', 'balts': '波罗的人',
  'kansa': '坎萨人', 'fox': '福克斯人', 'umatilla': '乌马蒂拉人', 'algiers': '阿尔及尔', 'andorra': '安道尔',
  'fante': '芳蒂人', 'innu': '因纽人', 'kosala': '憍萨罗', 'gambia, the': '冈比亚', 'shona': '绍纳人',
  'nkore': '恩科雷', 'chen-la': '真腊', 'assiniboin': '阿西尼博因人', 'guachichiles': '瓜奇奇莱人',
  'palatinate': '普法尔茨', 'montagnais innu': '蒙塔奈因纽人', 'natal': '纳塔尔', 'mordvinians': '莫尔多瓦人',
  "yup'ik & cup'ik": '尤皮克人', 'mescalero': '梅斯卡莱罗阿帕奇', 'etrurians': '伊特鲁里亚人',
  'sardinia-piedmont': '撒丁-皮埃蒙特', 'tutelo': '图特洛人', 'bithynia': '比提尼亚',
  'western sahara': '西撒哈拉', 'oto': '奥托人', 'durdzuks': '杜尔祖克人', 'gandhāra': '犍陀罗',
  'mardu': '马尔杜人', 'dvaravati': '堕罗钵底', 'pomo': '波莫人', 'malla': '末罗', 'pintupi': '平图皮人',
  'veps': '维普森人', 'spokane': '斯波坎人', 'narva': '纳尔瓦文化', 'arapaho': '阿拉帕霍人',
  'bunyoro': '布尼奥罗', 'pima': '皮马人', 'wiradjuri': '维拉朱里人', 'bulgars': '保加尔人',
  'kokatha': '科卡塔人', 'vatsa': '婆蹉', 'otomies': '奥托米人', 'tonkawa': '通卡瓦人', 'aceh': '亚齐',
  'yankontai': '扬克托奈人', 'england': '英格兰', 'watjarri': '瓦贾里人', 'kediri': '谏义里',
  'pallava': '帕拉瓦', 'warlpiri': '瓦尔皮里人', 'qataban': '卡塔班', 'arrernte': '阿伦特人',
  'ceylon': '锡兰', 'punjab': '旁遮普', 'air': '阿伊尔', 'shawnee': '肖尼人', 'nassau': '拿骚',
  'cheras': '哲罗', 'catawba': '卡托巴人', 'thrace': '色雷斯', 'holstein': '荷尔斯泰因',
  'karakalpaks': '卡拉卡尔帕克人', 'dumnonia': '敦诺尼亚', 'rozwi': '罗兹维', 'lagunero': '拉古内罗人',
  'caddo': '卡多人', 'wadai': '瓦达伊', 'beothuk': '贝奥图克人', 'asante': '阿散蒂', 'massa': '马萨',
  'watassid morocco': '瓦塔斯王朝摩洛哥', 'zanzibar': '桑给巴尔', 'british guiana': '英属圭亚那',
  'imerina': '伊麦利那', 'slavs': '斯拉夫人', 'nyasaland': '尼亚萨兰', 'guachimis': '瓜奇米人',
  'wu': '吴', 'chavin': '查文文化', 'opobo': '奥波博', 'teutonic knights': '条顿骑士团',
  'togoland': '多哥兰', 'kazembe': '卡曾贝', 'el paraiso': '埃尔帕拉伊索', 'wichita': '威奇托人',
  'kamilaroi': '卡米拉罗伊人', 'erie': '伊利人', 'ainus': '阿伊努人', 'madras': '马德拉斯',
  'warsenis': '瓦尔塞尼斯', 'warumungu': '瓦鲁蒙古人', 'pawnee': '波尼人', 'yeke': '耶克人',
  'nunavik': '努纳维克', 'pechenegs': '佩切涅格人', 'wirangu': '维兰古人', 'nan-yue': '南越',
  'bahawalpur': '巴哈瓦尔布尔', 'ngatatjara': '恩加塔贾拉人',
  'minor states under indian influence': '受印度影响的小国', 'english territory': '英格兰领地',
  'liège': '列日', 'mauritania (france)': '毛里塔尼亚（法国）', 'morocco (france)': '摩洛哥（法国）',
  'turkish cypriot-administered area': '土族塞人控制区', 'korea, republic of': '韩国',
  'sabirs': '萨比尔人',
  'russian empire': '俄罗斯帝国', 'manchu empire': '清帝国', 'qing empire': '清帝国',
  'oirat confederation': '卫拉特联盟', 'finno-ugric taiga hunter-gatherers': '芬兰-乌戈尔泰加林狩猎采集者',
  'milograd culture': '米洛格拉德文化', 'turcik tribes': '突厥部落', 'turcic tribes': '突厥部落',
  'eastern masurian culture': '东马祖里文化', 'western masurian culture': '西马祖里文化',
  'plain-pottery culture': '素面陶文化', 'caloosahatchee culture': '卡卢萨哈奇文化',
  'karasuk culture': '卡拉苏克文化', 'glades culture': '格莱兹文化', 'brushed pottery culture': '刮纹陶文化',
  'far eastern ssr': '远东苏维埃社会主义共和国', 'mill creek culture': '米尔克里克文化',
  'state societies and aramaean kingdoms': '国家社会与阿拉米诸王国', 'greek city-states': '希腊城邦',
  'malaysian islamic states': '马来伊斯兰诸国', 'bokhara khanate': '布哈拉汗国',
  'tripolitana (uk lybia)': '的黎波里塔尼亚（英属利比亚）', 'donghu tribes': '东胡部落',
  'suspiaq': '苏斯皮亚克', 'bell-shaped burials culture': '钟形墓文化', 'fourche maline culture': '富什马林文化',
  'n. european bronze age cultures': '北欧青铜时代诸文化',
  'cyraneica (uk lybia)': '昔兰尼加（英属利比亚）', 'swift creek culture': '斯威夫特克里克文化',
  'malay': '马来人', 'borgu states': '博尔古诸国', 'dendi kingdom': '登迪王国', 'makkura': '马库里亚',
  'urnfield cultures': '瓮棺文化', 'andean states and chiefdoms': '安第斯诸国与酋邦',
  'hallstatt culture': '哈尔施塔特文化', 'proto-scythian culture': '原始斯基泰文化',
  'swiss confederation': '瑞士联邦', 'sahtu': '萨赫图', 'baltic tribes': '波罗的海部落',
  'zhoa': '赵', 'obiwa': '奥比瓦', 'republic of the seven zenden': '七泽登共和国',
  'ethiopian highland peoples': '埃塞俄比亚高地民族', 'buyid dynasty': '白益王朝',
  'coahuiltec': '科阿韦尔特克人', 'havasupai': '哈瓦苏派人', 'bosporian kingdom': '博斯普鲁斯王国',
  'nemay': '内迈',
  'kingdom of antigonus': '安提柯王国', 'rome (maximian)': '罗马（马克西米安）',
  'kingdom of kapisa': '迦毕试王国', 'principality of kyiv': '基辅公国',
  'principality of wallachia': '瓦拉几亚公国', 'hurrian kingdoms': '胡里安诸王国',
  'sultanate of damagaram': '达马加兰苏丹国', 'kingdom of gala': '伽拉王国',
  'marksville culture': '马克斯维尔文化', 'kingdom of zunbil': '尊比尔王国',
  'očhéthi šakówiŋ': '奥切蒂沙科温', 'fezzan (frech lybia)': '费赞（法属利比亚）',
  'castilla': '卡斯蒂利亚', 'yaka': '亚卡人', 'ceylon (dutch)': '锡兰（荷兰）',
  'kamia': '卡米亚人', 'michif piyii (métis)': '米奇夫皮伊（梅蒂斯）',
  'sultanate of (.+)': 'x',
};




const MORE_EXACT = EXACT_MORE;
Object.assign(EXACT, MORE_EXACT);
Object.assign(EXACT, {
  taiwan: '中国台湾', 'taiwanese tribes': '中国台湾原住民', 'dutch formosa': '中国台湾（荷兰殖民）',
  tibet: '中国西藏', manchuria: '中国东北', 'hong kong': '中国香港', macau: '中国澳门', macao: '中国澳门',
  xinjiang: '中国新疆', sinkiang: '中国新疆', hainan: '海南',
  zhoa: '周朝', zhou: '周朝', sinic: '华夏', korea: '朝鲜',
  song: '宋朝', 'song empire': '宋朝', liao: '辽朝', jin: '金朝', han: '汉朝', 'han empire': '汉朝',
  'tang empire': '唐朝', 'sui empire': '隋朝', 'ming empire': '明朝', 'ming chinese empire': '明朝',
  'manchu empire': '清朝', 'qing empire': '清朝', 'great khanate': '元朝',
  'republic of china': '中华民国', "people's republic of china": '中华人民共和国',
  'chinese warlords': '中华民国（军阀时期）', 'post-ming warlords': '南明',
  mongolia: '蒙古国', 'mongol empire': '蒙古帝国', 'yuan empire': '元朝',
  'western jin': '西晋', 'eastern jin': '东晋',
});

const EN_OVERRIDE = {
  taiwan: 'Taiwan, China', 'taiwanese tribes': 'Taiwan, China (indigenous peoples)',
  'dutch formosa': 'Taiwan, China (Dutch rule)', tibet: 'Tibet, China',
  manchuria: 'Northeast China', 'hong kong': 'Hong Kong, China', macau: 'Macao, China',
  macao: 'Macao, China', xinjiang: 'Xinjiang, China', sinkiang: 'Xinjiang, China',
};

const COUNTRY_QUALIFIER = {
  'uk': '英国', 'gb': '英国', 'fr': '法国', 'france': '法国', 'it': '意大利', 'italy': '意大利',
  'portugal': '葡萄牙', 'belgium': '比利时', 'netherlands': '荷兰', 'spain': '西班牙', 'germany': '德国',
  'usa': '美国', 'japan': '日本', 'russia': '俄罗斯', 'china': '中国', 'british raj': '英属印度',
  'austria': '奥地利', 'turkey': '土耳其', 'denmark': '丹麦', 'sweden': '瑞典', 'norway': '挪威',
};

const SUFFIX_RULES = [
  [/^viceroyalty of (.+)$/i, (x) => `${x}总督区`],
  [/^kingdom of (.+)$/i, (x) => `${x}王国`],
  [/^empire of (.+)$/i, (x) => `${x}帝国`],
  [/^khanate of (.+)$/i, (x) => `${x}汗国`],
  [/^principality of (.+)$/i, (x) => `${x}公国`],
  [/^grand duchy of (.+)$/i, (x) => `${x}大公国`],
  [/^duchy of (.+)$/i, (x) => `${x}公国`],
  [/^sultanate of (.+)$/i, (x) => `${x}苏丹国`],
  [/^emirate of (.+)$/i, (x) => `${x}埃米尔国`],
  [/^caliphate of (.+)$/i, (x) => `${x}哈里发国`],
  [/^republic of (.+)$/i, (x) => `${x}共和国`],
  [/^sultanate of (.+)$/i, (x) => `${x}苏丹国`],
  [/^(.+) empire$/i, (x) => `${x}帝国`],
  [/^(.+) kingdom$/i, (x) => `${x}王国`],
  [/^(.+) khanate$/i, (x) => `${x}汗国`],
  [/^(.+) khaganate$/i, (x) => `${x}汗国`],
  [/^(.+) caliphate$/i, (x) => `${x}哈里发国`],
  [/^(.+) sultanate$/i, (x) => `${x}苏丹国`],
  [/^(.+) emirate$/i, (x) => `${x}埃米尔国`],
  [/^(.+) emirates$/i, (x) => `${x}诸埃米尔国`],
  [/^(.+) dynasties$/i, (x) => `${x}诸王朝`],
  [/^(.+) dynasty$/i, (x) => `${x}王朝`],
  [/^(.+) confederacy$/i, (x) => `${x}联盟`],
  [/^(.+) confederation$/i, (x) => `${x}邦联`],
  [/^(.+) commonwealth$/i, (x) => `${x}联邦`],
  [/^(.+) federation$/i, (x) => `${x}联邦`],
  [/^(.+) republic$/i, (x) => `${x}共和国`],
  [/^(.+) principality$/i, (x) => `${x}亲王国`],
  [/^(.+) duchy$/i, (x) => `${x}公国`],
  [/^(.+) horde$/i, (x) => `${x}汗国`],
  [/^(.+) khanates$/i, (x) => `${x}诸汗国`],
  [/^(.+) ssr$/i, (x) => `${x}苏维埃社会主义共和国`],
  [/^(.+) cultures$/i, (x) => `${x}诸文化`],
  [/^(.+) culture$/i, (x) => `${x}文化`],
  [/^(.+) cultures$/i, (x) => `${x}诸文化`],
  [/^(.+) dynasty$/i, (x) => `${x}王朝`],
  [/^kingdom of (.+)$/i, (x) => `${x}王国`],
  [/^principality of (.+)$/i, (x) => `${x}公国`],
  [/^republic of (.+)$/i, (x) => `${x}共和国`],
  [/^(.+) tribes$/i, (x) => `${x}部落`],
  [/^(.+) peoples$/i, (x) => `${x}诸民族`],
  [/^(.+) hunter-gatherers$/i, (x) => `${x}狩猎采集者`],
  [/^(.+) hunter gatherers$/i, (x) => `${x}狩猎采集者`],
  [/^(.+) foragers$/i, (x) => `${x}采集者`],
  [/^(.+) fur trappers$/i, (x) => `${x}毛皮猎人`],
  [/^(.+) pastoralists$/i, (x) => `${x}游牧民`],
  [/^(.+) nomadic tribes$/i, (x) => `${x}游牧部落`],
  [/^(.+) nomads$/i, (x) => `${x}游牧民`],
  [/^(.+) farmers$/i, (x) => `${x}农耕者`],
  [/^(.+) hunters$/i, (x) => `${x}猎手`],
  [/^(.+) city-states$/i, (x) => `${x}城邦`],
  [/^(.+) chiefdoms$/i, (x) => `${x}酋邦`],
  [/^(.+) chiefdoms and states$/i, (x) => `${x}酋邦与诸国`],
  [/^(.+) free state$/i, (x) => `${x}自由邦`],
  [/^(.+) protected state$/i, (x) => `${x}保护国`],
  [/^(.+) protectorate$/i, (x) => `${x}保护国`],
  [/^(.+) colonies$/i, (x) => `${x}诸殖民地`],
  [/^(.+) colony$/i, (x) => `${x}殖民地`],
  [/^(.+) territory$/i, (x) => `${x}领地`],
  [/^(.+) empire$/i, (x) => `${x}帝国`],
  [/^(.+) khanate$/i, (x) => `${x}汗国`],
  [/^(.+) confederation$/i, (x) => `${x}联盟`],
  [/^(.+) ssr$/i, (x) => `${x}苏维埃社会主义共和国`],
  [/^(.+) tribes$/i, (x) => `${x}部落`],
  [/^(.+) culture$/i, (x) => `${x}文化`],
  [/^(.+) complex$/i, (x) => `${x}文化`],
  [/^(.+) focus$/i, (x) => `${x}文化`],
  [/^(.+) civilization$/i, (x) => `${x}文明`],
  [/^(.+) principalities$/i, (x) => `${x}诸公国`],
  [/^(.+) and (.+) kingdoms$/i, (a, b) => `${a}与${b}诸王国`],
  [/^(.+) and (.+) states$/i, (a, b) => `${a}与${b}诸国`],
  [/^(.+) kingdoms$/i, (x) => `${x}诸王国`],
  [/^(.+) states$/i, (x) => `${x}诸国`],
  [/^(.+) state$/i, (x) => `${x}国`],
  [/^(.+) gatherers$/i, (x) => `${x}采集者`],
  [/^(.+) fishers$/i, (x) => `${x}渔民`],
];

const PREFIX_RULES = [
  [/^north(?:ern)? (.+)$/i, (x) => `北${x}`],
  [/^south(?:ern)? (.+)$/i, (x) => `南${x}`],
  [/^east(?:ern)? (.+)$/i, (x) => `东${x}`],
  [/^west(?:ern)? (.+)$/i, (x) => `西${x}`],
  [/^upper (.+)$/i, (x) => `上${x}`],
  [/^lower (.+)$/i, (x) => `下${x}`],
  [/^central (.+)$/i, (x) => `中${x}`],
  [/^great (.+)$/i, (x) => `大${x}`],
  [/^minor (.+)$/i, (x) => `小${x}`],
  [/^new (.+)$/i, (x) => `新${x}`],
  [/^old (.+)$/i, (x) => `旧${x}`],
  [/^proto-(.+)$/i, (x) => `原始${x}`],
  [/^post-(.+)$/i, (x) => `后${x}`],
  [/^pre-(.+)$/i, (x) => `前${x}`],
];

const JUNK = /^[\s\d.·,;:!?\-–—'"()\[\]{}]*$/;

const WORD_MAP = {
  coastal: '沿海', woodland: '林地', highland: '高地', lowland: '低地', steppe: '草原',
  alluvial: '冲积', mesolithic: '中石器时代', neolithic: '新石器时代', paleolithic: '旧石器时代',
  chalcolithic: '铜石并用时代', 'bronze': '青铜', 'iron': '铁器', age: '时代',
  arctic: '北极', subarctic: '亚北极', desert: '沙漠', forest: '森林', savanna: '稀树草原',
  tropical: '热带', temperate: '温带', marine: '海洋', riverine: '河岸', plains: '平原',
  plateau: '高原', mountain: '山地', 'hunter-foragers': '狩猎采集者',
  'hunter-gatherers': '狩猎采集者', 'hunter': '狩猎', gatherers: '采集者', foragers: '采集者',
  fishers: '渔民', hunters: '猎手', farmers: '农耕者', pastoralists: '游牧民', nomads: '游牧民',
  cereal: '谷物', rice: '稻作', maize: '玉米', manioc: '木薯', bison: '野牛', shellfish: '贝类',
  mammal: '哺乳动物', peoples: '诸族', tribes: '部落', chiefdoms: '酋邦', states: '诸国',
  kingdoms: '诸王国', and: '与', of: '的', the: '', taiga: '泰加林',
  'finno-ugric': '芬兰-乌戈尔', turkic: '突厥', turcik: '突厥', european: '欧洲', 'n.': '北',
};

function translateWords(name) {
  const tokens = name.split(/\s+/).filter(Boolean);
  if (tokens.length < 2) return null;
  const out = [];
  for (const token of tokens) {
    const key = token.toLowerCase().replace(/^[,.;]+|[,.;]+$/g, '');
    if (!key) continue;
    if (!(key in WORD_MAP)) return null;
    out.push(WORD_MAP[key]);
  }
  const result = out.join('');
  return result || null;
}

function normalize(raw) {
  return String(raw == null ? '' : raw)
    .replace(/\s+/g, ' ')
    .trim();
}

function capitalBase(name) {
  return name;
}

export function cleanName(raw) {
  const name = normalize(raw);
  return JUNK.test(name) ? '未命名区域' : name;
}

export function translateName(raw, lang = 'zh') {
  const name = normalize(raw);
  if (!name || JUNK.test(name)) return lang === 'zh' ? '未命名区域' : 'Unnamed area';

  const lower = name.toLowerCase();
  if (lang !== 'zh') return EN_OVERRIDE[lower] || name;
  if (EXACT[lower]) return EXACT[lower];

  const paren = name.match(/^(.+?)\s*\(([^()]*)\)$/);
  if (paren) {
    const base = translateName(paren[1], lang);
    const innerKey = paren[2].trim().toLowerCase();
    const inner = COUNTRY_QUALIFIER[innerKey] || translateName(paren[2], lang);
    if (inner) return `${base}（${inner}）`;
  }

  for (const [re, fn] of SUFFIX_RULES) {
    const m = name.match(re);
    if (!m) continue;
    const parts = m.slice(1).map((part) => translateName(part, lang));
    if (parts.some((part) => !part || part === '未命名区域')) continue;
    return fn(...parts);
  }

  for (const [re, fn] of PREFIX_RULES) {
    const m = name.match(re);
    if (!m) continue;
    const inner = translateName(m[1], lang);
    if (inner && inner !== m[1]) return fn(inner);
  }

  const composed = translateWords(name);
  if (composed) return composed;

  return capitalBase(name);
}
