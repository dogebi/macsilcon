// 등록된 칩 데이터에서 질문의 모델과 모듈을 찾아 답변 근거를 구성한다.
export const chatCopy = {
  ko: {
    open: '칩 물어보기', title: 'Silicon 도우미', subtitle: '등록된 칩 사양과 공식 출처를 안내합니다.',
    close: '채팅 닫기', reset: '새 대화', input: '칩에 대해 질문하세요', send: '보내기', you: '나', assistant: 'Silicon 도우미',
    intro: '어떤 칩이 궁금하세요? 모델 사양을 찾거나 두 칩을 비교해 보세요. 답변은 이 사이트에 등록된 데이터 기준이며, 질문은 외부로 전송하지 않습니다.',
    examples: ['M5 Ultra 사양', 'M5 Pro와 M5 Max 비교', 'M6 메모리', '현재 선택한 칩 비교'],
    help: '칩 이름과 궁금한 항목을 입력해 주세요. 예를 들어 “M5 Ultra 메모리”, “M5 Pro와 M6 비교”를 물어볼 수 있습니다. 가격·재고·실측 성능은 이 데이터로 확인할 수 없습니다.',
    unknown: '등록되지 않은 모델입니다. 아래 모델 목록에서 선택해 주세요.', tooMany: '비교할 모델 두 개를 지정해 주세요.',
    specs: '등록된 사양입니다. 코어 수와 메모리는 제품 구성에 따라 다릅니다.', compare: '등록된 사양을 나란히 확인해 보세요. 시각화 지수는 실측 벤치마크가 아니므로 성능 우열을 판단하지 않습니다.',
    lineup: '현재 등록된 칩 목록입니다.', source: '공식 출처', noSource: '이 모델은 공식 출처 링크가 아직 등록되지 않았습니다.', year: '출시 연도', view: '비교 화면에서 보기',
    modules: ['CPU', 'GPU', 'Neural Engine', '통합 메모리 / 대역폭', '미디어 엔진'],
  },
  en: {
    open: 'Ask about chips', title: 'Silicon assistant', subtitle: 'Chip specifications and official sources.',
    close: 'Close chat', reset: 'New chat', input: 'Ask about a chip', send: 'Send', you: 'You', assistant: 'Silicon assistant',
    intro: 'Which chip are you exploring? Look up specifications or compare two models. Answers use this site’s dataset. Questions are not sent to an external service.',
    examples: ['M5 Ultra specs', 'Compare M5 Pro and M5 Max', 'M6 memory', 'Compare selected chips'],
    help: 'Include a chip name and a topic, such as “M5 Ultra memory” or “Compare M5 Pro and M6”. Prices, stock, and measured performance are not available in this dataset.',
    unknown: 'That model is not registered. Choose from the model list below.', tooMany: 'Choose two models to compare.',
    specs: 'Registered specifications. Core counts and memory vary by product configuration.', compare: 'Compare the registered specifications below. Illustrative indices are not measured benchmarks and do not establish a performance ranking.',
    lineup: 'Currently registered chips.', source: 'Official source', noSource: 'An official source link has not yet been registered for this model.', year: 'Introduced', view: 'Open comparison',
    modules: ['CPU', 'GPU', 'Neural Engine', 'Unified memory / bandwidth', 'Media engine'],
  },
  ja: {
    open: 'チップを質問', title: 'Siliconアシスタント', subtitle: '登録済みのチップ仕様と公式情報をご案内します。',
    close: 'チャットを閉じる', reset: '新しい会話', input: 'チップについて質問', send: '送信', you: 'あなた', assistant: 'Siliconアシスタント',
    intro: 'チップの仕様検索や2モデルの比較ができます。このサイトの登録データを使い、質問を外部に送信しません。',
    examples: ['M5 Ultraの仕様', 'M5 ProとM5 Maxを比較', 'M6のメモリ', '選択中のチップを比較'],
    help: '「M5 Ultraのメモリ」「M5 ProとM6を比較」のように質問してください。価格・在庫・実測性能は確認できません。',
    unknown: '未登録のモデルです。下の一覧から選んでください。', tooMany: '比較する2モデルを指定してください。',
    specs: '登録された仕様です。コア数とメモリは構成によって異なります。', compare: '登録仕様を比較します。表示用指数は実測ベンチマークではなく、性能順位を示しません。',
    lineup: '現在登録されているチップです。', source: '公式情報', noSource: 'このモデルの公式リンクは未登録です。', year: '発売年', view: '比較画面で見る',
    modules: ['CPU', 'GPU', 'Neural Engine', 'ユニファイドメモリ / 帯域幅', 'メディアエンジン'],
  },
  zh: {
    open: '芯片问答', title: 'Silicon助手', subtitle: '查询已收录的芯片规格和官方来源。',
    close: '关闭聊天', reset: '新对话', input: '输入芯片问题', send: '发送', you: '你', assistant: 'Silicon助手',
    intro: '想了解哪款芯片？可以查询规格或比较两款型号。回答基于本站数据，问题不会发送到外部服务。',
    examples: ['M5 Ultra规格', '比较M5 Pro和M5 Max', 'M6内存', '比较已选芯片'],
    help: '请输入型号和问题，例如“M5 Ultra内存”或“比较M5 Pro和M6”。本站数据无法提供价格、库存或实测性能。',
    unknown: '尚未收录此型号，请从下方列表选择。', tooMany: '请指定两款需要比较的型号。',
    specs: '以下为已收录规格。核心数和内存因产品配置而异。', compare: '以下为规格对照。示意指数并非实测基准，不能据此判断性能排名。',
    lineup: '当前已收录的芯片。', source: '官方来源', noSource: '此型号尚未收录官方来源链接。', year: '发布年份', view: '打开比较页面',
    modules: ['CPU', 'GPU', 'Neural Engine', '统一内存 / 带宽', '媒体引擎'],
  },
};

