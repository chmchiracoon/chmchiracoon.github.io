// 사이트의 모든 내용은 이 파일에 있습니다. 디자인은 index.html에 있습니다.
// 영어가 기본이고, 이름 끝에 Ko가 붙은 칸은 한글입니다. 한글 칸은 비워 두면 표시되지 않습니다.
// 사진: img("파일이름", 가로, 세로, "사진 설명", "캡션"). 파일은 images 폴더에 넣습니다. 첫 사진이 목록에 뜹니다.
const img = (file, w, h, alt, caption) => ({ src: "images/" + file + ".jpg", w, h, alt, caption });
// 영상 파일: clip("파일이름", 가로, 세로, "설명", "캡션"). mp4와 같은 이름의 -video.jpg가 정지 화면입니다.
const clip = (file, w, h, alt, caption) => ({ src: "images/" + file + "-video.jpg", video: "images/" + file + ".mp4", w, h, alt, caption });
const drive = id => "https://drive.google.com/file/d/" + id + "/view";
const site = {
  name: "Park, Dongwon",
  nameKo: "박동원",
  sample: [], // 아직 견본인 페이지 이름. 예: ["about"]
  works: [
    {
      id: "pulse", year: "2026", title: "Pulse, the Language of Waves", titleKo: "맥(脈), 파동의 언어", kind: "Performance",
      images: [img("maek-1", 1774, 1333, "A viewer sits on a wooden haptic stage while a dancer moves on a floor of projected blue light, in front of a wall of swirling orange lines")],
      text: [
        "Pulse, the Language of Waves is a multisensory, barrier-free showcase in which the flow and emotion of music are experienced as movement, light and vibration. It lets a wide range of audiences, including Deaf and hard-of-hearing people, meet the emotion of music and art through several senses and not through sound alone.",
        "One piece in the repertoire, Fallen Leaves Poem, is music made with the listening characteristics of cochlear implant users in mind. AI is used to compose the flow of emotion in the music into a narrative, and the dancers perform it as “sign dance”, which joins Korean Sign Language with the movement principles of ballet. During the performance, AI models analyse the audio signal and the dancers’ biometric data in real time and connect them to vibration, lighting and media art.",
        "Starting from the heartbeat, a rhythm of the body, and moving on to waves of light and vibration, the work shows how the emotion and narrative of music can be experienced and shared through different senses."],
      textKo: [
        "〈맥(脈), 파동의 언어〉는 음악의 흐름과 감정을 움직임과 빛, 진동으로 경험하는 다감각 배리어프리 쇼케이스입니다. 농인과 난청인을 비롯한 다양한 관객이 소리뿐 아니라 여러 감각을 통해 음악과 예술의 감정을 경험할 수 있도록 합니다.",
        "레퍼토리 중 하나인 〈낙엽시〉는 인공와우 사용자의 청취 특성을 고려해 제작한 음악입니다. 음악에서 비롯되는 감정의 흐름은 AI를 활용해 서사로 구성되며, 무용수는 이를 한국수어와 발레의 움직임 원리를 결합한 ‘수어무용’으로 구현합니다. 공연 중 AI 모델은 오디오 신호와 무용수의 생체 데이터를 실시간으로 분석해 진동, 조명, 미디어아트로 연결합니다.",
        "심장 박동이라는 신체의 리듬에서 출발해 빛과 진동의 파동으로 이어지는 이 작품은 서로 다른 감각을 통해 음악의 감정과 서사를 함께 경험하고 나누는 가능성을 보여줍니다."],
      facts: [["Medium", "Haptic vibration stage and objects, AI-responsive media art, audio, dance performance"], ["Dimensions", "Variable"], ["Shown at", "2026 Art Korea Lab AI Convergence Festival, Seongsu-dong, Seoul (아트코리아랩 AI-융합 페스티벌), 8 November 2026; KOCCA Content Culture Plaza, Seoul (한국콘텐츠진흥원 콘텐츠문화광장), 3–4 December 2026"], ["Director, choreographer", "황경민"], ["System design, media art", "박동원"], ["Hardware, haptic device", "한덕현"], ["Music, sound design", "황경은"], ["AI engineers", "박민환, 이제연"], ["Sign interpreter", "김홍남"], ["Host", "Ministry of Culture, Sports and Tourism (문화체육관광부)"], ["Organiser", "Art Korea Lab, Korea Arts Management Service (예술경영지원센터 아트코리아랩)"]],
    },
    {
      id: "sound-game", year: "2026", title: "Sound Game", kind: "Installation",
      images: [
        img("soundgame-1", 2000, 1123, "White bat and moth sculptures on a black textured strip in a room of violet light, with a projection on the right wall and a street behind glass doors", "Installation view"),
        clip("soundgame", 1080, 1920, "Video of the installation as the light changes", "Installation video, 16 sec"),
        img("soundgame-2", 2000, 1123, "White sculptures in front of a pale blue projection, with a bat form on a stand at the right"),
        img("soundgame-3", 1123, 2000, "White sculptures on a black textured strip that rises up the wall, with visitors’ shadows"),
        img("soundgame-4", 1123, 2000, "The installation seen from above, under blue strip lights"),
        img("soundgame-5", 1123, 2000, "The installation seen from the street at night through a window with orange line drawings"),
        img("soundgame-poster", 499, 700, "Exhibition poster for Sound Game, 30 September to 11 October 2026", "Poster")],
      text: [
        "Sound Game deals with the chase between bat and moth. It began with the thought that creatures, each carrying on life within its own sensory world, are each playing their own game of survival. The English word “game” also means prey. The bat plays a game of sending out ultrasound, and the moth plays a game of scattering it. Between them stands the street lamp. I wanted to make visible how an object that humans set up in order to see affects the chase, and so the rules of the game.",
        "I focus less on sound itself than on the body that produces it. I made the forms in a 3D program, ran sound through them to add noise on purpose, and printed them. Where the prints did not carry enough of that noise, I added putty. In this way I wanted to express a body that trembles to make sound, a body that becomes a resonating chamber.",
        "Light and sound are media that cannot affect each other. The work sees the point where they cross, through the lives of moth, bat and human, as an event. When the light disappears the sound disappears too, and when the light flashes the bat’s ultrasound also breaks out. As Timothy Morton points out in Dark Ecology, there is no longer a pure and flawless nature. Things that look far apart, like a forest and an apartment block, are entangled much more closely in sound. I wanted people to experience this entanglement as a landscape heard with the ears."],
      textKo: [
        "〈Sound Game〉은 박쥐와 나방의 추격전을 다룹니다. 각자의 감각세계 속에서 생활을 이어나가는 모습이 저마다의 생존 게임을 진행하고 있다는 생각에서 출발했습니다. 영어 단어 game에는 사냥감이라는 의미도 있습니다. 박쥐는 초음파를 쏘는 게임을, 나방은 그것을 분산하는 게임을 합니다. 그 중간에 개입하는 것이 가로등입니다. 인간이 보기 위해 박아놓은 물건이 추격전의 양상, 즉 게임의 규칙에 영향을 끼치는 부분을 가시화하고자 하였습니다.",
        "본인은 사운드 자체보다 그 사운드를 일으키는 신체에 더 집중합니다. 3D 프로그램으로 형태를 만들고, 사운드를 흘려 일부러 노이즈를 준 뒤 출력했습니다. 출력물에 충분히 반영되지 못한 노이즈는 퍼티를 추가해 살렸습니다. 이를 통해 사운드를 내기 위해 떨리는 신체, 울림통이 되는 신체를 표현하고자 하였습니다.",
        "빛과 사운드는 서로 영향을 주고받을 수 없는 매질입니다. 본 작업은 두 매질이 나방과 박쥐, 인간이라는 생명을 통해 교차하는 지점을 사건으로 바라봅니다. 빛이 사라지면 소리도 사라지고, 빛이 번쩍이면 박쥐의 초음파도 극적으로 발생합니다. 티모시 모턴이 『Dark Ecology』에서 지적했듯 더 이상 순수하고 무결한 자연은 없습니다. 숲과 아파트처럼 시각적으로는 떨어져 있는 것들도 사운드로는 훨씬 가까이 얽혀 있습니다. 이렇게 얽혀 있는 현상을 귀로 듣는 소리의 풍경으로 경험하게 하고자 하였습니다."],
      facts: [["Medium", "Mixed media installation (3D printing, putty, sound, light, projected video)"], ["Organised by", "Gwanak-gu Office, Seoul (관악구청)"], ["Shown at", "Sound Game, in the four-artist relay exhibition 잠깐, 샤로수, 536-1 Bongcheon-dong, Gwanak-gu, Seoul, 30 September – 11 October 2026"], ["Sound", "Freddie Graham"], ["Curator", "배진선"], ["Project manager", "김기홍"], ["Host", "Seoul Metropolitan Government, Gwanak-gu Office (서울특별시, 관악구청)"], ["Reference", "Timothy Morton, Dark Ecology; David George Haskell, Sounds Wild and Broken"]],
    },
    {
      id: "body-noise", year: "2026", title: "Body Noise", titleKo: "바디노이즈", kind: "Video installation",
      images: [img("bodynoise-1", 2000, 1502, "White 3D-printed sculptures on stands above a field of black granules, against a grey wall"),
        img("bodynoise-2", 2000, 1333, "Frog sculptures at both ends of a pipe, with a large pipe form and concrete blocks on a textured floor print", "Installation view"),
        img("bodynoise-3", 2000, 1333, "Leaf-like reliefs on two walls, a folded form on a plinth, and sculptures of light bulbs with wings on a low platform", "Installation view"),
        img("bodynoise-6", 1333, 2000, "Insect sculptures joined by looping tubes on a white table"),
        img("bodynoise-4", 1333, 2000, "A white bat sculpture on a metal stand above a black and white textured print"),
        img("bodynoise-5", 2000, 1333, "Close view of white sculptures with finger-like fins, beside black forms on curved metal rods"),
        img("bodynoise-8", 1333, 2000, "Black and white print of rippling wave patterns"),
        img("bodynoise-7", 2000, 1333, "A wall relief of joined wing shapes with incised veins"),
        img("bodynoise-9", 1908, 1080, "Video still: a five-bladed propeller drawn in white points on black", "Video still")],
      text: [
        "The exhibition Body Noise: Forming Relationships through the Sense of Sound begins with an interest in the sounds of nonhumans. I came to see the sounds of the many insects familiar around us, dragonflies, cicadas, mosquitoes and bees, not simply as an abstract phenomenon but as the movements of bodies that have physical volume. With this change of view, relationships I had not seen before became visible, and I wanted to express in a new sculptural language the relationships that different bodies form within human activities that affect, or are affected by, their “hearing”.",
        "The exhibition is built on many-sided research and experiments into the auditory structures and sound-producing organs of living things in daily life. It sets out to understand the different senses of sound that humans and nonhumans have, and shows the materiality of sound, which can seem like an abstract phenomenon, in installation, video and 3D printing.",
        "By borrowing the organs of other creatures to express a sensory world that our own bodies cannot detect, I hope to widen the boundary of what we can perceive. I also hope to let people experience the differences between humans and the creatures that are evolving to fit a human-centred environment, and to look at that relationship again."],
      textKo: [
        "《바디 노이즈: 소리 감각을 통한 관계맺기》展은 비인간의 소리에 대한 관심에서 시작합니다. 잠자리, 매미, 모기, 벌 등 우리 주변에 익숙한 수많은 곤충들의 소리를 단순히 추상적인 현상이 아닌, 물리적 부피를 가진 신체들의 움직임으로 바라보게 되었습니다. 이러한 시각의 변화로 이전에 보지 못한 관계들이 보이기 시작했고, 이들의 ‘청각’ 활동에 영향을 끼치거나 영향을 받는 인간 활동의 현상 속에서 각기 다른 신체들이 맺는 관계들을 새로운 조형언어로 풀어내고자 하였습니다.",
        "전시는 일상 속 다양한 생물들의 소리 감각 구조와 발성기관에 대한 다각적 탐구와 실험을 매개로 합니다. 인간과 비인간의 서로 다른 소리 감각을 이해하고, 그 경험을 바탕으로 추상적 현상과도 같은 소리의 물성을 설치, 영상, 3D 프린트 등 다양한 방식으로 시각화한 결과물들로 보여줍니다.",
        "인간의 생태환경 속에서 우리의 신체로는 감지하지 못하는 감각 세계를 다른 생물의 신체기관을 빌려 표현함으로써, 우리가 감각할 수 있는 인식의 경계를 확장하고자 합니다. 나아가 인간 중심의 환경에 맞춰 진화하고 있는 생물과 인간의 차이를 경험하고, 그 관계를 재조명하고자 합니다."],
      facts: [["Medium", "Two-channel video, mixed media installation (speakers, 3D printing)"], ["Duration", "5 min"], ["Shown at", "Youngeun Museum of Contemporary Art (영은미술관), Gwangju, Gyeonggi, 4 July – 1 August 2026"]],
      links: [["Watch video", drive("1E8mjsM3CcH8IWhd--D56-yHUUcq51yhI")]],
    },
    {
      id: "oscillator", year: "2025", title: "Oscillator", titleKo: "진동자(振動子)", kind: "Video installation",
      images: [img("oscillator-1", 1320, 743, "Video still: a point cloud of an organ with wing-like forms, white on black"), img("oscillator-2", 1320, 743, "Video still: a point cloud of a symmetrical sound-producing organ, white on black"), img("oscillator-4", 1743, 1307, "Sculptures of sound-producing organs on black shelves", "Sculptures"), img("oscillator-3", 799, 1065, "Installation with a screen, a low light table and shelves", "Installation view")],
      text: [
        "Before it was a phenomenon, sound was matter. We hear sound naturally and let it pass, but we do not think deeply about the circumstances and processes that produce it. Sound comes into being in the moments when a surface vibrates, when structures in contact rub together, shake and twist. The sound-producing organ of each creature shows its own character in the way it vibrates as well as in its form.",
        "Collecting the sounds of various creatures, I wanted to trace back through that fleeting process of vibration. The more I followed the moment of sound’s creation at the level of matter, and narrowed the gap between sound and matter, the less sound was a phenomenon that is light and quickly disappears. It revealed itself as a being with form and density."],
      textKo: [
        "소리는 현상이기 이전에 물질이었습니다. 우리는 소리를 자연스럽게 듣고 지나가지만, 그것이 어떠한 경위와 과정을 거쳐 발생하는지에 대해서는 깊이 생각하지 않습니다. 표면이 진동하고, 맞닿은 구조가 마찰하며, 흔들리고 뒤틀리는 순간들 속에서 비로소 소리가 생성됩니다. 각 생물의 발성 기관은 그 형태뿐 아니라 진동하는 방식에서 고유한 특성을 드러냅니다.",
        "다양한 생물의 소리를 수집하며 그 찰나적 진동의 과정을 거슬러 살펴보고자 했습니다. 소리가 발생하는 순간을 물질적 차원에서 추적하며 소리와 물질 사이의 간극을 좁혀갈수록, 소리는 더 이상 가볍고 빠르게 소멸하는 현상이 아니었습니다. 오히려 형체와 밀도를 지닌 하나의 존재로 드러났습니다."],
      facts: [["Medium", "2.1-channel video, mixed media installation (speakers, water and other materials)"], ["Duration", "5 min"], ["Shown at", "Next Hi-Light, Dongdaemun Design Plaza (DDP), Seoul, 12 December 2025 – 31 March 2026"], ["Video, visuals", "박동원"], ["Sound", "Freddie Graham"]],
      links: [["Watch video", drive("1XNnAgi8TJSpvtTQxvGTvqoNeONaq7u3f")]],
    },
    {
      id: "3-minutes", year: "2024", title: "3 Minutes", kind: "Video installation",
      images: [img("3minutes-1", 1644, 1096, "A dark blue room with three glowing boxes on the floor and a projection on the far wall", "Installation view"), img("3minutes-2", 662, 488, "Close view of a translucent cast object on a light box"), img("3minutes-3", 911, 635, "Translucent objects on glowing light boxes in the dark")],
      text: [
        "3 Minutes is an installation that joins sound, sculpture and video art, and explores how people recall negative memories and how they perceive the distortion of time. Referring to the Great East Japan Earthquake and tsunami of 2011, I made a sound piece that combines news with the length of the earthquake as each interviewee perceived it.",
        "The intensity of the actual earthquake was synchronised to low-frequency speakers and turned into waves. Visitors can experience the trembling of the speakers up close."],
      textKo: [
        "‘3 Minutes’는 사운드, 조각, 비디오 아트를 결합한 설치 작업으로, 사람들이 부정적인 기억을 어떻게 떠올리고 시간 왜곡을 어떻게 인식하는지를 탐구합니다. 2011년 동일본 대지진과 쓰나미를 참조하여, 인터뷰 대상자들이 제각기 인식한 지진의 시간길이와 뉴스를 결합한 사운드를 제작했습니다.",
        "실제 지진의 강도를 저주파 스피커에 동기화하여 파도로 전환시켰습니다. 관람자는 가까이에서 스피커의 떨림을 체험할 수 있습니다."],
      facts: [["Medium", "Single-channel video, mixed media installation (speakers, water and other materials)"], ["Duration", "3 min"], ["Video, visuals", "박동원"], ["Sound", "Freddie Graham"]],
      links: [["Watch video", "https://youtu.be/U-NLjQxKmMA"]],
    },
    {
      id: "symbiosis", year: "2024", title: "Symbiosis", kind: "Performance",
      images: [img("symbiosis-1", 932, 700, "Two dancers reach toward each other among rocks lit by blue and orange projection, their shadows on the wall")],
      text: ["Symbiosis is a performance that joins sound, sculpture and projection mapping to explore how ancient people in East Asian tradition understood themselves as living in harmony with nature. Inspired by animism and nature worship, it looks again at the contact between humans and nature that modernisation has reduced. Two dancers try to connect with the natural elements that were worshipped in ancient times, and through them the work gives visual form to the coexistence of humans and nature.",
        "The dancers’ movements come from the ancient custom of stacking stones and making a wish, and this process is likened to a journey of becoming one with nature. Projection mapping and sound carry the many lights of nature and the wishes of people. At a time when humans treat nature as an object, the work brings back a past view that saw humans and nature as one, and looks again at the relationship between them."],
      textKo: ["‘Symbiosis’ 프로젝트는 사운드, 조각, 프로젝션 매핑을 결합해 동아시아 전통에서 고대인들이 자연과 조화를 이루었던 인식을 탐구하는 퍼포먼스 작품입니다. 이 작업은 애니미즘과 자연 숭배에서 영감을 받아, 현대화로 줄어든 인간과 자연의 접촉을 재조명하고, 두 무용수가 고대에 숭배되던 자연 요소들과 연결을 시도하는 모습을 통해 인간과 자연의 공존을 시각적으로 표현합니다.",
        "무용수들의 움직임은 돌을 쌓고 소원을 비는 고대의 풍습에서 비롯되었으며, 이 과정을 자연과 하나가 되는 여정으로 비유합니다. 프로젝션 매핑과 소리를 통해 자연의 다채로운 빛과 인간의 염원을 담아내었고 인간이 자연을 대상화하고 있는 오늘날, 인간과 자연을 동일시하는 과거의 시각을 가져옴으로써 자연과 인간의 관계를 재조명하고자 하였습니다."],
      facts: [["Medium", "Performance"], ["Duration", "6 min 11 sec"], ["Sculpture, video", "박동원, 장지원"], ["Sound", "Ruaridh Summers"], ["Choreography", "Mei Ting Fang, Yung Chih Teng"]],
      links: [["Watch video", "https://youtu.be/chhCkPfzZ90"]],
    },
    {
      id: "warm-feeling", year: "2024", title: "The Warm Feeling of Pixels", kind: "XR game",
      images: [img("warm-1", 1686, 818, "A virtual forest of tall trees under a blue sky with a ring of cloud"), img("warm-2", 1355, 763, "An animal skull floats in a dark virtual space between sky and sand")],
      text: ["By rebuilding the environments in which children used to play and explore, this project reflects on the idea of nostalgia. Users are invited to feel the wonder and curiosity of childhood again in virtual landscapes that recall forests, fields and other natural settings. Through playful interaction they reconnect with their childlike instincts and rediscover the pleasure of exploring the world around them."],
      textKo: ["어린 시절 아이들이 놀고 탐험하던 환경을 재구성함으로써, 본 프로젝트는 향수라는 개념을 되새깁니다. 사용자들은 숲, 들판, 그리고 다른 자연 환경을 떠올리게 하는 가상 풍경 속에서 어린 시절의 경이로움과 호기심을 다시 느낄 수 있도록 초대받습니다. 놀이 같은 상호작용을 통해 그들은 어린아이 같은 본능과 다시 연결되고, 주변 세계를 탐험하는 즐거움을 재발견합니다."],
      facts: [["Medium", "XR game"], ["Visuals, programming", "박동원, Thomas Bugg"], ["Sound", "Sonnie Carlebach"]],
      links: [["Project page", "https://thomasbugg.com/The-Warmth-of-Pixels-on-My-Skin"]],
    },
    {
      id: "another-turntable", year: "2022", title: "Another Turntable", kind: "Video installation",
      images: [img("turntable-1", 1798, 1307, "A visitor and their shadow in front of a wall of flowing magenta lines, reflected in the floor", "Installation view")],
      text: [
        "An experiment with colour on moving objects. Planes made of complementary colours are laid out as rows of colour lines, so that each line contrasts with the next. As the nets of colour collide and brush past each other, the viewer feels tension, instability and at times relief.",
        "An environment that depicts perception itself. When we perceive or recall something, we are completely isolated, as if in a dark room. To realise this, I prepared a closed room of faintly moving images. Here visitors listen to the sound through headphones and watch scenes synchronised with the flow of the music.",
        "A reflection on how virtual form exists in the real world. In the square room, visitors see four different videos projected on the walls and columns. Each is a view from a different angle of a single circular form. Sculpting a 3D form in a digital environment and projecting it into space as graphics is one way of expressing digital form in the real world. I wanted to bring the real walls and columns into harmony with the virtual form."],
      textKo: [
        "움직이는 물체에서의 색감 실험. 보색으로 이루어진 면들을 배열된 색상 라인으로 배치함으로써, 각 색상 라인이 대조를 이룹니다. 색의 망들이 부딪치고 스치면서 관람자는 긴장감, 변동성, 때로는 안도감을 느끼게 됩니다.",
        "지각 자체를 묘사하는 환경의 방향성. 우리가 무언가를 지각하거나 회상할 때, 마치 어두운 방에 있는 것처럼 완전히 고립됩니다. 이를 구현하기 위해, 본인은 희미하게 움직이는 이미지를 구성한 폐쇄된 방을 마련했습니다. 이 공간에서는 관람객이 헤드폰을 통해 사운드를 감상하며, 음악의 흐름에 따라 동기화된 장면들을 함께 감상할 수 있습니다.",
        "가상 형태가 현실 세계에서 존재하는 방식에 대한 고찰. 사각형의 방에서 관람객은 벽과 기둥에 투사된 4개의 다른 영상을 볼 수 있습니다. 각 영상은 하나의 원형 형태에서 생성된 서로 다른 각도의 장면입니다. 디지털 환경에서 3D 형태를 조각하고 이를 그래픽으로 공간에 투사하는 과정은 디지털 형태를 현실 세계에 표현하는 한 방법입니다. 본인은 현실의 벽과 기둥과 가상 형태를 조화시키고자 하였습니다."],
      facts: [["Medium", "Four-channel video"], ["Duration", "Loop"], ["Shown at", "Another Turntable, solo exhibition, uJung Art Center (유중아트센터), Seoul, 2022"], ["Design", "박동원"], ["Sound", "유니스 김"]],
      links: [["Watch video", "https://youtu.be/8c_9DC3O6E8"]],
    },
    {
      id: "colors-in-perception", year: "2021", title: "Colors in Perception Series", kind: "Video",
      images: [img("colors-1", 1088, 852, "Drawing: tangled loops of blue, red and yellow line, an eye, and a dense knot of colour", "Drawing")],
      text: ["In Goethe’s view, colour is a subjective phenomenon, apart from physical colour and physical reality. Each of us takes in the environment through our own way of perceiving. This work takes up his view and applies it to line, colour, time and movement."],
      textKo: ["괴테의 관점에 따르면, 색은 주관적인 현상이며 물리적인 색이나 물리적 현실과는 괴리가 있습니다. 우리는 각자의 인식 방식으로 환경을 받아들입니다. 본 작품은 그의 관점을 이어받아 선, 색, 시간, 그리고 움직임에 이를 적용했습니다."],
      facts: [["Medium", "Single-channel video, mute"], ["Duration", "Loop"], ["Reference", "Johann Wolfgang Goethe, Theory of Colours"]],
    },
    {
      id: "urban-dress", year: "2021", title: "Urban Dress (facade)", kind: "Architecture",
      images: [img("urbandress-2", 847, 564, "Close view of a white folded steel facade with leaf-shaped openings"), img("urbandress-1", 1006, 1509, "A building on a street corner with a patterned white steel facade"), img("urbandress-3", 1368, 688, "Full-size samples of several folded steel patterns in a yard", "Sample, 6 × 4 m")],
      text: [
        "Urban Dress is a project for a module system of exterior building materials. For economic and physical reasons it is hard to change a building to suit its surroundings. With a flexible exterior system, the look of a building can be changed easily, as if it were changing clothes. The project was supported on condition that it used POSMAC, a POSCO steel.",
        "The form is inspired by textiles. Because steel plate is durable but heavy, the panels were made with an origami technique to reduce cost. Folding overcomes the flatness of steel and develops it into a textile-like pattern.",
        "Efficiency called for modules. Working with the research centre of the steelmaker POSCO, we designed the supporting structure and the structural joints, and so made a prefabricated construction system that can be produced in a factory in advance."],
      textKo: [
        "Urban Dress는 외장 건축 자재의 모듈 시스템을 위한 프로젝트입니다. 경제적, 물리적인 이유로 인해 건물이 주변 환경에 맞게 변경되는 것은 어렵습니다. 하지만 유연한 외장 시스템을 도입함으로써, 건물의 외관을 마치 옷을 갈아입듯 쉽게 변경할 수 있습니다. POSCO의 POSMAC을 사용하는 조건으로 프로젝트를 지원받았습니다.",
        "섬유에서 영감 받은 형태. 내구성이 강하지만 무거운 강판의 특성상, 비용 절감을 위해 종이접기 기법으로 제작되었습니다. 철강의 평면성을 극복하고자 절곡을 통해 섬유와 같은 패턴으로 개발했습니다.",
        "시공을 위한 모듈화. 효율성을 위해 모듈화가 필요했습니다. 모듈화를 위해, 철강을 생산하는 포스코 연구소와 협력하여 지지 구조와 구조적 연결 부위를 설계했습니다. 이를 통해 공장에서 미리 제작할 수 있는 prefab 방식의 시공 시스템을 만들었습니다."],
      facts: [["Type", "Project in public domain"], ["Dimensions", "8 × 22 m"], ["Design", "박동원"], ["Engineering, fabrication", "이기봉"], ["Advice", "POSCO R&D Center"]],
    },
    {
      id: "kia-unplugged-ground", year: "2021", title: "KIA Unplugged Ground Seongsu", kind: "Exhibition space",
      images: [img("kia-1", 1352, 902, "A dark showroom with a blue car under a ceiling of stretched threads"), img("kia-2", 1217, 810, "A white showroom with a red car and display shelves"), img("kia-3", 1446, 962, "A dark blue corridor with lines of light")],
      text: [
        "The exhibit, the EV6, is known for its long driving range. The design concept, “Moment Layer”, follows the slogan Unplugged Journey, freedom from the inconvenience of charging, and stands for the many journeys taken with the EV6 at every moment. The Seongsu branch is aimed at smart consumers in their twenties to forties who tend to be early adopters, and turns a former textile mill into an exhibition space.",
        "The design idea comes from the site’s past as a textile mill. Many spools, and the threads that run from them, are staged together with the car to build a context based on the place. The grunge mood of Seongsu-dong, once a factory district, and the future-oriented feeling of a place that presents a new technology, Kia’s first electric car, exist side by side."],
      textKo: [
        "전시물인 EV6 차량의 특징인 긴 항속거리와 충전의 불편함에서 벗어나자는 슬로건인 Unplugged Journey에 초점을 맞춰 매 순간, EV6와 함께 떠나는 다채로운 여행을 뜻하는 ‘Moment Layer’가 본 언플러그드 그라운드 프로젝트의 디자인 컨셉입니다. 언플러그드 그라운드 성수점은 얼리어답터 성향이 강한 2040 스마트 슈머를 타겟으로 한 거점으로 과거 방직공장이었던 곳을 전시장으로 탈바꿈하였습니다.",
        "방직공장이었던 사이트의 장소성에 착안한 디자인 아이디어로 수많은 실타래와 실타래에서 나오는 실들을 차량과 함께 연출하여 장소성에 기반한 컨텍스트를 만들어 냈습니다. 과거 공장 지대였던 성수동이 가진 Grunge한 분위기와 기아의 첫 전기차라는 신기술을 공개하는 장소가 가지는 미래 지향적인 느낌이 서로 공존하는 영감의 장소가 되었습니다."],
      facts: [["Type", "Project in public domain"], ["Design", "윤병구, 유은주, 이하은, 박동원"], ["My role", "Interior proposal and modelling, signage and other work"], ["Engineering, fabrication", "이기봉"]],
    },
    {
      id: "forms-in-perception", year: "2019", title: "Forms in Perception Series", kind: "Video",
      images: [img("forms-2", 1920, 1080, "Video still: overlapping translucent cylinders of yellow, violet and red line on black", "Forms in Perception – 3"), img("forms-1", 1920, 1080, "Video still: a dense cloud of thin coloured lines on white", "Forms in Perception – 2-1"), img("forms-3", 993, 852, "Drawings of rotating and blurring forms with red arrows", "Drawings"), img("forms-4", 368, 445, "Drawing of a spinning top", "Drawing")],
      text: ["The series Forms in Perception expresses the gap between physical time and inner time. The fluid movement of water lets viewers forget physical time and sink into an inner time of their own. Rhythms that repeat yet are random, and forms that rotate, give a strange feeling and call up an unfamiliar emotion, as if being pulled by gravity. The work deals with the mechanism of perception: it shows how our perception forms relationships and meanings, and makes us consciously aware of the boundary between object and background."],
      textKo: ["‘Forms in Perception’ 시리즈는 물리적 시간과 내면적 시간 사이의 간극을 표현하며, 물의 유동적인 움직임을 통해 관람자가 물리적 시간을 잊고 개인적인 내면의 시간에 몰입하게 만듭니다. 반복적이지만 무작위적인 리듬과 회전하는 형태는 기묘한 느낌을 유발하며, 중력에 이끌리는 듯한 낯선 감정을 불러일으킵니다. 이 작품은 지각의 메커니즘을 다루며, 우리의 지각이 관계와 의미를 형성하는 과정을 보여주고, 객체와 배경 사이의 경계를 의식적으로 인식하게 만듭니다."],
      facts: [["Medium", "Single-channel video"], ["Duration", "Loop"]],
      links: [["Watch the series", "https://vimeo.com/934270666"], ["Watch 2-1", drive("1QLn-LOKMVXXx98YQPjl080RkH9T6e0aH")], ["Watch 3", drive("1xyaWHnYM9B1-zeKjxet8ECM2Rkvnsnwu")]],
    },
    {
      id: "squares", year: "2018", title: "Squares", kind: "Video",
      images: [img("squares-1", 960, 852, "Pencil drawings of squares, cubes and folded line figures", "Drawings")],
      text: [
        "This project began with inspiration from the Bauhaus and Josef Albers’s Structural Constellation. Albers’s work was a study of perception through line: by presenting ambiguous forms, it let viewers read them differently depending on their point of view. I applied this to video, to explore a relationship between time and the perception of space that could not be seen in flat drawing. Video lets viewers directly experience the process of visual recognition and the time it takes, and in this the project transforms Albers’s work into another form.",
        "I used the shape of the Chinese character 田 (field) to stress that empty space is not simply “nothing” but a space that holds many possibilities. In this way I wanted to invite different readings and meanings for the space that exists between lines."],
      textKo: [
        "본 프로젝트는 바우하우스와 요제프 알버스의 ‘Structural constellation’ 작업에서 영감을 받아 시작되었습니다. 알버스의 작업은 선을 이용한 지각 연구로, 중의적인 형태를 제시함으로써 관람자는 관점에 따라 다르게 해석할 수 있었습니다. 본인은 이를 비디오에 적용하여, 평면 드로잉에서 보이지 않던 시간과 공간 인식의 관계를 탐구했습니다. 비디오를 활용함으로써 관람자의 시각적 인식과정과 이에 소요되는 시간을 직접적으로 체험할 수 있는 점에서 요제프 알버스의 작업을 다른 형태로 변형하는 데 의의를 두었습니다.",
        "작업에서 한자의 ‘田’ 형태를 사용해, 빈 공간이 단순한 ‘없음’이 아니라 다양한 가능성을 지닌 공간임을 강조했습니다. 이를 통해 선 사이에 존재하는 공간에 대한 다양한 해석과 의미 부여를 유도했습니다."],
      facts: [["Medium", "Single-channel video, mute"], ["Duration", "2 min 2 sec"], ["Reference", "Josef Albers, Structural Constellation"]],
      links: [["Watch video", drive("1a67_4d69nqzY2dwOb7juyFVroCoSLOFb")]],
    },
  ],
  // link: 전시 페이지 주소. work: 연결할 작품 id. 목록에는 영어만 나옵니다.
  exhibitions: [
    { year: "2026", title: "KOCCA Content Culture Plaza, Seoul", note: "Pulse, the Language of Waves, performance, 3–4 December", work: "pulse" },
    { year: "2026", title: "Art Korea Lab AI Convergence Festival, Seongsu-dong, Seoul", note: "Pulse, the Language of Waves, performance, 8 November", work: "pulse" },
    { year: "2026", title: "Sound Game, organised by Gwanak-gu Office, Seoul", note: "Four Artists Relay Exhibition, 536-1 Bongcheon-dong, 30 September – 11 October", work: "sound-game" },
    { year: "2026", title: "Body Noise: Forming Relationships through the Sense of Sound, Youngeun Museum of Contemporary Art, Gwangju, Gyeonggi", note: "4 July – 1 August", work: "body-noise" },
    { year: "2025", title: "Next Hi-Light, Dongdaemun Design Plaza (DDP), Seoul", note: "Oscillator, group exhibition, 12 December 2025 – 31 March 2026", work: "oscillator" },
    { year: "2022", title: "Another Turntable, uJung Art Center, Seoul", note: "Solo exhibition", work: "another-turntable" },
  ],
  // 강의 목록은 한글을 함께 적습니다 (ko)
  teaching: [
    { year: "2026 –", title: "Korea National University of Arts, School of Visual Arts, Design", note: "Lecturer. Future Concept Lab 4.0", ko: "한국예술종합학교 미술원 디자인, 강사. 미래 컨셉 랩 4.0" },
    { year: "2026 –", title: "Myongji University, College of Future Convergence, Department of Multi Design", note: "Visiting professor. Advanced 3D Graphics", ko: "명지대학교 미래융합대학 멀티디자인학과, 객원교수. 3D그래픽스심화" },
    { year: "2025 –", title: "Chung-Ang University, College of Art, School of Art, Western Painting", note: "Lecturer. 3D Basics (autumn 2025), Computer Painting (spring 2026)", ko: "중앙대학교 예술대학 미술학부 서양화, 강사. 3D 기초(2025년 2학기), 컴퓨터회화(2026년 1학기)" },
  ],
  about: {
    // 프로필 사진을 넣을 때: portrait: img("파일이름", 가로, 세로, "Portrait of Park, Dongwon"),
    text: ["I am a designer and artist interested in making sound visible and material. My main media are sound, 3D graphics and 3D printing, and I also work in motion graphics, VR and other media.",
      "I have exhibited at Dongdaemun Design Plaza (DDP) and Youngeun Museum of Contemporary Art, and have presented interdisciplinary performances at the Korea Creative Content Agency (KOCCA) and other venues."],
    textKo: ["사운드의 가시화 및 물질화에 관심을 갖고 있는 디자이너 겸 작가입니다. 사운드, 3D 그래픽스와 3D 프린팅을 주요 매체로 활용하고 있으며, 모션그래픽, VR 등 다양한 매체 또한 제작하고 있습니다.",
      "동대문디자인플라자와 영은미술관에서 작품을 전시하였고, 한국콘텐츠진흥원 등에서 융합공연을 진행했습니다."],
    // 항목 하나는 [기간, 영어, 한글]입니다
    cv: [
      ["Education", "학력", [
        ["2025 –", "Seoul National University, enrolled", "서울대학교 재학 중"],
        ["2023 – 2024", "Royal College of Art, London, master’s degree", "런던 왕립예술대학교 석사 졸업"],
        ["2018 – 2020", "Musashino Art University, Tokyo, master’s degree", "도쿄 무사시노 미술대학교 석사 졸업"],
        ["2012 – 2018", "Musashino Art University, Tokyo, bachelor’s degree", "도쿄 무사시노 미술대학교 학사 졸업"]]],
      ["Experience", "경력", [
        ["2026 –", "Korea National University of Arts, lecturer", "한국예술종합학교 미술원 디자인 강사"],
        ["2026 –", "Myongji University, visiting professor", "명지대학교 미래융합대학 멀티디자인학과 객원교수"],
        ["2025 –", "Chung-Ang University, lecturer", "중앙대학교 서양화과 강사"]]]],
    contact: [["Email", "mosononeg@gmail.com", "mailto:mosononeg@gmail.com"], ["Instagram", "@paku_tougen", "https://www.instagram.com/paku_tougen/"]],
  },
};
