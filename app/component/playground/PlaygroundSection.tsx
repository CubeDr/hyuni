import styles from './PlaygroundSection.module.css';

interface PlaygroundApp {
  icon: string;
  title: string;
  desc: string;
  href: string;
}

const PLAYGROUND_APPS: PlaygroundApp[] = [
  {
    icon: '💣',
    title: '지뢰 찾기',
    desc: '초급·중급·고급 난이도와 모바일 터치 지원 클래식 퍼즐 게임',
    href: 'https://playground.hyuni.dev/minesweeper/',
  },
  {
    icon: '⏪',
    title: '역재생 스튜디오',
    desc: '음성 녹음·파일 업로드와 파형 싱크를 지원하는 역재생 오디오 도구',
    href: 'https://playground.hyuni.dev/reverse/',
  },
  {
    icon: '🧬',
    title: '생명 게임',
    desc: '글라이더 건·펄서 프리셋과 직접 그리기를 지원하는 세포 자동자 시뮬레이터',
    href: 'https://playground.hyuni.dev/game-of-life/',
  },
  {
    icon: '🌀',
    title: '프랙탈 탐색기',
    desc: '만델브로트·줄리아·버닝 쉽 줌 탐색 및 PNG 이미지 저장 도구',
    href: 'https://playground.hyuni.dev/fractals/',
  },
  {
    icon: '🌳',
    title: '이진 탐색 트리',
    desc: '삽입·탐색·삭제·균형 재정렬과 4가지 순회 애니메이션 시각화',
    href: 'https://playground.hyuni.dev/binary-search-tree/',
  },
  {
    icon: '🧊',
    title: '3D 루빅스 큐브',
    desc: '27큐비 CSS 3D 렌더링과 회전 애니메이션, 스크램블 및 타이머',
    href: 'https://playground.hyuni.dev/rubiks-cube/',
  },
  {
    icon: '🧮',
    title: '파이 충돌 시뮬레이터',
    desc: '질량 조절과 위상 공간 원으로 확인하는 완전 탄성 충돌 π 시뮬레이터',
    href: 'https://playground.hyuni.dev/pi-collision/',
  },
];

export default function PlaygroundSection() {
  return (
    <div className={styles.Grid}>
      {PLAYGROUND_APPS.map((app) => (
        <a
          key={app.href}
          href={app.href}
          className={styles.Card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className={styles.Head}>
            <span className={styles.Icon} aria-hidden="true">
              {app.icon}
            </span>
            <h2 className={styles.Title}>{app.title}</h2>
          </div>
          <p className={styles.Desc}>{app.desc}</p>
        </a>
      ))}
    </div>
  );
}
