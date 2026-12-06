import { CodexBookData } from '../types/codex';

export const DEFAULT_CODEX_DATA: CodexBookData = {
  version: 4,
  updatedAt: new Date().toISOString(),
  meta: {
    headerBrand: '하멜른 너머의 연대기',
    title: '하멜른 너머의 연대기',
    coverSubtitle: '피리 부는 사나이, 그 이후의 기록',
    year: '2026',
    studioImprint: '하멜른 너머의 연대기 아카이브',
    externalVideoUrl: '',
    externalVideoButtonLabel: '본편 애니메이션 감상하기',
    externalVideoNote: '편집 모드에서 본편 애니메이션 영상 주소를 연결하면 즉시 재생하거나 새 창에서 감상할 수 있습니다.',
    coverTone: 'worn-olive-leather',
    foilTone: 'antique-gold',
  },
  cover: {
    thumbnailImage: '',
    topInscription: 'CHRONICA POST HAMELIN',
    bottomMark: 'ANNO MMXXVI',
  },
  innerTitle: {
    halfTitleNote: 'ANIMATION MONOGRAPH · FIRST EDITION',
    editionLine: '오래된 동화 《피리 부는 사나이》의 마지막 장면에서 이어지는 기록',
    epigraphQuote: '그날 밤 아이들은 사라졌으나, 각자의 길 위에서 이야기는 비로소 시작되었다.',
    tocTitle: '목차',
    tocSubtitle: 'TABULA RERUM',
    chapters: [
      {
        chapterId: 'I',
        romanNumeral: 'I',
        title: '책머리에',
        shortDesc: '작품 소개',
      },
      {
        chapterId: 'II',
        romanNumeral: 'II',
        title: '하멜른 이후의 이야기',
        shortDesc: '시놉시스',
      },
      {
        chapterId: 'III',
        romanNumeral: 'III',
        title: '이 이야기를 만든 뜻',
        shortDesc: '연출 의도',
      },
      {
        chapterId: 'IV',
        romanNumeral: 'IV',
        title: '이야기 속 인물들',
        shortDesc: '등장인물 도감',
      },
      {
        chapterId: 'V',
        romanNumeral: 'V',
        title: '제작의 연보',
        shortDesc: '제작 타임라인',
      },
      {
        chapterId: 'VI',
        romanNumeral: 'VI',
        title: '이야기의 장면들',
        shortDesc: '주요 스틸컷',
      },
      {
        chapterId: 'VII',
        romanNumeral: 'VII',
        title: '책을 만든 사람들',
        shortDesc: '판권지 및 본편 감상',
      },
    ],
  },
  preface: {
    romanNumeral: 'I',
    title: '책머리에',
    subtitle: 'PROOEMIUM · 작품 소개',
    paragraphs: [
      '오래전, 하멜른이라는 마을에 피리 부는 사나이가 찾아왔습니다.',
      '그는 마을을 괴롭히던 쥐들을 모두 없애 주었지만, 약속을 지키지 않은 어른들에게서 대가를 받아 갔지요. 그리고 그날 밤, 마을의 아이들은 사나이의 피리 소리를 따라 영영 돌아오지 못할 길을 떠났습니다.',
      '하지만 이야기는 정말 거기서 끝난 것일까요?',
      '이 애니메이션은 오래된 동화 《피리 부는 사나이》의 마지막 장면에서 시작합니다. 사나이를 따라 떠난 아이들이 저마다 다른 길을 걸으며 어떤 어른으로 자라나는지, 그리고 그 길의 끝에서 무엇을 마주하게 되는지를 그려냅니다.',
    ],
  },
  synopsisSection: {
    romanNumeral: 'II',
    title: '하멜른 이후의 이야기',
    subtitle: 'POST HAMELIN · 시놉시스',
    paragraphs: [
      '피리 부는 사나이를 따라 마을을 떠난 아이들. 그중 맨 앞에서 걷던 요하네스는 길 위에서 문득 자신의 삶을 돌아보게 됩니다. 피리 소리가 약속한 낙원에는 배고픔도 슬픔도 없었지만, 그곳에는 자신이 누구였는지조차 잊게 만드는 무언가가 있었지요.',
      '결국 요하네스는 행렬을 벗어납니다. 낯선 곳에서 구두 수선공을 만나 새로운 삶을 시작한 그는, 자신이 받았던 작은 친절을 다른 이들에게 돌려주며 살아갑니다.',
      '한편, 요하네스의 뒤를 걷던 핀은 사나이의 거대한 힘에 매료되어 있었습니다. 그러나 함께 걷던 아이들이 하나둘 사라지고, 사나이는 아무런 답도 내놓지 않습니다. 끝내 핀은 사나이를 떠나 자신만의 낙원을 만들겠다며 길을 나섭니다.',
      '세월이 흐른 뒤, 핀은 자신이 바라던 것을 손에 넣습니다. 높은 자리에 올라 도시를 내려다보는 사람이 되었지만, 어쩐지 그의 시선은 여전히 어딘가를 향하고 있습니다.',
      '그리고 또 한 아이, 테오는 여전히 사나이의 곁을 걷고 있습니다.',
      '긴 여정 끝에 사나이는 걸음을 멈추고 테오에게 피리를 건넵니다. 이제 선택은 테오의 몫입니다.',
    ],
  },
  intentSection: {
    romanNumeral: 'III',
    title: '이 이야기를 만든 뜻',
    subtitle: 'INTENTIO AUCTORIS · 연출 의도',
    paragraphs: [
      '우리는 모두 같은 길에서 출발하더라도 결국 서로 다른 곳에 도착합니다.',
      '누군가는 길에서 벗어나 자신만의 삶을 찾아가고, 누군가는 더 높은 곳을 향해 나아갑니다. 또 누군가는 오랫동안 같은 길을 걸으며 아직 도착하지 못한 곳을 기다리기도 하지요.',
      '이 작품은 《피리 부는 사나이》의 후일담을 빌려, 사나이를 따라 떠난 아이들이 시간의 흐름 속에서 각자의 선택을 내리는 모습을 담아내고자 합니다.',
      '요하네스는 작은 친절을 통해 자신이 살아갈 자리를 찾고, 핀은 스스로 낙원을 만들겠다는 결심으로 세상의 꼭대기에 오릅니다. 그리고 테오는 아직 선택하지 않은 길 앞에 서 있습니다.',
      '이들의 모습은 서로 다른 삶을 살아가는 인간의 여러 단면을 비춥니다. 무엇이 옳은 삶인지, 어떤 선택이 진정한 행복으로 이어지는지는 이 이야기에서 쉽게 답을 내리지 않습니다.',
      '다만 한 가지 질문을 남기고 싶었습니다.',
    ],
    closingQuestion: '당신이라면, 그 길의 끝에서 무엇을 선택하겠습니까?',
  },
  charactersSection: {
    romanNumeral: 'IV',
    title: '이야기 속 인물들',
    subtitle: 'PERSONAE DRAMATIS · 등장인물',
    items: [
      {
        id: 'char-piper',
        orderLabel: '1',
        name: '피리 부는 사나이',
        englishSubtitle: 'THE PIED PIPER',
        role: '아이들을 이끈 수수께끼의 악사',
        paragraphs: [
          '하멜른에 나타나 피리 소리로 아이들을 이끌고 떠난 수수께끼의 사나이입니다. 어른들에게는 그저 악사로 불리지만, 아이들은 그의 피리 소리에 이끌려 그가 약속한 낙원을 향해 걸어갑니다.',
          '그는 아이들에게 길을 보여주지만, 그 길의 끝에 무엇이 기다리고 있는지는 알려주지 않습니다. 오랜 여정의 끝에서 테오에게 피리를 건네며 다시 한번 선택의 순간을 남깁니다.',
        ],
        portraitImage: '',
        defaultIllustrationKey: 'piper',
      },
      {
        id: 'char-johannes',
        orderLabel: '2',
        name: '요하네스',
        englishSubtitle: 'JOHANNES · 아이 1',
        role: '행렬의 맨 앞을 걷던 아이',
        paragraphs: [
          '행렬의 맨 앞에서 걷던 아이입니다. 사나이가 약속한 낙원을 향해 가던 중 자신이 잃어버리고 있는 것들을 깨닫고, 결국 다른 아이들과 헤어져 자신의 길을 선택합니다.',
          '낯선 곳에서 구두 수선공의 도움을 받은 뒤, 자신이 받았던 친절을 다른 이들에게 돌려주며 살아갑니다. 남들이 정해 놓은 길보다 자신이 살아갈 수 있는 자리를 찾은 인물입니다.',
        ],
        portraitImage: '',
        defaultIllustrationKey: 'johannes',
      },
      {
        id: 'char-finn',
        orderLabel: '3',
        name: '핀',
        englishSubtitle: 'FINN · 아이 2',
        role: '자신만의 낙원을 세우려는 아이',
        paragraphs: [
          '사나이의 힘과 그를 따르는 사람들의 모습을 동경하던 아이입니다. 사나이처럼 강한 존재가 되고 싶었던 핀은 여정이 이어질수록 그가 보여주던 모습과 현실 사이의 차이를 마주합니다.',
          '결국 사나이를 떠나 자신만의 낙원을 만들기로 결심합니다. 오랜 경쟁 끝에 높은 자리에 오르지만, 모든 것을 손에 넣은 뒤에도 그의 시선은 어딘가를 향하고 있습니다.',
        ],
        portraitImage: '',
        defaultIllustrationKey: 'finn',
      },
      {
        id: 'char-theo',
        orderLabel: '4',
        name: '테오',
        englishSubtitle: 'THEO · 아이 3',
        role: '끝까지 사나이의 곁을 지키는 아이',
        paragraphs: [
          '긴 여정 동안 사나이의 곁을 떠나지 않고 따라가는 아이입니다. 다른 아이들이 저마다의 길을 선택하는 동안에도 계속해서 사나이와 함께 걷습니다.',
          '여정의 마지막에 사나이는 테오에게 피리를 건넵니다. 이제 피리를 이어받은 테오 앞에 새로운 길이 놓입니다. 그가 어떤 선택을 할지는 아직 정해져 있지 않습니다.',
        ],
        portraitImage: '',
        defaultIllustrationKey: 'theo',
      },
    ],
  },
  timelineSection: {
    romanNumeral: 'V',
    title: '제작의 연보',
    subtitle: 'CHRONOLOGIA · 제작 타임라인',
    entries: [
      {
        id: 'tl-1',
        recordLabel: '첫째 기록. 이야기의 씨앗',
        subtitle: '기획과 모티브 발굴',
        description:
          '오래된 동화 《피리 부는 사나이》에서 출발했습니다. 아이들이 사라진 뒤의 이야기는 어떻게 이어질 수 있을까? 사나이를 따라 떠난 아이들이 모두 같은 곳에 도착하지는 않았을 것이라는 생각에서 이 작품의 구상이 시작되었습니다.',
        image: '',
        defaultIllustrationKey: 'seed',
      },
      {
        id: 'tl-2',
        recordLabel: '둘째 기록. 이야기의 뼈대',
        subtitle: '시나리오 집필',
        description:
          '요하네스, 핀, 테오. 세 아이가 사나이와 함께한 여정에서 각기 다른 선택을 내리도록 이야기를 구성했습니다. 서로 다른 삶을 살아가는 세 인물을 통해 작품의 중심 주제를 구체화했습니다.',
        image: '',
        defaultIllustrationKey: 'script',
      },
      {
        id: 'tl-3',
        recordLabel: '셋째 기록. 이야기의 모습',
        subtitle: '미술 설정과 비주얼 개발',
        description:
          '인물과 배경, 색채와 화면의 분위기를 구상하고 작품만의 시각적 표현을 정립하는 단계입니다. 오래된 동화책을 펼친 듯한 질감과 실루엣을 활용해 이야기의 분위기를 만들어 갑니다.',
        image: '',
        defaultIllustrationKey: 'visual',
      },
      {
        id: 'tl-4',
        recordLabel: '넷째 기록. 장면의 구성',
        subtitle: '콘티 및 애니메틱 제작',
        description:
          '시나리오를 실제 화면으로 옮기기 위해 장면의 구도와 인물의 움직임, 카메라의 시선을 설계합니다. 장면 사이의 연결과 이야기의 흐름을 미리 확인하며 영상의 전체적인 호흡을 다듬습니다.',
        image: '',
        defaultIllustrationKey: 'storyboard',
      },
      {
        id: 'tl-5',
        recordLabel: '다섯째 기록. 움직임의 완성',
        subtitle: '애니메이션 제작',
        description:
          '콘티를 바탕으로 인물과 배경에 움직임을 더합니다. 아이들의 긴 행렬과 요하네스의 이탈, 핀의 상승과 마지막 선택까지 각 장면에 필요한 움직임을 구현합니다.',
        image: '',
        defaultIllustrationKey: 'animation',
      },
      {
        id: 'tl-6',
        recordLabel: '여섯째 기록. 마지막 손질',
        subtitle: '편집 및 후반 작업',
        description:
          '장면을 하나의 영상으로 이어 붙이고, 음악과 효과음, 대사를 더해 이야기의 흐름을 완성합니다. 피리 소리와 발걸음, 책장을 넘기는 소리 등 작품의 분위기를 만드는 요소들을 정리해 마지막 장면까지 이어지도록 합니다.',
        image: '',
        defaultIllustrationKey: 'post',
      },
    ],
  },
  stillCutsSection: {
    romanNumeral: 'VI',
    title: '이야기의 장면들',
    subtitle: 'TABULAE · 주요 스틸컷',
    items: [
      {
        id: 'still-1',
        sceneNumber: '01',
        title: '길의 시작',
        description:
          '피리 소리를 따라 걷는 아이들. 그들의 앞에는 아직 끝을 알 수 없는 길이 펼쳐져 있습니다.',
        image: '',
      },
      {
        id: 'still-2',
        sceneNumber: '02',
        title: '길에서 벗어난 아이',
        description:
          '모두가 같은 방향으로 걸어가는 가운데, 요하네스는 처음으로 자신의 발걸음을 멈춥니다.',
        image: '',
      },
      {
        id: 'still-3',
        sceneNumber: '03',
        title: '서로 다른 길',
        description:
          '같은 여정에서 출발한 아이들은 저마다 다른 선택을 하고, 서로 다른 삶으로 나아갑니다.',
        image: '',
      },
      {
        id: 'still-4',
        sceneNumber: '04',
        title: '높은 곳에 선 아이',
        description:
          '사람들의 위에 올라선 핀. 그가 바라보는 도시에는 수많은 불빛이 가득합니다.',
        image: '',
      },
      {
        id: 'still-5',
        sceneNumber: '05',
        title: '마지막 선택',
        description:
          '오랜 여정 끝에 사나이는 걸음을 멈추고 테오에게 피리를 건넵니다.',
        image: '',
      },
    ],
    closingLine: '그리고 이야기는 아직 끝나지 않았습니다.',
  },
  colophonSection: {
    romanNumeral: 'VII',
    title: '책을 만든 사람들',
    subtitle: 'COLOPHON · 판권지',
    creditsHeading: '참여한 이들',
    credits: [
      { id: 'credit-1', role: '기획 · 연출', name: '이름 입력' },
      { id: 'credit-2', role: '시나리오 · 미술', name: '이름 입력' },
      { id: 'credit-3', role: '애니메이션 · 편집', name: '이름 입력' },
      { id: 'credit-4', role: '목소리 · 음향', name: '이름 입력' },
    ],
    closingLine: '이 책에 담긴 이야기가 오래도록 기억되기를 바랍니다.',
  },
};
