(() => {
  "use strict";
  const rules=window.NoiseLogSupportRules;
  if(!rules||document.querySelector(".nl-support-launch"))return;
  const script=document.currentScript;
  // Production API base is configurable but never embeds any private access token.
  const base=script?.dataset?.apiBase || "https://support.noiselog.tingweistudio.com";
  const endpoint=new URL("/api/v1/tickets",base).href;
  const email="noiselog@tingweistudio.com";
  const pref="noiselog-support-language-"+(document.documentElement.lang||"zh").slice(0,2);
  const ui={
 "客服": [
  "Support",
  "Aide",
  "サポート",
  "고객 지원"
 ],
 "邻证客服": [
  "NoiseLog Support",
  "Assistance NoiseLog",
  "NoiseLog サポート",
  "NoiseLog 고객 지원"
 ],
 "邻证 NoiseLog 客服": [
  "NoiseLog Support",
  "Assistance NoiseLog",
  "NoiseLog サポート",
  "NoiseLog 고객 지원"
 ],
 "常见问题 · 人工工单": [
  "FAQ · Contact us",
  "FAQ · Nous contacter",
  "よくある質問・お問い合わせ",
  "자주 묻는 질문 · 문의하기"
 ],
 "关闭客服": [
  "Close support",
  "Fermer l’aide",
  "閉じる",
  "닫기"
 ],
 "你使用的是哪个版本？": [
  "Which version do you use?",
  "Quelle version utilisez-vous ?",
  "ご利用のバージョン",
  "어떤 버전을 사용하시나요?"
 ],
 "你好！请选择问题类型，或直接输入问题。常见问题由预设帮助内容回复；不确定的问题可以提交人工处理。": [
  "Choose a topic or ask a question. Replies come from our FAQ. You can send any unresolved issue to our team.",
  "Choisissez un sujet ou posez une question. Si la FAQ ne suffit pas, envoyez une demande à notre équipe.",
  "項目を選ぶか質問を入力してください。FAQ で解決しない場合は担当者に送信できます。",
  "주제를 선택하거나 질문을 입력하세요. FAQ로 해결되지 않으면 담당자에게 문의할 수 있습니다."
 ],
 "已解决": [
  "Solved",
  "Résolu",
  "解決した",
  "해결됨"
 ],
 "转人工 / 提建议": [
  "Contact us / Suggest a feature",
  "Contacter l’équipe / Suggérer",
  "問い合わせ・機能提案",
  "문의 및 기능 제안"
 ],
 "提交人工工单": [
  "Contact our team",
  "Contacter notre équipe",
  "担当者に問い合わせる",
  "담당자에게 문의"
 ],
 "只收集处理问题所必需的信息，请勿提交录音视频、精确地址、身份证件、完整激活码、密码等。": [
  "Only share essentials. Exclude recordings, addresses, IDs, activation codes, passwords and payment details.",
  "Indiquez le strict nécessaire. Évitez les enregistrements, adresses, pièces d’identité, codes, mots de passe et données bancaires.",
  "必要な情報のみ記入してください。録音・動画、住所、身分証、認証コード、パスワード、決済情報は送らないでください。",
  "필요한 정보만 입력하세요. 녹음, 영상, 주소, 신분증, 인증 코드, 비밀번호, 결제 정보는 보내지 마세요."
 ],
 "描述遇到的问题、操作步骤或功能建议": [
  "Describe the issue or your suggestion",
  "Décrivez le problème ou votre idée",
  "問題の内容や機能のご提案",
  "문제나 제안을 설명해 주세요"
 ],
 "邮箱（选填，方便人工回复）": [
  "Optional, needed for a reply",
  "Facultatif, nécessaire pour une réponse",
  "返信をご希望の場合は入力",
  "답변을 받으려면 입력하세요"
 ],
 "机型 / 系统（选填）": [
  "Model and OS",
  "Modèle et système",
  "機種・OS",
  "기기 모델 및 운영체제"
 ],
 "应用版本（选填）": [
  "App version (optional)",
  "Version de l’application (facultatif)",
  "アプリのバージョン（任意）",
  "앱 버전 (선택)"
 ],
 "同意将上述信息发送至邻证客服工单系统，仅用于处理咨询及反馈。我已阅读": [
  "I agree to send these details to NoiseLog for support and feedback only. I have read the ",
  "J’accepte que NoiseLog traite ces informations uniquement pour ma demande. J’ai lu la ",
  "問い合わせ対応のために上記情報を NoiseLog に送信することに同意します。確認済みの",
  "문의 처리 목적으로만 위 정보를 NoiseLog에 전송하는 것에 동의합니다. 다음 내용을 읽었습니다. "
 ],
 "隐私政策": [
  "Privacy Policy",
  "politique de confidentialité",
  "プライバシーポリシー",
  "개인정보 처리방침"
 ],
 "提交工单": [
  "Send request",
  "Envoyer",
  "送信",
  "문의 보내기"
 ],
 "取消": [
  "Cancel",
  "Annuler",
  "キャンセル",
  "취소"
 ],
 "问题类型": [
  "Topic",
  "Sujet",
  "項目",
  "주제"
 ],
 "问题描述": [
  "Details",
  "Description",
  "内容",
  "내용"
 ],
 "联系邮箱（选填）": [
  "Email (optional)",
  "E-mail (facultatif)",
  "メールアドレス（任意）",
  "이메일 (선택)"
 ],
 "设备信息（选填）": [
  "Device (optional)",
  "Appareil (facultatif)",
  "端末（任意）",
  "기기 정보 (선택)"
 ],
 "例如：激活失败怎么办？": [
  "Ask a question",
  "Votre question",
  "質問を入力",
  "질문을 입력하세요"
 ],
 "输入客服问题": [
  "Your question",
  "Votre question",
  "質問を入力",
  "문의 내용"
 ],
 "发送": [
  "Send",
  "Envoyer",
  "送信",
  "전송"
 ],
 "无需登录 · 不使用 GPT · 客服不能代替应用商店处理订单": [
  "No sign-in required. Store orders are handled by the store.",
  "Sans connexion. Les achats en boutique sont gérés par la boutique.",
  "ログイン不要。ストアでの購入は各ストアでお手続きください。",
  "로그인 불필요 · 스토어 주문은 해당 스토어에서 처리합니다."
 ],
 "这个问题需要进一步确认。你可以提交人工工单，我们会收录并处理。": [
  "We need more detail. Please send a request below for our team to review.",
  "Notre équipe peut examiner cette question. Envoyez votre demande ci-dessous.",
  "担当者が確認します。下のフォームからお問い合わせください。",
  "담당자의 확인이 필요합니다. 아래 양식으로 문의해 주세요."
 ],
 "很高兴能帮到你！如有其他问题，欢迎继续咨询。": [
  "Glad that helped!",
  "Avec plaisir !",
  "お役に立ててうれしいです。",
  "도움이 되어 기쁩니다!"
 ],
 "请先遮挡完整激活码或身份证号码等敏感信息，再提交。": [
  "Remove activation codes and ID numbers before sending.",
  "Retirez les codes d’activation et numéros d’identité.",
  "認証コードや身分証番号は削除してください。",
  "인증 코드나 신분증 번호를 삭제해 주세요."
 ],
 "提交中…": [
  "Sending…",
  "Envoi…",
  "送信中…",
  "전송 중…"
 ],
 "提交较频繁，请稍后再试。": [
  "Too many attempts. Try again later.",
  "Trop de tentatives. Réessayez plus tard.",
  "しばらくしてからお試しください。",
  "잠시 후 다시 시도하세요."
 ],
 "请检查填写内容。": [
  "Please check the form.",
  "Vérifiez le formulaire.",
  "入力内容をご確認ください。",
  "입력 내용을 확인하세요."
 ],
 "已提交人工工单 ": [
  "Request received · ",
  "Demande reçue · ",
  "受付番号 ",
  "접수 번호 "
 ],
 "。我们已收录，客服将按实际情况处理。": [
  ". Our team will review it. ",
  ". Notre équipe va l’examiner. ",
  "。担当者が確認します。",
  ". 담당자가 검토합니다. "
 ],
 "请留意你填写的邮箱。": [
  "Check your email for a reply.",
  "Consultez votre messagerie.",
  "返信はメールをご確認ください。",
  "이메일로 답변을 확인하세요."
 ],
 "如希望收到回复，请在后续联系时注明工单编号。": [
  "To get a reply, email us with this number.",
  "Pour obtenir une réponse, envoyez-nous ce numéro par e-mail.",
  "返信をご希望の際はこの番号をメールでお知らせください。",
  "답변이 필요하면 접수 번호를 이메일로 보내 주세요."
 ],
 "提交未确认成功，请检查网络后重试。": [
  "Could not confirm receipt. Try again.",
  "Envoi non confirmé. Réessayez.",
  "送信を確認できません。再度お試しください。",
  "접수를 확인할 수 없습니다. 다시 시도하세요."
 ],
 " 或发送至 ": [
  " Or email ",
  " Ou écrivez à ",
  " メールでの連絡先 ",
  " 이메일 문의 "
 ],
 "。当前填写内容仍保留。": [
  ". Your text is still here.",
  ". Votre texte est conservé à l’écran.",
  "。入力内容は画面に残っています。",
  ". 입력 내용은 화면에 유지됩니다."
 ],
 "华为版": [
  "Huawei",
  "Huawei",
  "Huawei 版",
  "Huawei"
 ],
 "安卓官网版": [
  "Android · website",
  "Android · site officiel",
  "Android 公式サイト版",
  "Android 공식 사이트"
 ],
 "苹果端": [
  "Apple",
  "Apple",
  "Apple 版",
  "Apple"
 ],
 "还不确定": [
  "Not sure",
  "Je ne sais pas",
  "わからない",
  "잘 모르겠어요"
 ],
 "体验额度": [
  "Free access",
  "Essai",
  "無料体験",
  "무료 체험"
 ],
 "会员价格": [
  "Pricing",
  "Tarifs",
  "料金",
  "요금"
 ],
 "激活与订单": [
  "Activation & orders",
  "Activation et achats",
  "認証・注文",
  "인증 및 주문"
 ],
 "退款": [
  "Refunds",
  "Remboursement",
  "返金",
  "환불"
 ],
 "安装更新": [
  "Updates",
  "Mise à jour",
  "更新",
  "업데이트"
 ],
 "分贝触发": [
  "Sound triggers",
  "Déclenchement",
  "音の検知",
  "소음 감지"
 ],
 "定时监听": [
  "Scheduling",
  "Programmation",
  "予約",
  "예약"
 ],
 "报告导出": [
  "Export a report",
  "Exporter un rapport",
  "レポート出力",
  "보고서 내보내기"
 ],
 "录音导入": [
  "Import audio",
  "Importer un audio",
  "録音の読み込み",
  "녹음 가져오기"
 ],
 "功能建议": [
  "Suggest a feature",
  "Proposer une idée",
  "機能の提案",
  "기능 제안"
 ],
 "其他问题": [
  "Other",
  "Autre",
  "その他",
  "기타"
 ],
 "语言": [
  "Language",
  "Langue",
  "言語",
  "언어"
 ]
};
  const replies={
 "unknown": [
  "Please select the store or site you used, or ask our team if unsure.",
  "Choisissez votre boutique ou le site officiel. En cas de doute, contactez-nous.",
  "入手元を選択してください。不明な場合は担当者にお問い合わせください。",
  "설치한 스토어나 공식 사이트를 선택하세요. 모르면 문의해 주세요."
 ],
 "trial": [
  "Check the membership screen in your app for current free access and limits.",
  "Consultez les conditions de l’essai dans la rubrique abonnement de l’application.",
  "無料体験の条件はアプリの会員画面で確認してください。",
  "현재 무료 체험 조건은 앱의 멤버십 화면에서 확인하세요."
 ],
 "price": [
  "See the price and renewal details in the store where you installed NoiseLog. Website codes do not unlock store editions.",
  "Vérifiez le tarif et le renouvellement dans la boutique d’origine. Les codes du site ne sont pas valables en boutique.",
  "購入元ストアで料金と更新条件をご確認ください。公式サイトのコードはストア版では使えません。",
  "구매한 스토어에서 가격 및 갱신 조건을 확인하세요. 공식 사이트 코드는 스토어 버전에서 사용할 수 없습니다."
 ],
 "usd": [
  "Android website · PayPal in USD. Month $3.99, six months $13.99, year $21.99, lifetime $26.99. Check the final amount at checkout.",
  "Android sur le site · PayPal en USD. 1 mois 3,99 $, 6 mois 13,99 $, 1 an 21,99 $, à vie 26,99 $. Vérifiez le montant avant paiement.",
  "Android 公式サイト版・PayPal（米ドル）。1か月 $3.99、半年 $13.99、年間 $21.99、買い切り $26.99。決済前に金額をご確認ください。",
  "Android 공식 사이트 PayPal 결제(미국 달러). 1개월 $3.99, 6개월 $13.99, 1년 $21.99, 평생 $26.99. 결제 전 금액을 확인하세요."
 ],
 "direct": [
  "Copy the activation code from the order page into the app’s activation field. If missing, reopen the order in the same browser. Do not pay again or send us your code.",
  "Collez le code de la commande dans l’application. Si besoin, rouvrez la commande dans le même navigateur. Ne payez pas deux fois et ne partagez pas votre code.",
  "注文画面のコードをアプリの認証欄に貼り付けてください。見つからない場合は同じブラウザで注文を確認し、再購入やコードの送信はしないでください。",
  "주문 화면에서 코드를 복사한 뒤 앱에 붙여 넣으세요. 같은 브라우저에서 주문을 다시 확인하세요. 중복 결제하거나 코드를 보내지 마세요."
 ],
 "store": [
  "Sign in with the store account used to pay and check your purchase or restore option in the app.",
  "Connectez-vous avec le compte de la boutique utilisé pour l’achat. Vérifiez l’achat ou sa restauration dans l’application.",
  "購入時のストアアカウントでログインし、アプリの購入状況や復元メニューをご確認ください。",
  "구매한 스토어 계정으로 로그인하고 구매 내역이나 복원 옵션을 확인하세요."
 ],
 "refund": [
  "Request a refund from the store that processed your payment. Our team can review website orders.",
  "Demandez le remboursement à la boutique d’achat. Notre équipe peut examiner les commandes du site.",
  "返金は購入元のストアに申請してください。公式サイトの注文は担当者が確認します。",
  "구매한 스토어에서 환불을 신청하세요. 공식 사이트 주문은 담당자가 확인합니다."
 ],
 "update": [
  "Export important clips first. Update from the original source without uninstalling or clearing app data.",
  "Exportez vos fichiers importants. Faites la mise à jour depuis la source d’origine sans désinstaller ni effacer les données.",
  "大切な記録を先に書き出し、元の配布元から上書き更新してください。アンインストールやデータ消去は避けてください。",
  "중요한 기록을 먼저 내보내세요. 앱이나 데이터를 삭제하지 말고 처음 설치한 곳에서 업데이트하세요."
 ],
 "sound": [
  "Check microphone access, then compare the trigger level with the background sound. Try a short recording.",
  "Vérifiez l’accès au micro et comparez le seuil au bruit ambiant. Faites un essai court.",
  "マイクの権限と周囲の音を確認し、検知レベルを調整して短時間お試しください。",
  "마이크 권한과 주변 소음을 확인한 후 감지 기준을 조정하고 짧게 테스트하세요."
 ],
 "timer": [
  "If scheduling is available, select a time range and enable it. Test permissions, power and storage first. Keep video monitoring in the foreground.",
  "Si disponible, activez une plage horaire. Vérifiez les autorisations, la batterie et le stockage. Gardez la vidéo au premier plan.",
  "予約機能がある場合は時間帯を設定し、有効にしてください。権限・電池・空き容量を確認し、動画は画面を開いたままにしてください。",
  "예약이 지원되면 시간을 선택하고 켜세요. 권한과 배터리, 저장 공간을 확인하세요. 동영상은 화면을 켜 둔 채 앱을 열어 두세요."
 ],
 "report": [
  "In Logs, select the events and use the export options available in your version. Keep the originals.",
  "Sélectionnez les événements dans le journal puis choisissez une option d’export. Conservez les originaux.",
  "ログで記録を選び、利用可能な形式で出力してください。元の記録も保存してください。",
  "로그에서 기록을 선택하고 지원되는 형식으로 내보내세요. 원본을 보관하세요."
 ],
 "import": [
  "Tell us your app version and audio format so we can check support. Do not attach recordings.",
  "Indiquez la version et le format du fichier, sans joindre l’enregistrement.",
  "対応状況を確認します。録音自体は送らず、バージョンと形式をお知らせください。",
  "앱 버전과 파일 형식을 알려 주세요. 녹음 파일은 보내지 마세요."
 ],
 "idea": [
  "Thanks! What would you like to do? Send your idea below.",
  "Merci ! Décrivez votre idée ci-dessous.",
  "ありがとうございます。下のフォームでご希望の機能をお知らせください。",
  "감사합니다. 아래에 기능을 제안해 주세요."
 ]
};
  const supported=["zh","en","fr","ja","ko"];
  const pageLang=document.documentElement.lang.toLowerCase().split("-")[0];
  const browserLang=navigator.language.toLowerCase().split("-")[0];
  let initial=pageLang==="en"&&["fr","ja","ko"].includes(browserLang)?browserLang:pageLang;
  try{initial=localStorage.getItem(pref)||initial}catch{}
  render(supported.includes(initial)?initial:"en");
  function render(lang,state){
  const idx=supported.indexOf(lang)-1;
  const tr=key=>lang==="zh"?key:ui[key]?.[idx]||key;
  function match(value){
    if(lang==="zh")return rules.match(value);
    const q=value.toLowerCase();
    if(/feature request|suggest|please add|could you add|wish list|propos|suggestion|ajout|amélior|souhait|機能追加|ほしい|欲しい|要望|提案|改善|追加して|希望增加|建议|제안|추가|개선|바랍니다/.test(q))return {topic:"功能建议",human:true};
    const patterns=[/trial|free|quota|essai|gratuit|無料|体験|무료|체험/,/pric|cost|plan|tarif|prix|coût|料金|価格|値段|요금|가격/,/activat|order|redeem|commande|achat|認証|注文|購入|주문|인증/,/refund|rembours|返金|환불/,/update|install|download|mise à jour|télécharg|更新|インストール|업데이트|설치/,/trigger|threshold|decibel|seuil|déclench|検知|しきい値|감지|데시벨/,/schedul|timer|horaire|programm|予約|タイマー|예약/,/report|export|pdf|rapport|レポート|出力|보고서|내보내/,/import|mp3|wav|m4a|読み込|取込|取り込|가져오/];
    const hits=patterns.map((r,i)=>r.test(q)?rules.topics[i]:null).filter(Boolean);
    const trouble=/fail|not |won.t|can.t|unable|issue|problem|error|missing|help|human|agent|support|erreur|problème|pas |impossible|échec|conseiller|humain|失敗|できな|不具合|エラー|ません|担当者|困って|문의|실패|오류|담당자|안 돼|안돼|문제/.test(q);
    return {topic:hits[0]||"其他问题",human:trouble||hits.length!==1||hits[0]==="录音导入"};
  }
  function answer(c,t){
    if(lang==="zh")return rules.answer(c,t);
    const web=c==="安卓官网版", n=rules.topics.indexOf(t);
    const key=["trial",web?"usd":"price",web?"direct":"store","refund","update","sound","timer","report","import","idea"][n];
    if(!key)return null;
    if(c==="还不确定" && n<5)return {text:replies.unknown[idx],human:true};
    return {text:replies[key][idx],human:n===8||n===9||(n===3&&web)};
  }
  const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text!=null)el.textContent=text;return el;};
  const btn=(cls,text,type="button")=>{const b=make("button",cls,text);b.type=type;return b;};
  const label=(text,input)=>{const l=make("label","",text);l.append(input);return l;};
  const select=(values)=>{const s=make("select");for(const val of values){const o=make("option","",tr(val));o.value=val;s.append(o);}return s;};
  const requestId=()=>window.crypto?.randomUUID?.()||Array.from(window.crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,"0")).join("");
  let lastQuestion="",lastTopic="其他问题",ticketKey="",sending=false,lastPayload="";
  const launch=btn("nl-support-launch",tr("客服"));launch.setAttribute("aria-expanded","false");launch.setAttribute("aria-controls","nl-support-panel");
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 24 24");svg.setAttribute("fill","none");svg.setAttribute("stroke","currentColor");svg.setAttribute("stroke-width","2");svg.setAttribute("stroke-linecap","round");svg.setAttribute("stroke-linejoin","round");svg.setAttribute("aria-hidden","true");const path=document.createElementNS(svg.namespaceURI,"path");path.setAttribute("d","M20 11.5a8 8 0 0 1-8 8 9 9 0 0 1-3-.5L4 20l1.3-4.2A8 8 0 1 1 20 11.5Z");svg.append(path);launch.prepend(svg);
  const panel=make("section","nl-support-panel");panel.id="nl-support-panel";panel.hidden=true;panel.setAttribute("role","dialog");panel.setAttribute("aria-label",tr("邻证客服"));
  const header=make("header","nl-support-head"),headText=make("div");headText.append(make("strong","",tr("邻证 NoiseLog 客服")),make("small","",tr("常见问题 · 人工工单")));const close=btn("nl-support-close","×");close.setAttribute("aria-label",tr("关闭客服"));header.append(headText,close);
  const main=make("div","nl-support-main"),channel=select(rules.channels);channel.id="nl-support-channel";
  if(location.pathname.includes("huawei"))channel.value="华为版";else if(location.pathname.includes("android"))channel.value="安卓官网版";else channel.value="还不确定";
  const language=make("select");
  for(const [id,name] of Object.entries({zh:"中文",en:"English",fr:"Français",ja:"日本語",ko:"한국어"})){
    const o=make("option","",name);o.value=id;language.append(o);
  }
  language.value=lang;
  const box=label(tr("语言"),language);box.className="nl-support-channel";main.append(box);
  panel.lang=lang;launch.lang=lang;
  const cl=label(tr("你使用的是哪个版本？"),channel);cl.className="nl-support-channel";main.append(cl);
  const intro=make("div","nl-support-message nl-bot",tr("你好！请选择问题类型，或直接输入问题。常见问题由预设帮助内容回复；不确定的问题可以提交人工处理。"));
  main.append(intro);
  const topics=make("div","nl-support-topics");main.append(topics);
  const messages=make("div");messages.setAttribute("role","log");messages.setAttribute("aria-live","polite");messages.setAttribute("aria-relevant","additions");main.append(messages);
  const actions=make("div","nl-support-answer-actions");actions.hidden=true;const solved=btn("nl-support-secondary",tr("已解决")),human=btn("nl-support-human",tr("转人工 / 提建议"));actions.append(solved,human);main.append(actions);
  const ticket=make("form","nl-support-ticket");ticket.hidden=true;ticket.noValidate=false;ticket.append(make("h3","",tr("提交人工工单")),make("p","",tr("只收集处理问题所必需的信息，请勿提交录音视频、精确地址、身份证件、完整激活码、密码等。")));
  const ticketCategory=select(rules.topics),question=make("textarea");question.required=true;question.maxLength=2000;question.minLength=3;question.placeholder=tr("描述遇到的问题、操作步骤或功能建议");
  const contact=make("input");contact.type="email";contact.maxLength=254;contact.placeholder=tr("邮箱（选填，方便人工回复）");contact.autocomplete="email";
  const device=make("input");device.maxLength=100;device.placeholder=tr("机型 / 系统（选填）");
  const version=make("input");version.maxLength=60;version.placeholder=tr("应用版本（选填）");
  const trap=make("input");trap.name="website";trap.autocomplete="off";trap.tabIndex=-1;trap.className="nl-support-hidden";trap.setAttribute("aria-hidden","true");
  const consent=make("input");consent.type="checkbox";consent.required=true;
  const consentLabel=make("label","nl-support-consent");const consentText=make("span","",tr("同意将上述信息发送至邻证客服工单系统，仅用于处理咨询及反馈。我已阅读"));const policy=make("a","",tr("隐私政策"));policy.href=lang==="zh"?"/privacy-policy":"/en/privacy-policy";policy.target="_blank";policy.rel="noopener noreferrer";consentText.append(policy,document.createTextNode(lang==="zh"||lang==="ja"?"。":"."));consentLabel.append(consent,consentText);
  const ticketStatus=make("div","nl-support-status");ticketStatus.setAttribute("role","status");
  const submit=btn("nl-support-submit",tr("提交工单"),"submit"),cancel=btn("nl-support-secondary",tr("取消"));
  const formActions=make("div","nl-support-form-actions");formActions.append(cancel,submit);
  ticket.append(label(tr("问题类型"),ticketCategory),label(tr("问题描述"),question),label(tr("联系邮箱（选填）"),contact),label(tr("设备信息（选填）"),device),label(tr("应用版本（选填）"),version),trap,consentLabel,formActions,ticketStatus);main.append(ticket);
  const compose=make("div","nl-support-compose"),composeForm=make("form"),query=make("input");query.type="text";query.maxLength=500;query.placeholder=tr("例如：激活失败怎么办？");query.setAttribute("aria-label",tr("输入客服问题"));query.autocomplete="off";const send=btn("nl-support-send",tr("发送"),"submit");composeForm.append(query,send);const cb=make("p","",tr("无需登录 · 不使用 GPT · 客服不能代替应用商店处理订单"));compose.append(composeForm,cb);
  panel.append(header,main,compose);document.body.append(launch,panel);
  if(state){
    channel.value=state.channel;question.value=state.question;contact.value=state.email;device.value=state.device;version.value=state.version;
    ticket.hidden=state.hidden;ticketCategory.value=state.category;query.value=state.query;
    ticketKey=state.key;lastPayload=state.payload;lastQuestion=state.last;lastTopic=state.topic;
    if(state.receipt)addMessage(state.receipt,"bot");
    setOpen(true);
  }
  language.addEventListener("change",()=>{
    const data={channel:channel.value,question:question.value,email:contact.value,device:device.value,version:version.value,
      category:ticketCategory.value,hidden:ticket.hidden,query:query.value,key:ticketKey,payload:lastPayload,last:lastQuestion,topic:lastTopic,
      receipt:messages.textContent.match(/NL-\d{8}-[0-9A-F]{12}/g)?.pop()};
    try{localStorage.setItem(pref,language.value)}catch{}
    panel.remove();launch.remove();render(language.value,data);
  });
  function scrollToEnd(){main.scrollTop=main.scrollHeight}
  function addMessage(text,who){messages.append(make("p","nl-support-message nl-"+who,text));scrollToEnd();}
  function openTicket(topic=lastTopic,text=lastQuestion){ticketCategory.value=rules.topics.includes(topic)?topic:"其他问题";question.value=text||"";ticket.hidden=false;ticketStatus.textContent="";scrollToEnd();question.focus();}
  function respond(questionText,topic,forceHuman=false){lastQuestion=questionText;lastTopic=topic;addMessage(questionText,"user");const reply=forceHuman && !["录音导入","功能建议"].includes(topic)?null:answer(channel.value,topic);if(reply)addMessage(reply.text,"bot");else addMessage(tr("这个问题需要进一步确认。你可以提交人工工单，我们会收录并处理。"),"bot");actions.hidden=false;if(forceHuman||!reply||reply.human){openTicket(topic,questionText===tr(topic)?"":questionText);}else ticket.hidden=true;}
  for(const topic of rules.topics){const b=btn("nl-support-topic",tr(topic));b.addEventListener("click",()=>respond(tr(topic),topic,topic==="其他问题"||topic==="功能建议"));topics.append(b);}
  channel.addEventListener("change",()=>{lastQuestion="";lastTopic="其他问题";actions.hidden=true;ticket.hidden=true;messages.replaceChildren();});
  composeForm.addEventListener("submit",e=>{e.preventDefault();const text=query.value.trim();if(!text)return;const r=match(text);query.value="";respond(text,r.topic,r.human);});
  solved.addEventListener("click",()=>{actions.hidden=true;ticket.hidden=true;addMessage(tr("很高兴能帮到你！如有其他问题，欢迎继续咨询。"),"bot");});
  human.addEventListener("click",()=>openTicket());cancel.addEventListener("click",()=>{ticket.hidden=true;});
  ticket.addEventListener("submit",async e=>{
    e.preventDefault();if(sending)return;
    const payload={channel:channel.value,category:ticketCategory.value,question:question.value.trim(),email:contact.value.trim(),device:device.value.trim(),appVersion:version.value.trim(),consent:consent.checked,website:trap.value};
    if(!payload.consent)return;
    if(payload.question.length<3){ticketStatus.textContent=tr("请检查填写内容。");question.focus();return;}
    if(/NLX[A-Z0-9_-]{12,}|NL[12]\.[A-Za-z0-9_.-]{12,}|\b\d{17}[\dXx]\b/i.test([payload.question,payload.device,payload.appVersion,payload.email].join(" "))){ticketStatus.className="nl-support-status nl-support-error";ticketStatus.textContent=tr("请先遮挡完整激活码或身份证号码等敏感信息，再提交。");return}
    const serialized=JSON.stringify(payload);if(!ticketKey||serialized!==lastPayload)ticketKey=requestId();lastPayload=serialized;
    language.disabled=true;channel.disabled=true;sending=true;submit.disabled=true;submit.textContent=tr("提交中…");ticketStatus.className="nl-support-status";ticketStatus.textContent="";
    try{
      const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),12000);
      let res;try{res=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...payload,requestId:ticketKey}),credentials:"omit",cache:"no-store",redirect:"error",signal:controller.signal});}finally{clearTimeout(timer)}
      const body=await res.json().catch(()=>({}));if(!res.ok||typeof body.ticketId!=="string")throw new Error(res.status===429?tr("提交较频繁，请稍后再试。"):res.status===400?(tr("请检查填写内容。")):"");
      ticket.hidden=true;actions.hidden=true;addMessage(tr("已提交人工工单 ")+body.ticketId+tr("。我们已收录，客服将按实际情况处理。")+(payload.email?tr("请留意你填写的邮箱。"):tr("如希望收到回复，请在后续联系时注明工单编号。")),"bot");ticket.reset();ticketKey="";lastPayload="";
    }catch(err){
      ticketStatus.className="nl-support-status nl-support-error";ticketStatus.replaceChildren(document.createTextNode(((err.message===tr("提交较频繁，请稍后再试。")||err.message===tr("请检查填写内容。"))?err.message:tr("提交未确认成功，请检查网络后重试。"))+tr(" 或发送至 ")));
      const mail=make("a","",email);mail.href="mailto:"+email;ticketStatus.append(mail,document.createTextNode(tr("。当前填写内容仍保留。")));
    }finally{language.disabled=false;channel.disabled=false;sending=false;submit.disabled=false;submit.textContent=tr("提交工单");}
  });
  function setOpen(value){panel.hidden=!value;launch.setAttribute("aria-expanded",String(value));if(value){channel.focus();}else launch.focus();}
  launch.addEventListener("click",()=>setOpen(panel.hidden));close.addEventListener("click",()=>setOpen(false));
  panel.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault();setOpen(false);}});
  }
})();
