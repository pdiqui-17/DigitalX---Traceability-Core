import type { ApiErrorCode } from '@trace/contracts';
import { Button, Card, StateView } from '@trace/ui';
import { useNav } from '../../nav';

function ErrorContent({ error, code, onRetry }: { error: ApiErrorCode; code: string; onRetry: () => void }) {
  const { to, navigate } = useNav();
  const retry = <Button onClick={onRetry}><span>Thử lại</span></Button>;
  const lookup = <Button href={to('/')} onNavigate={navigate} variant="quiet">Nhập mã ở trang chủ</Button>;
  switch (error) {
    case 'INVALID_CODE':
      return (
        <StateView icon="search" title="Mã này không đúng định dạng" action={lookup}>
          <p>
            Mã lô gồm chữ in hoa, chữ số và dấu gạch ngang, ví dụ <span class="t-num">QR-80</span>.
            Quét lại mã, hoặc nhập mã in dưới mã QR.
          </p>
        </StateView>
      );
    case 'LOT_NOT_FOUND':
      return (
        <StateView icon="search" title="Không tìm thấy lô hàng này" action={lookup}>
          <p>
            Không có lô nào mang mã <span class="t-num">{code}</span>. Mã có thể bị in mờ hoặc quét thiếu.
            Quét lại mã, hoặc nhập mã in dưới mã QR.
          </p>
        </StateView>
      );
    case 'UNAVAILABLE':
      return (
        <StateView icon="clock" title="Hệ thống đang bận" action={retry}>
          <p>Chưa lấy được dữ liệu của lô <span class="t-num">{code}</span>. Thử lại sau ít phút.</p>
        </StateView>
      );
    case 'OFFLINE':
      return (
        <StateView icon="offline" title="Không có kết nối mạng" action={retry}>
          <p>Điện thoại đang mất mạng nên chưa tải được dữ liệu. Bật Wi-Fi hoặc dữ liệu di động rồi thử lại.</p>
        </StateView>
      );
  }
}

export function ErrorPage(props: { error: ApiErrorCode; code: string; onRetry: () => void }) {
  return <Card class="q-state-card"><ErrorContent {...props} /></Card>;
}