const moduleTerms = [
  /cpu|processor|프로세서|中央|处理器/i,
  /gpu|graphics|그래픽|グラフィック|图形|顯卡|显卡/i,
  /neural|\bai\b|뉴럴|신경|神経|神经/i,
  /memory|bandwidth|ram|메모리|대역폭|メモリ|帯域|内存|內存|带宽|頻寬/i,
  /media|prores|av1|hevc|미디어|영상|メディア|動画|媒体|视频/i,
];

export function answerChipQuestion(question, chips, { language = 'ko', previous = [], selected = [] } = {}) {
  const copy = chatCopy[language] || chatCopy.en;
  const text = question.trim().slice(0, 300);
  const names = [...new Set([...text.matchAll(/\bm\s*(\d+)\s*(pro|max|ultra)?/gi)].map(([, generation, variant]) => `M${generation}${variant ? ` ${variant[0].toUpperCase()}${variant.slice(1).toLowerCase()}` : ''}`))];
  const unknown = names.filter(name => !chips.some(chip => chip.name === name));
  const list = chips.map(chip => chip.name).join(', ');
  if (unknown.length) return { text: `${copy.unknown}\n${unknown.join(', ')}\n\n${list}`, chips: [], context: previous };
  if (/목록|라인업|전체|list|lineup|一覧|リスト|列表|所有/i.test(text)) return { text: `${copy.lineup}\n${list}`, chips: [], context: previous };
  const modules = moduleTerms.flatMap((pattern, index) => pattern.test(text) ? [index] : []);
  const useSelected = /선택|selected|選択|已选/i.test(text);
  const followup = modules.length || /비교|사양|코어|출시|compare|spec|core|year|比較|仕様|発売|比较|规格|核心|发布/i.test(text);
  const targets = names.length ? names : useSelected ? selected : followup ? previous : [];
  const models = targets.map(name => chips.find(chip => chip.name === name)).filter(Boolean);
  if (!models.length) return { text: copy.help, chips: [], context: previous };
  if (models.length > 2) return { text: copy.tooMany, chips: [], context: previous };
  return { text: models.length === 2 ? copy.compare : copy.specs, chips: models, modules, context: models.map(chip => chip.name) };
}
