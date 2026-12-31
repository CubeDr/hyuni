import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import AppBar from '../component/appbar/AppBar';

const PRIVACY_MARKDOWN = `
마지막 업데이트: 2026. 12. 31.

이 개인정보처리방침은 hyuni.dev 및 하위 서비스(playground.hyuni.dev 포함, 이하 "사이트")에서 정보를 수집·사용·보호하는 방법을 설명합니다.

## 1. 수집하는 정보 (댓글 로그인)

사용자가 Google 로그인을 사용하여 사이트에 댓글을 게시할 때, Google 계정에서 다음 정보만 수집합니다.

* **사용자 ID:** Google에서 제공하는 고유 식별자
* **사용자 이름:** Google 계정의 표시 이름
* **프로필 사진 URL:** Google 계정의 프로필 사진 URL

수집한 정보는 댓글 작성자 식별 및 스팸·악용 방지 등 댓글 관리 목적으로만 사용합니다.

## 2. 광고 및 쿠키 (Google AdSense)

사이트는 서비스 운영을 위해 **Google AdSense** 광고를 사용할 수 있으며, 방문 기록 분석을 위해 **Google Analytics**를 사용합니다.

* Google을 포함한 제3자 광고 사업자는 사용자의 이전 사이트 방문 기록을 기반으로 광고를 게재하기 위해 **쿠키**(Cookie)를 사용할 수 있습니다.
* 사용자는 [Google 광고 설정](https://www.google.com/settings/ads)에서 맞춤형 광고를 해제하거나, 브라우저 설정에서 쿠키 저장을 거부할 수 있습니다.
* Google이 파트너 사이트에서 데이터를 수집·활용하는 방식은 [Google 파트너 사이트 정책](https://policies.google.com/technologies/partner-sites) 및 [Google 개인정보처리방침](https://policies.google.com/privacy)에서 확인할 수 있습니다.

## 3. 데이터 공유

법적 의무 이행(소환장, 법원 명령 등) 또는 권리 보호·악용 방지 목적인 경우를 제외하고 개인 정보를 제3자와 판매하거나 공유하지 않습니다.

## 4. 데이터 보존 및 보안

* 댓글 정보는 댓글이 사이트에 유지되는 동안 Firebase 서버에 안전하게 보관되며, 댓글을 삭제하면 공개 보기에서 제거됩니다.
* 접근 제어 등 합리적인 보안 조치를 적용하고 있으나, 인터넷 전송이나 전자 저장 방식의 특성상 절대적인 보안을 보장할 수는 없습니다.

## 5. 이용자의 권리

* 언제든지 본인이 작성한 댓글을 확인하거나 삭제할 수 있습니다.
* 개인정보 처리와 관련한 열람·삭제·문의는 아래 이메일로 연락해 주세요.

## 6. 문의

* 이메일: [hyuni@hyuni.dev](mailto:hyuni@hyuni.dev)
`;

export default function PrivacyPage() {
  return (
    <>
      <AppBar title="개인정보처리방침" />
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {PRIVACY_MARKDOWN}
      </ReactMarkdown>
      <div style={{ textAlign: 'end', marginTop: 24 }}>
        Hyuni Kim
        <br />
        2026. 12. 31.
      </div>
    </>
  );
}
