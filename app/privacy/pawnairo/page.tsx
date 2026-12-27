import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import AppBar from '../../component/appbar/AppBar';

const PRIVACY_MARKDOWN = `
PawNairo(포나이로) 개인 정보 처리 방침

마지막 업데이트: 2026. 12. 27.

이 개인 정보 처리 방침은 hyuni.dev가 제공하는 PawNairo(포나이로) 앱에서 정보를 처리하는 방법을 설명합니다.

## 처리하는 정보

PawNairo는 별도의 자체 회원가입, 이름, 이메일 주소, 전화번호, 위치, 연락처 정보를 요구하지 않습니다.

게임 진행도(스테이지, 누적 포인트, 보드 크기별 최단 기록, 데일리 챌린지 기록, 닉네임, 테마·사운드·진동 설정 등)는 사용자의 기기 내 앱 전용 저장공간에만 저장됩니다. PawNairo 앱은 이러한 로컬 플레이 데이터를 hyuni.dev 서버로 업로드하거나 수집하지 않습니다.

## 광고

PawNairo는 무료 플레이 지원(전면 광고 및 힌트 충전 보상형 광고)을 위해 Google AdMob을 사용합니다. Google Mobile Ads SDK는 광고 제공, 분석, 부정 사용 방지 및 보안 목적을 위해 광고 식별자(IDFA/AAID), IP 주소, 앱 상호작용, 진단 정보, 광고 관련 정보 등을 수집하거나 공유할 수 있습니다.

사용자는 iOS 앱 추적 투명성(ATT) 팝업, 기기 광고 설정, 또는 앱 설정 내 광고 개인정보 동의 설정(Google UMP)을 통해 맞춤형 광고를 거부하거나 변경할 수 있습니다. 또한 앱 내 "광고 제거 패스"를 구매하면 광고가 표시되지 않습니다.

Google이 파트너 앱과 사이트에서 정보를 사용하는 방식은 다음 문서를 참고하십시오.

- https://policies.google.com/technologies/partner-sites
- https://policies.google.com/privacy

## 인앱 결제

PawNairo는 광고 제거 패스(\`dev.hyuni.pawnairo.remove_ads\`) 인앱 결제를 제공합니다. 모든 결제 및 구매 복원은 Apple App Store 또는 Google Play 공식 결제 시스템을 통해 처리되며, hyuni.dev는 사용자의 신용카드 번호 등 결제 수단 정보를 수집하거나 저장하지 않습니다.

## 글로벌 랭킹

사용자가 기기에서 Apple Game Center 또는 Google Play Games에 로그인한 경우, 누적 포인트가 해당 플랫폼 리더보드에 제출되어 전 세계 순위 및 친구 순위를 표시하는 데 사용됩니다. 리더보드 계정 정보는 Apple 또는 Google의 개인정보처리방침에 따라 관리됩니다.

- Apple 개인정보처리방침: https://www.apple.com/legal/privacy/
- Google 개인정보처리방침: https://policies.google.com/privacy

## 권한

PawNairo는 다음 권한을 요청하거나 사용할 수 있습니다.

- 인터넷: 광고 표시, 인앱 결제 처리 및 글로벌 랭킹 연동을 위해 사용합니다.
- 광고 식별자(Android AD_ID / iOS 앱 추적 투명성): 맞춤형 광고 제공 및 성과 측정을 위해 사용하며, 거부하더라도 앱 이용에 제한이 없습니다.

## 정보 공유

PawNairo는 사용자의 개인 정보를 판매하지 않습니다.

hyuni.dev는 사용자의 로컬 게임 데이터를 외부 서버로 공유하지 않습니다. 다만 광고, 인앱 결제, 글로벌 랭킹 제공을 위해 위에서 설명한 제3자 서비스(Google AdMob, Apple, Google)가 관련 데이터를 처리할 수 있습니다.

## 보관 및 삭제

기기에 저장된 게임 진행 데이터는 사용자가 앱을 삭제하거나 기기 설정에서 앱 데이터를 초기화할 때까지 보관됩니다.

개인정보 관련 문의 또는 삭제 요청이 있으면 spaceship00@naver.com으로 연락해 주십시오.

## 아동

PawNairo는 만 13세 미만 아동을 대상으로 개인정보를 고의로 수집하지 않습니다. 아동의 개인정보가 앱을 통해 제공되었다고 생각하는 경우, 아래 연락처로 문의해 주십시오.

## 변경

이 개인 정보 처리 방침은 변경될 수 있습니다. 변경되는 경우 이 페이지의 마지막 업데이트 날짜를 수정합니다.

## 문의

hyuni.dev

spaceship00@naver.com
`;

export default function PawNairoPrivacyPage() {
  return (
    <>
      <AppBar title="PawNairo 개인 정보 처리 방침"></AppBar>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {PRIVACY_MARKDOWN}
      </ReactMarkdown>
      <div style={{ textAlign: 'end' }}>
        hyuni.dev&nbsp;
        <br />
        2026. 12. 27.
      </div>
    </>
  );
}
