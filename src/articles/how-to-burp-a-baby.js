// Reviewed against linked public health sources on 2027-01-02.
const meta = (metaTitle, metaDescription, title) => ({ metaTitle, metaDescription, title, date: '2027-01-02', reviewed: '2027-01-02' });
const source = (publisher, title, url) => ({ publisher, title, url });

export default {
  relatedPageId: 'bottleFeeding',
  relatedPostIds: ['baby-spit-up-vs-vomiting-reflux', 'bottle-amounts-by-age', 'baby-hunger-cues'],
  slugs: {
    en: 'how-to-burp-a-baby',
    de: 'baeuerchen-beim-baby',
    fr: 'faire-roter-bebe',
    'pt-br': 'como-fazer-o-bebe-arrotar',
    tr: 'bebegin-gazi-nasil-cikarilir',
  },
  locales: {
    en: {
      ...meta(
        'How to burp a baby: positions and timing | Mamio',
        'How to burp a baby during and after feeds: three positions to try, what to do if no burp comes, how to handle spit-up, and when to call a doctor.',
        'How to burp a baby: positions, timing and spit-up',
      ),
      intro: 'Babies can swallow air while they feed, which can leave them fussy. It happens at the breast too, but more often with a bottle.',
      sections: [
        {
          title: 'When to burp: during and after feeds',
          body: 'You can burp your baby often, even if they show no discomfort. The pause and the change of position slow down gulping and reduce how much air they swallow. With a bottle, take short breaks during the feed. When breastfeeding, try when you switch breasts. Some breastfed babies swallow very little air and may not need to burp.\n\nIf your baby starts fussing mid-feed, it may help to stop rather than carry on while they cry, because fussing makes them swallow even more air.',
        },
        {
          title: 'Three burping positions to try',
          body: 'Experiment to see which one suits your baby. Pat or rub gently, and keep the head supported.',
          list: [
            'Over your shoulder: hold your baby upright with their head on your shoulder, support their head and back, and gently pat their back',
            'Sitting on your lap: support their chest and head with one hand and pat their back with the other',
            'Lying across your lap: lay them tummy down while awake, with the head higher than the chest, and gently pat or circle your hand on their back',
          ],
        },
        {
          title: 'No burp, hiccups or spit-up',
          body: 'If there is still no burp after several minutes, carry on feeding and do not worry: no baby burps every time. After the feed, try again and hold your baby upright for 10 to 15 minutes to help limit spit-up.\n\nBringing up a little milk during or just after a feed is common. For hiccups, change position, try a burp and wait for them to stop before feeding again. If they have not stopped after 5 to 10 minutes, try feeding for a few minutes.\n\nWhen your baby goes to sleep, always lay them flat on their back, even if they often spit up. Do not raise the head of the cot or mattress.',
        },
        {
          title: 'When to ask a doctor',
          body: 'Spit-up in a happy baby who is gaining weight usually does not need a doctor. See a GP or your paediatrician if your baby is not gaining weight or is losing it, if reflux is not improving, if it first starts after 6 months, or if your baby still has it after age 1. Get urgent medical help, or call your emergency number, if your baby:',
          list: [
            'Has green or yellow vomit, or blood in the vomit or poo',
            'Is projectile vomiting, or keeps being sick and cannot keep fluid down',
            'Has a swollen or tender tummy, a very high temperature, or feels hot, cold or shivery',
            'Refuses to feed, or will not stop crying and is very distressed',
            'Has diarrhoea for more than a week',
            'Shows signs of dehydration, such as fewer wet nappies, few or no tears, a sunken soft spot or unusual drowsiness',
            'Chokes on milk and turns blue or goes limp, looks very sick, or is under 1 month old and looks or acts abnormal',
            'Is under 12 weeks old and spit-up changes to forceful vomiting',
            'Has blue, grey, pale or blotchy skin, lips or tongue, cold skin, difficulty breathing or quick breaths, is confused, or is sleepier than normal or hard to wake: call emergency services (999 in the UK, 911 in the US)',
          ],
        },
      ],
      faq: [
        { question: 'Do I have to get a burp after every feed?', answer: 'No. Not every baby burps every time. Try for a few minutes, then carry on or finish the feed.' },
        { question: 'Do breastfed babies need burping?', answer: 'Often they swallow less air than bottle-fed babies, and some may not need to burp. You can try when switching breasts.' },
        { question: 'Is spit-up while burping normal?', answer: 'A little milk coming up is common. Forceful vomiting, green or yellow fluid, blood or poor weight gain need medical advice.' },
      ],
      ctaText: 'Mamio lets you log feeds and diapers, so you have a record to show your doctor if you are worried.',
      sources: [
        source('American Academy of Pediatrics (HealthyChildren.org)', 'Baby Burping, Hiccups & Spit-Up', 'https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/Baby-Burping-Hiccups-and-Spit-Up.aspx'),
        source('NHS', 'Bottle feeding advice', 'https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/bottle-feeding/advice/'),
        source('NHS', 'Reflux in babies', 'https://www.nhs.uk/conditions/reflux-in-babies/'),
        source('NHS', 'Dehydration', 'https://www.nhs.uk/conditions/dehydration/'),
        source('American Academy of Pediatrics (HealthyChildren.org)', 'Reflux (Spitting Up)', 'https://www.healthychildren.org/English/tips-tools/symptom-checker/Pages/symptomviewer.aspx?symptom=Reflux+%28Spitting+Up%29'),
      ],
    },
    de: {
      ...meta(
        'Bäuerchen beim Baby: Haltung und Zeitpunkt | Mamio',
        'So hilfst du deinem Baby beim Bäuerchen: wann du Pausen machst, wie du es an die Schulter legst, was bei Spucken gilt und wann du zum Arzt solltest.',
        'Bäuerchen beim Baby: So klappt das Aufstoßen',
      ),
      intro: 'Beim Trinken schluckt dein Baby oft Luft mit. Beim Bäuerchen kann sie wieder entweichen. Manchmal kommt dabei etwas Milch mit, das ist normal.',
      sections: [
        {
          title: 'Wann: nach und während der Mahlzeit',
          body: 'Nimm dir nach dem Füttern Zeit: Dein Baby braucht sie, um aufzustoßen. Auch zwischendurch kann ein Bäuerchen erleichtern, wenn dein Baby eine Trinkpause machen möchte.\n\nDu kannst außerdem dafür sorgen, dass weniger Luft im Bauch landet. Halte die Flasche schräg, sodass der Sauger stets mit Milch gefüllt ist. Trinkt dein Baby sehr gierig oder ist das Saugerloch zu groß, kann es eher spucken.',
        },
        {
          title: 'Die Haltung: an der Schulter',
          body: 'Lege dein Baby zum Aufstoßen an deine Schulter. Ein Spucktuch darunter schützt deine Kleidung.\n\nBleib dabei ruhig und gib ihm Zeit. Vor dem Hinlegen kannst du dein Baby noch ein wenig aufrecht herumtragen. Das kann den Rückfluss von Milch mildern. Auch beim und nach dem Trinken braucht dein Kind Ruhe, am besten in einer reizarmen Umgebung.',
        },
        {
          title: 'Spucken und sicheres Schlafen',
          body: 'Viele Babys spucken beim oder nach dem Füttern etwas Milch aus. Der Muskel, der die Speiseröhre zum Magen hin abschließt, ist noch nicht vollständig ausgebildet. Etwas Milch beim Bäuerchen ist kein Erbrechen.\n\nZum Schlafen gilt trotzdem: Lege dein Baby tagsüber und nachts nur auf den Rücken. Das verringert das Risiko für den plötzlichen Kindstod. Spuckt dein Kind nach jeder Mahlzeit, sprich sicherheitshalber mit der Kinderarztpraxis.',
        },
        {
          title: 'Wann zum Arzt',
          body: 'Starkes Spucken zusammen mit Gedeihstörungen gehört immer in die Kinderarztpraxis. Hole dir umgehend ärztliche Hilfe, wenn eines dieser Zeichen auftritt. Bei bläulich verfärbten Lippen, bläulicher oder grauer Haut, Luftnot oder wenn dein Baby nicht richtig ansprechbar ist, rufe direkt den Notruf 112.',
          list: [
            'Grünes (galliges) oder blutiges Erbrochenes',
            'Schwallartiges Erbrechen, auch wenn dein Baby danach wieder Hunger zeigt',
            'Erbrechen bei einem Neugeborenen oder Erbrechen, das länger als 24 Stunden anhält',
            'Fieber beim Säugling (bei Babys unter 3 Monaten schon ab 38,0 °C, im Po gemessen)',
            'Trinkverweigerung über mehrere Stunden oder keine Gewichtszunahme',
            'Trockener Mund, keine Tränen, wenig Urin oder eine 4 bis 6 Stunden trockene Windel',
            'Starke Bauchschmerzen, ständiges untröstliches Weinen',
            'Teilnahmslosigkeit oder verändertes Bewusstsein',
          ],
        },
      ],
      faq: [
        { question: 'Muss das Bäuerchen erst nach der Mahlzeit kommen?', answer: 'Nein. Auch zwischendurch kann es erleichtern, wenn dein Baby eine Pause machen möchte.' },
        { question: 'Ist Milch beim Bäuerchen normal?', answer: 'Ja, etwas Milch kann mit der Luft hochkommen. Schwallartiges, grünes oder blutiges Erbrechen ist ein Fall für die Arztpraxis.' },
        { question: 'Darf mein Baby wegen des Spuckens seitlich oder auf dem Bauch schlafen?', answer: 'Nein. Zum Schlafen gehört es auf den Rücken. Wach und beaufsichtigt darf es auf dem Bauch liegen.' },
      ],
      ctaText: 'Mit Mamio kannst du Mahlzeiten und Windeln festhalten und hast bei Sorgen Notizen für die Kinderarztpraxis.',
      sources: [
        source('Netzwerk Gesund ins Leben', 'Tipps für das Füttern mit der Flasche', 'https://www.gesund-ins-leben.de/fuer-familien/das-1-lebensjahr/tipps-fuer-das-fuettern-mit-der-flasche/'),
        source('Netzwerk Gesund ins Leben', 'Ernährung von Säuglingen: Referentenhandbuch zur Multiplikatorenfortbildung', 'https://www.gesund-ins-leben.de/fileadmin/resources/import/pdf/fortbildung_saeuglinge_handbuch.pdf'),
        source('Kinderaerzte-im-Netz (BVKJ)', 'Säugling: Aufstoßen von getrunkener Milch ist in den meisten Fällen normal', 'https://www.kinderaerzte-im-netz.de/news-archiv/meldung/saeugling-aufstossen-von-getrunkener-milch-ist-in-den-meisten-faellen-normal/'),
        source('Kinderaerzte-im-Netz (BVKJ)', 'Baby erbricht schwallartig nach den Mahlzeiten - Magenpförtnerenge häufig Ursache', 'https://www.kinderaerzte-im-netz.de/news-archiv/meldung/baby-erbricht-schwallartig-nach-den-mahlzeiten-magenpfoertnerenge-haeufig-ursache/'),
        source('Kinderaerzte-im-Netz (BVKJ)', 'Baby spuckt nach Trinken: Zu großes Saugerloch kann der Grund sein', 'https://www.kinderaerzte-im-netz.de/news-archiv/meldung/baby-spuckt-nach-trinken-zu-grosses-saugerloch-kann-der-grund-sein/'),
        source('Kinderaerzte-im-Netz', 'Magen-Darm-Infektion (Gastroenteritis)', 'https://www.kinderaerzte-im-netz.de/media/68594db2b49d38aadcdcc2b6/source/magen-darm-infektion-langform-pdf..pdf'),
        source('Deutsche Gesellschaft für Kinder- und Jugendmedizin (DGKJ) u. a.', 'Elternleitlinie zum Umgang mit Fieber bei Kindern und Jugendlichen', 'https://www.kinderaerzte-im-netz.de/media/68b19e8bb49d38294c4c9b6c/source/fieber-leitlinie-fur-eltern..pdf'),
        source('NHS', 'Dehydration', 'https://www.nhs.uk/conditions/dehydration/'),
      ],
    },
    fr: {
      ...meta(
        'Faire roter bébé : positions et bons moments | Mamio',
        'Comment faire roter bébé pendant et après la tétée ou le biberon, que faire si le rot ne vient pas, quoi faire en cas de régurgitations et quand consulter.',
        'Comment faire roter bébé : positions, moments et régurgitations',
      ),
      intro: 'Le rot permet à bébé d’évacuer l’air avalé en tétant. Il n’est pas systématique, surtout en cas d’allaitement maternel.',
      sections: [
        {
          title: 'Pendant et après la tétée',
          body: 'Faites des pauses pendant la tétée ou le biberon pour permettre à votre bébé de faire un rot. Au biberon, ne le forcez pas à le finir.\n\nAprès le repas, maintenez-le en position verticale jusqu’à ce qu’il ait fait son rot : il évacue ainsi mieux l’air qui distend son estomac.',
        },
        {
          title: 'La bonne position',
          body: 'Tenez votre bébé verticalement contre vous et tapotez-lui légèrement le dos. Vous pouvez aussi marcher en le tenant ainsi, ou le garder droit dans vos bras ou en écharpe.\n\nLe rot peut venir tout de suite après le repas, quelques minutes après ou pas du tout.',
        },
        {
          title: 'Régurgitations et couchage',
          body: 'Le rot contribue à diminuer les régurgitations. Si votre bébé régurgite, ameli.fr conseille de le maintenir droit 20 à 30 minutes après le repas, si possible, et de ne pas le forcer à finir son biberon. Dans la journée, évitez le transat ou le siège-auto après le repas, car cette position comprime l’estomac.\n\nPour dormir, couchez toujours votre bébé à plat sur le dos, sans surélever sa tête, afin de prévenir la mort inattendue du nourrisson.',
        },
        {
          title: 'Quand consulter',
          body: 'Consultez si les régurgitations apparaissent après 6 mois, persistent au-delà d’un an, sont douloureuses, contiennent des traces de sang ou sont abondantes (surtout avant 2 mois), ou si votre bébé pleure beaucoup, a du mal à finir ses biberons, dort mal ou ne grossit plus. Consultez en urgence, ou appelez le 15 ou le 112, dans les cas suivants :',
          list: [
            'Malaise pendant une régurgitation : bébé bleu ou très pâle, sans tonus, qui a du mal à reprendre son souffle',
            'Vomissements en jet juste après la tétée chez un bébé de moins de 6 semaines',
            'Vomissements verdâtres (bilieux) ou contenant du sang',
            'Vomissements répétés avec diarrhée, ou bébé qui ne mange et ne boit plus',
            'Signes de déshydratation',
            'Fièvre chez un bébé de moins de 3 mois',
            'Bébé de moins de 3 mois qui se met à vomir : voyez un médecin dans la journée',
            'État qui se dégrade : somnolence, cris faibles, peau marbrée',
          ],
        },
      ],
      faq: [
        { question: 'Le rot est-il obligatoire ?', answer: 'Non. Il n’est pas systématique, surtout en cas d’allaitement maternel.' },
        { question: 'Que noter si bébé régurgite beaucoup ?', answer: 'Consultez si les régurgitations sont douloureuses, abondantes, avec traces de sang, si bébé refuse de manger ou ne grossit plus. Des notes sur les repas peuvent aider à en parler.' },
        { question: 'Faut-il surélever le matelas après le repas ?', answer: 'Non. Couchez votre bébé à plat sur le dos, sans surélever sa tête.' },
      ],
      ctaText: 'Mamio permet de noter les repas et les couches, pour avoir des repères à montrer au médecin en cas de doute.',
      sources: [
        source('Assurance Maladie (ameli.fr)', 'Régurgitations du nourrisson : que faire ?', 'https://www.ameli.fr/assure/sante/themes/rgo-nourrisson/que-faire-quand-consulter'),
        source('Assurance Maladie (ameli.fr)', 'Comment faire passer le hoquet et quand consulter ?', 'https://www.ameli.fr/assure/sante/themes/hoquet/bons-reflexes'),
        source('Assurance Maladie (ameli.fr)', 'Nausées et vomissements : que faire et quand consulter ?', 'https://www.ameli.fr/assure/sante/themes/nausee-vomissement/que-faire-cas-faut-consulter'),
        source('Assurance Maladie (ameli.fr)', 'Votre enfant a de la fièvre : que faire et quand consulter ?', 'https://www.ameli.fr/assure/sante/themes/fievre-enfant/bons-reflexes-cas-faut-consulter'),
      ],
    },
    'pt-br': {
      ...meta(
        'Como fazer o bebê arrotar: posição e tempo | Mamio',
        'Como fazer o bebê arrotar depois de mamar: a posição, quanto tempo esperar, o que fazer com golfadas e quando procurar o pediatra ou a emergência.',
        'Como fazer o bebê arrotar: posição, tempo e golfadas',
      ),
      intro: 'O arroto ajuda o bebê a eliminar o ar engolido durante a mamada. Nem sempre ele vem, e junto com o ar pode voltar um pouco de leite.',
      sections: [
        {
          title: 'Quando: depois da mamada',
          body: 'Depois da mamada, coloque o bebê na posição vertical para arrotar. Se ele não arrotar, isso pode significar que não engoliu ar.\n\nMamadas barulhentas podem indicar que o bebê está engolindo ar. Vale rever a pega e a sucção, com bom vedamento dos lábios, e pedir ajuda a um profissional de saúde se for difícil.',
        },
        {
          title: 'A posição para arrotar',
          body: 'Segure o bebê em pé nos braços, apoiado no seu corpo, com a cabeça virada para o lado. Mantenha assim até ele arrotar ou por 10 a 15 minutos.\n\nMovimentos calmos são importantes: evite sacudir o bebê depois de mamar. Na troca de fraldas, não levante muito as perninhas, e prefira roupas que não apertem a barriga.',
        },
        {
          title: 'Golfadas e sono seguro',
          body: 'Golfadas são a saída de leite pela boca sem esforço. São comuns nos primeiros meses, pela imaturidade do sistema digestivo. Quando o bebê fica calmo, sem dor, e ganha peso bem, elas podem acontecer sem indicar doença. Na maioria das vezes não é preciso remédio.\n\nManter o bebê em pé por um tempo depois das mamadas ajuda. Para dormir, coloque sempre o bebê de barriga para cima, sem travesseiro, mesmo que ele golfe.',
        },
        {
          title: 'Quando procurar o médico',
          body: 'Converse com o pediatra se houver recusa para mamar, perda ou baixo ganho de peso, irritabilidade ou choro excessivo. Vá ao serviço de urgência, ou ligue 192 (SAMU), se o bebê apresentar:',
          list: [
            'Vômito verde (bile), com sangue ou em jato',
            'Vômito de tudo o que mama ou incapacidade de mamar',
            'Sonolência excessiva, dificuldade para acordar ou corpo molinho',
            'Dificuldade para respirar, respiração muito rápida ou pele azulada ou com manchas arroxeadas',
            'Convulsão ou moleira estufada',
            'Barriga inchada ou dolorida, ou fezes com sangue',
            'Em menores de 2 meses: febre (37,5 °C ou mais) ou temperatura baixa (35,5 °C ou menos)',
            'Pele com pouca elasticidade ou urina escura',
          ],
        },
      ],
      faq: [
        { question: 'O bebê precisa arrotar sempre?', answer: 'Não. Às vezes ele não arrota, o que pode significar que não engoliu ar.' },
        { question: 'É normal sair leite junto com o arroto?', answer: 'Pode voltar um pouco de leite. Vômito verde, com sangue ou em jato precisa de atendimento.' },
        { question: 'O bebê que golfa pode dormir de lado ou de bruços?', answer: 'Não. Coloque-o para dormir de barriga para cima.' },
      ],
      ctaText: 'Com o Mamio você registra mamadas e fraldas e tem anotações para mostrar ao pediatra quando tiver dúvidas.',
      sources: [
        source('Ministério da Saúde', 'Caderneta da Criança (Menino)', 'https://www.gov.br/ans/pt-br/assuntos/operadoras/compromissos-e-interacoes-com-a-ans-1/programas-ans-1/caderneta_crianca_menino_5.ed.pdf'),
        source('HC-UFTM / EBSERH', 'POP HC-UFTM/EBSERH Amamentação', 'https://www.gov.br/hubrasil/pt-br/hospitais-universitarios/regiao-sudeste/hc-uftm/documentos/procedimentos-e-rotinas-operacionais-padrao/pops/POP.HCUFTMDENF.005Amamentacaoversao5.pdf'),
        source('Sociedade Brasileira de Pediatria (SBP)', 'Dificuldades comuns com o bebê', 'https://www.sbp.com.br/pediatria-para-familias/aleitamento-materno/dificuldades-comuns-com-o-bebe/'),
        source('Sociedade Brasileira de Pediatria (SBP)', 'Regurgitação do lactente (Refluxo Gastroesofágico Fisiológico) e Doença do Refluxo Gastroesofágico em Pediatria', 'https://www.sbp.com.br/fileadmin/user_upload/20031c-DocCient_-_Regurg_lactente_RGEF_e_RGE.pdf'),
        source('Sociedade Brasileira de Pediatria (SBP)', 'Náuseas e vômitos em pediatria: como abordar', 'https://www.sbp.com.br/fileadmin/user_upload/sbp/2024/janeiro/24/24101f-DC_NauseasVomitos_em_pediatria_como_abordar-atualiz.pdf'),
      ],
    },
    tr: {
      ...meta(
        'Bebeğin gazı nasıl çıkarılır? Pozisyon ve süre | Mamio',
        'Emzirme sonrası bebeğin gazını çıkarma: dik tutma pozisyonu, ne kadar beklenir, gaz çıkmazsa ne yapılır, kusmada ne zaman doktora başvurulur.',
        'Bebeğin gazı nasıl çıkarılır? Pozisyon, süre ve kusma',
      ),
      intro: 'Beslendikten sonra bebeğini dik tutmak gazını çıkarmasına yardımcı olabilir. Her seferinde uğraşman gerekmeyebilir: Bebeğinin halini izlemen önemli.',
      sections: [
        {
          title: 'Ne zaman: beslenme sonrası',
          body: 'Beslendikten sonra bebeği 10-15 dakika dik tutmak gaz çıkarmasına yardımcı olur.\n\nBebeğin memede uyuyakalmış ve rahat görünüyorsa gaz çıkarmaya gerek yoktur. Huzursuzsa kucağında, dik durumda sırtını sıvazlayabilirsin.',
        },
        {
          title: 'Gaz çıkarma pozisyonu',
          body: 'Bebeği kucağında dik tut, başını ve boynunu destekle ve sırtını nazikçe sıvazla.\n\nGaz çıkarma tekniği, sağlık çalışanlarının yenidoğan izlemlerinde aileye anlattığı konulardan biridir. Emin değilsen ebenden veya aile hekiminden göstermesini isteyebilirsin.',
        },
        {
          title: 'Ağızdan süt gelmesi ve güvenli uyku',
          body: 'Ağızdan süt gelmesi (regürjitasyon) kusmayla karıştırılabilir. Kusma ise mide içeriğinin ani ve güçlü biçimde dışarı atılmasıdır. Fışkırır tarzda, yeşil veya kanlı kusma için bekleme.\n\nUyku için bebeğini sırtüstü yatır. Süt çıkarıyor olsa da uyurken yüzüstü veya yan değil, sırtüstü yatmalı.',
        },
        {
          title: 'Ne zaman doktora başvurmalı?',
          body: 'Aşağıdaki durumlardan biri varsa gecikmeden bir sağlık kuruluşuna başvur. Morarma veya havale varsa hiç bekleme, acil servise git.',
          list: [
            'Yeşil veya sarı-yeşil (safralı) kusma ya da kanlı kusma',
            'Üst üste fışkırır tarzda kusma',
            'Kilo kaybı veya büyümede gerilik',
            'Ateş, karında şişlik veya hassasiyet',
            'İyi emmeme ya da beslenme güçlüğü, ishal, sarılık',
            'Uykuya meyil, halsizlik, 6-7 saat uyanmama veya hareketlerde azalma',
            'Bıngıldakta kabarıklık, havale veya morarma',
            'Sıvı kaybı belirtileri: ağız kuruluğu, ağlarken gözyaşı gelmemesi, 6-8 saattir idrar yapmama, bıngıldağın veya gözlerin çökmesi',
          ],
        },
      ],
      faq: [
        { question: 'Her beslenmeden sonra gaz çıkarmak şart mı?', answer: 'Hayır. Bebek memede uyumuş ve rahat görünüyorsa gerek yoktur.' },
        { question: 'Bebeği ne kadar dik tutmalıyım?', answer: 'Beslenme sonrası 10-15 dakika dik tutmak gaz çıkarmasına yardımcı olur.' },
        { question: 'Gazlı bebek yüzüstü uyuyabilir mi?', answer: 'Hayır. Uykuda bebeğini sırtüstü yatır.' },
      ],
      ctaText: 'Mamio ile beslenmeleri ve bezleri kaydedebilir, endişelendiğinde doktoruna gösterecek notların olur.',
      sources: [
        source('T.C. Sağlık Bakanlığı / Babaeski Devlet Hastanesi', 'Sıkça Sorulan Sorular', 'https://babaeskidh.saglik.gov.tr/TR-1122159/sikca-sorulan-sorular.html'),
        source('T.C. Sağlık Bakanlığı / Van Eğitim ve Araştırma Hastanesi', 'Anne Sütünün Önemi ve Başarılı Emzirme Eğitimi', 'https://vaneah.saglik.gov.tr/TR-632624/anne-sutunun-onemi-ve-basarili-emzirme-egitimi.html'),
        source('T.C. Sağlık Bakanlığı', 'Bebek ve Çocuk İzlem Protokolleri', 'https://dosyamerkez.saglik.gov.tr/Eklenti/6406/0/bebek-ve-cocuk-izlem-protokolleripdf.pdf'),
        source('Türkiye Milli Pediatri Derneği', 'Çocuk Sağlığı ve Hastalıklarında Tanı ve Tedavi Kılavuzları (9)', 'https://millipediatri.org.tr/Custom/Upload/files/kilavuzlar/kilavuz-9.pdf'),
        source('T.C. Sağlık Bakanlığı / Erzin Devlet Hastanesi', 'Gebe Okulu Rehberi', 'https://erzindh.saglik.gov.tr/TR-1501833/gebe-okulu-rehberi.html'),
        source('T.C. Sağlık Bakanlığı / Esenler Kadın Doğum ve Çocuk Hastalıkları Hastanesi', 'Çocuklarda İshal Belirtileri Nelerdir, Nasıl Önlemler Almalıyız?', 'https://esenlerkdch.saglik.gov.tr/TR-813027/cocuklarda-ishal-belirtileri-nelerdir-nasil-onlemler-almaliyiz.html'),
      ],
    },
  },
};
